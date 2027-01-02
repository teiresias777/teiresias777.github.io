/* Poise 1.08 · build 20270102.1833 · interface, positions test and Timing Report. Signal analysis is in dsp.js, calibres in db.js. Sound never leaves the device. */
(() => {
  'use strict';
  const $ = i => document.getElementById(i), TAU = Math.PI * 2;
  const T = {
    en: { quartz: 'One tick a second: this is a quartz (battery) watch. Poise measures mechanical watches only.', faint: 'needs clearer sound', clar: 'Tick clarity', silent: 'No sound is coming from the microphone. Disconnect any earphones and press Listen again.', rate: 'Rate', beat: 'Beat error', amp: 'Amplitude', uR: 's/day', uB: 'ms', uA: 'degrees', yours: 'Your watch', none: 'Choose your watch', noneS: 'Fills in the lift angle for amplitude', lift: 'Lift angle', liftS: '52° fits many movements. Only amplitude depends on it.', tape: 'Timing trace', tapeS: 'Level line: on time. Rising: gains. Falling: loses. Two separate lines: beat error.', set: 'Settings', bph: 'Beats per hour', auto: 'Automatic', cal: 'Calibration (s/day)', calS: 'Corrects for the phone’s own clock. Leave at 0 if you don’t know it.', demo: 'Try it with a sample sound', demoOff: 'Stop the sample', choose: 'Choose your watch', find: 'Brand, model or calibre', start: 'Listen', stop: 'Stop',
      idle: 'Press Listen and hold the watch against the phone’s bottom microphone.', asking: 'Allow the microphone…', wait: 'Listening…', weak: 'The ticking is too faint. Slide the crown slowly along the bottom holes and stop where clarity is highest.', hear: b => `${b.toLocaleString('en')} beats/hour · measuring, hold still`, good: b => `${b.toLocaleString('en')} beats/hour · steady reading`, sample: 'Sample sound · ', deny: 'The microphone is blocked. Allow it for this site in your browser settings.', nomic: 'This browser gives no microphone here. Open the page in Safari or Chrome.', mism: b => `This calibre should beat at ${b.toLocaleString('en')}. Is it the right watch?`, nolift: 'lift angle not known', vph: 'beats/h', h: 'h', own: 'No watch selected', ownS: 'Set the lift angle yourself', zero: 'Nothing found. Set the lift angle yourself.', more: 'Type to narrow the list', free: 'More free apps', as52: 'lift angle not known, using 52°', fAll: 'All', fAuto: 'Automatic', fMan: 'Hand-wound', fChr: 'Chronograph', fMod: 'Modern', fVin: 'Vintage', cCH: 'Swiss', cDE: 'German', cJP: 'Japanese', cRU: 'Russian', cCN: 'Chinese', cUS: 'American', cOT: 'Other', fam: 'family', n: 'calibres' },
    el: { quartz: 'Ένας χτύπος το δευτερόλεπτο: είναι quartz, με μπαταρία. Το Poise μετράει μόνο μηχανικά ρολόγια.', faint: 'θέλει πιο καθαρό ήχο', clar: 'Καθαρότητα', silent: 'Δεν έρχεται ήχος από το μικρόφωνο. Αποσύνδεσε τα ακουστικά και ξαναπάτα «Άκουσε».', rate: 'Ρυθμός', beat: 'Beat error', amp: 'Amplitude', uR: 'δευτ./μέρα', uB: 'ms', uA: 'μοίρες', yours: 'Το ρολόι σου', none: 'Διάλεξε ρολόι', noneS: 'Συμπληρώνει το lift angle για το amplitude', lift: 'Lift angle', liftS: 'Οι 52° ταιριάζουν σε πολλούς μηχανισμούς. Επηρεάζει μόνο το amplitude.', tape: 'Ίχνος χρονισμού', tapeS: 'Οριζόντια γραμμή: ακριβές. Ανεβαίνει: κερδίζει. Κατεβαίνει: χάνει. Δύο χωριστές γραμμές: beat error.', set: 'Ρυθμίσεις', bph: 'Χτύποι ανά ώρα', auto: 'Αυτόματα', cal: 'Βαθμονόμηση (δευτ./μέρα)', calS: 'Διορθώνει το ρολόι του ίδιου του κινητού. Άφησέ το στο 0 αν δεν το ξέρεις.', demo: 'Δοκιμή με ήχο-δείγμα', demoOff: 'Τέλος δείγματος', choose: 'Διάλεξε ρολόι', find: 'Μάρκα, μοντέλο ή μηχανισμός', start: 'Άκουσε', stop: 'Στοπ',
      idle: 'Πάτα «Άκουσε» και ακούμπησε το ρολόι στο κάτω μικρόφωνο του κινητού.', asking: 'Επίτρεψε το μικρόφωνο…', wait: 'Ακούω…', weak: 'Πολύ αδύναμο τικ-τακ. Μετακίνησε αργά την κορώνα στις κάτω τρύπες και μείνε εκεί που η καθαρότητα είναι μεγαλύτερη.', hear: b => `${b.toLocaleString('el')} χτύποι/\u2060ώρα · μετράω, μην κουνάς`, good: b => `${b.toLocaleString('el')} χτύποι/\u2060ώρα · σταθερή μέτρηση`, sample: 'Ήχος-δείγμα · ', deny: 'Το μικρόφωνο είναι κλειστό. Επίτρεψέ το για αυτή τη σελίδα στις ρυθμίσεις του browser.', nomic: 'Ο browser δεν δίνει μικρόφωνο εδώ. Άνοιξε τη σελίδα σε Safari ή Chrome.', mism: b => `Αυτός ο μηχανισμός χτυπά στους ${b.toLocaleString('el')}. Είναι το σωστό ρολόι;`, nolift: 'άγνωστο lift angle', vph: 'χτύποι/ώρα', h: 'ώρες', own: 'Χωρίς επιλογή ρολογιού', ownS: 'Βάλε μόνος σου το lift angle', zero: 'Δεν βρέθηκε. Βάλε μόνος σου το lift angle.', more: 'Γράψε για να μικρύνει η λίστα', free: 'Περισσότερες δωρεάν εφαρμογές', as52: 'άγνωστο lift angle, βάζω 52°', fAll: 'Όλα', fAuto: 'Αυτόματο', fMan: 'Κουρδιστό', fChr: 'Χρονογράφος', fMod: 'Σύγχρονο', fVin: 'Vintage', cCH: 'Ελβετικό', cDE: 'Γερμανικό', cJP: 'Ιαπωνικό', cRU: 'Ρωσικό', cCN: 'Κινέζικο', cUS: 'Αμερικάνικο', cOT: 'Άλλο', fam: 'οικογένεια', n: 'μηχανισμοί' }
  };
  const S = { lang: null, lift: 52, cal: 0, bph: 0, w: null };
  try { Object.assign(S, JSON.parse(localStorage.getItem('poise') || '{}')); } catch (e) { }
  if (!T[S.lang]) S.lang = /^el/.test(navigator.language || '') ? 'el' : 'en';
  const save = () => { try { localStorage.setItem('poise', JSON.stringify(S)); } catch (e) { } };
  const t = k => T[S.lang][k], esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- the dial: a 3D render with live print and blued hands ---------- */
  const pt = (a, r, x = 0, y = 0) => [x + r * Math.sin(a), y - r * Math.cos(a)].map(v => v.toFixed(2)).join(' ');
  const line = (a, r1, r2, w, x, y, c = '#221b12') => `<path d="M${pt(a, r1, x, y)}L${pt(a, r2, x, y)}" stroke="${c}" stroke-width="${w}"/>`;
  const SUB = [ /* centre, range, labels, green zone */
    { id: 'R', x: -50, y: 0, lo: -30, hi: 30, maj: 10, min: 5, lab: [-30, 0, 30], ok: [-4, 6], name: 'RATE', f: v => v > 0 ? '+' + v : v < 0 ? '−' + -v : 0 },
    { id: 'B', x: 50, y: 0, lo: 0, hi: 3, maj: .5, min: .1, lab: [0, 1, 2, 3], ok: [0, .8], name: 'BEAT', f: v => v },
    { id: 'A', x: 0, y: 50, lo: 120, hi: 360, maj: 30, min: 10, lab: [120, 180, 240, 300, 360], ok: [250, 315], name: 'AMPL.', f: v => v }];
  const A0 = -2.3, ang = (s, v) => A0 + (Math.max(s.lo, Math.min(s.hi, v)) - s.lo) / (s.hi - s.lo) * -2 * A0;
  const hand = (L, tail, w, c) => `<path d="M0 ${-L}L${w} ${-L * .18}L${w * .75} ${tail}H${-w * .75}L${-w} ${-L * .18}Z" fill="${c}"/><path d="M0 ${-L}L0 ${tail}L${-w * .75} ${tail}L${-w} ${-L * .18}Z" fill="#fff" opacity=".22"/>`;
  function drawDial() {
    let h = '<defs><linearGradient id="bl" x1="0" x2="1"><stop offset="0" stop-color="#3b56a8"/><stop offset="1" stop-color="#14204f"/></linearGradient><filter id="sh" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="1.4" dy="2.2" stdDeviation="1.1" flood-opacity=".42"/></filter><radialGradient id="hb" cx=".35" cy=".3"><stop offset="0" stop-color="#fff2cf"/><stop offset=".5" stop-color="#d3a654"/><stop offset="1" stop-color="#6c4a17"/></radialGradient><linearGradient id="gl" x1="0" y1="0" x2=".75" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".30"/><stop offset=".42" stop-color="#fff" stop-opacity=".05"/><stop offset=".43" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><image href="face.webp" x="-130" y="-130" width="260" height="260"/>';
    for (let i = 0; i < 300; i++) h += line(i / 300 * TAU, i % 5 ? 96.6 : i % 25 ? 95 : 93.4, 98.6, i % 25 ? (i % 5 ? .22 : .5) : 1);
    h += '<text x="0" y="-52" font-size="15" letter-spacing=".6" font-weight="500">Poise</text><text x="0" y="-43.5" font-size="5.2" letter-spacing="1.1">CHRONOSCOPE</text><text x="0" y="92.4" font-size="3.6" letter-spacing=".9">NIKOLAS</text>';
    for (const s of SUB) {
      const r = 30.5; h += `<path d="M${pt(ang(s, s.ok[0]), r - 1.6, s.x, s.y)}A${r - 1.6} ${r - 1.6} 0 0 1 ${pt(ang(s, s.ok[1]), r - 1.6, s.x, s.y)}" fill="none" stroke="#3f8f5a" stroke-width="3.2" opacity=".75"/>`;
      const n = Math.round((s.hi - s.lo) / s.min), k = Math.round(s.maj / s.min);
      for (let i = 0; i <= n; i++) h += line(ang(s, s.lo + i * s.min), i % k ? r - 2.4 : r - 4.4, r, i % k ? .35 : .85, s.x, s.y);
      for (const v of s.lab) { const [x, y] = pt(ang(s, v), r - 9.6, s.x, s.y).split(' '); h += `<text x="${x}" y="${+y + 2.6}" font-size="7.6" font-weight="500">${s.f(v)}</text>`; }
      h += `<text x="${s.x}" y="${s.y + 25}" font-size="5.2" letter-spacing=".5">${s.name}</text><g id="h${s.id}" filter="url(#sh)"><g>${hand(25, 7, 1.7, 'url(#bl)')}</g></g><circle cx="${s.x}" cy="${s.y}" r="2.9" fill="url(#hb)"/>`;
    }
    h += `<g id="hS" filter="url(#sh)"><g><path d="M0 -94L.9 -20L1.2 24H-1.2L-.9 -20Z" fill="#c95f3e"/><circle cy="27" r="4.6" fill="none" stroke="#c95f3e" stroke-width="2"/></g></g><circle r="4.4" fill="url(#hb)"/><circle r="1.2" fill="#5b3f14"/><circle r="100" fill="url(#gl)" pointer-events="none"/>`;
    $('watch').innerHTML = h;
  }
  drawDial();
  const hs = SUB.map(s => ({ s, el: $('h' + s.id).firstChild, a: s.id === 'R' ? 0 : A0, v: 0, to: s.id === 'R' ? 0 : A0 })), sec = { el: $('hS').firstChild, a: 0, v: 0, to: 0 };
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---------- text ---------- */
  let st = ['idle'], R = null, mode = null;
  function status(...a) { st = a; const v = t(a[0]); let s = typeof v === 'function' ? v(a[1]) : v; if (mode === 'demo') s = t('sample') + s; if ($('status').textContent !== s) $('status').textContent = s; }
  function words() {
    document.documentElement.lang = S.lang; document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t)); $('lang').textContent = S.lang === 'el' ? 'EN' : 'ΕΛ';
    $('uR').textContent = t('uR'); $('uB').textContent = t('uB'); $('uA').textContent = t('uA'); $('q').placeholder = t('find'); $('q').setAttribute('aria-label', t('find'));
    $('bph').innerHTML = `<option value="0">${t('auto')}</option>` + Chrono.BPH.map(b => `<option value="${b}">${b.toLocaleString(S.lang)}</option>`).join(''); $('bph').value = S.bph;
    $('micT').textContent = t(mode === 'mic' ? 'stop' : 'start'); $('mic').classList.toggle('on', mode === 'mic'); $('demo').textContent = t(mode === 'demo' ? 'demoOff' : 'demo'); $('calV').textContent = (S.cal > 0 ? '+' : S.cal < 0 ? '−' : '') + Math.abs(S.cal).toFixed(1); $('liftV').textContent = S.lift + '°';
    const w = S.w; $('pN').textContent = w ? w[0] + ' ' + w[1] : t('none'); $('pD').textContent = w ? [w[5] && w[5][0], w[2] && w[2].toLocaleString(S.lang) + ' ' + t('vph'), w[3] ? 'lift ' + w[3] + '°' : t('as52')].filter(Boolean).join(' · ') : t('noneS'); status(...st); words2();
  }

  /* ---------- sound in ---------- */
  let ctx, stream, node, env, timer, lock, lvl = 0, t0 = 0, demo = null;
  const WORK = 'registerProcessor("tap",class extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(2048);this.n=0}process(i){const x=i[0][0];if(x){for(let k=0;k<x.length;k++){this.b[this.n++]=x[k];if(this.n===2048){this.port.postMessage(this.b.slice());this.n=0}}}return true}})';
  function feed(x) { const p = env.push(x); lvl = Math.max(lvl, p); lvlMax = Math.max(lvlMax, p); }
  function begin(m, fs) { mode = m; env = new Chrono.Ears(fs, 60); R = null; hist.length = 0; clar = peak = lvlMax = 0; t0 = performance.now(); clearInterval(timer); timer = setInterval(tick, 700); status('wait'); words(); paint(); }
  async function startMic() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return status('nomic');
    status('asking');
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 } }); } catch (e) { return status(e && e.name === 'NotFoundError' ? 'nomic' : 'deny'); }
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)(); await ctx.resume(); const src = ctx.createMediaStreamSource(stream), mute = ctx.createGain(); mute.gain.value = 0; mute.connect(ctx.destination);
      if (ctx.audioWorklet) { const u = URL.createObjectURL(new Blob([WORK], { type: 'text/javascript' })); await ctx.audioWorklet.addModule(u); node = new AudioWorkletNode(ctx, 'tap'); node.port.onmessage = e => mode === 'mic' && feed(e.data); }
      else { node = ctx.createScriptProcessor(2048, 1, 1); node.onaudioprocess = e => mode === 'mic' && feed(e.inputBuffer.getChannelData(0)); }
      begin('mic', ctx.sampleRate); src.connect(node); node.connect(mute);
      ctx.onstatechange = () => { if (mode === 'mic' && ctx && ctx.state !== 'running') stop(); }; stream.getAudioTracks()[0].onended = stop;
      try { lock = await navigator.wakeLock.request('screen'); } catch (e) { }
    } catch (e) { stop(); status('nomic'); }
  }
  function stop() { mode = null; clearInterval(timer); if (stream) stream.getTracks().forEach(x => { x.onended = null; x.stop(); }); if (ctx) { ctx.onstatechange = null; ctx.close().catch(() => { }); } if (lock) lock.release().catch(() => { }); stream = ctx = node = lock = demo = null; lvl = 0; if (!R || !R.ok) status('idle'); words(); clear(); }
  function startDemo(v) { const fs = 24000, x = Chrono.synth(fs, 70, Object.assign({ bph: 28800, rate: 4.6, beat: .3, amp: 284, lift: S.lift, noise: .006 }, v, { lift: S.lift })); begin('demo', fs); demo = { x, fs, i: 0 }; }
  function pump() { if (!demo) return; const want = Math.min(demo.x.length, Math.floor((performance.now() - t0) / 1000 * demo.fs * (window.Poise && Poise.speed > 1 ? Math.min(8, Poise.speed) : 1))); if (want - demo.i >= 1200) { feed(demo.x.subarray(demo.i, want)); demo.i = want; } if (demo.i >= demo.x.length) stop(); }

  /* ---------- analysis loop: last 30 s, medians over the latest readings so the hands stay calm ---------- */
  let clar = 0, peak = 0, lvlMax = 0;
  const clear = () => { $('clar').textContent = mode ? t('clar') + ' ' + Math.round(100 * Math.min(1, Math.sqrt(Math.max(0, clar - .03) / .6))) + '%' : ''; };
  const hist = [], med = a => { const b = [...a].sort((x, y) => x - y); return b.length ? b[b.length >> 1] : null; };
  function tick() {
    if (!env) return; clar = env.clarity(6, S.bph); peak = Math.max(peak * .6, lvlMax); lvlMax = 0; clear(); const r = env.analyze({ lift: S.lift, bph: S.bph });
    if (r.why === 'quartz') { hist.length = 0; R = null; paint(); return status('quartz'); }
    if (!r.ok) { hist.push(null); while (hist.length > 6) hist.shift(); if (r.why === 'signal' && r.dur > 5) { if (hist.filter(Boolean).length === 0) { paint(); status(peak < 2e-5 ? 'silent' : 'weak'); } } return; }
    hist.push(r); while (hist.length > 6) hist.shift(); const g = hist.filter(h => h && h.bph === r.bph), am = g.filter(h => h.amp).map(h => h.amp.deg);
    if (g.length < 2 && r.q < .3) return;
    R = Object.assign({}, r, { rate: r.rate + S.cal, amp: am.length > g.length / 2 ? med(am) : null });
    const ready = r.err < 1 && r.dur > 12, mis = S.w && S.w[2] && S.w[2] !== r.bph && !(S.bph); if (mis) status('mism', S.w[2]); else status(ready ? 'good' : 'hear', r.bph); paint(); steady(ready && !mis);
  }
  const num = (v, d) => { const a = Math.abs(v).toFixed(d); return (+a === 0 ? '' : v > 0 ? '+' : '−') + a; };
  function paint() {
    const ok = R && R.err < 15; $('vR').textContent = ok ? num(R.rate, Math.abs(R.rate) < 99.5 ? 1 : 0) : '—'; $('uR').textContent = ok ? '± ' + Math.max(.1, R.err).toFixed(1) + ' ' + (S.lang === 'el' ? 'δ./μέρα' : 's/day') : t('uR');
    $('vB').textContent = ok ? R.beat.toFixed(1) : '—'; $('vA').textContent = ok && R.amp ? Math.round(R.amp) + '°' : '—'; $('uA').textContent = ok && !R.amp ? t('faint') : t('uA');
    hs[0].to = ok ? ang(SUB[0], R.rate) : 0; hs[1].to = ok ? ang(SUB[1], R.beat) : A0; hs[2].to = ok && R.amp ? ang(SUB[2], R.amp) : A0; tape();
  }

  /* ---------- paper trace ---------- */
  function tape() {
    const c = $('tape'), d = Math.min(3, devicePixelRatio || 1), W = c.clientWidth, H = c.clientHeight; if (!W) return; c.width = W * d; c.height = H * d; const g = c.getContext('2d'); g.scale(d, d); const l = 34, b = 20, P = R && R.pts;
    let m = 4; if (P && P.length) { const y = P.map(p => p.y), mid = med(y), sp = Math.max(...y.map(v => Math.abs(v - mid))); while (m < sp * 1.1) m *= 2; }
    g.font = '13px "EB Garamond",Georgia,serif'; g.fillStyle = '#4b3b25'; g.textAlign = 'right';
    for (let i = -2; i <= 2; i++) { const y = (H - b) / 2 - i * (H - b) / 4.6; g.strokeStyle = i ? 'rgba(90,65,30,.22)' : 'rgba(90,65,30,.55)'; g.beginPath(); g.moveTo(l, y); g.lineTo(W, y); g.stroke(); g.fillText((i > 0 ? '+' : i < 0 ? '−' : '') + Math.abs(i * m / 2), l - 5, y + 4); }
    g.textAlign = 'center'; for (let s = 0; s <= 30; s += 10) { const x = l + 8 + s / 30 * (W - l - 24); g.fillText(s ? s + ' s' : 'ms', x, H - 5); }
    if (P && P.length) { const mid = med(P.map(p => p.y)); for (const p of P) { g.fillStyle = p.odd ? '#b8482a' : '#1f3a86'; g.beginPath(); g.arc(l + 8 + p.t / 30 * (W - l - 24), (H - b) / 2 - (p.y - mid) / m * 2 * (H - b) / 4.6, 1.9, 0, TAU); g.fill(); } }
  }

  /* ---------- motion ---------- */
  let last = performance.now();
  (function frame(now) {
    requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; pump();
    for (const h of hs) { if (calm) h.a = h.to; else { h.v += ((h.to - h.a) * 38 - h.v * 9.5) * dt; h.a += h.v * dt; } h.el.setAttribute('transform', `translate(${h.s.x} ${h.s.y}) rotate(${(h.a * 57.2958).toFixed(2)})`); }
    if (mode) { const e = (now - t0) / 1000, b = R ? R.bph : 28800; sec.a = (calm ? Math.floor(e) : Math.floor(e * b / 3600) / (b / 3600)) / 60 * TAU; } sec.el.setAttribute('transform', `rotate(${(sec.a * 57.2958).toFixed(2)})`);
    lvl *= Math.exp(-dt * 5); $('lvl').style.transform = `scaleX(${mode ? Math.max(0, Math.min(1, (20 * Math.log10(lvl + 1e-6) + 75) / 65)).toFixed(3) : 0})`;
  })(last);

  /* ---------- choosing a watch ---------- */
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), ix = CALIBRES.map(c => norm([c[0], c[1], ...c[5], c[10] || ''].join(' ')));
  /* filters: c[6] type a|m, c[7] chrono 0|1, c[8] era m|v, c[9] country, c[10] family */
  const F = { k: '', e: '', c: '', v: 0 }, CC = ['CH', 'DE', 'JP', 'RU', 'CN', 'US'];
  const chips = () => { const g = (grp, items) => `<div class="chips" data-g="${grp}">` + items.map(([v, l]) => `<button type="button" class="chip${String(F[grp]) === String(v) ? ' on' : ''}" data-v="${v}">${l}</button>`).join('') + '</div>';
    $('flt').innerHTML = g('k', [['', t('fAll')], ['a', t('fAuto')], ['m', t('fMan')], ['x', t('fChr')]]) + g('e', [['', t('fAll')], ['m', t('fMod')], ['v', t('fVin')]]) + g('c', [['', t('fAll')], ...CC.map(k => [k, t('c' + k)]), ['OT', t('cOT')]]) + g('v', [[0, t('fAll')], ...[18000, 19800, 21600, 25200, 28800, 36000].map(b => [b, b.toLocaleString(S.lang)])]); };
  const pass = c => (!F.k || (F.k === 'x' ? c[7] : c[6] === F.k)) && (!F.e || c[8] === F.e) && (!F.c || (F.c === 'OT' ? !CC.includes(c[9]) : c[9] === F.c)) && (!F.v || c[2] === F.v);
  function list() {
    const q = norm($('q').value.trim()).split(/\s+/).filter(Boolean), m = CALIBRES.map((c, i) => i).filter(i => pass(CALIBRES[i]) && q.every(w => ix[i].includes(w)));
    if (!q.length) m.sort((a, b) => (CALIBRES[b][5].length > 0 && CALIBRES[b][3] ? 1 : 0) - (CALIBRES[a][5].length > 0 && CALIBRES[a][3] ? 1 : 0));
    $('list').innerHTML = `<button data-i="-1"><div><b>${t('own')}</b><span>${t('ownS')}</span></div></button>` + m.slice(0, 120).map(i => { const c = CALIBRES[i]; return `<button data-i="${i}"><div><b>${esc(c[0])} ${esc(c[1])}</b><span>${esc([c[5].slice(0, 3).join(', '), c[10] && !norm(c[10]).replace(/[^a-z0-9]/g, '').endsWith(norm(c[1]).replace(/[^a-z0-9]/g, '')) ? t('fam') + ' ' + c[10] : ''].filter(Boolean).join(' · '))}</span></div><em>${c[2] ? c[2].toLocaleString(S.lang) : ''}<br>${c[3] ? 'lift ' + c[3] + '°' : t('nolift')}</em></button>`; }).join('') + (m.length ? m.length > 120 ? `<p class="cap">${t('more')} (${m.length})</p>` : '' : `<p>${t('zero')}</p>`); $('list').scrollTop = 0; $('cnt').textContent = m.length.toLocaleString(S.lang) + ' ' + t('n');
  }
  $('pick').onclick = () => { $('q').value = ''; chips(); list(); $('dlg').showModal(); }; $('flt').onclick = e => { const b = e.target.closest('.chip'); if (!b) return; const g = b.parentNode.dataset.g; F[g] = g === 'v' ? +b.dataset.v : b.dataset.v; chips(); list(); }; $('x').onclick = () => $('dlg').close(); $('q').oninput = list; $('dlg').onclick = e => { if (e.target === $('dlg')) $('dlg').close(); };
  $('list').onclick = e => { const b = e.target.closest('button'); if (!b) return; const c = CALIBRES[+b.dataset.i]; S.w = c || null; S.lift = c && c[3] ? c[3] : 52; hist.length = 0; save(); words(); $('dlg').close(); };
  document.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { S.lift = Math.max(30, Math.min(65, S.lift + +b.dataset.l)); hist.length = 0; save(); words(); });
  document.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { S.cal = Math.max(-30, Math.min(30, S.cal + +b.dataset.c)); save(); words(); });
  $('bph').onchange = e => { S.bph = +e.target.value; hist.length = 0; save(); }; $('lang').onclick = () => { S.lang = S.lang === 'el' ? 'en' : 'el'; save(); words(); paint(); };
  $('mic').onclick = () => { if (mode === 'mic') return stop(); if (mode) stop(); startMic(); }; $('demo').onclick = () => { if (mode === 'demo') return stop(); if (mode) stop(); startDemo(Pz.on ? PDEMO[Pz.i] : null); };

  /* ---------- 1.04 · positions test and Timing Report ---------- */
  Object.assign(T.en, { iR: 'Rate · beat ·<br>amplitude', iC: n => `${n}<br>calibres`, iP: 'Positions', iT: 'Report<br>for sale', tag: 'Time your watch. Make a report for its sale.', rhT: 'Timing Report', rhS: 'for selling your watch', g1: 'Measure in positions', g2: 'Create the report', gGo: 'Start the positions test',
    pos: 'Measure in positions', posS: 'One steady reading in each position. The difference between positions shows how evenly the watch runs.', n4: '4 positions', n6: '6 positions', posGo: 'Start the test', posDemo: 'Sample sound',
    DU: 'Dial up', DD: 'Dial down', CU: 'Crown up', CD: 'Crown down', CL: 'Crown left', CR: 'Crown right', of: (i, n) => `${i} of ${n}`,
    place: 'Hold the watch in this position against the microphone and press Listen. The reading is kept as soon as it is steady.', posWait: 'Waiting for a steady reading…', posGot: k => `${T.en[k]}: recorded`,
    skip: 'Skip', end: 'End the test', redo: 'Redo', again: 'New test', res: 'Results', colP: 'Position', colR: 'Rate', colB: 'Beat', colA: 'Ampl.', mean: 'Mean', delta: 'Delta', meanR: 'Mean rate', meanA: 'Mean amplitude', single: 'Single reading', sd: 's/day',
    rep: 'Timing Report', repS: 'An image or an A4 page with the readings, for selling or servicing a watch.', repGo: 'Create the report', repNeed: 'Take a steady reading or a positions test first.', repFrom: n => `From the positions test (${n})`, repOne: 'From the last steady reading',
    fB: 'Brand', fM: 'Model', fC: 'Calibre', fS: 'Serial number', fO: 'Owner or seller', opt: 'optional', fP: 'Photo of the watch', fPS: 'The photo stays on this device.', fPX: 'Remove the photo',
    png: 'Save image', share: 'Share', print: 'Print or save as PDF', measured: 'Measured', liftU: 'Lift angle', bphU: 'Beats per hour', calU: 'Calibration', trace: 'Timing trace',
    disc: 'Measured with a phone microphone by the Poise app. Indicative only; not a professional timegrapher or a watchmaker’s inspection.', sub: '' });
  Object.assign(T.el, { iR: 'Ρυθμός · beat ·<br>amplitude', iC: n => `${n}<br>μηχανισμοί`, iP: 'Μέτρηση<br>σε θέσεις', iT: 'Report<br>για πώληση', tag: 'Μέτρησε το ρολόι σου. Βγάλε αναφορά για την πώλησή του.', rhT: 'Timing Report', rhS: 'για πώληση ρολογιού', g1: 'Μέτρησε σε θέσεις', g2: 'Βγάλε την αναφορά', gGo: 'Έναρξη μέτρησης σε θέσεις',
    pos: 'Μέτρηση σε θέσεις', posS: 'Μία σταθερή μέτρηση σε κάθε θέση. Η διαφορά ανάμεσα στις θέσεις δείχνει πόσο ομοιόμορφα δουλεύει το ρολόι.', n4: '4 θέσεις', n6: '6 θέσεις', posGo: 'Έναρξη', posDemo: 'Ήχος-δείγμα',
    DU: 'Καντράν πάνω', DD: 'Καντράν κάτω', CU: 'Κορώνα πάνω', CD: 'Κορώνα κάτω', CL: 'Κορώνα αριστερά', CR: 'Κορώνα δεξιά', of: (i, n) => `${i} από ${n}`,
    place: 'Κράτα το ρολόι σε αυτή τη θέση πάνω στο μικρόφωνο και πάτα «Άκουσε». Η μέτρηση κρατιέται μόλις σταθεροποιηθεί.', posWait: 'Περιμένω σταθερή μέτρηση…', posGot: k => `${T.el[k]}: καταγράφηκε`,
    skip: 'Παράλειψη', end: 'Τέλος μέτρησης', redo: 'Ξανά', again: 'Νέα μέτρηση', res: 'Αποτελέσματα', colP: 'Θέση', colR: 'Ρυθμός', colB: 'Beat', colA: 'Ampl.', mean: 'Μέσος όρος', delta: 'Διαφορά', meanR: 'Μέσος ρυθμός', meanA: 'Μέσο amplitude', single: 'Μία μέτρηση', sd: 'δ./μέρα',
    rep: 'Timing Report', repS: 'Εικόνα ή σελίδα A4 με τις μετρήσεις, για πώληση ή σέρβις ρολογιού.', repGo: 'Δημιουργία αναφοράς', repNeed: 'Κάνε πρώτα μια σταθερή μέτρηση ή μέτρηση σε θέσεις.', repFrom: n => `Από τη μέτρηση σε θέσεις (${n})`, repOne: 'Από την τελευταία σταθερή μέτρηση',
    fB: 'Μάρκα', fM: 'Μοντέλο', fC: 'Μηχανισμός', fS: 'Αριθμός σειράς', fO: 'Ιδιοκτήτης ή πωλητής', opt: 'προαιρετικό', fP: 'Φωτογραφία του ρολογιού', fPS: 'Η φωτογραφία μένει σε αυτή τη συσκευή.', fPX: 'Αφαίρεση φωτογραφίας',
    png: 'Αποθήκευση εικόνας', share: 'Κοινοποίηση', print: 'Εκτύπωση ή αποθήκευση PDF', measured: 'Μέτρηση', liftU: 'Lift angle', bphU: 'Χτύποι ανά ώρα', calU: 'Βαθμονόμηση', trace: 'Ίχνος χρονισμού',
    disc: 'Μέτρηση με το μικρόφωνο κινητού μέσω της εφαρμογής Poise. Ενδεικτική· δεν αντικαθιστά επαγγελματικό timegrapher ή έλεγχο ωρολογοποιού.', sub: 'Αναφορά χρονισμού' });

  /* 1.08 · the report seal: a gold rosette with an engraved minute track and a balance wheel, on bordeaux ribbons; with doc=1 it sits on a parchment sheet */
  function sealSVG(u, doc, big) {
    const N = 28, P = (a, r) => pt(a, r, 0, 0), ID = s => s + u;
    let sc = ''; for (let i = 0; i < N; i++) { const a0 = i / N * TAU, a1 = (i + .5) / N * TAU, a2 = (i + 1) / N * TAU; sc += (i ? '' : `M${P(a0, 27.4)}`) + `Q${P(a1, 32.2)} ${P(a2, 27.4)}`; }
    let tk = ''; for (let i = 0; i < 60; i++) { const a = i / 60 * TAU; tk += `M${P(a, i % 5 ? 23.2 : 22.2)}L${P(a, 25)}`; }
    let gu = ''; for (let i = 0; i < 6; i++) gu += `<circle r="${(3 + i * 2.6).toFixed(1)}"/>`;
    const txt = big ? `<path id="${ID('tp')}" d="M0 -21.2A21.2 21.2 0 1 1 -.01 -21.2" fill="none"/><text font-family="Georgia,'EB Garamond',serif" font-size="4.3" letter-spacing=".62" fill="#4a300b" font-weight="700"><textPath href="#${ID('tp')}">POISE · TIMING REPORT · POISE · TIMING REPORT ·</textPath></text>` : `<path d="${tk}" stroke="#4a300b" stroke-width=".55" opacity=".85"/>`;
    const ros = `<g filter="url(#${ID('d')})"><path d="M-3 6L-17.5 45.5L-11.2 40.6L-5.4 47.5L9.5 11Z" fill="url(#${ID('rb')})"/><path d="M3 6L17.5 45.5L11.2 40.6L5.4 47.5L-9.5 11Z" fill="url(#${ID('rb')})"/><path d="M-3 6L-17.5 45.5L-15.6 44L-1.6 8Z M3 6L17.5 45.5L15.6 44L1.6 8Z" fill="#ff9aa6" opacity=".28"/>` +
      `<path d="${sc}Z" fill="url(#${ID('g')})" stroke="#5e3e10" stroke-width=".6"/><circle r="26.2" fill="none" stroke="#fff3c6" stroke-width=".6" opacity=".7"/><circle r="25.3" fill="url(#${ID('g2')})" stroke="#4a300b" stroke-width=".7"/>` + txt +
      `<circle r="18.6" fill="url(#${ID('g3')})" stroke="#4a300b" stroke-width=".7"/><circle r="18.1" fill="none" stroke="#fff4cc" stroke-width=".5" opacity=".6"/><g fill="none" stroke="#6b4a16" stroke-width=".3" opacity=".45">${gu}</g>` +
      /* balance wheel with three arms, rim screws and a ruby */
      `<g stroke="#4a300b" fill="none"><circle r="11" stroke-width="2.2"/><circle r="11" stroke="#fff0bd" stroke-width=".6" opacity=".7" transform="translate(-.4 -.5)"/><path d="M0 0L0 -10M0 0L8.66 5M0 0L-8.66 5" stroke-width="1.6"/><path d="M0 -2.2a2.2 2.2 0 1 1 -2.2 2.2a3.6 3.6 0 0 1 3.6 -3.6a5 5 0 0 1 5 5" stroke-width=".55"/></g>` +
      Array.from({ length: 12 }, (_, i) => { const [x, y] = P(i / 12 * TAU + .26, 12.6).split(' '); return `<circle cx="${x}" cy="${y}" r=".9" fill="#5e3e10"/>`; }).join('') +
      `<circle r="2.5" fill="#8e1f2a" stroke="#4a300b" stroke-width=".5"/><circle cx="-.7" cy="-.8" r=".7" fill="#fff" opacity=".85"/><ellipse cx="-8" cy="-13" rx="13" ry="7" fill="#fff" opacity=".16" transform="rotate(-28)"/></g>`;
    const defs = `<defs><radialGradient id="${ID('g')}" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="#fff5cf"/><stop offset=".3" stop-color="#ebc46e"/><stop offset=".66" stop-color="#b07e2e"/><stop offset="1" stop-color="#5e3e10"/></radialGradient>` +
      `<linearGradient id="${ID('g2')}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7dc98"/><stop offset=".5" stop-color="#c99a45"/><stop offset="1" stop-color="#8a6222"/></linearGradient>` +
      `<radialGradient id="${ID('g3')}" cx=".4" cy=".32" r=".8"><stop offset="0" stop-color="#fff3c8"/><stop offset=".55" stop-color="#dcb264"/><stop offset="1" stop-color="#9a6d27"/></radialGradient>` +
      `<linearGradient id="${ID('rb')}" x1="0" x2="1"><stop offset="0" stop-color="#5a0f18"/><stop offset=".45" stop-color="#a3293a"/><stop offset="1" stop-color="#4a0b13"/></linearGradient>` +
      `<linearGradient id="${ID('p')}" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset=".7" stop-color="#efe4c9"/><stop offset="1" stop-color="#d8c79f"/></linearGradient>` +
      `<filter id="${ID('d')}" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx=".8" dy="1.6" stdDeviation="1.1" flood-opacity=".55"/></filter></defs>`;
    if (!doc) return `<svg viewBox="-34 -34 68 84" width="100%" height="100%" aria-hidden="true">${defs}${ros}</svg>`;
    /* parchment sheet with a folded corner, a printed frame, a small dial and text lines */
    const lines = [[18, 30], [23.5, 34], [29, 26], [34.5, 30], [40, 16]].map(([y, w]) => `<path d="M9 ${y}H${9 + w * .62}" stroke="#8a7453" stroke-width="1.5" stroke-linecap="round" opacity=".75"/>`).join('');
    return `<svg viewBox="0 0 64 64" aria-hidden="true">${defs}<g filter="url(#${ID('d')})"><path d="M4 3H35L45 13V55H4Z" fill="url(#${ID('p')})" stroke="#9a7a3c" stroke-width=".9"/><path d="M35 3V13H45" fill="#d9c9a2" stroke="#9a7a3c" stroke-width=".9" stroke-linejoin="round"/></g>` +
      `<path d="M7 6H33.6L42 14.4V52H7Z" fill="none" stroke="#b18c43" stroke-width=".55"/><path d="M9 11.5H27" stroke="#6b4a16" stroke-width="2.3" stroke-linecap="round"/>${lines}` +
      `<g transform="translate(45.5 38.5) scale(.52)">${ros}</g></svg>`;
  }
  $('repIco').innerHTML = sealSVG('a', 1); $('repIco2').innerHTML = sealSVG('b', 1);
  const SEAL = sealSVG('c', 0, 1), sealImg = new Image(), sealOK = new Promise(r => { sealImg.onload = sealImg.onerror = r; }); sealImg.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(SEAL.replace('width="100%" height="100%"', 'xmlns="http://www.w3.org/2000/svg" width="340" height="420"'));
  const POS = ['DU', 'DD', 'CU', 'CD', 'CL', 'CR'], FOOT = 'Poise · by Lambros Kazan · teiresias777.github.io/poise';
  /* sample sound per position, so the demo shows a believable spread */
  const PDEMO = [{ rate: 4.6, beat: .3, amp: 284 }, { rate: 3.1, beat: .3, amp: 279, seed: 11 }, { rate: -1.8, beat: .5, amp: 258, seed: 13 }, { rate: .9, beat: .4, amp: 262, seed: 17 }, { rate: -3.2, beat: .6, amp: 255, seed: 19 }, { rate: 2.2, beat: .4, amp: 260, seed: 23 }];
  const ld = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, sv = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  let Pz = ld('poise-pos'); if (!Pz || !Array.isArray(Pz.res)) Pz = { on: false, n: 4, i: 0, res: [] }; Pz.k = 0;
  let lastGood = ld('poise-last'), photo = null, photoURL = '', paper = new Image(); paper.src = 'paper.jpg';
  const savePz = () => sv('poise-pos', Object.assign({}, Pz, { k: 0 }));
  const snap = r => ({ r: +r.rate.toFixed(2), b: +r.beat.toFixed(2), a: r.amp ? Math.round(r.amp) : null, e: +r.err.toFixed(2), bph: r.bph, lift: S.lift, cal: S.cal, w: S.w ? S.w[0] + ' ' + S.w[1] : '', t: Date.now(), pts: (r.pts || []).map(p => [+p.t.toFixed(2), +p.y.toFixed(3), p.odd ? 1 : 0]) });
  let lastSave = 0;
  function steady(ok) {
    if (!ok || !R) { Pz.k = 0; return; }
    lastGood = snap(R); if (Date.now() - lastSave > 3000) { sv('poise-last', lastGood); lastSave = Date.now(); }
    if (Pz.on && Pz.i >= 0 && mode && ++Pz.k >= 3) capture();
  }
  function capture() {
    const k = POS[Pz.i]; Pz.res[Pz.i] = lastGood; sv('poise-last', lastGood); Pz.k = 0;
    let j = -1; for (let s = 1; s <= Pz.n; s++) { const x = (Pz.i + s) % Pz.n; if (!Pz.res[x]) { j = x; break; } }
    Pz.i = j; if (j < 0) Pz.t = Date.now(); savePz(); try { navigator.vibrate && navigator.vibrate(60); } catch (e) { } stop(); status('posGot', k); words2();
  }
  const got = () => Pz.res.slice(0, Pz.n).map((x, i) => x ? Object.assign({ k: POS[i] }, x) : null).filter(Boolean);
  function stats(rows) {
    if (!rows.length) return null; const r = rows.map(x => x.r), a = rows.map(x => x.a).filter(v => v), avg = v => v.reduce((s, x) => s + x, 0) / v.length;
    return { mean: avg(r), delta: Math.max(...r) - Math.min(...r), mb: avg(rows.map(x => x.b)), ma: a.length ? avg(a) : null, n: rows.length };
  }
  const f1 = v => num(v, 1) || '0.0', fD = v => Math.abs(v).toFixed(1), fA = v => v ? Math.round(v) + '°' : '—';
  const up = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().normalize('NFC'), cut = (g, s, w) => { if (g.measureText(s).width <= w) return s; while (s.length > 1 && g.measureText(s + '…').width > w) s = s.slice(0, -1); return s + '…'; };

  /* position pictures: the watch seen from above, crown where it points, ground line for the upright positions */
  function posIcon(k, sz) {
    const a = { DU: 90, DD: 270, CU: 0, CD: 180, CL: 270, CR: 90 }[k] * Math.PI / 180, [cx, cy] = pt(a, 14).split(' '), up = k[0] === 'C';
    let h = `<svg viewBox="-20 -20 40 40" width="${sz}" height="${sz}" aria-hidden="true"><circle r="12" fill="#fbf6ea" stroke="#221b12" stroke-width="1.6"/><rect x="-2" y="-2.6" width="4" height="5.2" rx="1" fill="#221b12" transform="translate(${cx} ${cy}) rotate(${a * 57.2958})"/>`;
    h += k === 'DD' ? '<circle r="7.5" fill="none" stroke="#221b12" stroke-width="1"/><circle r="3" fill="none" stroke="#221b12" stroke-width="1"/>' : '<path d="M0 0V-8M0 0L5 3" stroke="#221b12" stroke-width="1.6" stroke-linecap="round"/><circle r="1.4" fill="#c95f3e"/>';
    if (up) h += '<path d="M-15 18.5H15" stroke="#c95f3e" stroke-width="1.8" stroke-linecap="round"/>'; return h + '</svg>';
  }
  /* 1.06 · each feature is a real miniature subdial: enamel, printed track, numerals, blued or gold hand on a jewelled cap */
  function mini(k) {
    const P = (a, r) => pt(a * Math.PI / 180, r), L = (a, r1, r2, w, c = '#2a2115') => `<path d="M${P(a, r1)}L${P(a, r2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="butt"/>`,
      T = (a, r, s, fs = 9, w = 500, ls = 0) => { const [x, y] = P(a, r).split(' '); return `<text x="${x}" y="${(+y + fs * .35).toFixed(2)}" font-size="${fs}" font-weight="${w}" letter-spacing="${ls}">${s}</text>`; },
      arc = (a1, a2, r, w, c, o = 1) => `<path d="M${P(a1, r)}A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${P(a2, r)}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}"/>`,
      id = s => s + k;
    let h = `<defs><linearGradient id="${id('b')}" x1="0" x2="1"><stop offset="0" stop-color="#4a68c2"/><stop offset=".5" stop-color="#2a3f8c"/><stop offset="1" stop-color="#101a45"/></linearGradient>` +
      `<radialGradient id="${id('c')}" cx=".34" cy=".3"><stop offset="0" stop-color="#fff6d8"/><stop offset=".45" stop-color="#d7aa58"/><stop offset="1" stop-color="#5e3f12"/></radialGradient>` +
      `<radialGradient id="${id('r')}" cx=".5" cy=".5" r=".5"><stop offset=".86" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient>` +
      `<filter id="${id('s')}" x="-60%" y="-60%" width="220%" height="220%"><feDropShadow dx="1.6" dy="2.4" stdDeviation="1.2" flood-opacity=".45"/></filter></defs>`;
    /* recessed azurage (concentric guilloché) and the printed railway track */
    h += '<g fill="none" stroke="#7a6237" stroke-width=".28" opacity=".22">' + Array.from({ length: 13 }, (_, i) => `<circle r="${(5 + i * 2.6).toFixed(1)}"/>`).join('') + '</g>';
    h += `<circle r="38.2" fill="none" stroke="#2a2115" stroke-width=".45"/><circle r="44.6" fill="none" stroke="#2a2115" stroke-width=".55"/><circle r="47.5" fill="url(#${id('r')})"/>`;
    const blued = (Lh, tail, w) => `<path d="M0 ${-Lh}L${w} ${-Lh * .2}L${w * .7} ${tail}H${-w * .7}L${-w} ${-Lh * .2}Z" fill="url(#${id('b')})"/><path d="M0 ${-Lh}L0 ${tail}H${-w * .7}L${-w} ${-Lh * .2}Z" fill="#fff" opacity=".2"/>`,
      cap = (r = 4.6) => `<circle r="${r}" fill="url(#${id('c')})" stroke="#4a3310" stroke-width=".4"/><circle r="${r * .42}" fill="#8e1f2a"/><circle cx="${-r * .16}" cy="${-r * .16}" r="${r * .16}" fill="#fff" opacity=".8"/>`;
    let hand = '', piv = '';
    if (k === 'R') { /* rate gauge −30…+30 s/d, green zone, hand breathing near 0 */
      const A = v => v / 30 * 132;
      h += arc(A(-4), A(6), 41.4, 5.6, '#3f8f5a', .8);
      for (let v = -30; v <= 30; v++) h += L(A(v), v % 10 ? v % 5 ? 41.6 : 40.2 : 37.4, 44.6, v % 10 ? v % 5 ? .45 : .8 : 1.5);
      h += T(A(-30), 29, '−30', 9) + T(0, 29.5, '0', 10.5) + T(A(30), 29, '+30', 9) + T(A(-15), 31, '15', 6.6, 400) + T(A(15), 31, '15', 6.6, 400);
      h += '<text y="12.5" font-size="5.8" letter-spacing="1.3" font-weight="500">RATE</text><text y="20.5" font-size="5.4" letter-spacing=".6">s/d</text>';
      hand = blued(40, 9, 2.4);
    } else if (k === 'C') { /* small seconds 0–60 with a hand ticking 6× a second, like a 21,600 bph balance */
      for (let i = 0; i < 60; i++) h += L(i * 6, i % 5 ? 41.8 : 39.4, 44.6, i % 15 ? i % 5 ? .5 : 1.1 : 1.8);
      for (let i = 0; i < 300; i++) if (i % 5) h += L(i * 1.2, 43.4, 44.6, .22);
      h += T(0, 30.6, '60', 9.6) + T(90, 30.6, '15', 9.6) + T(180, 30.6, '30', 9.6) + T(270, 30.6, '45', 9.6);
      h += `<text y="-12" font-size="6.2" letter-spacing=".8" font-weight="600">${CALIBRES.length}</text><text y="15.5" font-size="4.9" letter-spacing="1.1">CALIBRES</text>`;
      hand = `<path d="M-.75 14L-.5 -41L0 -44L.5 -41L.75 14Z" fill="#b9873a"/><path d="M0 -44L0 14L-.75 14L-.5 -41Z" fill="#fff3c8" opacity=".5"/><circle cy="10.5" r="3" fill="none" stroke="#b9873a" stroke-width="1.5"/>`;
    } else if (k === 'P') { /* positions: DU · CU · DD · CD, hand steps between them */
      for (let i = 0; i < 48; i++) h += L(i * 7.5, i % 12 ? i % 3 ? 42.2 : 40.6 : 44.6, 44.6, i % 3 ? .45 : .9);
      for (const a of [0, 90, 180, 270]) h += `<path d="M${P(a - 5, 44.2)}L${P(a, 36.4)}L${P(a + 5, 44.2)}Z" fill="#8a6524" stroke="#4a3310" stroke-width=".35"/>`;
      h += T(0, 27.6, 'DU', 9.2, 600, .3) + T(90, 26.2, 'CU', 9.2, 600, .3) + T(180, 27.6, 'DD', 9.2, 600, .3) + T(270, 26.2, 'CD', 9.2, 600, .3);
      hand = blued(34, 8, 2.6);
    } else { /* Timing Report: a power-reserve style fan scale from 0 up to the report mark, hand pivoted low */
      const Q = (a, r) => { const [x, y] = P(a, r).split(' '); return [x, (+y + 12).toFixed(2)]; }, Lq = (a, r1, r2, w) => `<path d="M${Q(a, r1).join(' ')}L${Q(a, r2).join(' ')}" stroke="#2a2115" stroke-width="${w}"/>`,
        Tq = (a, r, s, fs, wt = 500) => { const [x, y] = Q(a, r); return `<text x="${x}" y="${(+y + fs * .35).toFixed(2)}" font-size="${fs}" font-weight="${wt}">${s}</text>`; };
      h += `<path d="M${Q(-58, 36).join(' ')}A36 36 0 0 1 ${Q(58, 36).join(' ')}" fill="none" stroke="#2a2115" stroke-width=".55"/><path d="M${Q(34, 33.6).join(' ')}A33.6 33.6 0 0 1 ${Q(58, 33.6).join(' ')}" fill="none" stroke="#c95f3e" stroke-width="3.6" opacity=".85"/>`;
      for (let i = 0; i <= 29; i++) { const a = -58 + i * 4; h += Lq(a, i % 7.25 < .01 || i % 29 === 0 ? 36 : 36, i % 29 === 0 || i === 14 ? 43.4 : i % 2 ? 38.4 : 40.2, i % 29 === 0 || i === 14 ? 1.4 : i % 2 ? .45 : .8); }
      h += Tq(-58, 27.5, '0', 8.6) + Tq(0, 27, '½', 9) + Tq(58, 26, '★', 8.6);
      h += '<text y="26.5" font-size="6.2" letter-spacing="1.3" font-weight="500">REPORT</text><text y="34" font-size="4.6" letter-spacing=".9">TIMING</text>';
      piv = ' transform="translate(0 12)"';
      hand = blued(38, 7, 2.4);
    }
    h += `<g${piv}><g filter="url(#${id('s')})"><g class="hd hd${k}">${hand}</g></g>${cap(k === 'C' ? 3.6 : 4.6)}</g>`;
    return `<svg class="md" viewBox="-50 -50 100 100" aria-hidden="true">${h}</svg>`;
  }
  /* 1.07 · the four features are satellites in the four corners of the big watch: Rate top-left, calibres top-right, Positions bottom-left, Report bottom-right.
     Geometry from face.webp: case centred, radius 0.441 of the dial width; crown and pushers sit at 2–4 o'clock, clear of the corner dials. */
  const SAT = [['R', -1, -1], ['C', 1, -1], ['P', -1, 1], ['T', 1, 1]];
  if ('intro' in S) { delete S.intro; save(); } /* the ✕ of 1.04 is gone */
  function words2() {
    $('intro').innerHTML = SAT.map(([k, sx, sy]) => { const lab = k === 'C' ? t('iC')(CALIBRES.length) : t('i' + k), tag = k === 'R' ? `a href="help.html#${S.lang}"` : `button type="button" data-go="${k === 'C' ? 'pick' : k === 'P' ? 'posP' : 'rep'}"`;
      return `<${tag} class="sat ${sx < 0 ? 'l' : 'r'}" data-sx="${sx}" data-sy="${sy}" aria-label="${lab.replace(/<br>/g, ' ')}"><i>${mini(k)}</i><span aria-hidden="true">${lab}</span></${tag.split(' ')[0]}>`; }).join('');
    place();
    renderPos(); renderRep();
  }
  /* size and place the corner dials for the current width; labels sit beside each dial, towards 12 or 6 o'clock, always clear of the case */
  function place() {
    const nav = $('intro'), box = nav.parentNode, w = box.clientWidth; if (!w) return;
    const d = Math.round(Math.max(76, Math.min(130, .483 * w - 88))), R = .441 * w, X = w / 2 - d / 2 + 2, Y = Math.sqrt(Math.max(0, (R + d / 2 + 7) ** 2 - X * X)), lw = Math.floor(X - d / 2 - 9);
    nav.style.setProperty('--d', d + 'px'); nav.style.setProperty('--lw', lw + 'px');
    const sats = [...nav.children], L = sats.map(el => { const h = el.lastChild.offsetHeight, sy = +el.dataset.sy; return sy < 0 ? Math.min(-Y + h / 2, -R - 5) - h : Math.max(Y - h / 2, R + 5); });
    const up = Math.max(Y + d / 2, ...L.map((v, i) => sats[i].dataset.sy < 0 ? -v : 0)) - w / 2, dn = Math.max(Y + d / 2, ...L.map((v, i) => sats[i].dataset.sy > 0 ? v + sats[i].lastChild.offsetHeight : 0)) - w / 2;
    const pt = Math.ceil(Math.max(0, up) + 10), c = pt + w / 2; box.style.padding = `${pt}px 0 ${Math.ceil(Math.max(0, dn) + 10)}px`;
    sats.forEach((el, i) => { const sx = +el.dataset.sx, sy = +el.dataset.sy, x = w / 2 + sx * X - d / 2, y = c + sy * Y - d / 2; el.style.left = x.toFixed(1) + 'px'; el.style.top = y.toFixed(1) + 'px'; el.lastChild.style.top = (c + L[i] - y).toFixed(1) + 'px'; });
  }
  new ResizeObserver(() => place()).observe($('intro').parentNode); if (document.fonts) document.fonts.ready.then(place);
  $('intro').onclick = e => { const b = e.target.closest('[data-go]'); if (!b) return; if (b.dataset.go === 'pick') return $('pick').click(); if (b.dataset.go === 'rep') return openRep(); $(b.dataset.go).scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }); };
  function table(rows, st, redo) {
    const all = redo ? POS.slice(0, Pz.n).map((k, i) => Pz.res[i] ? Object.assign({ k }, Pz.res[i]) : { k, none: 1 }) : rows;
    return `<table class="tb"><thead><tr><th>${t('colP')}</th><th>${t('colR')}<small>${t('sd')}</small></th><th>${t('colB')}<small>ms</small></th><th>${t('colA')}</th>${redo ? '<th></th>' : ''}</tr></thead><tbody>` +
      all.map((x, i) => `<tr><td>${redo ? posIcon(x.k, 22) : ''}${t(x.k) || t('single')}</td>${x.none ? '<td>—</td><td>—</td><td>—</td>' : `<td>${f1(x.r)}</td><td>${x.b.toFixed(1)}</td><td>${fA(x.a)}</td>`}${redo ? `<td><button type="button" class="rd" data-redo="${i}" aria-label="${t('redo')} ${t(x.k)}">↻</button></td>` : ''}</tr>`).join('') +
      (st && st.n > 1 ? `</tbody><tfoot><tr><td>${t('mean')}</td><td>${f1(st.mean)}</td><td>${st.mb.toFixed(1)}</td><td>${fA(st.ma)}</td>${redo ? '<td></td>' : ''}</tr><tr><td>${t('delta')}</td><td>${fD(st.delta)}</td><td></td><td></td>${redo ? '<td></td>' : ''}</tr></tfoot></table>` : '</tbody></table>');
  }
  function renderPos() {
    const B = $('posB'), rows = got(), st = stats(rows);
    if (!Pz.on) { B.innerHTML = `<p class="cap" style="margin-top:0">${t('posS')}</p><div class="chips" role="group" style="margin:10px 0 4px"><button type="button" class="chip${Pz.n === 4 ? ' on' : ''}" data-n="4">${t('n4')}</button><button type="button" class="chip${Pz.n === 6 ? ' on' : ''}" data-n="6">${t('n6')}</button></div><div class="row"><button type="button" class="btn" id="posGo">${t('posGo')}</button></div>`; return; }
    const dots = `<div class="ps">${POS.slice(0, Pz.n).map((k, i) => `<button type="button" class="r${i === Pz.i ? ' cur' : ''}${Pz.res[i] ? ' done' : ''}" data-j="${i}" aria-label="${t(k)}">${posIcon(k, 34)}</button>`).join('')}</div>`;
    if (Pz.i >= 0) {
      const k = POS[Pz.i];
      B.innerHTML = dots + `<div class="step"><div class="big">${posIcon(k, 64)}</div><div><small>${t('of')(Pz.i + 1, Pz.n)}</small><b>${t(k)}</b></div></div><p class="cap">${mode ? t('posWait') : t('place')}</p>` +
        `<div class="row"><button type="button" class="btn" id="posL">${t(mode === 'mic' ? 'stop' : 'start')}</button><button type="button" class="btn alt" id="posD">${t(mode === 'demo' ? 'demoOff' : 'posDemo')}</button></div><div class="row" style="margin-top:6px"><button type="button" class="txt" id="posSk">${t('skip')}</button><button type="button" class="txt" id="posEnd">${t('end')}</button></div>` + (rows.length ? table(rows, st, true) : '');
    } else B.innerHTML = dots + `<h2 style="font-size:19px;margin:12px 0 4px">${t('res')}</h2>` + table(rows, st, true) + `<div class="row"><button type="button" class="btn alt" id="posNew">${t('again')}</button></div>`;
  }
  $('posB').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.n) { Pz.n = +b.dataset.n; savePz(); return renderPos(); }
    if (b.id === 'posGo' || b.id === 'posNew') { if (mode) stop(); Pz = { on: true, n: Pz.n || 4, i: 0, res: [], k: 0 }; savePz(); status('idle'); return words2(); }
    if (b.id === 'posL') return $('mic').click();
    if (b.id === 'posD') return $('demo').click();
    if (b.dataset.j != null || b.dataset.redo != null) { if (mode) stop(); Pz.i = +(b.dataset.j ?? b.dataset.redo); if (b.dataset.redo != null) Pz.res[Pz.i] = null; Pz.t = 0; savePz(); words2(); return $('posP').scrollIntoView({ block: 'start' }); }
    if (b.id === 'posSk') { if (mode) stop(); let j = -1; for (let s = 1; s < Pz.n; s++) { const x = (Pz.i + s) % Pz.n; if (!Pz.res[x]) { j = x; break; } } if (j < 0 && !got().length) j = Pz.i; Pz.i = j; if (j < 0) Pz.t = Date.now(); savePz(); return words2(); }
    if (b.id === 'posEnd') { if (mode) stop(); if (got().length) { Pz.i = -1; Pz.t = Pz.t || Date.now(); } else Pz.on = false; savePz(); return words2(); }
  };

  /* ---------- the report ---------- */
  function repData() {
    const rows = got(); if (rows.length) { const f = rows[0]; return { rows, st: stats(rows), pos: 1, t: Pz.t || rows[rows.length - 1].t, lift: f.lift, bph: f.bph, cal: f.cal, w: f.w, pts: f.pts, ptsK: f.k }; }
    if (lastGood) return { rows: [Object.assign({ k: '' }, lastGood)], st: null, pos: 0, t: lastGood.t, lift: lastGood.lift, bph: lastGood.bph, cal: lastGood.cal, w: lastGood.w, pts: lastGood.pts, ptsK: '' };
    return null;
  }
  function renderRep() { const D = repData(); $('repG').innerHTML = D ? '' : `<ol class="gd"><li><i>1</i>${t('g1')}</li><li><i>2</i>${t('g2')}</li></ol><div class="row" style="margin:0 0 14px"><button type="button" class="btn" id="repGP">${t('gGo')}</button></div>`; $('repS').hidden = $('repGo').hidden = !D; $('repS').textContent = t('repS') + ' ' + (D ? (D.pos ? t('repFrom')(D.rows.length) : t('repOne')) + '.' : t('repNeed')); $('repGo').textContent = t('repGo'); $('repGo').disabled = !D; }
  let RF = Object.assign({ b: '', m: '', c: '', s: '', o: '' }, ld('poise-rep') || {});
  const FIELDS = [['b', 'fB', 0], ['m', 'fM', 0], ['c', 'fC', 0], ['s', 'fS', 1], ['o', 'fO', 1]];
  function repForm() {
    const D = repData(); if (!RF.c || RF.cAuto) { RF.c = D && D.w || (S.w ? S.w[0] + ' ' + S.w[1] : RF.c); RF.cAuto = 1; }
    $('repF').innerHTML = FIELDS.map(([k, l, o]) => `<label class="fld"><span>${t(l)}${o ? ' <small>· ' + t('opt') + '</small>' : ''}</span><input data-f="${k}" value="${esc(RF[k] || '')}" autocomplete="off" maxlength="60"></label>`).join('') +
      `<label class="fld"><span>${t('fP')} <small>· ${t('opt')}</small></span><input type="file" id="repPh" accept="image/*"><small>${t('fPS')}</small></label>${photo ? `<button type="button" class="txt" id="repPX">${t('fPX')}</button>` : ''}`;
    $('repT').textContent = t('rep'); $('repPng').textContent = t('png'); $('repSh').textContent = t('share'); $('repPr').textContent = t('print');
  }
  let rt = 0;
  $('repF').oninput = e => { const k = e.target.dataset.f; if (!k) return; RF[k] = e.target.value; if (k === 'c') RF.cAuto = 0; sv('poise-rep', RF); clearTimeout(rt); rt = setTimeout(preview, 250); };
  $('repF').onchange = e => { if (e.target.id !== 'repPh' || !e.target.files[0]) return; const u = URL.createObjectURL(e.target.files[0]), im = new Image(); im.onload = () => { const s = Math.min(1, 1400 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * s); c.height = Math.round(im.naturalHeight * s); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); photo = c; photoURL = c.toDataURL('image/jpeg', .9); repForm(); preview(); }; im.onerror = () => URL.revokeObjectURL(u); im.src = u; };
  $('repF').onclick = e => { if (e.target.id === 'repPX') { photo = null; photoURL = ''; repForm(); preview(); } };
  const fmtDate = ms => new Date(ms).toLocaleString(S.lang === 'el' ? 'el-GR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  const facts = D => [...FIELDS.filter(([k]) => RF[k] && RF[k].trim()).map(([k, l]) => [t(l), RF[k].trim()]), [t('bphU'), D.bph ? D.bph.toLocaleString(S.lang) : '—'], [t('liftU'), D.lift + '°'], ...(D.cal ? [[t('calU'), f1(D.cal) + ' ' + t('sd')]] : [])];
  const meds = D => D.st && D.st.n > 1 ? [[t('meanR'), f1(D.st.mean), t('sd')], [t('delta'), fD(D.st.delta), t('sd')], [t('meanA'), D.st.ma ? Math.round(D.st.ma) + '°' : '—', '']] : [[t('rate'), f1(D.rows[0].r), t('sd')], [t('beat'), D.rows[0].b.toFixed(1), 'ms'], [t('amp'), fA(D.rows[0].a), '']];
  function drawTrace(g, x, y, w, h, P, light) {
    g.save(); g.beginPath(); rr(g, x, y, w, h, 14); g.clip();
    if (paper.complete && paper.naturalWidth) g.drawImage(paper, x, y, w, h); else { g.fillStyle = '#efe6d0'; g.fillRect(x, y, w, h); } if (light) { g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x, y, w, h); }
    const span = P && P.length ? Math.max(10, Math.ceil(Math.max(...P.map(p => p[0])) / 5) * 5) : 30, l = x + 64, b = 40, H = h - b, mid = P && P.length ? med(P.map(p => p[1])) : 0; let m = 4; if (P && P.length) { const sp = Math.max(...P.map(p => Math.abs(p[1] - mid))); while (m < sp * 1.1) m *= 2; }
    g.font = `22px "EB Garamond",Georgia,serif`; g.fillStyle = '#4b3b25'; g.textAlign = 'right'; g.lineWidth = 1.5;
    for (let i = -2; i <= 2; i++) { const yy = y + H / 2 - i * H / 4.6; g.strokeStyle = i ? 'rgba(90,65,30,.22)' : 'rgba(90,65,30,.55)'; g.beginPath(); g.moveTo(l, yy); g.lineTo(x + w, yy); g.stroke(); g.fillText((i > 0 ? '+' : i < 0 ? '−' : '') + Math.abs(i * m / 2), l - 8, yy + 7); }
    g.textAlign = 'center'; const st = span > 20 ? 10 : 5; for (let s = 0; s <= span; s += st) g.fillText(s ? s + ' s' : 'ms', l + 14 + s / span * (x + w - l - 40), y + h - 10);
    if (P) for (const p of P) { g.fillStyle = p[2] ? '#b8482a' : '#1f3a86'; g.beginPath(); g.arc(l + 14 + p[0] / span * (x + w - l - 40), y + H / 2 - (p[1] - mid) / m * 2 * H / 4.6, 3.6, 0, TAU); g.fill(); }
    g.restore();
  }
  function rr(g, x, y, w, h, r) { g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function wrap(g, s, x, y, w, lh) { const words = s.split(' '); let line = ''; for (const wd of words) { const tl = line ? line + ' ' + wd : wd; if (g.measureText(tl).width > w && line) { g.fillText(line, x, y); y += lh; line = wd; } else line = tl; } if (line) g.fillText(line, x, y); return y + lh; }
  function repCanvas() {
    const D = repData(); if (!D) return null;
    const W = 1240, X = 110, CW = W - 2 * X, FH = '"EB Garamond",Georgia,serif', FB = 'Inter,system-ui,sans-serif', gold = '#e0bd73', ink = '#f4ecdd', mut = '#cbb896';
    const c = document.createElement('canvas'); c.width = W; c.height = 2600; const g = c.getContext('2d'); g.textBaseline = 'alphabetic';
    let y = 160; g.textAlign = 'left'; g.fillStyle = gold; g.font = `500 68px ${FH}`; g.fillText('Poise Timing Report', X, y);
    y += 50; g.fillStyle = mut; g.font = `400 25px ${FB}`; if (t('sub')) { g.fillText(t('sub'), X, y); y += 38; } g.fillText(cut(g, t('measured') + ' ' + fmtDate(D.t), photo ? CW - 440 : CW - 180), X, y);
    { const sw = 150, sh = sw * 84 / 68, sx = photo ? W - X - 240 - 30 - sw : W - X - sw, sy = 58; if (sealImg.complete && sealImg.naturalWidth) g.drawImage(sealImg, sx, sy, sw, sh); }
    if (photo) { const cx = W - X - 110, cy = 190, r = 110, s = Math.max(2 * r / photo.width, 2 * r / photo.height); g.save(); g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.clip(); g.drawImage(photo, cx - photo.width * s / 2, cy - photo.height * s / 2, photo.width * s, photo.height * s); g.restore(); g.strokeStyle = gold; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy, r + 4, 0, TAU); g.stroke(); g.strokeStyle = '#5b431a'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, r + 8, 0, TAU); g.stroke(); }
    y = photo ? 350 : y + 50; g.strokeStyle = 'rgba(224,189,115,.5)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(X, y); g.lineTo(W - X, y); g.stroke(); y += 56;
    const F = facts(D), cw = CW / 3; F.forEach(([l, v], i) => { const cx = X + (i % 3) * cw, cy = y + Math.floor(i / 3) * 92; g.fillStyle = mut; g.font = `500 19px ${FB}`; g.fillText(cut(g, up(l), cw - 20), cx, cy); g.fillStyle = ink; g.font = `500 34px ${FH}`; g.fillText(cut(g, v, cw - 24), cx, cy + 42); });
    y += Math.ceil(F.length / 3) * 92 + 20;
    /* three round medallions, like the dial windows */
    const M = meds(D), r = 122, cy = y + r + 10; M.forEach(([l, v, u], i) => { const cx = W / 2 + (i - 1) * 350, gr = g.createRadialGradient(cx - 30, cy - 40, 10, cx, cy, r); gr.addColorStop(0, '#fffaf0'); gr.addColorStop(.7, '#efe6d2'); gr.addColorStop(1, '#cdbf9e'); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fill(); g.strokeStyle = '#b18c43'; g.lineWidth = 6; g.stroke(); g.strokeStyle = '#5b431a'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, r + 5, 0, TAU); g.stroke();
      g.textAlign = 'center'; g.fillStyle = '#5a4b35'; g.font = `500 21px ${FB}`; g.fillText(cut(g, l, 2 * r - 40), cx, cy - 44); g.fillStyle = '#1d1812'; g.font = `500 70px ${FH}`; g.fillText(v, cx, cy + 22); g.fillStyle = '#5a4b35'; g.font = `400 21px ${FB}`; g.fillText(u, cx, cy + 60); });
    y = cy + r + 80; g.textAlign = 'left';
    /* table */
    const ex = W - X, cols = [X, X + 600, X + 800, ex]; g.font = `500 19px ${FB}`; g.fillStyle = mut; [t('colP'), t('colR') + ' · ' + t('sd'), t('colB') + ' · ms', t('amp')].forEach((s, i) => { g.textAlign = i ? 'right' : 'left'; g.fillText(up(s), cols[i], y); });
    y += 20; const rowsT = D.rows.map(x => [t(x.k) || t('single'), f1(x.r), x.b.toFixed(1), fA(x.a)]); if (D.st && D.st.n > 1) rowsT.push([t('mean'), f1(D.st.mean), D.st.mb.toFixed(1), fA(D.st.ma), 1], [t('delta'), fD(D.st.delta), '', '', 1]);
    rowsT.forEach(row => { g.strokeStyle = row[4] ? 'rgba(224,189,115,.6)' : 'rgba(224,189,115,.22)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(X, y); g.lineTo(ex, y); g.stroke(); y += 46; row.slice(0, 4).forEach((s, i) => { g.textAlign = i ? 'right' : 'left'; g.fillStyle = row[4] ? gold : ink; g.font = `${row[4] ? 600 : 500} 32px ${FH}`; g.fillText(s, cols[i], y); }); y += 16; });
    y += 60; g.textAlign = 'left'; g.fillStyle = mut; g.font = `500 19px ${FB}`; g.fillText(up(t('trace') + (D.ptsK ? ' · ' + t(D.ptsK) : '')), X, y); y += 18;
    drawTrace(g, X, y, CW, 300, D.pts, 0); y += 300 + 64;
    g.fillStyle = mut; g.font = `italic 400 27px ${FH}`; y = wrap(g, t('disc'), X, y, CW, 36) + 24;
    g.strokeStyle = 'rgba(224,189,115,.5)'; g.beginPath(); g.moveTo(X, y - 20); g.lineTo(W - X, y - 20); g.stroke(); g.textAlign = 'center'; g.fillStyle = gold; g.font = `500 25px ${FH}`; g.fillText(FOOT, W / 2, y + 18); y += 18 + 90;
    const H = Math.max(Math.round(W * 1.2), y), o = document.createElement('canvas'); o.width = W; o.height = H; const q = o.getContext('2d');
    const bg = q.createRadialGradient(W * .5, H * .25, 80, W * .5, H * .5, H * .85); bg.addColorStop(0, '#2b170b'); bg.addColorStop(1, '#110803'); q.fillStyle = bg; q.fillRect(0, 0, W, H);
    q.strokeStyle = gold; q.lineWidth = 3; q.beginPath(); rr(q, 40, 40, W - 80, H - 80, 30); q.stroke(); q.globalAlpha = .4; q.lineWidth = 1.2; q.beginPath(); rr(q, 54, 54, W - 108, H - 108, 22); q.stroke(); q.globalAlpha = 1;
    q.drawImage(c, 0, 0, W, Math.min(c.height, H), 0, 0, W, Math.min(c.height, H)); return o;
  }
  let curBlob = null;
  async function preview() { try { await document.fonts.ready; await sealOK; } catch (e) { } const c = repCanvas(); if (!c) return; $('repImg').src = c.toDataURL('image/png'); c.toBlob(b => { curBlob = b; const f = b && new File([b], fname(), { type: 'image/png' }); $('repSh').hidden = !(f && navigator.canShare && navigator.canShare({ files: [f] })); }, 'image/png'); }
  const fname = () => 'Poise-Timing-Report-' + new Date((repData() || {}).t || Date.now()).toISOString().slice(0, 10) + '.png';
  $('repGo').onclick = () => { if (!repData()) return; repForm(); $('rep').showModal(); $('repB').scrollTop = 0; preview(); };
  /* 1.08 · the Timing Report button under the watch: with a reading it opens the report, without one it shows the two steps */
  function openRep() {
    const P = $('repP'); P.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }); P.classList.remove('hi'); void P.offsetWidth; P.classList.add('hi');
    if (repData()) setTimeout(() => $('repGo').click(), calm ? 0 : 450);
  }
  $('repHero').onclick = openRep;
  $('repG').onclick = e => { if (e.target.id !== 'repGP') return; if (mode) stop(); Pz = { on: true, n: Pz.n || 4, i: 0, res: [], k: 0 }; savePz(); status('idle'); words2(); $('posP').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }); };
  $('repX').onclick = () => $('rep').close(); $('rep').onclick = e => { if (e.target === $('rep')) $('rep').close(); };
  $('repPng').onclick = () => { const go = b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = fname(); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }; if (curBlob) go(curBlob); else { const c = repCanvas(); c && c.toBlob(go, 'image/png'); } };
  $('repSh').onclick = () => { if (!curBlob) return; const f = new File([curBlob], fname(), { type: 'image/png' }); navigator.share({ files: [f], title: 'Poise Timing Report' }).catch(() => { }); };
  function buildPrint() {
    const D = repData(); if (!D) return; const tc = document.createElement('canvas'); tc.width = 1600; tc.height = 380; drawTrace(tc.getContext('2d'), 0, 0, 1600, 380, D.pts, 1);
    $('print').innerHTML = `<div class="pr"><header><div><h1>Poise Timing Report</h1><p>${t('sub') ? esc(t('sub')) + '<br>' : ''}${esc(t('measured') + ' ' + fmtDate(D.t))}</p></div><span class="seal">${SEAL}</span>${photoURL ? `<img class="ph" src="${photoURL}" alt="">` : ''}</header>` +
      `<dl>${facts(D).map(([l, v]) => `<div><dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl><div class="md">${meds(D).map(([l, v, u]) => `<div><span>${esc(l)}</span><b>${esc(v)}</b><span>${esc(u)}</span></div>`).join('')}</div>` +
      table(D.rows, D.st, false) + `<h3>${esc(t('trace') + (D.ptsK ? ' · ' + t(D.ptsK) : ''))}</h3><img class="tr" src="${tc.toDataURL('image/png')}" alt=""><p class="ds">${esc(t('disc'))}</p><footer>${FOOT}</footer></div>`;
  }
  $('repPr').onclick = () => { buildPrint(); setTimeout(() => window.print(), 60); };
  window.addEventListener('beforeprint', () => { if (repData()) buildPrint(); });
  window.Poise = Object.assign(window.Poise || {}, { buildPrint });

  new ResizeObserver(tape).observe($('tape')); words(); paint(); window.Poise = Object.assign(window.Poise || {}, { state: () => ({ R, mode, st, pos: Pz, last: lastGood }), report: () => repCanvas() });
})();
