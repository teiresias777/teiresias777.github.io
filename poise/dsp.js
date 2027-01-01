/* Chronoscope · signal analysis. Listens to the ticks of a mechanical watch and returns
   rate (s/day), beat error (ms) and amplitude (degrees). No DOM, so it can be tested in Node. */
(function (root) {
  'use strict';
  const BPH = [14400, 18000, 19800, 21600, 25200, 28800, 36000];

  /* Band-limited envelope: two high-pass stages (ticks live above ~3 kHz, room noise mostly below), rectify, average */
  class Envelope {
    constructor(fs, seconds, lo, hi) {
      lo = lo || 3000;
      this.fs = fs; this.dec = Math.max(1, Math.round(fs / 8000)); this.rate = fs / this.dec;
      this.cap = Math.ceil(this.rate * seconds); this.buf = new Float32Array(this.cap); this.total = 0;
      this.s = [[0, 0, 0, 0], [0, 0, 0, 0]]; this.acc = 0; this.k = 0; this.level = 0;
      const w = 2 * Math.PI * lo / fs, al = Math.sin(w) / (2 * 0.707), c = Math.cos(w), a0 = 1 + al;
      this.lp = hi && hi < fs * .45 ? 1 - Math.exp(-2 * Math.PI * hi / fs) : 0; this.z = [0, 0];
      this.co = [(1 + c) / 2 / a0, -(1 + c) / a0, (1 + c) / 2 / a0, -2 * c / a0, (1 - al) / a0];
    }
    push(x) {
      const [b0, b1, b2, a1, a2] = this.co; let pk = 0;
      for (let i = 0; i < x.length; i++) {
        let v = x[i];
        for (const s of this.s) { const y = b0 * v + b1 * s[0] + b2 * s[1] - a1 * s[2] - a2 * s[3]; s[1] = s[0]; s[0] = v; s[3] = s[2]; s[2] = y; v = y; }
        if (this.lp) { this.z[0] += this.lp * (v - this.z[0]); this.z[1] += this.lp * (this.z[0] - this.z[1]); v = this.z[1]; }
        const a = Math.abs(v); if (a > pk) pk = a; this.acc += a;
        if (++this.k === this.dec) { this.buf[this.total % this.cap] = this.acc / this.dec; this.total++; this.acc = 0; this.k = 0; }
      }
      this.level = pk; return pk;
    }
    last(sec) {
      const n = Math.min(this.total, this.cap, Math.floor(sec * this.rate)), out = new Float32Array(n), st = this.total - n;
      for (let i = 0; i < n; i++) out[i] = this.buf[(st + i) % this.cap];
      return { env: out, start: st };
    }
  }

  /* Four ears: each watch and phone is clearest in a different band, so listen in all and use the best */
  const BANDS = [[1500, 4500], [3000, 0], [5500, 11000], [9000, 0]];
  class Ears {
    constructor(fs, sec) { this.e = BANDS.filter(b => b[0] < fs * .4).map(b => new Envelope(fs, sec, b[0], b[1])); this.rate = this.e[0].rate; this.best = Math.min(1, this.e.length - 1); this.q = this.e.map(() => 0); }
    push(x) { let p = 0; this.e.forEach((v, i) => { const y = v.push(x); if (i === 1 || this.e.length === 1) p = y; }); return p; }
    /* clarity of the last seconds, 0..1, and the best band */
    clarity(sec, bph) { this.e.forEach((v, i) => { const r = analyze(v.last(sec).env, v.rate, { scoreOnly: true, bph }); this.q[i] = .5 * this.q[i] + .5 * (r.q || 0); }); let b = this.best; this.q.forEach((q, i) => { if (q > this.q[b] * 1.15 + .01) b = i; }); this.best = b; return this.q[b]; }
    analyze(opt) { const v = this.e[this.best]; let r = null; /* longest stretch without a jump (moved watch, dropped samples) */
      for (const s of [30, 20, 13, 8]) { const L = v.last(s), x = analyze(L.env, v.rate, opt); if (!r || (x.ok && (!r.ok || r.bent))) r = x; if (x.why === 'wait' || x.why === 'quartz' || (x.ok && !x.bent)) break; }
      r.band = this.best; return r; }
  }

  const quant = (a, q) => { const b = Float32Array.from(a).sort(); return b[Math.min(b.length - 1, Math.floor(q * b.length))]; };
  const median = a => { const b = [...a].sort((x, y) => x - y), n = b.length; return n ? (n & 1 ? b[n >> 1] : (b[n / 2 - 1] + b[n / 2]) / 2) : NaN; };
  function para(a, i) { if (i <= 0 || i >= a.length - 1) return i; const d = a[i - 1] - 2 * a[i] + a[i + 1]; return d < 0 ? i + 0.5 * (a[i - 1] - a[i + 1]) / d : i; }
  function smooth(a, r) { const n = a.length, o = new Float32Array(n); let s = 0; const w = 2 * r + 1; for (let i = -r; i < n; i++) { if (i + r < n) s += a[i + r]; if (i - r - 1 >= 0) s -= a[i - r - 1]; if (i >= 0) o[i] = s / w; } return o; }

  function analyze(envRaw, rate, opt) {
    opt = opt || {}; const n = envRaw.length, dur = n / rate; if (dur < 3) return { ok: false, why: 'wait', dur };
    /* limit claps and bumps so that they cannot dominate */
    const med = quant(envRaw.length > 60000 ? envRaw.filter((_, i) => i % 4 === 0) : envRaw, .5);
    const peaks = []; const blk = Math.round(rate * .2); for (let i = 0; i + blk <= n; i += blk) { let m = 0; for (let j = 0; j < blk; j++) if (envRaw[i + j] > m) m = envRaw[i + j]; peaks.push(m); }
    const lim = Math.max(1e-9, median(peaks)) * 1.3, e = new Float32Array(n); let mean = 0;
    for (let i = 0; i < n; i++) { e[i] = Math.sqrt(Math.min(envRaw[i], lim) / lim); mean += e[i]; } mean /= n; for (let i = 0; i < n; i++) e[i] -= mean;
    /* 1 · which beat rate: autocorrelation at one and two beats, on a coarse envelope */
    const q = Math.max(1, Math.round(rate / 1000)), cr = rate / q, sm = smooth(e, Math.round(rate * .002));
    const m = Math.min(Math.floor(n / q), Math.floor(cr * 30)), off = Math.floor(n / q) - m, c = new Float32Array(m); for (let i = 0; i < m; i++) c[i] = sm[(off + i) * q];
    const ac = (x, lag) => { let s = 0, a = 0, b = 0; for (let i = 0; i + lag < x.length; i++) { s += x[i] * x[i + lag]; a += x[i] * x[i]; b += x[i + lag] * x[i + lag]; } return s / Math.sqrt(a * b + 1e-20); };
    const best = (x, L, w) => { let bv = -2, bl = L; const lo = Math.max(1, Math.round(L - w)), v = []; for (let l = lo; l <= Math.round(L + w); l++) { const y = ac(x, l); v.push(y); if (y > bv) { bv = y; bl = l; } } return { v: bv, l: lo + para(v, bl - lo) }; };
    const sc = (opt.bph ? [opt.bph] : BPH).map(b => { const P = 3600 / b * cr; const two = best(c, 2 * P, Math.max(3, P * .02)), one = best(c, P, Math.min(14, P * .1)); return { b, s: opt.bph ? two.v : Math.min(one.v * 1.15, two.v), two }; });
    const mx = Math.max(...sc.map(x => x.s)); if (opt.scoreOnly) return { q: Math.max(0, mx) }; 
    /* one tick a second and nothing between: a quartz watch or clock. Limit set by the loudest fifth, since most of the time is silent */
    if (dur > 4 && mx < .3) {
      const qm = Math.max(1e-9, quant(peaks, .88)) * 1.2, sq = smooth(envRaw, Math.round(rate * .002)), cq = new Float32Array(m); let qa = 0;
      for (let i = 0; i < m; i++) { cq[i] = Math.min(sq[(off + i) * q], qm) / qm; qa += cq[i] / m; } for (let i = 0; i < m; i++) cq[i] -= qa;
      const one = best(cq, cr, 8).v, parts = Math.max(...[.2, .25, .3333, .5].map(f => best(cq, cr * f, 8).v)); if (one > .12 && parts < one * .45) return { ok: false, why: 'quartz', q: one, dur };
    }
    if (mx < .058 * Math.sqrt(Math.max(1, 30 / dur))) return { ok: false, why: 'signal', q: Math.max(0, mx), dur };
    const pick = sc.filter(x => x.s > mx * .72).sort((a, b) => b.b - a.b)[0], bph = pick.b, P0 = 3600 / bph;
    /* 2 · refine the period over longer and longer lags */
    let P2 = pick.two.l / cr; for (let k = 2; k <= 64 && P2 * k < Math.min(dur * .5, m / cr * .6); k *= 2) { const r = best(c, P2 * k * cr, k === 2 ? 4 : 3); if (r.v < mx * .4) break; P2 = r.l / cr / k; }
    /* 3 · fold on tick+tock, get the average shape of each, align them */
    const fold = (per, t0) => { const N = Math.round(per * rate), f = new Float32Array(N), w = new Float32Array(N); for (let i = 0; i < n; i++) { let ph = ((i / rate - t0) % per) / per; if (ph < 0) ph += 1; const j = Math.floor(ph * N) % N; f[j] += e[i]; w[j]++; } for (let i = 0; i < N; i++) f[i] /= w[i] || 1; return f; };
    const use = fold(P2, 0), N = use.length, su = smooth(use, Math.round(rate * .0015)); let hi = 0; for (let i = 1; i < N; i++) if (su[i] > su[hi]) hi = i;
    const H = Math.round(rate * .018), tpl = new Float32Array(2 * H + 1); for (let i = -H; i <= H; i++) tpl[i + H] = use[(hi + i + N) % N];
    const corr = (T, at, R) => { let bv = -1e9, bl = 0; const v = []; for (let d = -R; d <= R; d++) { let s = 0, en = 0; const o = at + d - H; if (o < 0 || o + 2 * H >= n) { v.push(-1e9); continue; } for (let i = 0; i <= 2 * H; i++) { const y = e[o + i]; s += T[i] * y; en += y * y; } s /= Math.sqrt(en + 1e-9); v.push(s); if (s > bv) { bv = s; bl = d; } } const k = bl + R; let x = bl; if (k > 0 && k < v.length - 1 && v[k - 1] > -1e8 && v[k + 1] > -1e8) x = para(v, k) - R; return { x: at + x, v: bv, edge: Math.abs(bl) === R }; };
    const P = P2 / 2, maxN = Math.floor((n / rate - hi / rate) / P); let T = tpl, hits = [], per = P, t0 = hi / rate, be = 0;
    for (let pass = 0; pass < 3; pass++) {
      let nrm = 0; for (const y of T) nrm += y * y; nrm = Math.sqrt(nrm); const TT = T.map(y => y / nrm); hits = [];
      const R = Math.round(rate * (pass === 0 ? .016 : .006)); let drift = 0;
      for (let k = 0; k <= maxN; k++) { const pred = t0 + k * per + (k & 1 ? be : 0) + (pass === 0 ? drift : 0); const r = corr(TT, Math.round(pred * rate), R); if (r.v < -1e8) continue; const t = r.x / rate; hits.push({ k, t, v: r.v, edge: r.edge }); if (pass === 0 && r.v > .3 && !(k & 1)) drift += .15 * (t - pred); }
      const good = hits.filter(h => h.v > .1 && !h.edge); if (good.length < 8) return { ok: false, why: 'signal', q: mx, dur, bph };
      /* robust fit: t = t0 + k·per + (odd)·be */
      let set = good, fit = null;
      for (let it = 0; it < 6; it++) { fit = lsq(set); const rs = good.map(h => h.t - fit.t0 - h.k * fit.per - (h.k & 1 ? fit.be : 0)), sd = Math.max(5e-5, 1.4826 * median(rs.map(Math.abs))); const nx = good.filter((h, i) => Math.abs(rs[i]) < 3.5 * sd); if (nx.length < 8) break; fit.sd = sd; if (nx.length === set.length && it) break; set = nx; }
      t0 = fit.t0; per = fit.per; be = fit.be; hits.fit = fit; hits.set = set;
      /* new template from tick and tock together (time-aligned) */
      const A = new Float32Array(2 * H + 1); for (const h of set) { const o = Math.round((t0 + h.k * per + (h.k & 1 ? be : 0)) * rate) - H; if (o < 0 || o + 2 * H >= n) continue; for (let i = 0; i <= 2 * H; i++) A[i] += e[o + i]; } T = A.map(y => y / set.length);
    }
    const fit = hits.fit, set = hits.set, raw = (P0 / per - 1) * 86400, se = fit.se / per * 86400, valid = set.length / Math.max(1, hits.length), ok = valid > .5 && fit.sd < .0019 && Math.abs(raw) < 900;
    /* a jump or a slip shows as a bent trace: compare the mean offset of eight parts */
    let bend = 0; { const m8 = Array.from({ length: 8 }, () => []); set.forEach(h => m8[Math.min(7, Math.floor((h.t - set[0].t) / (set[set.length - 1].t - set[0].t + 1e-9) * 8))].push(h.t - t0 - h.k * per - (h.k & 1 ? be : 0))); for (const a of m8) if (a.length > 5) bend = Math.max(bend, Math.abs(a.reduce((x, y) => x + y, 0) / a.length) - 4 * fit.sd / Math.sqrt(a.length)); }
    const beat = Math.abs(be) * 1000; /* (T1-T2)/2 with T1=per+be, T2=per-be */
    const shape = profile(envRaw, rate, set, t0, per, be, med), amp = amplitude(shape, rate, P0, opt.lift || 52);
    const pts = set.map(h => ({ t: h.t, y: (h.k * P0 - (h.t - t0)) * 1000, odd: h.k & 1 }));
    return { ok, why: ok ? '' : 'signal', sd: fit.sd, bent: bend > .00012 || valid < .7, bph, per, rate: raw, err: 2 * se, beat, amp, q: Math.max(0, Math.min(1, mx)), valid, dur, pts, shape, n: set.length, t0 };
  }

  function lsq(h) { /* three unknowns, normal equations */
    const M = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], y = [0, 0, 0], k0 = h[h.length >> 1].k, tb = h[h.length >> 1].t;
    for (const p of h) { const r = [1, p.k - k0, p.k & 1]; for (let i = 0; i < 3; i++) { y[i] += r[i] * (p.t - tb); for (let j = 0; j < 3; j++) M[i][j] += r[i] * r[j]; } }
    const inv = inv3(M), x = [0, 1, 2].map(i => inv[i][0] * y[0] + inv[i][1] * y[1] + inv[i][2] * y[2]); let ss = 0; for (const p of h) { const r = p.t - tb - x[0] - x[1] * (p.k - k0) - x[2] * (p.k & 1); ss += r * r; }
    return { t0: x[0] + tb - x[1] * k0, per: x[1], be: x[2], se: Math.sqrt(ss / Math.max(1, h.length - 3) * inv[1][1]), sd: 1e-3 };
  }
  function inv3(m) { const [a, b, c] = m[0], [d, e, f] = m[1], [g, h, i] = m[2], A = e * i - f * h, B = f * g - d * i, C = d * h - e * g, D = a * A + b * B + c * C || 1e-12; return [[A / D, (c * h - b * i) / D, (b * f - c * e) / D], [B / D, (a * i - c * g) / D, (c * d - a * f) / D], [C / D, (b * g - a * h) / D, (a * e - b * d) / D]]; }

  /* average sound of one beat, 30 ms before to 20 ms after the main pulse; median of groups resists bumps */
  function profile(x, rate, set, t0, per, be, med) {
    const a = Math.round(rate * .03), b = Math.round(rate * .02), G = 7, g = Array.from({ length: G }, () => new Float64Array(a + b + 1)), c = new Array(G).fill(0);
    set.forEach((h, i) => { const o = Math.round((t0 + h.k * per + (h.k & 1 ? be : 0)) * rate) - a; if (o < 0 || o + a + b >= x.length) return; let m = 1e-9; for (let j = a - 20; j < a + 60; j++) m = Math.max(m, x[o + j]); const z = g[i % G]; for (let j = 0; j <= a + b; j++) z[j] += x[o + j] / m; c[i % G]++; });
    const out = new Float32Array(a + b + 1); for (let j = 0; j <= a + b; j++) out[j] = median(g.map((z, i) => z[j] / (c[i] || 1)).filter((_, i) => c[i])); return { y: out, zero: a };
  }
  /* time from the first sound (unlocking) to the last loud one (drop) -> amplitude = lift / (2·sin(pi·t/T)), T = full oscillation */
  function amplitude(s, rate, P0, lift) {
    const y = smooth(s.y, 1), n = y.length, lo = quant(y, .3); let mx = 0, im = 0; for (let i = 0; i < n; i++) if (y[i] > mx) { mx = y[i]; im = i; }
    const h = mx - lo; if (h <= 0) return null; const tail = []; for (let i = 0; i < Math.round(rate * .008); i++) tail.push(y[i]); const nb = median(tail), ns = 1.4826 * median(tail.map(v => Math.abs(v - nb)));
    /* drop = last strong local peak; unlock = first rise clearly above the floor */
    let drop = im; for (let i = im; i < Math.min(n - 2, im + Math.round(rate * .012)); i++) if (y[i] > nb + .55 * (mx - nb) && y[i] >= y[i - 1] && y[i] >= y[i + 1]) drop = i;
    const th = nb + Math.max(6 * ns, .07 * (mx - nb)); let un = -1; for (let i = Math.round(rate * .004); i < drop - Math.round(rate * .002); i++) if (y[i] > th && y[i + 1] > th && y[i + 2] > th) { un = i; break; }
    if (un < 0) return null; let d = drop; while (d > un && y[d] > nb + .5 * (y[drop] - nb)) d--; /* rising edge of the drop */
    const t = (d - un) / rate, a = lift / (2 * Math.sin(Math.PI * t / (2 * P0))); return a > 120 && a < 360 && (mx - nb) > 12 * ns ? { deg: a, ms: t * 1000, un: (un - s.zero) / rate * 1000, dr: (d - s.zero) / rate * 1000 } : null;
  }

  /* Test sound: a synthetic watch with known values */
  function synth(fs, sec, o) {
    o = Object.assign({ bph: 28800, rate: 5, beat: .3, amp: 285, lift: 52, noise: .004, jitter: .00005, claps: 0, seed: 7 }, o); let sd = o.seed; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647, gs = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(6.2832 * rnd());
    const P0 = 3600 / o.bph, P = P0 / (1 + o.rate / 86400), x = new Float32Array(Math.floor(fs * sec)); for (let i = 0; i < x.length; i++) x[i] = o.noise * gs();
    const t = 2 * P0 / Math.PI * Math.asin(o.lift / (2 * o.amp)), hit = (at, a, f, d) => { const s = Math.ceil(at * fs), ph = rnd() * 6; for (let i = 0; i < d * 7 * fs; i++) { const j = s + i; if (j < 0 || j >= x.length) continue; const u = j / fs - at; x[j] += a * Math.exp(-u / d) * (Math.sin(6.2832 * f * u + ph) * .7 + .5 * gs()); } };
    for (let k = 0; ; k++) { const at = .05 + k * P + (k & 1 ? o.beat / 1000 : 0) + o.jitter * gs(); if (at > sec) break; const v = .9 + .2 * rnd(); hit(at, .09 * v, 6200, .0006); hit(at + t * .42, .12 * v, 5200, .0005); hit(at + t, .3 * v, k & 1 ? 7000 : 7600, .0012); }
    for (let i = 0; i < o.claps; i++) hit(rnd() * sec, 1.5, 3500, .02); return x;
  }
  root.Chrono = { Envelope, Ears, analyze, synth, BPH };
})(typeof window === 'undefined' ? globalThis : window);
