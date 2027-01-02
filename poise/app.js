/* Poise 1.03 · interface. Signal analysis is in dsp.js, calibres in db.js. Sound never leaves the device. */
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
    const w = S.w; $('pN').textContent = w ? w[0] + ' ' + w[1] : t('none'); $('pD').textContent = w ? [w[5] && w[5][0], w[2] && w[2].toLocaleString(S.lang) + ' ' + t('vph'), w[3] ? 'lift ' + w[3] + '°' : t('as52')].filter(Boolean).join(' · ') : t('noneS'); status(...st);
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
  function startDemo() { const fs = 24000, x = Chrono.synth(fs, 70, { bph: 28800, rate: 4.6, beat: .3, amp: 284, lift: S.lift, noise: .006 }); begin('demo', fs); demo = { x, fs, i: 0 }; }
  function pump() { if (!demo) return; const want = Math.min(demo.x.length, Math.floor((performance.now() - t0) / 1000 * demo.fs)); if (want - demo.i >= 1200) { feed(demo.x.subarray(demo.i, want)); demo.i = want; } if (demo.i >= demo.x.length) stop(); }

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
    const ready = r.err < 1 && r.dur > 12; if (S.w && S.w[2] && S.w[2] !== r.bph && !(S.bph)) status('mism', S.w[2]); else status(ready ? 'good' : 'hear', r.bph); paint();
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
  $('mic').onclick = () => { if (mode === 'mic') return stop(); if (mode) stop(); startMic(); }; $('demo').onclick = () => { if (mode === 'demo') return stop(); if (mode) stop(); startDemo(); };
  new ResizeObserver(tape).observe($('tape')); words(); paint(); window.Poise = { state: () => ({ R, mode, st }) };
})();
