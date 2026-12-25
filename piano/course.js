/* Piano 0→100 · shared course engine · © Lambros Kazan · v1.07 build 20261225.2354 */
"use strict";
(function(){
const SAMP_BASE=(()=>{try{return new URL('samples/',(document.currentScript&&document.currentScript.src)||location.href).href}catch(e){return 'samples/'}})();
const LANG=window.LANG==='en'?'en':'el';
const lang=LANG;
const REL=window.REL||'';
const COURSE=window.COURSE;
const READY=COURSE.ready;

/* ============ storage ============ */
const Store=(()=>{const mem={};return{
  get(k,d){try{const v=localStorage.getItem(k);if(v!=null)return JSON.parse(v)}catch(e){} return (k in mem)?mem[k]:d},
  set(k,v){mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
}})();
const progress=Object.assign({done:{},stars:{},last:null,quiz:{}},Store.get('pl.progress',{}));
progress.quiz=progress.quiz||{};
function saveProgress(){Store.set('pl.progress',progress)}

/* ============ note naming (independent of the interface language) ============ */
let naming=Store.get('pl.naming',null);if(naming!=='let'&&naming!=='solf')naming=LANG==='el'?'solf':'let';
const NAMESETS={let:['C','D','E','F','G','A','B'],solf:{el:['Ντο','Ρε','Μι','Φα','Σολ','Λα','Σι'],en:['Do','Re','Mi','Fa','Sol','La','Si']}};
const names=()=>naming==='let'?NAMESETS.let:NAMESETS.solf[LANG];
const LETTER_IDX={C:0,D:1,E:2,F:3,G:4,A:5,B:6};
const ACC={'#':'♯','b':'♭','':''};
function nameOf(letter,acc){return names()[LETTER_IDX[letter]]+ACC[acc||'']}
function nx(s){return typeof s==='string'?s.replace(/\{([A-G])(#|b)?\}/g,(_,l,a)=>nameOf(l,a)):s}
const nxd=v=>typeof v==='string'?nx(v):Array.isArray(v)?v.map(nxd):v;
const t=o=>nxd(o==null?'':(typeof o==='string'||Array.isArray(o)?o:(o[LANG]!=null?o[LANG]:o.el)));

/* ============ outline ============ */
const LEVELS=[];{let lo=1;COURSE.levels.forEach((L,i)=>{LEVELS.push({n:i+1,lo,t:L.t,d:L.d,ls:L.ls});lo+=L.ls.length})}
const TOTAL=LEVELS.reduce((a,L)=>a+L.ls.length,0);
const lvOf=n=>LEVELS.find(L=>n>=L.lo&&n<L.lo+L.ls.length);
const lessonRow=n=>{const L=lvOf(n);return L.ls[n-L.lo]};
const ltitle=n=>nx(lessonRow(n)[LANG==='el'?0:1]);
const lgoal=n=>nx(lessonRow(n)[LANG==='el'?2:3]);
const pad=n=>String(n).padStart(2,'0');
const url=n=>`${REL}lesson-${pad(n)}/index.html`;
const isReady=n=>READY.includes(n);

/* ============ UI strings ============ */
const S={
  course:{el:'Πιάνο 0→100',en:'Piano 0→100'},
  level:{el:'Επίπεδο',en:'Level'},lesson:{el:'Μάθημα',en:'Lesson'},of:{el:'από',en:'of'},
  home:{el:'Αρχική του μαθήματος',en:'Course home'},soon:{el:'σύντομα',en:'soon'},
  lessons:{el:'μαθήματα',en:'lessons'},doneN:{el:'ολοκληρώθηκαν',en:'done'},
  ofTotal:{el:'από 100 μαθήματα ολοκληρώθηκαν',en:'of 100 lessons completed'},
  cont:{el:'Συνέχεια: Μάθημα ',en:'Continue: Lesson '},start:{el:'Ξεκίνα το μάθημα 1',en:'Start lesson 1'},
  goals:{el:'Σε αυτό το μάθημα θα',en:'In this lesson you will'},
  remember:{el:'Να θυμάσαι',en:'Key takeaways'},secrets:{el:'Μυστικά του πιανίστα',en:'Secrets of the trade'},
  tryIt:{el:'Δοκίμασε στο πιάνο σου',en:'Practice task at your piano'},
  check:{el:'Έλεγξε τον εαυτό σου',en:'Check yourself'},
  mark:{el:'Σήμανση ως ολοκληρωμένο',en:'Mark lesson as completed'},completed:{el:'Ολοκληρώθηκε · πάτα για αναίρεση',en:'Completed · tap to undo'},
  right:{el:'Σωστά. ',en:'Correct. '},wrong:{el:'Όχι ακριβώς. ',en:'Not quite. '},
  scored:{el:'Βρήκες {a} από {b}.',en:'You scored {a} of {b}.'},
  prevL:{el:'Προηγούμενο',en:'Previous'},nextL:{el:'Επόμενο',en:'Next'},
  teacher:{el:'Σημειώσεις για τον δάσκαλο',en:'Teacher’s notes'},
  exK:{el:'Άσκηση',en:'Exercise'},scoreK:{el:'Παρτιτούρα',en:'Score'},
  begin:{el:'Ξεκίνα',en:'Start'},again:{el:'Ξανά',en:'Again'},
  listen:{el:'Άκου',en:'Listen'},stop:{el:'Σταμάτα',en:'Stop'},playYou:{el:'Παίξε εσύ',en:'You play'},
  slow:{el:'Αργά',en:'Slow'},normal:{el:'Κανονικά',en:'Normal'},
  labels:{el:'Ονόματα',en:'Names'},
  dockFree:{el:'Ελεύθερο παίξιμο · πλήκτρα A S D F G H J K',en:'Free play · keys A S D F G H J K'},
  now:{el:'Τώρα: ',en:'Now: '},mistakes:{el:'λάθη',en:'mistakes'},
  great:{el:'Μπράβο!',en:'Well done!'},tryAgain:{el:'Δοκίμασε ξανά για πλήρη βαθμό.',en:'Try again for a full score.'},
  completeToast:{el:'Ολοκλήρωσες το μάθημα.',en:'Lesson complete.'},
  fallback:{el:'Απλή σημειογραφία εκτός σύνδεσης (η πλήρης φορτώνει όταν υπάρχει ίντερνετ).',en:'Simple offline notation (full engraving loads when online).'},
  noAudio:{el:'Ο ήχος δεν είναι διαθέσιμος σε αυτόν τον browser.',en:'Sound is not available in this browser.'},
  midiOn:{el:'Συνδέθηκε πιάνο MIDI',en:'MIDI keyboard connected'},midiNone:{el:'Δεν βρέθηκε συσκευή MIDI',en:'No MIDI device found'},
  right_h:{el:'Δεξί χέρι',en:'Right hand'},left_h:{el:'Αριστερό χέρι',en:'Left hand'},finger:{el:'δάχτυλο',en:'finger'},
  settings:{el:'Ρυθμίσεις',en:'Settings'},namingL:{el:'Ονόματα νοτών',en:'Note names'},
  nLet:{el:'C D E (αμερικάνικο)',en:'C D E (letters)'},nSolf:{el:'Ντο Ρε Μι (ευρωπαϊκό)',en:'Do Re Mi (solfège)'},
  keyLabels:{el:'Ονόματα στα πλήκτρα',en:'Names on the keys'},on:{el:'Ναι',en:'On'},off:{el:'Όχι',en:'Off'},
  setNote:{el:'Ισχύει παντού: πλήκτρα, παρτιτούρες, ασκήσεις, κείμενα. Αποθηκεύεται σε αυτή τη συσκευή.',en:'Applies everywhere: keys, scores, exercises and texts. Saved on this device.'},
  octave:{el:'Οκτάβα',en:'Octave'},
};
const S_right=S.right_h,S_left=S.left_h;
S.right=S.right_h;S.left=S.left_h;

/* ============ notes ============ */
const PC_STEP={0:0,2:1,4:2,5:3,7:4,9:5,11:6};
const isBlack=m=>[1,3,6,8,10].includes(((m%12)+12)%12);
function P(s){const r=/^([A-G])([#b]?)(-?\d)$/.exec(s);return 12*(+r[3]+1)+{C:0,D:2,E:4,F:5,G:7,A:9,B:11}[r[1]]+(r[2]==='#'?1:r[2]==='b'?-1:0)}
function nn(m,flat){const pc=((m%12)+12)%12;const N=names();if(pc in PC_STEP)return N[PC_STEP[pc]];return flat?N[PC_STEP[pc+1]]+'♭':N[PC_STEP[pc-1]]+'♯'}
const MIDDLE_C=60;

/* ============ helpers ============ */
const $=(s,r=document)=>r.querySelector(s);
function h(tag,attrs,...kids){const e=document.createElement(tag);if(attrs)for(const k in attrs){const v=attrs[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='html')e.innerHTML=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v)}
  for(const c of kids){if(c==null||c===false)continue;e.appendChild(typeof c==='string'?document.createTextNode(c):c)}return e}
let toastT=0;function toast(msg){const e=$('#toast');if(!e)return;e.textContent=msg;e.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('show'),2600)}
function starsHTML(n){let s='';for(let i=0;i<3;i++)s+=`<i class="${i<n?'on':''}"></i>`;return `<span class="score3" role="img" aria-label="${n}/3">${s}</span>`}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const sleepIds=new Set();
function later(fn,ms){const id=setTimeout(()=>{sleepIds.delete(id);fn()},ms);sleepIds.add(id);return id}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ============ icons (line, 24px) ============ */
const ic=(d,extra)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra||''}>${d}</svg>`;
const ICON={
  find:ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7.5 5v14M12 5v14M16.5 5v14"/><path d="M6 5v7h3V5M15 5v7h3V5" fill="currentColor" stroke="none"/>'),
  ear:ic('<path d="M7 10a5 5 0 1 1 10 0c0 3-3 4-3 7a3 3 0 0 1-5 2"/><path d="M10 10a2 2 0 1 1 4 0c0 1.5-2 2-2 3.5"/>'),
  hand:ic('<path d="M8 13V6.5a1.5 1.5 0 0 1 3 0V12M11 11V5a1.5 1.5 0 0 1 3 0v6M14 11V6.5a1.5 1.5 0 0 1 3 0V14c0 4-2.5 7-6 7-2.5 0-4-1.5-5.5-4L4 14.5a1.5 1.5 0 0 1 2.4-1.8L8 14.5"/>'),
  notes:ic('<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>'),
  beat:ic('<path d="M8.5 3h7l3.5 18H5L8.5 3z"/><path d="M12 17l4-11"/><path d="M7 15h10"/>'),
  score:ic('<path d="M3 6h18M3 10h18M3 14h18M3 18h18"/><circle cx="9" cy="14" r="1.8" fill="currentColor"/><path d="M10.8 14V4"/>'),
  play:ic('<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>','width="16" height="16"'),
  stop:ic('<rect x="6.5" y="6.5" width="11" height="11" rx="1.5" fill="currentColor"/>','width="16" height="16"'),
  gear:ic('<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>'),
  menu:ic('<path d="M4 7h16M4 12h16M4 17h16"/>'),x:ic('<path d="M6 6l12 12M18 6L6 18"/>'),
  left:ic('<path d="M14.5 6l-6 6 6 6"/>'),right:ic('<path d="M9.5 6l6 6-6 6"/>'),
  down:ic('<path d="M6 9.5l6 6 6-6"/>'),up:ic('<path d="M6 14.5l6-6 6 6"/>'),
};
/* ============ audio ============ */
const Audio={ctx:null,master:null,live:new Map(),sched:[],
  init(){
    if(this.ctx){if(this.ctx.state==='suspended'){try{this.ctx.resume()}catch(e){}}return this.ctx}
    const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
    try{this.ctx=new AC({latencyHint:'interactive'})}catch(e){try{this.ctx=new AC()}catch(e2){return null}}
    const c=this.ctx;
    const comp=c.createDynamicsCompressor();comp.threshold.value=-16;comp.knee.value=12;comp.ratio.value=4;comp.attack.value=.003;comp.release.value=.25;comp.connect(c.destination);
    this.master=c.createGain();this.master.gain.value=.85;this.master.connect(comp);
    try{const conv=c.createConvolver();conv.buffer=this.impulse(2.4,2.8);const wet=c.createGain();wet.gain.value=.2;const pre=c.createBiquadFilter();pre.type='lowpass';pre.frequency.value=4200;this.master.connect(pre);pre.connect(conv);conv.connect(wet);wet.connect(comp)}catch(e){}
    if(c.state==='suspended'){try{c.resume()}catch(e){}}
    this.loadSamples();
    return c},
  /* v1.07: real piano — Salamander Grand Piano V3 (Yamaha C5, Alexander Holm, CC BY 3.0), every 3 semitones, two layers (n = normal, f = forte) */
  S:{n:{},f:{}},sLoading:false,
  loadSamples(){if(this.sLoading||!this.ctx)return;this.sLoading=true;const c=this.ctx;const ms=[];for(let m=21;m<=108;m+=3)ms.push(m);
    ms.sort((a,b)=>Math.abs(a-62)-Math.abs(b-62));const jobs=[];ms.forEach(m=>jobs.push([m,'n']));ms.forEach(m=>jobs.push([m,'f']));
    const dec=ab=>new Promise((ok,no)=>{try{const p=c.decodeAudioData(ab,ok,no);if(p&&p.then)p.then(ok,no)}catch(e){no(e)}});
    let i=0;const next=()=>{if(i>=jobs.length)return;const [m,L]=jobs[i++];fetch(SAMP_BASE+m+L+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(dec).then(b=>{this.S[L][m]=b}).catch(()=>{}).then(next)};
    for(let k=0;k<4;k++)next()},
  sample(m,vel){const L=vel>.86&&Object.keys(this.S.f).length?'f':'n';const T=this.S[L];let best=null,bd=99;for(const k in T){const d=Math.abs(k-m);if(d<bd){bd=d;best=+k}}
    if(best===null||bd>2){if(L==='f')return this.sample(m,.5);return null}return {buf:T[best],rate:Math.pow(2,(m-best)/12),L}},
  sVoice(m,vel,when,smp){const c=this.ctx;const src=c.createBufferSource();src.buffer=smp.buf;src.playbackRate.value=smp.rate;
    const out=c.createGain();const peak=(smp.L==='f'?.62:.95)*Math.min(1.15,.35+vel*.85);out.gain.setValueAtTime(peak,when);
    src.connect(out);out.connect(this.master);src.start(when);const v={out,oscs:[src],start:when,m,smp:true};try{src.stop(when+smp.buf.duration/smp.rate+.05)}catch(e){}return v},
  impulse(sec,decay){const c=this.ctx,n=Math.floor(c.sampleRate*sec),b=c.createBuffer(2,n,c.sampleRate);
    for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<n;i++){const x=i/n;d[i]=(Math.random()*2-1)*Math.pow(1-x,decay)*(i<c.sampleRate*.012?i/(c.sampleRate*.012):1)}}return b},
  voice(m,vel,when){
    const c=this.ctx;when=Math.max(when||0,c.currentTime);
    {const smp=this.sample(m,vel);if(smp)return this.sVoice(m,vel,when,smp)}
    const f=440*Math.pow(2,(m-69)/12);
    const out=c.createGain();out.gain.setValueAtTime(0,when);
    const peak=.16*vel*(m<52?1.2:1)*(m>76?.85:1);
    out.gain.linearRampToValueAtTime(peak,when+.005);
    out.gain.setTargetAtTime(peak*.42,when+.006,.16);
    const lp=c.createBiquadFilter();lp.type='lowpass';lp.Q.value=.4;
    const bright=Math.min(f*9+900,13000)*(.55+vel*.5);
    lp.frequency.setValueAtTime(bright,when);lp.frequency.setTargetAtTime(Math.max(f*3,600),when+.02,.7);
    lp.connect(out);out.connect(this.master);
    const tau=Math.min(4.2,Math.max(.75,4.4-(m-36)*.065));
    const amps=[1,.52,.3,.2,.11,.07,.04,.025];const B=.00032;const oscs=[];
    amps.forEach((a,i)=>{const n=i+1;const fn=f*n*Math.sqrt(1+B*n*n);if(fn>15000)return;
      const o=c.createOscillator();o.type='sine';o.frequency.value=fn;
      const g=c.createGain();g.gain.setValueAtTime(a,when);g.gain.setTargetAtTime(0,when+.005,tau/(1+.55*i));
      o.connect(g);g.connect(lp);o.start(when);oscs.push(o)});
    const o2=c.createOscillator();o2.type='sine';o2.frequency.value=f*1.0009;const g2=c.createGain();g2.gain.setValueAtTime(.45,when);g2.gain.setTargetAtTime(0,when+.005,tau*.9);o2.connect(g2);g2.connect(lp);o2.start(when);oscs.push(o2);
    try{const nb=c.createBuffer(1,Math.floor(c.sampleRate*.035),c.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3);
      const ns=c.createBufferSource();ns.buffer=nb;const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=Math.min(f*5,6000);bp.Q.value=.8;const ng=c.createGain();ng.gain.value=.11*vel;ns.connect(bp);bp.connect(ng);ng.connect(out);ns.start(when)}catch(e){}
    const v={out,oscs,start:when,m};
    for(const o of oscs)o.stop(when+tau*5+1);
    return v},
  release(v,when){const c=this.ctx;when=Math.max(when,c.currentTime);
    if(v.smp){v.out.gain.setTargetAtTime(0,when,v.m>88?.25:.12);for(const o of v.oscs){try{o.stop(when+1.4)}catch(e){}}return}
    v.out.gain.setTargetAtTime(0,when,.085);for(const o of v.oscs){try{o.stop(when+.9)}catch(e){}}},
  noteOn(m,vel=.8){if(!this.init())return;const c=this.ctx;const old=this.live.get(m);if(old)this.release(old,c.currentTime);this.live.set(m,this.voice(m,vel,c.currentTime))},
  noteOff(m){const v=this.live.get(m);if(!v||!this.ctx)return;this.live.delete(m);this.release(v,Math.max(this.ctx.currentTime,v.start+.28))},
  playNote(m,when,dur,vel=.75){if(!this.init())return null;const v=this.voice(m,vel,when);this.release(v,when+dur);this.sched.push(v);return v},
  click(when,accent,level=1){if(!this.init())return;const c=this.ctx;const o=c.createOscillator();const g=c.createGain();o.type='triangle';o.frequency.value=accent?1760:1180;
    g.gain.setValueAtTime(0,when);g.gain.linearRampToValueAtTime((accent?.34:.22)*level,when+.002);g.gain.exponentialRampToValueAtTime(.0005,when+.06);o.connect(g);g.connect(this.master);o.start(when);o.stop(when+.08);this.sched.push({osc:o,g})},
  stopScheduled(){if(!this.ctx)return;const now=this.ctx.currentTime;for(const v of this.sched){try{if(v.out){v.out.gain.cancelScheduledValues(now);v.out.gain.setTargetAtTime(0,now,.03);for(const o of v.oscs)o.stop(now+.3)}else{v.g.gain.cancelScheduledValues(now);v.g.gain.setValueAtTime(0,now);v.osc.stop(now+.01)}}catch(e){}}this.sched=[]}
};

/* ============ the on-screen piano (dock) ============
   Real proportions: white key 23.5 mm, black key 13.7 mm (0.583 W) and ~64% of the white length.
   Black keys sit in the real 2+3 groups: C–E split in 5 equal parts, F–B in 7 (so C♯ leans left, D♯ right,
   F♯ left, G♯ centred, A♯ right), not centred on the gaps. */
const BOFF={1:0.9,3:2.1,6:3.857,8:5.0,10:6.143};
const BWR=13.7/23.5,BHR=0.64;
const Piano={from:48,to:84,W:34,keys:{},octShift:0,down:new Set(),built:false,
  dims(){return matchMedia('(max-width:640px)').matches?{W:30,H:144}:{W:34,H:164}},
  build(){
    const host=$('#kb');if(!host)return;const d=this.dims();this.W=d.W;
    host.innerHTML='';this.keys={};
    const piano=h('div',{class:'piano'});piano.style.setProperty('--W',d.W+'px');piano.style.setProperty('--H',d.H+'px');
    const fb=h('div',{class:'fallboard'},h('div',{class:'maker'},'Lambros Kazan'));
    const felt=h('div',{class:'felt'});const keys=h('div',{class:'keys'});
    const W=d.W,BW=Math.round(W*BWR);let wi=0;const xC={};
    for(let m=this.from;m<=this.to;m++){if(!isBlack(m)){if(m%12===0)xC[m]=wi*W;wi++}}
    keys.style.width=(wi*W)+'px';
    wi=0;
    for(let m=this.from;m<=this.to;m++){let el;
      if(!isBlack(m)){el=h('div',{class:'key w'+(m===MIDDLE_C?' mid':''),'data-m':m,style:`left:${wi*W}px;width:${W-1}px`},h('span',{class:'mk'}),h('span',{class:'lbl'}));wi++}
      else{const pc=m%12,c=m-pc;const cx=(c in xC?xC[c]:xC[c+12]-7*W)+BOFF[pc]*W;
        el=h('div',{class:'key b','data-m':m,style:`left:${(cx-BW/2).toFixed(1)}px;width:${BW}px`},h('span',{class:'mk'}),h('span',{class:'lbl'}))}
      this.keys[m]=el;keys.appendChild(el)}
    piano.append(fb,felt,keys);host.appendChild(piano);
    this.relabel();
    if(!this.built){this.built=true;
      const ptr=new Map();
      host.addEventListener('pointerdown',e=>{const k=e.target.closest('.key');if(!k)return;const m=+k.dataset.m;ptr.set(e.pointerId,m);this.press(m,'screen')});
      const up=e=>{const m=ptr.get(e.pointerId);if(m==null)return;ptr.delete(e.pointerId);this.release(m)};
      host.addEventListener('pointerup',up);host.addEventListener('pointercancel',up);host.addEventListener('pointerleave',up);
      host.addEventListener('contextmenu',e=>e.preventDefault())}
  },
  relabel(){for(const m in this.keys){const k=this.keys[m];const l=k.querySelector('.lbl');l.textContent=isBlack(+m)?'':nn(+m)}},
  press(m,src,vel){Audio.noteOn(m,vel||.8);const k=this.keys[m];if(k)k.classList.add('down');this.down.add(m);
    if(Active&&Active.onNote){try{Active.onNote(m,src)}catch(e){console.error(e)}}},
  release(m){Audio.noteOff(m);const k=this.keys[m];if(k)k.classList.remove('down');this.down.delete(m)},
  mark(m,kind,label){const k=this.keys[m];if(!k)return;k.classList.remove('m-hint','m-found','m-next');if(kind)k.classList.add('m-'+kind);k.querySelector('.mk').textContent=label==null?'':label},
  clearMarks(){for(const m in this.keys)this.mark(+m,null)},
  flash(m,ok){const k=this.keys[m];if(!k)return;const c=ok?'f-ok':'f-bad';k.classList.remove('f-ok','f-bad');void k.offsetWidth;k.classList.add(c);setTimeout(()=>k.classList.remove(c),420)},
  light(m,ms){const k=this.keys[m];if(!k)return;k.classList.add('lit');setTimeout(()=>k.classList.remove('lit'),ms)},
  scrollTo(m,smooth){const k=this.keys[m];const sc=$('#kbScroll');if(!k||!sc)return;const r=k.getBoundingClientRect(),rs=sc.getBoundingClientRect();
    const x=sc.scrollLeft+(r.left-rs.left)+r.width/2-sc.clientWidth/2;sc.scrollTo({left:Math.max(0,x),behavior:smooth?'smooth':'auto'})}
};

/* ============ active exercise ============ */
let Active=null;
function activate(obj){
  if(Active&&Active!==obj&&Active.stop)Active.stop();
  Active=obj;document.querySelectorAll('.plate.active').forEach(c=>c.classList.remove('active'));
  if(obj.card)obj.card.classList.add('active');
  setDockLabel(obj.label);Piano.clearMarks();
}
function deactivate(obj){if(Active===obj){Active=null;Piano.clearMarks();setDockLabel(null);if(obj.card)obj.card.classList.remove('active')}}
function setDockLabel(l){const d=$('#dockLabel');if(d)d.innerHTML=l?t(S.now)+'<b>'+esc(l)+'</b>':t(S.dockFree)}

/* ============ SVG illustrations ============ */
const INK='#16161a',GOLD='#8a1c2b';
let svgId=0;
/* realistic keyboard, seen from above, same proportions as the dock */
function kbSVG(o){
  const id='k'+(++svgId);
  const from=o.from,to=o.to,W=o.W||26,H=o.H||Math.round(W*5.2),BW=W*BWR,BH=H*BHR;const marks=o.marks||{};
  const whites=[];for(let m=from;m<=to;m++)if(!isBlack(m))whites.push(m);
  const side=o.side==null?10:o.side,caseH=o.case===false?0:16,felt=o.case===false?0:3;
  const lab=o.groups?30:0;const top=lab+caseH+felt;
  const width=whites.length*W+side*2,height=top+H+(o.arrow?34:6);
  let s=`<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${esc(o.aria||'keyboard')}">
  <defs><linearGradient id="${id}i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfc5b0"/><stop offset=".05" stop-color="#ece4d2"/><stop offset=".3" stop-color="#f8f3e7"/><stop offset=".75" stop-color="#fbf7ee"/><stop offset="1" stop-color="#ebe3d0"/></linearGradient>
  <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8ad74"/><stop offset=".1" stop-color="#ead39f"/><stop offset="1" stop-color="#e6cf98"/></linearGradient>
  <linearGradient id="${id}e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e0d0c"/><stop offset=".45" stop-color="#1d1b19"/><stop offset="1" stop-color="#363230"/></linearGradient>
  <linearGradient id="${id}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26221f"/><stop offset=".45" stop-color="#0b0a09"/><stop offset="1" stop-color="#141210"/></linearGradient>
  <filter id="${id}s" x="-20%" y="-5%" width="160%" height="130%"><feDropShadow dx="1.6" dy="2.4" stdDeviation="1.6" flood-color="#000" flood-opacity=".45"/></filter></defs>`;
  const xOf={};whites.forEach((m,i)=>xOf[m]=side+i*W);
  if(o.case!==false){s+=`<rect x="0" y="${lab}" width="${width}" height="${caseH+felt+H+6}" rx="8" fill="url(#${id}c)"/>
    <rect x="${width*.06}" y="${lab+3}" width="${width*.88}" height="2.5" rx="1.2" fill="#fff" opacity=".07"/>
    <rect x="${side}" y="${lab+caseH}" width="${whites.length*W}" height="${felt}" fill="#5e1719"/>`}
  s+=`<rect x="${side}" y="${top}" width="${whites.length*W}" height="${H}" fill="#0c0a08"/>`;
  whites.forEach(m=>{const x=xOf[m];const hl=o.hlWhite&&o.hlWhite.includes(m);
    s+=`<path d="M${x+.5} ${top}h${W-1}v${H-3}q0 3 -3 3h${-(W-7)}q-3 0 -3 -3z" fill="url(#${id}${hl?'g':'i'})"/>`;
    s+=`<rect x="${x+.5}" y="${top+H-5}" width="${W-1}" height="1" fill="#000" opacity=".08"/>`;
    if(o.names&&(o.names===true||o.names.includes(m)))s+=`<text x="${x+W/2}" y="${top+H-11}" text-anchor="middle" font-family="'Source Serif 4',Georgia,serif" font-weight="600" font-size="${W>24?11:9}" fill="#6f634f">${nn(m)}</text>`});
  const bx={};
  for(let m=from;m<=to;m++)if(isBlack(m)&&xOf[m-1]!=null){const pc=m%12;const cX=xOf[m-1]-PC_STEP[pc-1]*W;const cx=cX+BOFF[pc]*W;bx[m]=cx;
    s+=`<g filter="url(#${id}s)"><rect x="${cx-BW/2}" y="${top-1}" width="${BW}" height="${BH+1}" rx="2" fill="#070606"/></g>`;
    s+=`<rect x="${cx-BW/2+BW*.11}" y="${top}" width="${BW*.78}" height="${BH*.88}" rx="1.6" fill="url(#${id}e)"/>`;
    s+=`<rect x="${cx-BW/2+BW*.24}" y="${top+BH*.08}" width="${Math.max(1,BW*.1)}" height="${BH*.62}" rx="1" fill="#fff" opacity=".1"/>`}
  if(o.groups){for(let m=from;m<=to;m++){const pc=m%12;
    if(pc===1&&bx[m+2]!=null){const x1=bx[m]-BW/2-5,x2=bx[m+2]+BW/2+5;s+=`<rect x="${x1}" y="${top-4}" width="${x2-x1}" height="${BH+9}" rx="10" fill="none" stroke="${GOLD}" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="${(x1+x2)/2}" cy="${lab-14}" r="10" fill="${GOLD}"/><text x="${(x1+x2)/2}" y="${lab-10}" text-anchor="middle" font-family="'Source Serif 4',Georgia,serif" font-weight="600" font-size="12" fill="#fff">2</text>`}
    if(pc===6&&bx[m+4]!=null){const x1=bx[m]-BW/2-5,x2=bx[m+4]+BW/2+5;s+=`<rect x="${x1}" y="${top-4}" width="${x2-x1}" height="${BH+9}" rx="10" fill="none" stroke="${INK}" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="${(x1+x2)/2}" cy="${lab-14}" r="10" fill="none" stroke="${INK}" stroke-width="1.4"/><text x="${(x1+x2)/2}" y="${lab-10}" text-anchor="middle" font-family="'Source Serif 4',Georgia,serif" font-weight="600" font-size="12" fill="${INK}">3</text>`}}}
  for(const k in marks){const m=+k,mk=marks[k];const bl=isBlack(m);const cx=bl?bx[m]:xOf[m]+W/2;const cy=bl?top+BH-12:top+H-(o.names?32:20);const r=bl?BW*.36:Math.min(11,W*.4);
    s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${mk.fill||GOLD}" stroke="${mk.stroke||'rgba(0,0,0,.25)'}" stroke-width=".8"/>`;if(mk.label!=null&&mk.label!=='')s+=`<text x="${cx}" y="${cy+4}" text-anchor="middle" font-family="'Source Serif 4',Georgia,serif" font-weight="600" font-size="${bl?10:12}" fill="${mk.color||'#fff'}">${mk.label}</text>`}
  if(o.arrow){const y=top+H+20;s+=`<defs><marker id="${id}a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${INK}"/></marker></defs><line x1="${side+70}" y1="${y}" x2="${width-side-70}" y2="${y}" stroke="${INK}" stroke-width="1.2" marker-end="url(#${id}a)" marker-start="url(#${id}a)"/><text x="${side+4}" y="${y+4}" font-family="'Source Sans 3',sans-serif" font-size="12.5" fill="#5c5f66">${o.arrow[0]}</text><text x="${width-side-4}" y="${y+4}" text-anchor="end" font-family="'Source Sans 3',sans-serif" font-size="12.5" fill="#5c5f66">${o.arrow[1]}</text>`}
  return s+'</svg>'}

/* two hands from above, palms down: fine line drawing */
function handsSVG(hl){
  // finger centre-lines for a right hand (x from the wrist side), tip y
  const F=[{n:2,x:66,tip:30,w:21},{n:3,x:90,tip:18,w:22},{n:4,x:114,tip:27,w:21},{n:5,x:136,tip:50,w:18}];
  const one=(side,ox)=>{const mx=x=>side==='R'?ox+x:ox+190-x;let s='';
    const st='stroke="#3a3b40" stroke-width="1.4" fill="#fbfaf8" stroke-linejoin="round"';
    for(const f of F){const x=mx(f.x),r=f.w/2;s+=`<path d="M${x-r} 120 L${x-r} ${f.tip+r} A${r} ${r} 0 0 1 ${x+r} ${f.tip+r} L${x+r} 120" ${st}/>`;
      s+=`<path d="M${x-r*.55} ${f.tip+r*.9} q${r*.55} ${-r*.5} ${r*1.1} 0" fill="none" stroke="#b9bbc1" stroke-width="1"/>`;
      s+=`<path d="M${x-r*.6} ${f.tip+44} h${r*1.2}" stroke="#d4d5da" stroke-width="1"/>`}
    // thumb: a rounded capsule angled out from the palm
    s+=`<rect x="-11.5" y="-46" width="23" height="76" rx="11.5" transform="translate(${mx(44)} 136) rotate(${side==='R'?-48:48})" ${st}/>`;
    // palm (drawn last so it covers the finger bases)
    const p=[[50,100],[148,100],[152,146],[134,180],[66,180],[46,146]].map(([x,y])=>[mx(x),y]);
    s+=`<path d="M${p[0][0]} ${p[0][1]} Q${mx(99)} 94 ${p[1][0]} ${p[1][1]} Q${mx(156)} 120 ${p[2][0]} ${p[2][1]} Q${mx(146)} 174 ${p[3][0]} ${p[3][1]} L${p[4][0]} ${p[4][1]} Q${mx(50)} 170 ${p[5][0]} ${p[5][1]} Z" ${st}/>`;
    
    // tips (numbers)
    const tips=[{n:1,x:mx(19),y:113}].concat(F.map(f=>({n:f.n,x:mx(f.x),y:f.tip+12})));
    for(const p2 of tips){const on=hl&&hl.hand===side&&hl.finger===p2.n;const show=!hl||hl.showAll||on;
      s+=`<circle cx="${p2.x}" cy="${p2.y}" r="12.5" data-f="${p2.n}" ${on?'data-on="1"':''} fill="${on?GOLD:'#fff'}" stroke="${on?GOLD:'#8a1c2b'}" stroke-width="1.4"/>`;
      if(show)s+=`<text x="${p2.x}" y="${p2.y+5}" text-anchor="middle" font-family="'Source Serif 4',Georgia,serif" font-weight="600" font-size="14.5" fill="${on?'#fff':INK}">${hl&&!hl.showAll&&on?'?':p2.n}</text>`}
    s+=`<text x="${ox+95}" y="214" text-anchor="middle" font-family="'Source Sans 3',sans-serif" font-size="13" letter-spacing=".08em" fill="#5c5f66">${t(side==='R'?S.right_h:S.left_h).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase()}</text>`;return s};
  return `<svg viewBox="0 0 400 222" width="400" height="222" role="img" aria-label="hands">${one('L',0)}${one('R',210)}</svg>`}

function postureSVG(){const L=lang==='el';const lbl=(x,y,s,a)=>`<text x="${x}" y="${y}" ${a||''} font-family="'Source Sans 3',sans-serif" font-size="12.5" fill="#5c5f66">${s}</text>`;
 return `<svg viewBox="0 0 380 250" width="380" height="250" role="img" aria-label="posture">
 <defs><linearGradient id="pz1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2521"/><stop offset="1" stop-color="#0d0b0a"/></linearGradient></defs>
 <line x1="10" y1="226" x2="370" y2="226" stroke="#c4c6cc" stroke-width="1.5"/>
 <path d="M300 34 h52 v192 h-52z" fill="url(#pz1)" stroke="#3a3229"/>
 <rect x="252" y="118" width="100" height="10" rx="2" fill="#f3ecdc"/><rect x="252" y="128" width="100" height="14" fill="#151210" stroke="#3a3229"/>
 <rect x="276" y="113" width="14" height="5" rx="1" fill="#0b0a09"/>
 <rect x="70" y="150" width="104" height="13" rx="6" fill="#6b5a4a"/><path d="M82 163 v63 M162 163 v63" stroke="#6b5a4a" stroke-width="6" stroke-linecap="round"/>
 <g fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
  <path d="M122 146 C120 120 118 98 116 76"/><path d="M117 82 C126 98 134 108 142 116 L222 114"/><path d="M222 114 C234 108 244 110 250 118"/>
  <path d="M122 146 L192 146 L196 214 L222 216"/></g>
 <circle cx="114" cy="52" r="18" fill="none" stroke="${INK}" stroke-width="4"/>
 <line x1="138" y1="104" x2="258" y2="104" stroke="${GOLD}" stroke-width="1.3" stroke-dasharray="4 4"/>
 ${lbl(198,96,L?'πήχης οριζόντιος':'forearm level','text-anchor="middle" fill="#8a1c2b"').replace('fill="#5c5f66"','')}
 <circle cx="122" cy="146" r="5" fill="${GOLD}"/>${lbl(14,140,L?'μπροστινό μισό':'front half')}
 ${lbl(206,244,L?'πέλματα στο πάτωμα':'feet flat on the floor')}
</svg>`}

function handShapeSVG(){const L=lang==='el';const one=(ox,good)=>{let s=`<rect x="${ox+6}" y="132" width="160" height="14" rx="2" fill="#f3ecdc"/><rect x="${ox+6}" y="146" width="160" height="4" fill="#cdbf9f"/>`;
  if(good){s+=`<circle cx="${ox+96}" cy="104" r="25" fill="none" stroke="${GOLD}" stroke-width="1.4" stroke-dasharray="4 4"/>
   <path d="M${ox+14} 92 C${ox+40} 66 ${ox+90} 62 ${ox+122} 74 C${ox+140} 84 ${ox+142} 108 ${ox+138} 130" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
   <circle cx="${ox+138}" cy="128" r="4" fill="${GOLD}"/>`}
  else{s+=`<path d="M${ox+14} 104 C${ox+40} 116 ${ox+80} 122 ${ox+150} 128" fill="none" stroke="#8a8172" stroke-width="10" stroke-linecap="round"/>`}
  s+=`<circle cx="${ox+86}" cy="24" r="15" fill="${good?GOLD:'none'}" stroke="${good?GOLD:'#b42318'}" stroke-width="1.6"/>`+
   (good?`<path d="M${ox+79} 24 l5 5 l9 -10" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`:`<path d="M${ox+80} 18 l12 12 M${ox+92} 18 l-12 12" stroke="#b42318" stroke-width="2" stroke-linecap="round"/>`)+
   `<text x="${ox+86}" y="172" text-anchor="middle" font-family="'Source Sans 3',sans-serif" font-size="13" fill="#5c5f66">${good?(L?'στρογγυλό, στις άκρες':'round, on the tips'):(L?'επίπεδο, «ξαπλωμένο»':'flat, “lying down”')}</text>`;return s};
  return `<svg viewBox="0 0 360 182" width="360" height="182" role="img" aria-label="hand shape">${one(2,true)}${one(186,false)}</svg>`}

function beatSVG(){const L=lang==='el';let s=`<svg viewBox="0 0 340 134" width="340" height="134" role="img" aria-label="beats">`;
  for(let i=0;i<4;i++){const cx=50+i*80;const r=i===0?25:20;
    s+=`<ellipse cx="${cx-4}" cy="38" rx="7" ry="5.2" transform="rotate(-20 ${cx-4} 38)" fill="${INK}"/><line x1="${cx+2.4}" y1="36" x2="${cx+2.4}" y2="8" stroke="${INK}" stroke-width="1.6"/>`;
    s+=`<circle cx="${cx}" cy="88" r="${r}" fill="${i===0?GOLD:'none'}" stroke="${GOLD}" stroke-width="1.4"/><text x="${cx}" y="${94}" text-anchor="middle" font-family="'Source Serif 4',Georgia,serif" font-weight="600" font-size="${i===0?19:16}" fill="${i===0?'#fff':INK}">${i+1}</text>`}
  s+=`<text x="170" y="130" text-anchor="middle" font-family="'Source Sans 3',sans-serif" font-size="12.5" fill="#5c5f66">${L?'ένα τέταρτο = ένας χτύπος · το «1» λίγο πιο τονισμένο':'one quarter note = one beat · “1” a little stronger'}</text></svg>`;return s}

/* course emblem: a round frame with a keyboard under a spotlight */
function emblemSVG(size,big){const id='em'+(++svgId);
  let keys='';const W=big?13:8.6,x0=big?18:12;
  for(let i=0;i<14;i++)keys+=`<rect x="${x0+i*W}" y="${big?96:64}" width="${W-.8}" height="${big?70:46}" rx="1" fill="url(#${id}i)"/>`;
  const bl=[0.9,2.1,3.857,5,6.143,7.9,9.1,10.857,12,13.143];bl.forEach(f=>{const cx=x0+f*W;keys+=`<rect x="${cx-W*.29}" y="${big?96:64}" width="${W*.58}" height="${big?45:30}" rx="1" fill="#0d0c0b"/>`});
  const R=big?100:66,C=big?105:70;
  return `<svg viewBox="0 0 ${C*2} ${C*2}" width="${size}" height="${size}" aria-hidden="true"><defs>
  <clipPath id="${id}c"><circle cx="${C}" cy="${C}" r="${R-6}"/></clipPath>
  <radialGradient id="${id}s" cx=".5" cy="0" r=".9"><stop offset="0" stop-color="#f3dfae" stop-opacity=".55"/><stop offset=".55" stop-color="#c9a35c" stop-opacity=".07"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <linearGradient id="${id}i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9cfb9"/><stop offset=".3" stop-color="#f8f3e7"/><stop offset="1" stop-color="#e9e0cc"/></linearGradient></defs>
  <circle cx="${C}" cy="${C}" r="${R}" fill="#0b0a09" stroke="#c9a35c" stroke-width="${big?2:1.6}"/>
  <g clip-path="url(#${id}c)"><rect x="0" y="0" width="${C*2}" height="${C*2}" fill="#0b0a09"/>
   <rect x="0" y="${big?84:56}" width="${C*2}" height="${big?12:8}" fill="#120f0d"/><rect x="0" y="${big?93:62}" width="${C*2}" height="${big?3:2}" fill="#5e1719"/>${keys}
   <rect x="0" y="0" width="${C*2}" height="${C*2}" fill="url(#${id}s)"/></g>
  <circle cx="${C}" cy="${C}" r="${R-6}" fill="none" stroke="#8a6a2c" stroke-width="1"/></svg>`}
/* ============ staff renderer (built-in, used for diagrams and as offline fallback) ============ */
function stepOf(m){const pc=m%12;return {0:0,1:0,2:1,3:1,4:2,5:3,6:3,7:4,8:4,9:5,10:5,11:6}[pc]+7*(Math.floor(m/12)-1)}
function splitMeasures(notes,per){const ms=[];let cur=[],acc=0;notes.forEach((n,i)=>{cur.push(Object.assign({i},n));acc+=n.b;if(acc>=per-1e-6){ms.push(cur);cur=[];acc=0}});if(cur.length)ms.push(cur);return ms}
function staffSVG(sc,opt){
  opt=opt||{};const per=sc.meter[0],perLine=opt.perLine||2,SP=30,mw=24+per*SP,lineH=132;
  const ms=splitMeasures(sc.notes,per);const lines=[];for(let i=0;i<ms.length;i+=perLine)lines.push(ms.slice(i,i+perLine));
  const width=Math.max(...lines.map((l,li)=>(li===0?78:46)+l.length*mw))+6;const height=lines.length*lineH+6;
  let s=`<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" class="staffsvg" role="img" aria-label="notation">`;
  lines.forEach((line,li)=>{const Y0=li*lineH+40;const lead=li===0?78:46;const x1=lead+line.length*mw;
    for(let k=0;k<5;k++)s+=`<line x1="4" y1="${Y0+k*10}" x2="${x1}" y2="${Y0+k*10}" stroke="#1d1914" stroke-width="1"/>`;
    s+=`<line x1="4" y1="${Y0}" x2="4" y2="${Y0+40}" stroke="#1d1914" stroke-width="1.2"/>`;
    s+=`<text x="7" y="${Y0+31}" font-size="46" fill="#1d1914" font-family="Bravura,'Noto Music','Apple Symbols','Segoe UI Symbol',FreeSerif,serif">&#x1D11E;</text>`;
    if(li===0)s+=`<text x="54" y="${Y0+18}" text-anchor="middle" font-size="21" font-weight="bold" fill="#1d1914" font-family="Georgia,serif">${sc.meter[0]}</text><text x="54" y="${Y0+38}" text-anchor="middle" font-size="21" font-weight="bold" fill="#1d1914" font-family="Georgia,serif">${sc.meter[1]}</text>`;
    line.forEach((meas,mi)=>{const mx=lead+mi*mw;let b=0;
      meas.forEach(n=>{const d=stepOf(n.m);const cy=Y0+40-(d-30)*5;const cx=n.b>=per?mx+mw/2:mx+18+b*SP+6;b+=n.b;
        let g=`<g class="nt" data-i="${n.i}">`;
        if(d<=28)for(let l=28;l>=d;l-=2){const y=Y0+40-(l-30)*5;g+=`<line x1="${cx-11}" y1="${y}" x2="${cx+11}" y2="${y}" stroke="#1d1914" stroke-width="1.2"/>`}
        if(d>=40)for(let l=40;l<=d;l+=2){const y=Y0+40-(l-30)*5;g+=`<line x1="${cx-11}" y1="${y}" x2="${cx+11}" y2="${y}" stroke="#1d1914" stroke-width="1.2"/>`}
        const hollow=n.b>=2;const rx=n.b>=4?7.4:6.4;
        g+=`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="4.7" transform="rotate(-20 ${cx} ${cy})" ${hollow?'fill="none" stroke="#1d1914" stroke-width="2"':'fill="#1d1914"'}/>`;
        if(n.b<4){const up=d<34;g+=up?`<line x1="${cx+5.6}" y1="${cy-1}" x2="${cx+5.6}" y2="${cy-34}" stroke="#1d1914" stroke-width="1.5"/>`:`<line x1="${cx-5.6}" y1="${cy+1}" x2="${cx-5.6}" y2="${cy+34}" stroke="#1d1914" stroke-width="1.5"/>`}
        if(opt.fingers!==false&&n.f)g+=`<text x="${cx}" y="${Math.min(Y0-16,cy-14-(d>=34?0:34))}" text-anchor="middle" font-size="14" font-family="Georgia,serif" fill="#1d1914">${n.f}</text>`;
        if(opt.names!==false)g+=`<text x="${cx}" y="${Y0+76}" text-anchor="middle" font-size="12" font-family="Georgia,serif" fill="#4a4136">${nn(n.m)}</text>`;
        s+=g+'</g>'});
      const bx=mx+mw;const last=li===lines.length-1&&mi===line.length-1;
      s+=last?`<line x1="${bx-5}" y1="${Y0}" x2="${bx-5}" y2="${Y0+40}" stroke="#1d1914" stroke-width="1.2"/><line x1="${bx-1}" y1="${Y0}" x2="${bx-1}" y2="${Y0+40}" stroke="#1d1914" stroke-width="4"/>`:`<line x1="${bx}" y1="${Y0}" x2="${bx}" y2="${Y0+40}" stroke="#1d1914" stroke-width="1.2"/>`})});
  return s+'</svg>'}

/* ============ abcjs (CDN) with graceful fallback ============ */
const ABC_URLS=['https://cdn.jsdelivr.net/npm/abcjs@6.4.4/dist/abcjs-basic-min.js','https://cdnjs.cloudflare.com/ajax/libs/abcjs/6.4.4/abcjs-basic-min.js'];
let abcPromise=null;
function loadAbc(){if(abcPromise)return abcPromise;abcPromise=new Promise(res=>{if(window.ABCJS)return res(true);let i=0,doneFlag=false;const fin=v=>{if(!doneFlag){doneFlag=true;res(v)}};
  const next=()=>{if(i>=ABC_URLS.length)return fin(false);const s=document.createElement('script');s.src=ABC_URLS[i++];s.async=true;s.onload=()=>window.ABCJS?fin(true):next();s.onerror=()=>{s.remove();next()};document.head.appendChild(s)};
  try{next()}catch(e){fin(false)}setTimeout(()=>fin(!!window.ABCJS),9000)});return abcPromise}
function abcPitch(m){const oct=Math.floor(m/12)-1,pc=m%12;const black=isBlack(m);const st={0:0,1:0,2:1,3:1,4:2,5:3,6:3,7:4,8:4,9:5,10:5,11:6}[pc];let L='CDEFGAB'[st];let p=black?'^':'';if(oct>=5)p+=L.toLowerCase()+"'".repeat(oct-5);else p+=L+','.repeat(4-oct);return p}
function toAbc(sc,perLine){const per=sc.meter[0];const ms=splitMeasures(sc.notes,per);const out=['X:1','M:'+sc.meter.join('/'),'L:1/4','K:C'];
  for(let i=0;i<ms.length;i+=perLine){const chunk=ms.slice(i,i+perLine);const last=i+perLine>=ms.length;
    out.push(chunk.map(meas=>meas.map(n=>(n.f?'!'+n.f+'!':'')+abcPitch(n.m)+(n.b===1?'':n.b)).join(' ')).join(' | ')+(last?' |]':' |'));
    out.push('w: '+chunk.flat().map(n=>nn(n.m)).join(' '))}
  return out.join('\n')}

/* ============ exercises ============ */
/* find keys */
function exFind(lessonId,def){
  const {card,key}=exCard(lessonId,def,'find');
  const status=h('div',{class:'status'});const btn=h('button',{class:'btn sm'},t(S.begin));
  card.append(h('div',{class:'ex-row'},btn),status);
  let total=0;const groups=new Map();for(let m=Piano.from;m<=Piano.to;m++){const g=def.target(m);if(g!=null){if(!groups.has(g))groups.set(g,[]);groups.get(g).push(m)}}total=groups.size;
  let found,mistakes,running=false;
  const obj={card,label:t(def.title),
    onNote(m){if(!running)return;const g=def.target(m);
      if(g==null){mistakes++;Piano.flash(m,false);status.className='status bad';status.textContent=t(def.wrong||{el:'Όχι αυτό — κοίτα ξανά το σχέδιο.',en:'Not that one — look at the pattern again.'})+' ('+mistakes+' '+t(S.mistakes)+')';return}
      Piano.flash(m,true);if(found.has(g))return;found.add(g);groups.get(g).forEach(k=>Piano.mark(k,'found',def.markLabel?def.markLabel(k):''));
      status.className='status ok';status.textContent=found.size+' / '+total;
      if(found.size===total){running=false;btn.textContent=t(S.again);finishEx(lessonId,key,card,starsFromMistakes(mistakes),t(def.done));later(()=>{if(Active===obj)Piano.clearMarks()},2500)}},
    stop(){running=false}};
  btn.addEventListener('click',()=>{Audio.init();found=new Set();mistakes=0;running=true;activate(obj);btn.textContent=t(S.again);status.className='status';status.textContent='0 / '+total;Piano.scrollTo(MIDDLE_C,true)});
  return card}

/* ear: which is higher */
function exEar(lessonId,def){
  const {card,key}=exCard(lessonId,def,'ear');
  const prompt=h('div',{class:'prompt'});const status=h('div',{class:'status'});
  const bStart=h('button',{class:'btn sm'},t(S.begin));const bRep=h('button',{class:'btn sm ghost hidden'},t({el:'Ξανά άκου',en:'Hear again'}));
  const b1=h('button',{class:'btn sm ghost hidden'},t({el:'Ο 1ος',en:'The 1st'}));const b2=h('button',{class:'btn sm ghost hidden'},t({el:'Ο 2ος',en:'The 2nd'}));
  card.append(prompt,h('div',{class:'ex-row',style:'justify-content:center'},bStart,b1,b2,bRep),status);
  const intervals=[12,12,9,7,5,4,3,2];let round,mistakes,pair,higher,locked;
  const playPair=()=>{const c=Audio.init();if(!c)return;const tt=c.currentTime+.08;Audio.playNote(pair[0],tt,.65,.8);Audio.playNote(pair[1],tt+.85,.65,.8);later(()=>Piano.light(pair[0],600),80);later(()=>Piano.light(pair[1],600),930)};
  const nextRound=()=>{if(round>=intervals.length){prompt.textContent='';[b1,b2,bRep].forEach(b=>b.classList.add('hidden'));bStart.classList.remove('hidden');bStart.textContent=t(S.again);finishEx(lessonId,key,card,starsFromMistakes(mistakes));deactivate(obj);return}
    const iv=intervals[round];const base=53+Math.floor(Math.random()*12);const up=Math.random()<.5;pair=up?[base,base+iv]:[base+iv,base];higher=up?2:1;locked=false;
    prompt.innerHTML=t({el:'Ποιος ήχος ήταν πιο ψηλός;',en:'Which sound was higher?'})+'<small>'+(round+1)+' / '+intervals.length+'</small>';status.textContent='';status.className='status';playPair()};
  const answer=n=>{if(locked)return;locked=true;if(n===higher){status.className='status ok';status.textContent=t({el:'Σωστά!',en:'Correct!'})}else{mistakes++;status.className='status bad';status.textContent=t({el:'Όχι — άκου ξανά τη διαφορά.',en:'No — listen to the difference again.'});playPair()}round++;later(nextRound,n===higher?900:2300)};
  const obj={card,label:t(def.title),stop(){}};
  b1.addEventListener('click',()=>answer(1));b2.addEventListener('click',()=>answer(2));bRep.addEventListener('click',playPair);
  bStart.addEventListener('click',()=>{Audio.init();activate(obj);round=0;mistakes=0;bStart.classList.add('hidden');[b1,b2,bRep].forEach(b=>b.classList.remove('hidden'));nextRound()});
  return card}

/* finger quiz on the hands diagram */
function exFingerQuiz(lessonId,def){
  const {card,key}=exCard(lessonId,def,'hand');
  const fig=h('div',{class:'fig',html:handsSVG(null)});const prompt=h('div',{class:'prompt'});const status=h('div',{class:'status'});
  const pad=h('div',{class:'numpad hidden'});for(let n=1;n<=5;n++)pad.appendChild(h('button',{'data-n':n,onclick:()=>answer(n)},String(n)));
  const bStart=h('button',{class:'btn sm'},t(S.begin));
  card.append(fig,prompt,pad,h('div',{class:'ex-row',style:'justify-content:center;margin-top:12px'},bStart),status);
  const ROUNDS=8;let q,round,mistakes,locked;
  const all=[];['L','R'].forEach(hd=>{for(let f=1;f<=5;f++)all.push({hand:hd,finger:f})});
  const nextRound=()=>{if(round>=ROUNDS){pad.classList.add('hidden');prompt.textContent='';fig.innerHTML=handsSVG(null);bStart.classList.remove('hidden');bStart.textContent=t(S.again);finishEx(lessonId,key,card,starsFromMistakes(mistakes));return}
    q=q.length?q:shuffle(all);const c=q.shift();cur=c;locked=false;fig.innerHTML=handsSVG({hand:c.hand,finger:c.finger});
    prompt.innerHTML=t({el:'Ποιος αριθμός είναι το κόκκινο δάχτυλο;',en:'What number is the red finger?'})+'<small>'+t(c.hand==='R'?S.right:S.left)+' · '+(round+1)+' / '+ROUNDS+'</small>';status.textContent=''};
  let cur;
  const answer=n=>{if(locked)return;locked=true;if(n===cur.finger){status.className='status ok';status.textContent=t({el:'Σωστά!',en:'Correct!'});fig.innerHTML=handsSVG({hand:cur.hand,finger:cur.finger,showAll:true})}else{mistakes++;status.className='status bad';status.textContent=t({el:'Όχι. Μέτρα από τον αντίχειρα: ο αντίχειρας είναι το 1.',en:'No. Count from the thumb: the thumb is 1.'});fig.innerHTML=handsSVG({hand:cur.hand,finger:cur.finger,showAll:true})}
    round++;later(nextRound,n===cur.finger?800:2200)};
  bStart.addEventListener('click',()=>{q=[];round=0;mistakes=0;bStart.classList.add('hidden');pad.classList.remove('hidden');nextRound()});
  return card}

/* play finger N of a hand (keyboard) */
const POS={R:{1:60,2:62,3:64,4:65,5:67},L:{5:48,4:50,3:52,2:53,1:55}};
function exFingerPlay(lessonId,def){
  const {card,key}=exCard(lessonId,def,'hand');
  const prompt=h('div',{class:'prompt'});const status=h('div',{class:'status'});const bStart=h('button',{class:'btn sm'},t(S.begin));
  card.append(prompt,h('div',{class:'ex-row',style:'justify-content:center'},bStart),status);
  const ROUNDS=8;let round,mistakes,cur,running=false,missThis;
  const showPos=()=>{Piano.clearMarks();for(const hd of['L','R'])for(const f in POS[hd])Piano.mark(POS[hd][f],'hint','')};
  const nextRound=()=>{if(round>=ROUNDS){running=false;prompt.textContent='';Piano.clearMarks();bStart.textContent=t(S.again);finishEx(lessonId,key,card,starsFromMistakes(mistakes));return}
    const hd=Math.random()<.5?'L':'R';let f=1+Math.floor(Math.random()*5);if(cur&&cur.hand===hd&&cur.finger===f)f=f%5+1;cur={hand:hd,finger:f};missThis=0;showPos();
    prompt.innerHTML=t(hd==='R'?S.right:S.left)+' · '+t(S.finger)+' <b style="color:var(--acc);font-weight:normal">'+f+'</b><small>'+(round+1)+' / '+ROUNDS+'</small>'};
  const obj={card,label:t(def.title),onNote(m){if(!running)return;const target=POS[cur.hand][cur.finger];
    if(m===target){Piano.flash(m,true);status.className='status ok';status.textContent=t({el:'Σωστά — ',en:'Right — '})+nn(m)+'.';running=false;round++;later(()=>{running=true;nextRound()},650)}
    else{Piano.flash(m,false);mistakes++;missThis++;status.className='status bad';status.textContent=t({el:'Όχι. Βάλε τα χέρια στις κόκκινες θέσεις και μέτρα από τον αντίχειρα.',en:'No. Put your hands on the red spots and count from the thumb.'});
      if(missThis>=1){for(const f in POS[cur.hand])Piano.mark(POS[cur.hand][f],'hint',f)}}},stop(){running=false}};
  bStart.addEventListener('click',()=>{Audio.init();activate(obj);round=0;mistakes=0;cur=null;running=true;status.textContent='';nextRound();Piano.scrollTo(57,true)});
  return card}

/* ============ score widget ============ */
function scoreWidget(lessonId,sc){
  const key=lessonId+'.'+sc.id;
  const card=h('div',{class:'plate score'});
  const head=h('div',{class:'ex-head'},h('div',{class:'ex-ico',html:ICON.score}),h('div',{class:'ex-tt'},h('div',{class:'ex-kick'},t(S.scoreK)+(sc.sub?' · '+t(sc.sub):'')),h('h4',null,t(sc.title))),sc.follow?h('span',{class:'exstars',html:starsHTML(progress.stars[key]||0)}):null);
  const paper=h('div',{class:'paper'});const nota=h('div',{class:'notation'});paper.appendChild(nota);
  const fb=h('div',{class:'fallback-note hidden'},t(S.fallback));
  const bPlay=h('button',{class:'btn sm',html:ICON.play+t(S.listen)});const bYou=sc.follow?h('button',{class:'btn sm ghost'},t(S.playYou)):null;
  let tempo=sc.tempo||84;const bTempo=h('button',{class:'btn sm ghost'},t(S.normal));
  const cnt=h('div',{class:'cnt'},'·');const status=h('div',{class:'status'});
  card.append(head,sc.text?h('p',{class:'ex-txt',html:t(sc.text),style:'margin-top:8px'}):null,paper,fb,h('div',{class:'score-ctl'},bPlay,bYou,bTempo,cnt),status);
  let noteEls=[],perLine=0,mode='abc';
  const render=()=>{const w=card.clientWidth||nota.clientWidth||340;const pl=w<560?2:4;if(pl===perLine&&noteEls.length)return;perLine=pl;
    if(window.ABCJS&&mode==='abc'){try{nota.innerHTML='';ABCJS.renderAbc(nota,toAbc(sc,pl),{add_classes:true,responsive:'resize',staffwidth:pl===2?330:640,paddingtop:4,paddingbottom:4,paddingleft:4,paddingright:8,scale:1});
        noteEls=[...nota.querySelectorAll('.abcjs-note')];if(noteEls.length!==sc.notes.length)throw new Error('note count');fb.classList.add('hidden');return}catch(e){mode='svg'}}
    nota.innerHTML=staffSVG(sc,{perLine:pl});noteEls=[...nota.querySelectorAll('.nt')].sort((a,b)=>a.dataset.i-b.dataset.i)};
  const hl=i=>{noteEls.forEach(e=>e.classList.remove('hl'));if(i!=null&&noteEls[i])noteEls[i].classList.add('hl')};
  const timers=[];let playing=false;
  const stopPlay=()=>{timers.forEach(clearTimeout);timers.length=0;Audio.stopScheduled();playing=false;bPlay.innerHTML=ICON.play+t(S.listen);hl(null);cnt.textContent='·'};
  const obj={card,label:t(sc.title),stop(){stopPlay();following=false;Piano.clearMarks();hl(null)}};
  bPlay.addEventListener('click',()=>{if(playing){stopPlay();return}const c=Audio.init();if(!c){status.textContent=t(S.noAudio);return}
    activate(obj);following=false;playing=true;bPlay.innerHTML=ICON.stop+t(S.stop);const spb=60/tempo,per=sc.meter[0];const t0=c.currentTime+.15;
    let total=sc.notes.reduce((a,n)=>a+n.b,0);
    for(let k=0;k<per+total;k++){const when=t0+k*spb;Audio.click(when,k%per===0,k<per?.9:.35);timers.push(setTimeout(()=>{cnt.textContent=String(k%per+1)},Math.max(0,(when-c.currentTime)*1000)))}
    let tt=t0+per*spb;sc.notes.forEach((n,i)=>{Audio.playNote(n.m,tt,n.b*spb*.96,.75);const d=(tt-c.currentTime)*1000;timers.push(setTimeout(()=>{hl(i);Piano.light(n.m,n.b*spb*900)},Math.max(0,d)));tt+=n.b*spb});
    timers.push(setTimeout(()=>stopPlay(),(tt-c.currentTime)*1000+400))});
  bTempo.addEventListener('click',()=>{tempo=tempo===(sc.tempo||84)?Math.round((sc.tempo||84)*.72):(sc.tempo||84);bTempo.textContent=t(tempo===(sc.tempo||84)?S.normal:S.slow)});
  let following=false,fi=0,fMist=0,missHere=0;
  const markNext=()=>{Piano.clearMarks();const n=sc.notes[fi];if(n){Piano.mark(n.m,'next',n.f||'');hl(fi)}};
  if(bYou){bYou.addEventListener('click',()=>{stopPlay();Audio.init();activate(obj);following=true;fi=0;fMist=0;missHere=0;status.className='status';status.textContent=t({el:'Παίξε τη φωτισμένη νότα. Η εφαρμογή σε περιμένει.',en:'Play the highlighted note. The app waits for you.'});markNext();Piano.scrollTo(sc.notes[0].m+5,true)});
    obj.onNote=m=>{if(!following)return;const n=sc.notes[fi];if(m===n.m){Piano.flash(m,true);fi++;missHere=0;if(fi>=sc.notes.length){following=false;hl(null);Piano.clearMarks();bYou.textContent=t(S.again);finishEx(lessonId,key,card,starsFromMistakes(fMist));return}markNext()}else{Piano.flash(m,false);fMist++;missHere++;status.className='status bad';status.textContent=t({el:'Ψάχνουμε ',en:'We need '})+nn(n.m)+(n.f?' ('+t(S.finger)+' '+n.f+')':'')+'.'}}}
  card._render=render;
  requestAnimationFrame(()=>render());
  if(!window.ABCJS){mode='svg';loadAbc().then(ok=>{if(!card.isConnected)return;if(ok){mode='abc';perLine=0;render()}else{fb.classList.remove('hidden')}})}
  return card}

/* ============ exercise frame ============ */
function exCard(lessonId,def,kind){
  const key=lessonId+'.'+def.id;const st=progress.stars[key]||0;
  const card=h('div',{class:'plate ex','data-ex':key});
  card.appendChild(h('div',{class:'ex-head'},h('div',{class:'ex-ico',html:ICON[kind]||ICON.notes}),
    h('div',{class:'ex-tt'},h('div',{class:'ex-kick'},t(S.exK)+' '+lessonId+'.'+(++exCounter)),h('h4',null,t(def.title))),h('span',{class:'exstars',html:starsHTML(st)})));
  if(def.text)card.appendChild(h('p',{class:'ex-txt',html:t(def.text)}));
  return {card,key}}
let exCounter=0;
function finishEx(lessonId,key,card,stars,msg){
  const prev=progress.stars[key]||0;if(stars>prev){progress.stars[key]=stars;saveProgress()}
  const se=card.querySelector('.exstars');if(se)se.innerHTML=starsHTML(Math.max(prev,stars));
  const status=card.querySelector('.status');if(status){status.className='status '+(stars>0?'ok':'bad');status.innerHTML=(msg?esc(msg)+' ':'')+(stars>=2?t(S.great)+' ':'')+(stars>0?starsHTML(stars):'')+(stars<3?'<span class="again">'+t(S.tryAgain)+'</span>':'')}
  checkLessonDone(lessonId)}
const starsFromMistakes=n=>n===0?3:n<=2?2:1;
function checkLessonDone(id){const d=LD(id);if(!d||!d.ex||progress.done[id])return;
  if(d.ex.every(e=>(progress.stars[id+'.'+e]||0)>=1)){progress.done[id]=1;saveProgress();toast(t(S.completeToast));updMark(id);toc(id)}}

/* ===================================================================================================
   EXERCISE TOOLKIT · src/toolkit.js · inlined into course.js by build.py (same scope as the engine)
   Writers never edit this file: they only call H.ex(kind, def) and H.notation(abc). Full reference: WRITERS.md.
   Kinds added here: seq · scale · chord · read · piece · rhythm · ear · names · compare
   (find, fq, fp and the legacy score stay in course.js).
   =================================================================================================== */

/* ---------- small helpers ---------- */
const app=(el,...xs)=>{xs.forEach(x=>{if(x!=null&&x!==false)el.append(x)});return el};
const toMidi=x=>typeof x==='number'?x:P(String(x).trim());
const noteList=v=>v==null?[]:(typeof v==='string'?v.trim().split(/[\s,]+/).filter(Boolean):v).map(toMidi);
const isFlatName=x=>typeof x==='string'&&/^[A-G]b/.test(x);
/* writer mistakes are reported with console.error, so `test.py --level N` fails until they are fixed */
const writerErr=(lessonId,id,msg)=>console.error(`[lesson ${lessonId} · exercise ${id}] ${msg}`);
function rangeCheck(lessonId,id,ms){const bad=ms.filter(m=>m<Piano.from||m>Piano.to);if(bad.length)writerErr(lessonId,id,`notes outside the lesson keyboard (${Piano.from}–${Piano.to}): ${bad.join(',')} — set range in the lesson object`)}
function starsFor(mistakes,steps){if(mistakes===0)return 3;return mistakes<=Math.max(2,Math.round((steps||0)*.06))?2:1}
function ensureVisible(m){const k=Piano.keys[m],sc=$('#kbScroll');if(!k||!sc)return;const r=k.getBoundingClientRect(),rs=sc.getBoundingClientRect();if(r.left<rs.left+4||r.right>rs.right-4)Piano.scrollTo(m,true)}
const L10N={
  play:{el:'Παίξε:',en:'Play:'},nice:{el:'Ωραία!',en:'Nice!'},was:{el:'Αυτό ήταν ',en:'That was '},need:{el:'. Ψάχνουμε ',en:'. We need '},
  together:{el:'Πάτα τα πλήκτρα μαζί, σχεδόν την ίδια στιγμή.',en:'Press the keys together, at almost the same moment.'},
  hearAgain:{el:'Ξανά άκου',en:'Hear again'},correct:{el:'Σωστά!',en:'Correct!'},
  notQuite:{el:'Όχι ακριβώς. Ήταν: ',en:'Not quite. It was: '},up:{el:'Ανεβαίνει',en:'Goes up'},down:{el:'Κατεβαίνει',en:'Goes down'},
  whichName:{el:'Πώς λέγεται το φωτισμένο πλήκτρο;',en:'What is the name of the lit key?'},
  findKey:{el:'Πάτα ένα',en:'Press a'},findExact:{el:'Πάτα στο πιάνο τη νότα του πενταγράμμου',en:'Press the note on the staff'},
  yourTurn:{el:'Σειρά σου: παίξε ό,τι άκουσες.',en:'Your turn: play what you heard.'},
  listenFirst:{el:'Άκου πρώτα. Μετά παίξε το ίδιο.',en:'Listen first. Then play the same.'},
  rhythmOff:{el:'Οι νότες σωστές, ο ρυθμός θέλει λίγη δουλειά.',en:'Right notes; the rhythm needs a little work.'},
  both:{el:'Και τα δύο',en:'Both hands'},rh:{el:'Δεξί',en:'Right'},lh:{el:'Αριστερό',en:'Left'},
  loop:{el:'Επανάληψη μέτρων',en:'Loop bars'},from:{el:'από',en:'from'},to:{el:'ως',en:'to'},metro:{el:'Μετρονόμος',en:'Metronome'},
  tempo:{el:'Τέμπο',en:'Tempo'},waits:{el:'Παίξε τις φωτισμένες νότες. Η εφαρμογή σε περιμένει.',en:'Play the highlighted notes. The app waits for you.'},
  evenNo:{el:'Προσπάθησε να είναι πιο ίσες οι νότες, σαν ρολόι.',en:'Try to make the notes more even, like a clock.'},
  evenOk:{el:'Ίσες, σταθερές νότες.',en:'Even, steady notes.'},
  hand:{R:{el:'Δεξί χέρι',en:'Right hand'},L:{el:'Αριστερό χέρι',en:'Left hand'}},
};
const IV={m2:[1,'2η μικρή','minor 2nd'],M2:[2,'2η μεγάλη','major 2nd'],m3:[3,'3η μικρή','minor 3rd'],M3:[4,'3η μεγάλη','major 3rd'],P4:[5,'4η καθαρή','perfect 4th'],
  TT:[6,'τρίτονο','tritone'],P5:[7,'5η καθαρή','perfect 5th'],m6:[8,'6η μικρή','minor 6th'],M6:[9,'6η μεγάλη','major 6th'],m7:[10,'7η μικρή','minor 7th'],M7:[11,'7η μεγάλη','major 7th'],P8:[12,'οκτάβα','octave']};
const CHQ={maj:[[0,4,7],'μείζονα','major'],min:[[0,3,7],'ελάσσονα','minor'],dim:[[0,3,6],'ελαττωμένη','diminished'],aug:[[0,4,8],'αυξημένη','augmented'],
  dom7:[[0,4,7,10],'7η δεσπόζουσας','dominant 7th'],maj7:[[0,4,7,11],'μείζονα 7η','major 7th'],min7:[[0,3,7,10],'ελάσσονα 7η','minor 7th']};
const lab3=a=>LANG==='el'?a[1]:a[2];

/* ===================================================================================================
   ABC PARSER (subset, documented in WRITERS.md § Notation)
   returns {meter:[n,d], qpm, voices:[{id,clef,lines:[[ev…]…],events:[ev…],count}], bars:[{t,d,flags}], warnings}
   ev = {v, t(quarters from start), d(quarters), rest, notes:[{m,step,acc,f,tieIn,tieOut}], bar, line, i (index among the voice's non-rest events), lyr}
   =================================================================================================== */
const KEYS_FIFTHS={C:0,G:1,D:2,A:3,E:4,B:5,'F#':6,'C#':7,F:-1,Bb:-2,Eb:-3,Ab:-4,Db:-5,Gb:-6,Cb:-7};
const MINOR_FIFTHS={A:0,E:1,B:2,'F#':3,'C#':4,'G#':5,'D#':6,D:-1,G:-2,C:-3,F:-4,Bb:-5,Eb:-6};
function keySig(fifths){const sig={};const sh='FCGDAEB',fl='BEADGCF';if(fifths>0)for(let i=0;i<fifths;i++)sig[sh[i]]=1;else for(let i=0;i<-fifths;i++)sig[fl[i]]=-1;return sig}
function parseKey(s,warn){s=(s||'C').trim();let clef=null;const cm=/clef=(\w+)/.exec(s);if(cm)clef=cm[1];s=s.replace(/clef=\w+/,'').replace(/(treble|bass)\b/,x=>{clef=clef||x;return ''}).trim();
  if(/^none/i.test(s)||s==='')return{fifths:0,clef};
  const m=/^([A-G][#b]?)\s*(m|min|minor|maj|major|ion|aeo)?\b/i.exec(s);if(!m){warn('unknown key '+s);return{fifths:0,clef}}
  const minor=m[2]&&/^(m|min|minor|aeo)$/i.test(m[2]);const f=(minor?MINOR_FIFTHS:KEYS_FIFTHS)[m[1]];if(f==null)warn('unsupported key '+s);return{fifths:f||0,clef}}
const LETTER_PC={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
function parseAbc(src){
  const warnings=[];const warn=m=>{if(!warnings.includes(m))warnings.push(m)};
  let meter=[4,4],unit=null,qpm=null,fifths=0;const voices=[];const vmap={};
  const voice=(id,clef)=>{if(!vmap[id]){vmap[id]={id,clef:clef||'treble',lines:[],events:[],count:0,t:0,bar:0,line:-1,acc:{},curLine:null,lastEv:null,fifths:null,pendingLyr:null};voices.push(vmap[id])}else if(clef)vmap[id].clef=clef;return vmap[id]};
  let cur=null;let started=false;const barFlags=[];/* per bar of voice 1: {startRepeat,endRepeat,volta,final} */
  const lines=String(src).replace(/\r/g,'').split('\n');
  const setV=(spec)=>{const m=/^\s*(\S+)(.*)$/.exec(spec);if(!m)return;const cl=/clef=(\w+)/.exec(m[2]);const v=voice(m[1],cl?cl[1]:null);if(/\bbass\b/.test(m[2])&&!cl)v.clef='bass';cur=v};
  for(let raw of lines){
    let line=raw.replace(/%.*$/,'');if(/^%%/.test(raw))continue;
    if(!line.trim())continue;
    const hm=/^([A-Za-z]):(.*)$/.exec(line);
    if(hm&&!/^[|\[]/.test(line)){const [_,f,v]=hm;const val=v.trim();
      if(f==='M'){if(val==='C')meter=[4,4];else if(val==='C|')meter=[2,2];else{const mm=/^\(?([\d+]+)\)?\/(\d+)/.exec(val);if(mm)meter=[mm[1].split('+').reduce((a,b)=>a+ +b,0),+mm[2]];else warn('meter '+val)}}
      else if(f==='L'){const mm=/^(\d+)\/(\d+)/.exec(val);if(mm)unit=+mm[1]/+mm[2]}
      else if(f==='Q'){const mm=/(?:(\d+)\/(\d+)\s*=\s*)?(\d+)/.exec(val);if(mm){const beat=mm[1]?+mm[1]/+mm[2]:.25;qpm=+mm[3]*beat*4}}
      else if(f==='K'){const k=parseKey(val,warn);if(cur){cur.fifths=k.fifths;if(k.clef)cur.clef=k.clef==='bass'?'bass':'treble'}else{fifths=k.fifths;if(k.clef)voice('1',k.clef==='bass'?'bass':'treble')}}
      else if(f==='V'){setV(val)}
      continue}
    /* music line */
    if(unit==null)unit=(meter[0]/meter[1]<.75)?1/16:1/8;
    if(!cur)cur=voice('1');
    const iv=/^\s*\[V:\s*([^\]]+)\]\s*/.exec(line);if(iv){setV(iv[1]);line=line.slice(iv[0].length)}
    started=true;parseMusicLine(line,cur);
  }
  function parseMusicLine(s,v){
    v.line++;const L=[];v.lines.push(L);v.curLine=L;
    let i=0;let pendF=null,tuplet=null,broken=null;const sig=keySig(v.fifths!=null?v.fifths:fifths);
    const isV1=()=>v===voices[0];
    const flag=(k,val)=>{if(!isV1())return;(barFlags[v.bar]=barFlags[v.bar]||{})[k]=val===undefined?true:val};
    const lenAt=()=>{let num='',den='';while(/\d/.test(s[i]||''))num+=s[i++];let d=1;
      if(s[i]==='/'){let sl=0;while(s[i]==='/'){sl++;i++}while(/\d/.test(s[i]||''))den+=s[i++];d=den?+den:Math.pow(2,sl);if(den&&sl>1)d*=Math.pow(2,sl-1)}
      return (num?+num:1)/d};
    const pitchAt=()=>{let acc=null;while('^_='.includes(s[i])&&s[i]){const c=s[i++];acc=acc==null?0:acc;acc+=c==='^'?1:c==='_'?-1:0;if(c==='=')acc='n'}
      const ch=s[i];if(!/[A-Ga-g]/.test(ch||''))return null;i++;const up=ch===ch.toUpperCase();const Lt=ch.toUpperCase();let oct=up?4:5;
      while(s[i]==="'"||s[i]===','){oct+=s[i]==="'"?1:-1;i++}
      const step='CDEFGAB'.indexOf(Lt)+7*oct;let alter;
      if(acc!=null){alter=acc==='n'?0:acc;v.acc[step]=alter}else if(step in v.acc)alter=v.acc[step];else alter=sig[Lt]||0;
      const m=12*(oct+1)+LETTER_PC[Lt]+alter;return{m,step,acc:acc==null?null:acc}};
    const push=(notes,len,rest)=>{let d=len*unit*4;if(tuplet){d*=tuplet.q/tuplet.p;if(--tuplet.n<=0)tuplet=null}
      if(broken){d*=broken;broken=null}
      const ev={v:voices.indexOf(v),t:v.t,d,rest:!!rest,notes:notes||[],bar:v.bar,line:v.line,i:rest?-1:v.count++,f:pendF};
      if(pendF&&notes&&notes.length){notes[notes.length-1].f=pendF}pendF=null;
      if(!rest&&v.lastEv&&!v.lastEv.rest){for(const n of ev.notes){const p=v.lastEv.notes.find(x=>x.tieOut&&x.m===n.m);if(p)n.tieIn=true}}
      v.t+=d;v.events.push(ev);L.push(ev);v.lastEv=ev;return ev};
    while(i<s.length){const c=s[i];
      if(c===' '||c==='\t'||c==='`'||c==='y'||c==='\\'){i++;continue}
      if(c==='"'){const j=s.indexOf('"',i+1);i=j<0?s.length:j+1;continue}
      if(c==='!'||c==='+'){const j=s.indexOf(c,i+1);const dec=s.slice(i+1,j<0?s.length:j);i=j<0?s.length:j+1;if(/^[0-5]$/.test(dec))pendF=+dec;continue}
      if(c==='{'){const j=s.indexOf('}',i);i=j<0?s.length:j+1;warn('grace notes are not supported (left out)');continue}
      if(c==='('){if(/\d/.test(s[i+1])){const p=+s[i+1];i+=2;let q=p===3?2:p===2?3:p===4?3:2,n=p;const mm=/^:(\d*)(?::(\d+))?/.exec(s.slice(i));if(mm){if(mm[1])q=+mm[1];if(mm[2])n=+mm[2];i+=mm[0].length}tuplet={p,q,n}}else i++;continue}
      if(c===')'||'.~HLMOPSTuv'.includes(c)){i++;continue}
      if(c==='&'){warn('voice overlay (&) is not supported: use V:1 / V:2');i++;continue}
      if(c==='>'||c==='<'){let k=0;while(s[i]===c){k++;i++}const a=c==='>'?1+(1-Math.pow(.5,k)):Math.pow(.5,k);const b=2-a;const last=v.lastEv;
        if(last){const nd=last.d*a;v.t+=nd-last.d;last.d=nd}broken=b;continue}
      if(c==='-'){if(v.lastEv)v.lastEv.notes.forEach(n=>n.tieOut=true);i++;continue}
      if(c==='['&&/^\[[A-Za-z]:/.test(s.slice(i))){const j=s.indexOf(']',i);const fld=s.slice(i+1,j);i=j+1;const f=fld[0],val=fld.slice(2);
        if(f==='V'){warn('[V:] must be at the start of a line');continue}
        if(f==='K'){const k=parseKey(val,warn);v.fifths=k.fifths;Object.assign(sig,keySig(k.fifths));for(const kk in sig)if(!keySig(k.fifths)[kk])delete sig[kk]}
        if(f==='L'){const mm=/^(\d+)\/(\d+)/.exec(val);if(mm)unit=+mm[1]/+mm[2]}
        if(f==='M'){const mm=/^(\d+)\/(\d+)/.exec(val);if(mm)meter=[+mm[1],+mm[2]]}
        continue}
      if(c==='|'||c===':'||(c==='['&&/^\[[|\d]/.test(s.slice(i)))){let j=i;
        while(j<s.length){const ch=s[j];if(ch==='|'||ch===':'){j++;continue}if(ch===']'&&s[j-1]==='|'){j++;continue}if(ch==='['&&j===i&&/[|\d]/.test(s[j+1]||'')){j++;continue}break}
        let tok=s.slice(i,j);i=j;
        let volta=null;if(/[\[|]$/.test(tok)&&/\d/.test(s[i])){volta=+s[i];i++;while(s[i]===','||/\d/.test(s[i]))i++}
        if(tok.startsWith('[')&&tok.length===1&&volta==null){continue}
        const endRep=/^:/.test(tok),startRep=/:$/.test(tok);
        const hasNotes=v.events.length&&v.events[v.events.length-1].bar===v.bar;
        if(hasNotes){if(endRep)flag('endRepeat');if(/\|\]|\|\|/.test(tok))flag('final',tok);v.bar++;v.acc={}}
        else if(endRep&&v.bar>0&&isV1()){(barFlags[v.bar-1]=barFlags[v.bar-1]||{}).endRepeat=true}
        if(startRep)flag('startRepeat');if(volta!=null)flag('volta',volta);
        continue}
      if(c==='['){i++;const notes=[];while(i<s.length&&s[i]!==']'){if(s[i]==='!'){const j=s.indexOf('!',i+1);const dec=s.slice(i+1,j);if(/^[0-5]$/.test(dec))pendF=+dec;i=j+1;continue}
          const p=pitchAt();if(!p){i++;continue}const ln=lenAt();p.len=ln;if(s[i]==='-'){p.tieOut=true;i++}if(pendF){p.f=pendF;pendF=null}notes.push(p)}
        i++;const ln=lenAt();const inner=notes.length?notes[0].len:1;const ev=push(notes,ln*inner);ev.notes.forEach(n=>delete n.len);continue}
      if(c==='z'||c==='x'){i++;push(null,lenAt(),true);continue}
      if(c==='Z'){i++;const n=lenAt();for(let k=0;k<n;k++){push(null,meter[0]/meter[1]/unit,true)}continue}
      if('^_=ABCDEFGabcdefg'.includes(c)){const f0=pendF;const p=pitchAt();if(!p){i++;continue}if(f0){p.f=f0}const ev=push([p],lenAt());if(f0)ev.notes[0].f=f0;continue}
      warn('unknown symbol "'+c+'" in: '+s.trim().slice(0,40));i++}
  }
  if(!voices.length)voice('1');
  /* bars from voice 1 */
  const v1=voices[0];const nb=Math.max(...voices.map(v=>v.events.length?v.events[v.events.length-1].bar+1:0),0);
  const bars=[];for(let b=0;b<nb;b++){const ev=v1.events.filter(e=>e.bar===b);const t0=ev.length?ev[0].t:(bars[b-1]?bars[b-1].t+bars[b-1].d:0);const d=ev.reduce((a,e)=>a+e.d,0);bars.push({t:t0,d,flags:barFlags[b]||{}})}
  voices.forEach((v,vi)=>{if(vi>0){const tot=v.events.reduce((a,e)=>a+e.d,0),tot1=v1.events.reduce((a,e)=>a+e.d,0);if(Math.abs(tot-tot1)>1e-6)warn(`voice ${v.id} lasts ${tot} beats but voice ${v1.id} lasts ${tot1}: the hands must add up to the same length`)}
    delete v.acc;delete v.lastEv;delete v.curLine;v.lines=v.lines.filter(l=>l.length)});
  return{meter,qpm,unit,fifths,voices,bars,warnings,nv:voices.length}}
/* order of bars when played, with repeats |: :| and endings [1 [2 */
function playOrder(sc){const B=sc.bars;const n=B.length;let cv=null;
  B.forEach((bar,k)=>{if(bar.flags.volta!=null)cv=bar.flags.volta;else if(bar.flags.startRepeat)cv=null;bar.volta=cv;if(bar.flags.endRepeat||bar.flags.final)cv=null});
  const out=[];let start=0,pass=1,b=0,guard=0;
  while(b<n&&guard++<4000){const bar=B[b],f=bar.flags;if(f.startRepeat&&pass===1)start=b;
    const skip=(bar.volta===1&&pass===2)||(bar.volta===2&&pass===1);
    if(!skip)out.push(b);
    if(!skip&&f.endRepeat&&pass===1){pass=2;b=start;continue}
    if(!skip&&pass===2&&(f.endRepeat||(bar.volta===2&&(b+1>=n||B[b+1].volta!==2))))pass=1;
    b++}
  return out}
/* steps for "you play": time points of the chosen voices, with the notes to press (tie continuations left out) */
function buildSteps(sc,hands,barsSel){const vs=sc.voices.map((v,i)=>i).filter(i=>hands==='both'||sc.nv<2||(hands==='R'?i===0:i===1));
  const order=playOrder(sc).filter(b=>!barsSel||(b>=barsSel[0]&&b<=barsSel[1]));const steps=[];let offset=0;
  for(const b of order){const bar=sc.bars[b];const map=new Map();
    for(const vi of vs)for(const e of sc.voices[vi].events)if(e.bar===b&&!e.rest){const k=Math.round((e.t-bar.t)*1000);if(!map.has(k))map.set(k,{t:offset+e.t-bar.t,bar:b,notes:[],evs:[]});const st=map.get(k);st.evs.push(e);for(const n of e.notes)if(!n.tieIn)st.notes.push({m:n.m,f:n.f,v:vi})}
    [...map.keys()].sort((a,b2)=>a-b2).forEach(k=>{const st=map.get(k);if(st.notes.length)steps.push(st)});offset+=bar.d}
  return steps}
/* timeline for playback: every sounding note with absolute time (repeats expanded) */
function buildTimeline(sc,barsSel){const order=playOrder(sc).filter(b=>!barsSel||(b>=barsSel[0]&&b<=barsSel[1]));const out=[];let offset=0;
  for(const b of order){const bar=sc.bars[b];for(const v of sc.voices)for(const e of v.events)if(e.bar===b){const t0=offset+e.t-bar.t;
      if(!e.rest){const notes=e.notes.filter(n=>!n.tieIn).map(n=>{let d=e.d;if(n.tieOut){let k=v.events.indexOf(e)+1;while(k<v.events.length){const nx2=v.events[k];const c=nx2.notes.find(x=>x.m===n.m&&x.tieIn);if(!c)break;d+=nx2.d;if(!c.tieOut)break;k++}}return{m:n.m,d}});out.push({t:t0,ev:e,notes})}}
    offset+=bar.d}
  return{events:out.sort((a,b)=>a.t-b.t),total:offset}}

/* ===================================================================================================
   BUILT-IN ENGRAVER: treble, bass or grand staff, used offline and for the small quiz staves
   =================================================================================================== */
const SG={treble:{bottom:30,mid:34},bass:{bottom:18,mid:22}};/* diatonic step of the bottom line and the middle line */
const MUSIC_FONT="Bravura,'Noto Music','Apple Symbols','Segoe UI Symbol',FreeSerif,serif";
function engrave(sc,opt){opt=opt||{};const ink='#1d1914',G=10;/* line gap */
  const nv=sc.voices.length,grand=nv>1;const staffGap=grand?(opt.staffGap||56):0;
  const lines=Math.max(...sc.voices.map(v=>v.lines.length));const sysH=40+staffGap+(grand?110:118)+(opt.lyrics?14:0);
  const ks=keySig(sc.fifths||0);const ksN=Math.abs(sc.fifths||0);
  let out='',maxW=0;
  const yOf=(step,clef,top)=>top+40-(step-SG[clef].bottom)*5;
  for(let li=0;li<lines;li++){const top0=li*sysH+38;const staves=sc.voices.map((v,vi)=>({v,vi,top:top0+vi*(40+staffGap),clef:v.clef}));
    const evs=[];staves.forEach(st=>(st.v.lines[li]||[]).forEach(e=>evs.push({e,st})));if(!evs.length)continue;
    /* columns: one per distinct time; space by the shortest duration starting there */
    const tset=[...new Set(evs.map(x=>Math.round(x.e.t*1000)))].sort((a,b)=>a-b);const barAt=new Set();
    staves.forEach(st=>{const L=st.v.lines[li]||[];L.forEach((e,k)=>{if(k>0&&L[k-1].bar!==e.bar)barAt.add(Math.round(e.t*1000))})});
    const lead=34+(ksN*9)+(li===0?30:6)+(opt.clefless?0:0);let x=lead+8;const X={};
    tset.forEach((tk,k)=>{if(barAt.has(tk))x+=14;X[tk]=x;const ds=evs.filter(o=>Math.round(o.e.t*1000)===tk).map(o=>o.e.d);const d=Math.min(...ds);
      const acc=evs.some(o=>Math.round(o.e.t*1000)===tk&&o.e.notes.some(n=>n.acc!=null));if(acc){X[tk]+=8;x+=8}
      x+=Math.max(26,18+30*Math.sqrt(d))});
    const endX=x+6;maxW=Math.max(maxW,endX+4);
    /* staves */
    staves.forEach(st=>{for(let k=0;k<5;k++)out+=`<line x1="4" y1="${st.top+k*G}" x2="${endX}" y2="${st.top+k*G}" stroke="${ink}" stroke-width="1"/>`;
      out+=st.clef==='bass'?`<text x="7" y="${st.top+31}" font-size="38" fill="${ink}" font-family="${MUSIC_FONT}">&#x1D122;</text>`:`<text x="7" y="${st.top+31}" font-size="46" fill="${ink}" font-family="${MUSIC_FONT}">&#x1D11E;</text>`;
      /* key signature */
      const ord=sc.fifths>0?'FCGDAEB':'BEADGCF';const T={treble:{F:38,C:35,G:39,D:36,A:33,E:37,B:34},bass:{F:24,C:21,G:25,D:22,A:19,E:23,B:20}};
      const Tf={treble:{B:34,E:37,A:33,D:36,G:32,C:35,F:31},bass:{B:20,E:23,A:19,D:22,G:18,C:21,F:17}};
      for(let k=0;k<ksN;k++){const L=ord[k];const step=(sc.fifths>0?T:Tf)[st.clef][L];out+=`<text x="${36+k*9}" y="${yOf(step,st.clef,st.top)+(sc.fifths>0?5:4)}" font-size="${sc.fifths>0?17:19}" fill="${ink}" font-family="Georgia,serif" text-anchor="middle">${sc.fifths>0?'♯':'♭'}</text>`}
      if(li===0){const mx=36+ksN*9+10;out+=`<text x="${mx}" y="${st.top+18}" text-anchor="middle" font-size="21" font-weight="bold" fill="${ink}" font-family="Georgia,serif">${sc.meter[0]}</text><text x="${mx}" y="${st.top+38}" text-anchor="middle" font-size="21" font-weight="bold" fill="${ink}" font-family="Georgia,serif">${sc.meter[1]}</text>`}
      const lastSys=li===lines-1;
      [...barAt].forEach(tk=>{out+=`<line x1="${X[tk]-14}" y1="${st.top}" x2="${X[tk]-14}" y2="${st.top+40}" stroke="${ink}" stroke-width="1.2"/>`});
      out+=lastSys?`<line x1="${endX-5}" y1="${st.top}" x2="${endX-5}" y2="${st.top+40}" stroke="${ink}" stroke-width="1.2"/><line x1="${endX-1.5}" y1="${st.top}" x2="${endX-1.5}" y2="${st.top+40}" stroke="${ink}" stroke-width="4"/>`:`<line x1="${endX}" y1="${st.top}" x2="${endX}" y2="${st.top+40}" stroke="${ink}" stroke-width="1.2"/>`});
    if(grand){const a=staves[0].top,b=staves[staves.length-1].top+40;out+=`<line x1="4" y1="${a}" x2="4" y2="${b}" stroke="${ink}" stroke-width="1.4"/><path d="M2 ${a} q-7 ${(b-a)/4} 0 ${(b-a)/2} q-7 ${(b-a)/4} 0 ${(b-a)/2}" fill="none" stroke="${ink}" stroke-width="2.2"/>`}
    else out+=`<line x1="4" y1="${staves[0].top}" x2="4" y2="${staves[0].top+40}" stroke="${ink}" stroke-width="1.2"/>`;
    if(li>0&&opt.barNumbers!==false){const b0=(staves[0].v.lines[li]||[])[0];if(b0)out+=`<text x="6" y="${staves[0].top-12}" font-size="10" fill="#6b6258" font-family="Georgia,serif">${b0.bar+1}</text>`}
    /* notes */
    staves.forEach(st=>{const L=st.v.lines[li]||[];const mid=SG[st.clef].mid;
      /* beams: eighths and shorter inside one beat */
      const beatLen=sc.meter[1]===8&&sc.meter[0]%3===0?1.5:1;const groups=[];let g=[];
      L.forEach(e=>{const ok=!e.rest&&e.d<1-1e-6&&!(e.d>=.75&&e.d<1);const beatIdx=Math.floor((e.t+1e-6)/beatLen);if(ok&&g.length&&g[0]._b===beatIdx){g.push(e)}else{if(g.length>1)groups.push(g);g=ok?[e]:[]}if(ok)e._b=beatIdx});if(g.length>1)groups.push(g);
      const beamed=new Map();groups.forEach(gr=>{const all=gr.flatMap(e=>e.notes.map(n=>n.step));const avg=all.reduce((a,b)=>a+b,0)/all.length;const up=avg<mid;gr.forEach(e=>beamed.set(e,{gr,up}))});
      const stemEnd={};
      L.forEach(e=>{const tk=Math.round(e.t*1000);const cx=X[tk];let g2='';
        if(e.rest){const y=st.top;const d=e.d;
          if(d>=4-1e-6||(d>=sc.meter[0]*4/sc.meter[1]-1e-6&&e.t===(st.v.lines[li][0]||e).t&&L.filter(z=>z.bar===e.bar).length===1))g2+=`<rect x="${cx-6}" y="${y+10}" width="12" height="5" fill="${ink}"/>`;
          else if(d>=2-1e-6)g2+=`<rect x="${cx-6}" y="${y+15}" width="12" height="5" fill="${ink}"/>`;
          else if(d>=1-1e-6)g2+=`<path d="M${cx-3} ${y+6} l6 7 l-5 6 l6 8 q-7 -3 -6 4 q-6 -6 1 -7 l-6 -7 l5 -5z" fill="${ink}"/>`;
          else{g2+=`<circle cx="${cx-2}" cy="${y+16}" r="2.6" fill="${ink}"/><path d="M${cx-2} ${y+17} q4 1 7 -3 l-6 18" fill="none" stroke="${ink}" stroke-width="1.5"/>`;if(d<.5-1e-6)g2+=`<circle cx="${cx-4}" cy="${y+24}" r="2.6" fill="${ink}"/>`}
          if([1.5,3,.75,.375].some(z=>Math.abs(z-d)<1e-6))g2+=`<circle cx="${cx+9}" cy="${y+15}" r="1.8" fill="${ink}"/>`;
          out+=`<g class="rs">${g2}</g>`;return}
        const ys=e.notes.map(n=>yOf(n.step,st.clef,st.top));const steps=e.notes.map(n=>n.step);
        const bm=beamed.get(e);const up=bm?bm.up:(steps.reduce((a,b)=>a+b,0)/steps.length<mid);
        const hollow=e.d>=2-1e-6;const whole=e.d>=4-1e-6;const rx=whole?7.4:6.4;
        /* ledger lines */
        const bot=SG[st.clef].bottom,topS=bot+8;const mn=Math.min(...steps),mx=Math.max(...steps);
        for(let l=bot-2;l>=mn;l-=2){const y=yOf(l,st.clef,st.top);g2+=`<line x1="${cx-11}" y1="${y}" x2="${cx+11}" y2="${y}" stroke="${ink}" stroke-width="1.2"/>`}
        for(let l=topS+2;l<=mx;l+=2){const y=yOf(l,st.clef,st.top);g2+=`<line x1="${cx-11}" y1="${y}" x2="${cx+11}" y2="${y}" stroke="${ink}" stroke-width="1.2"/>`}
        e.notes.forEach((n,k)=>{const cy=ys[k];const near=e.notes.some((o,j)=>j!==k&&Math.abs(o.step-n.step)===1&&(up?o.step<n.step:o.step>n.step));const hx=cx+(near?(up?12:-12):0);
          g2+=`<ellipse cx="${hx}" cy="${cy}" rx="${rx}" ry="4.7" transform="rotate(-20 ${hx} ${cy})" ${hollow?`fill="none" stroke="${ink}" stroke-width="2"`:`fill="${ink}"`}/>`;
          if(n.acc!=null){const sym=n.acc==='n'?'♮':n.acc>0?'♯':'♭';g2+=`<text x="${cx-15}" y="${cy+5}" font-size="17" text-anchor="middle" fill="${ink}" font-family="Georgia,serif">${sym}</text>`}
          if([1.5,3,.75,.375,6].some(z=>Math.abs(z-e.d)<1e-6))g2+=`<circle cx="${hx+11}" cy="${cy-(n.step%2===0?5:0)}" r="1.9" fill="${ink}"/>`;
          if(n.tieOut){g2+=`<path d="M${hx+5} ${cy+(up?7:-7)} q14 ${up?9:-9} 28 0" fill="none" stroke="${ink}" stroke-width="1.3"/>`}});
        if(!whole){const sx=up?cx+5.6:cx-5.6;const y1=up?Math.max(...ys):Math.min(...ys);let y2=up?Math.min(...ys)-34:Math.max(...ys)+34;
          if(bm){const gr=bm.gr;const all=gr.map(z=>z.notes.map(n=>yOf(n.step,st.clef,st.top)));const ext=bm.up?Math.min(...all.flat())-32:Math.max(...all.flat())+32;y2=ext}
          g2+=`<line x1="${sx}" y1="${y1+(up?-1:1)}" x2="${sx}" y2="${y2}" stroke="${ink}" stroke-width="1.5"/>`;stemEnd[e.t]={x:sx,y:y2};
          if(!bm&&e.d<1-1e-6){const fl=e.d<.5-1e-6?2:1;for(let k=0;k<fl;k++){const yy=y2+(up?k*7:-k*7);g2+=up?`<path d="M${sx} ${yy} q2 9 9 14 q3 5 -1 12 q2 -7 -8 -12z" fill="${ink}"/>`:`<path d="M${sx} ${yy} q2 -9 9 -14 q3 -5 -1 -12 q2 7 -8 12z" fill="${ink}"/>`}}}
        const f=e.notes.map(n=>n.f).filter(Boolean);if(f.length&&opt.fingers!==false){const above=st.vi===0||!grand;f.forEach((fv,k)=>{const yy=above?Math.min(st.top-8,Math.min(...ys)-12-(up?34:0))-k*13:Math.max(st.top+54,Math.max(...ys)+18+(up?0:34))+k*13;g2+=`<text x="${cx}" y="${yy}" text-anchor="middle" font-size="13" font-family="Georgia,serif" fill="${ink}">${fv}</text>`})}
        if(opt.lyrics&&e.lyr)g2+=`<text class="lyr" x="${cx}" y="${st.top+74}" text-anchor="middle" font-size="12" font-family="Georgia,serif">${esc(e.lyr)}</text>`;
        out+=`<g class="nt" data-v="${st.vi}" data-i="${e.i}">${g2}</g>`});
      /* beams */
      groups.forEach(gr=>{const a=stemEnd[gr[0].t],b=stemEnd[gr[gr.length-1].t];if(!a||!b)return;const up=beamed.get(gr[0]).up;
        out+=`<path d="M${a.x} ${a.y} L${b.x} ${b.y} L${b.x} ${b.y+(up?5:-5)} L${a.x} ${a.y+(up?5:-5)}z" fill="${ink}"/>`;
        for(let k=0;k<gr.length;k++){const e=gr[k];if(e.d<.5-1e-6){const p=stemEnd[e.t],q=k<gr.length-1&&gr[k+1].d<.5-1e-6?stemEnd[gr[k+1].t]:{x:p.x+(k?-8:8),y:p.y};const o=up?8:-8;out+=`<path d="M${p.x} ${p.y+o} L${q.x} ${q.y+o} L${q.x} ${q.y+o+(up?4:-4)} L${p.x} ${p.y+o+(up?4:-4)}z" fill="${ink}"/>`}}})});
  }
  const H2=lines*sysH+10;
  return `<svg viewBox="0 0 ${Math.ceil(maxW)} ${H2}" width="${Math.ceil(maxW)}" height="${H2}" class="staffsvg" role="img" aria-label="notation">${out}</svg>`}

/* lyric names: add one `w:` line of note names under every music line (single voice only) */
function withNames(abc,sc){if(sc.nv>1)return abc;const out=[];let li=0;const v=sc.voices[0];
  for(const raw of abc.replace(/\r/g,'').split('\n')){out.push(raw);const s=raw.replace(/%.*$/,'');if(!s.trim()||/^[A-Za-z]:/.test(s)||/^%%/.test(raw))continue;
    const L=v.lines[li++]||[];const w=L.filter(e=>!e.rest&&!e.notes.every(n=>n.tieIn)).map(e=>e.notes.map(n=>nn(n.m,n.acc!=null&&n.acc<0||(sc.fifths<0&&isBlack(n.m)))).join('/').replace(/ /g,'~'));
    L.filter(e=>!e.rest&&!e.notes.every(n=>n.tieIn)).forEach((e,k)=>e.lyr=w[k]);if(w.length)out.push('w: '+w.join(' '))}
  return out.join('\n')}
const normAbc=s=>{s=String(s).replace(/^\s*\n/,'');if(!/^\s*X:/m.test(s))s='X:1\n'+s;if(!/^\s*K:/m.test(s)){const lines=s.split('\n');const k=lines.findIndex((l,i)=>i>0&&!/^[A-Za-z]:/.test(l));lines.splice(k<0?lines.length:k,0,'K:C');s=lines.join('\n')}
  if(!/^\s*L:/m.test(s))s=s.replace(/^(\s*X:.*)$/m,'$1\nL:1/4');return s.split('\n').map(l=>l.replace(/^\s+/,'')).join('\n')};
/* abcjs text: no title, our own voice header for the grand staff */
function abcForRender(abc,sc){let s=abc.split('\n').filter(l=>!/^T:/.test(l)).join('\n');if(sc.nv>1&&!/%%(score|staves)/.test(s)){const ids=sc.voices.map(v=>v.id);s=s.replace(/^(X:.*)$/m,`$1\n%%score {${ids.join(' ')}}`)}return s}

/* ===================================================================================================
   NOTATION VIEW: abcjs when it loads (online), otherwise the built-in engraver. Highlight by voice + index.
   =================================================================================================== */
function notationView(host,abc,sc,opt){opt=opt||{};let mode=window.ABCJS?'abc':'svg';let els=[];const fb=opt.fallbackEl;
  const map=()=>{els=sc.voices.map(()=>[]);
    if(mode==='svg'){host.querySelectorAll('.nt').forEach(g=>{els[+g.dataset.v][+g.dataset.i]=g});return true}
    for(let vi=0;vi<sc.voices.length;vi++){const list=[...host.querySelectorAll(`.abcjs-note.abcjs-v${vi}`)];if(list.length!==sc.voices[vi].count)return false;els[vi]=list}return true};
  const draw=()=>{const w=host.clientWidth||600;
    if(mode==='abc'){try{host.innerHTML='';ABCJS.renderAbc(host,abcForRender(abc,sc),{add_classes:true,responsive:'resize',staffwidth:Math.max(300,Math.min(680,w-30)),paddingtop:4,paddingbottom:4,paddingleft:4,paddingright:8,
        wrap:opt.wrap===false?undefined:{minSpacing:1.6,maxSpacing:2.6,preferredMeasuresPerLine:w<560?2:4}});
        if(map()){if(fb)fb.classList.add('hidden');return}}catch(e){}mode='svg'}
    host.innerHTML=engrave(sc,{lyrics:opt.lyrics,fingers:opt.fingers});map()};
  const api={draw,hl(list){host.querySelectorAll('.hl').forEach(e=>e.classList.remove('hl'));(list||[]).forEach(([v,i])=>{const e=els[v]&&els[v][i];if(e)e.classList.add('hl')})},get mode(){return mode}};
  requestAnimationFrame(draw);
  if(!window.ABCJS){loadAbc().then(ok=>{if(!host.isConnected)return;if(ok){mode='abc';draw()}else if(fb)fb.classList.remove('hidden')})}
  host._redraw=draw;return api}

/* ===================================================================================================
   STEP RUNNER: the player presses the notes of each step (one note, or several together for a chord)
   =================================================================================================== */
function stepRunner(o){/* o: {steps:[{notes:[{m,f}]}], window(ms), match:'exact'|'pc', onStep(i), onWrong(m,step,misses), onTogether(step,misses), onDone(mistakes)} */
  let i=0,mistakes=0,got=new Set(),timer=0,misses=0,running=true;
  const K=m=>o.match==='pc'?((m%12)+12)%12:m;
  const reset=()=>{got=new Set();clearTimeout(timer);timer=0};
  return{get i(){return i},get mistakes(){return mistakes},stop(){running=false;clearTimeout(timer)},
    note(m){if(!running)return;const st=o.steps[i];if(!st)return;const want=[...new Set(st.notes.map(n=>K(n.m)))];const k=want.indexOf(K(m));
      if(k<0){mistakes++;misses++;Piano.flash(m,false);reset();o.onWrong&&o.onWrong(m,st,misses);return}
      Piano.flash(m,true);got.add(k);
      if(want.length>1&&!timer)timer=setTimeout(()=>{timer=0;if(running&&got.size<want.length){mistakes++;misses++;got=new Set();o.onTogether&&o.onTogether(st,misses)}},o.window||450);
      if(got.size>=want.length){reset();misses=0;i++;o.onStep&&o.onStep(i);if(i>=o.steps.length){running=false;o.onDone&&o.onDone(mistakes)}}}}}
const markStep=(st,cls)=>{Piano.clearMarks();if(!st)return;st.notes.forEach(n=>Piano.mark(n.m,cls||'next',n.f||''));ensureVisible(st.notes[0].m)};

/* ===================================================================================================
   seq — play note sequences (one hand, fingering shown)
   =================================================================================================== */
function exSeq(lessonId,def){
  const {card,key}=exCard(lessonId,def,'notes');
  const prompt=h('div',{class:'prompt'});const seqEl=h('div',{class:'seq'});const status=h('div',{class:'status'});const bStart=h('button',{class:'btn sm'},t(S.begin));
  app(card,prompt,seqEl,h('div',{class:'ex-row',style:'justify-content:center'},bStart),status);
  const SEQ=def.seqs.map(s=>{const o=Array.isArray(s)||typeof s==='string'?{notes:s}:s;const raw=typeof o.notes==='string'?o.notes.trim().split(/\s+/):o.notes;
    const ms=noteList(raw);const hand=o.hand||def.hand||'R';let fingers=o.fingers||null;
    if(!fingers&&def.fingers===true&&hand==='R')fingers=ms.map(m=>Object.keys(POS.R).find(f=>POS.R[f]===m)||'');
    if(!fingers&&def.fingers===true&&hand==='L')fingers=ms.map(m=>Object.keys(POS.L).find(f=>POS.L[f]===m)||'');
    if(fingers&&fingers.length!==ms.length)writerErr(lessonId,def.id,'fingers must have one number per note');
    return{ms,flat:raw.map(isFlatName),fingers,hand,label:o.label}});
  SEQ.forEach(s=>rangeCheck(lessonId,def.id,s.ms));
  let si,i,mistakes,running=false,missHere;
  const legacyHints=def.fingers===true&&SEQ.every(s=>s.hand==='R'&&!def.seqs.some(x=>x.fingers));
  const showHints=()=>{Piano.clearMarks();const s=SEQ[si];if(!s||!s.fingers)return;
    if(legacyHints){for(const f in POS.R)Piano.mark(POS.R[f],'hint',f);return}
    const seen={};s.ms.forEach((m,k)=>{if(!seen[m]){seen[m]=1;Piano.mark(m,'hint',s.fingers[k])}})};
  const drawSeq=()=>{const s=SEQ[si];seqEl.innerHTML='';s.ms.forEach((m,k)=>{const nm=def.names===false&&k>=i?'?':nn(m,s.flat[k]);const c=h('div',{class:'sc'+(k<i?' ok':k===i?' cur':'')},nm);
      if(s.fingers&&!legacyHints&&s.fingers[k])c.appendChild(h('sup',{class:'fg'},String(s.fingers[k])));seqEl.appendChild(c)});
    prompt.innerHTML=(s.label?t(s.label):t(L10N.play))+'<small>'+(SEQ.length>1?(si+1)+' / '+SEQ.length:'')+(s.fingers&&!legacyHints?' · '+t(L10N.hand[s.hand]):'')+'</small>'};
  const obj={card,label:t(def.title),onNote(m){if(!running)return;const s=SEQ[si];const exp=s.ms[i];
    if(m===exp){Piano.flash(m,true);i++;missHere=0;showHints();drawSeq();
      if(i>=s.ms.length){running=false;status.className='status ok';status.textContent=t(L10N.nice);
        later(()=>{si++;i=0;if(si>=SEQ.length){prompt.textContent='';seqEl.innerHTML='';bStart.textContent=t(S.again);Piano.clearMarks();finishEx(lessonId,key,card,starsFromMistakes(mistakes));return}status.textContent='';running=true;showHints();drawSeq();ensureVisible(SEQ[si].ms[0])},800)}}
    else{Piano.flash(m,false);mistakes++;missHere++;status.className='status bad';status.textContent=t(L10N.was)+nn(m)+t(L10N.need)+nn(exp,s.flat[i])+'.';if(missHere>=2)Piano.mark(exp,'next',s.fingers?s.fingers[i]:'')}},stop(){running=false}};
  bStart.addEventListener('click',()=>{Audio.init();activate(obj);si=0;i=0;mistakes=0;missHere=0;running=true;status.textContent='';showHints();drawSeq();Piano.scrollTo(def.center?toMidi(def.center):SEQ[0].ms[0]+5,true)});
  return card}

/* ===================================================================================================
   scale — scales and arpeggios with fingering (generated from root + type, or explicit notes)
   =================================================================================================== */
const SCALES={major:[2,2,1,2,2,2,1],minor:[2,1,2,2,1,2,2],harmonic:[2,1,2,2,1,3,1],melodic:[2,1,2,2,2,2,1],chromatic:[1,1,1,1,1,1,1,1,1,1,1,1],
  pentatonic:[2,2,3,2,3],arp:[4,3,5],arpm:[3,4,5],dom7arp:[4,3,3,2]};
function scaleNotes(root,type,octaves,dir){const r=toMidi(root);const pat=SCALES[type];if(!pat)return null;const up=[r];for(let o=0;o<(octaves||1);o++)for(const s of pat)up.push(up[up.length-1]+s);
  if(dir==='up')return up;let down=up.slice(0,-1).reverse();if(type==='melodic'){const nat=[r];for(let o=0;o<(octaves||1);o++)for(const s of SCALES.minor)nat.push(nat[nat.length-1]+s);down=nat.slice(0,-1).reverse()}
  return dir==='down'?up.slice().reverse():up.concat(down)}
function exScale(lessonId,def){
  const {card,key}=exCard(lessonId,def,'notes');
  const items=(def.scales||[def]).map(s=>{const flat=s.flats!=null?s.flats:(/^[A-G]b/.test(s.root||'')||/^F\d/.test(s.root||'')&&/major|arp$|pentatonic|dom7/.test(s.type||'major')||/^[DGCF]\d/.test(s.root||'')&&/minor|harmonic|melodic|arpm/.test(s.type||''));
    const ms=s.notes?noteList(s.notes):scaleNotes(s.root,s.type||'major',s.octaves,s.dir||'updown');if(!ms){writerErr(lessonId,def.id,'unknown scale type '+s.type);return null}
    if(!s.fingers||s.fingers.length!==ms.length)writerErr(lessonId,def.id,`fingers: give one finger per note (${ms.length} notes: ${ms.map(m=>nn(m,flat)).join(' ')})`);
    return{ms,fingers:s.fingers||[],hand:s.hand||def.hand||'R',flat,label:s.label}}).filter(Boolean);
  items.forEach(s=>rangeCheck(lessonId,def.id,s.ms));
  const prompt=h('div',{class:'prompt'});const seqEl=h('div',{class:'seq scale'});const status=h('div',{class:'status'});const bStart=h('button',{class:'btn sm'},t(S.begin));
  const bpm=def.bpm||0;const bMet=bpm?h('button',{class:'btn sm ghost'},'♩ = '+bpm):null;
  app(card,prompt,seqEl,h('div',{class:'ex-row',style:'justify-content:center'},bStart,bMet),status);
  let si,run,times,metOn=false,metT=null;
  const metro=on=>{clearInterval(metT);metOn=on;if(bMet)bMet.classList.toggle('on',on);if(on){const c=Audio.init();if(!c)return;let k=0;const tick=()=>{Audio.click(c.currentTime+.02,k%4===0,.6);k++};tick();metT=setInterval(tick,60000/bpm)}};
  if(bMet)bMet.addEventListener('click',()=>metro(!metOn));
  const draw=(i)=>{const s=items[si];seqEl.innerHTML='';s.ms.forEach((m,k)=>{const c=h('div',{class:'sc'+(k<i?' ok':k===i?' cur':'')},nn(m,s.flat));if(s.fingers[k])c.appendChild(h('sup',{class:'fg'},String(s.fingers[k])));seqEl.appendChild(c)});
    prompt.innerHTML=(s.label?t(s.label):t(L10N.play))+'<small>'+t(L10N.hand[s.hand])+(items.length>1?' · '+(si+1)+' / '+items.length:'')+'</small>'};
  let totalMist=0;
  const startItem=()=>{const s=items[si];times=[];draw(0);const steps=s.ms.map((m,k)=>({notes:[{m,f:s.fingers[k]}]}));markStep(steps[0],'next');
    run=stepRunner({steps,onStep(i){times.push(performance.now());draw(i);markStep(steps[i],'next')},
      onWrong(m,st,miss){status.className='status bad';status.textContent=t(L10N.was)+nn(m,s.flat)+t(L10N.need)+nn(st.notes[0].m,s.flat)+(st.notes[0].f?' ('+t(S.finger)+' '+st.notes[0].f+')':'')+'.'},
      onDone(mi){totalMist+=mi;Piano.clearMarks();status.className='status ok';status.textContent=t(L10N.nice);
        later(()=>{si++;if(si<items.length){status.textContent='';startItem();return}
          metro(false);let stars=starsFromMistakes(totalMist),msg='';
          if(times.length>4){const iv=times.slice(1).map((x,k)=>x-times[k]);const mean=iv.reduce((a,b)=>a+b,0)/iv.length;const sd=Math.sqrt(iv.reduce((a,b)=>a+(b-mean)**2,0)/iv.length);const cv=sd/mean;
            if(cv>.3){stars=Math.max(1,stars-1);msg=t(L10N.evenNo)}else if(cv<.18)msg=t(L10N.evenOk)}
          prompt.textContent='';seqEl.innerHTML='';bStart.textContent=t(S.again);finishEx(lessonId,key,card,stars,msg)},700)}})};
  const obj={card,label:t(def.title),onNote(m){if(run)run.note(m)},stop(){if(run)run.stop();metro(false)}};
  bStart.addEventListener('click',()=>{Audio.init();activate(obj);si=0;totalMist=0;status.textContent='';startItem();Piano.scrollTo(items[0].ms[0]+5,true)});
  return card}

/* ===================================================================================================
   chord — chords and progressions: all notes pressed together within a time window
   =================================================================================================== */
function exChord(lessonId,def){
  const {card,key}=exCard(lessonId,def,'notes');
  const CH=def.chords.map(c=>{const o=(typeof c==='string'||Array.isArray(c))?{notes:c}:c;const raw=typeof o.notes==='string'?o.notes.trim().split(/\s+/):o.notes;
    return{ms:noteList(raw),flat:raw.some(isFlatName),fingers:o.fingers||null,name:o.name}});
  CH.forEach(c=>rangeCheck(lessonId,def.id,c.ms));
  const prompt=h('div',{class:'prompt'});const seqEl=h('div',{class:'seq chords'});const status=h('div',{class:'status'});const bStart=h('button',{class:'btn sm'},t(S.begin));
  const bHear=h('button',{class:'btn sm ghost'},t(S.listen));
  app(card,prompt,seqEl,h('div',{class:'ex-row',style:'justify-content:center'},bStart,bHear),status);
  const label=c=>c.name?t(c.name):c.ms.map(m=>nn(m,c.flat)).join('·');
  const draw=i=>{seqEl.innerHTML='';CH.forEach((c,k)=>seqEl.appendChild(h('div',{class:'sc wide'+(k<i?' ok':k===i?' cur':'')},label(c))));
    prompt.innerHTML=t(L10N.play)+' <b>'+esc(CH[i]?label(CH[i]):'')+'</b><small>'+(CH[i]&&def.names!==false?CH[i].ms.map(m=>nn(m,CH[i].flat)).join(' – '):'')+(CH.length>1?' · '+(Math.min(i+1,CH.length))+' / '+CH.length:'')+'</small>'};
  const steps=CH.map(c=>({notes:c.ms.map((m,k)=>({m,f:c.fingers?c.fingers[k]:''}))}));
  const showHint=i=>{Piano.clearMarks();const st=steps[i];if(!st)return;if(def.hints!==false)st.notes.forEach(n=>Piano.mark(n.m,'hint',n.f||''));ensureVisible(st.notes[0].m)};
  let run;
  bHear.addEventListener('click',()=>{const c=Audio.init();if(!c)return;let tt=c.currentTime+.08;CH.forEach(ch=>{ch.ms.forEach(m=>Audio.playNote(m,tt,.9,.6));tt+=1.1})});
  const obj={card,label:t(def.title),onNote(m){if(run)run.note(m)},stop(){if(run)run.stop()}};
  bStart.addEventListener('click',()=>{Audio.init();activate(obj);status.textContent='';draw(0);showHint(0);
    run=stepRunner({steps,window:def.window||450,match:def.anyOctave?'pc':'exact',
      onStep(i){draw(i);showHint(i);status.className='status ok';status.textContent=t(L10N.correct)},
      onWrong(m,st,miss){status.className='status bad';status.textContent=t(L10N.was)+nn(m)+'. '+t({el:'Η συγχορδία έχει: ',en:'The chord has: '})+st.notes.map(n=>nn(n.m)).join(' – ')+'.';if(miss>=2)st.notes.forEach(n=>Piano.mark(n.m,'next',n.f||''))},
      onTogether(){status.className='status bad';status.textContent=t(L10N.together)},
      onDone(mi){Piano.clearMarks();prompt.textContent='';bStart.textContent=t(S.again);const cc=Audio.ctx;if(cc){CH[CH.length-1].ms.forEach(m=>Audio.playNote(m,cc.currentTime+.3,1.2,.5))}finishEx(lessonId,key,card,starsFromMistakes(mi))}})});
  return card}

/* ===================================================================================================
   piece / read — notation (abc) with playback, tempo, hands, loop and "you play"
   =================================================================================================== */
function pieceWidget(lessonId,def,kind){
  const isRead=kind==='read';const abc0=normAbc(def.abc||'');const sc=parseAbc(abc0);
  sc.warnings.forEach(w=>writerErr(lessonId,def.id,'abc: '+w));
  const allM=sc.voices.flatMap(v=>v.events.flatMap(e=>e.notes.map(n=>n.m)));rangeCheck(lessonId,def.id,allM);
  const abc=def.names?withNames(abc0,sc):abc0;if(def.names)parseAbcLyrics(sc,abc);
  const key=lessonId+'.'+def.id;const follow=def.follow!==false;
  let card,stEl;
  if(isRead){const c=exCard(lessonId,def,'score');card=c.card}
  else{card=h('div',{class:'plate score piece','data-ex':key});
    app(card,h('div',{class:'ex-head'},h('div',{class:'ex-ico',html:ICON.score}),h('div',{class:'ex-tt'},h('div',{class:'ex-kick'},t(S.scoreK)+(def.sub?' · '+t(def.sub):'')),h('h4',null,t(def.title))),follow?h('span',{class:'exstars',html:starsHTML(progress.stars[key]||0)}):null));
    if(def.text)app(card,h('p',{class:'ex-txt',html:t(def.text),style:'margin-top:8px'}))}
  const paper=h('div',{class:'paper'});const nota=h('div',{class:'notation'});paper.appendChild(nota);
  const fb=h('div',{class:'fallback-note hidden'},t(S.fallback));
  const view=notationView(nota,abc,sc,{fallbackEl:fb,lyrics:!!def.names,fingers:def.fingers});
  const baseQ=def.tempo||sc.qpm||84;let qpm=baseQ;
  const beatQ=sc.meter[1]===8?.5:sc.meter[1]===2?2:1;/* metronome unit in quarters */
  const bPlay=h('button',{class:'btn sm',html:ICON.play+t(S.listen)});const bYou=follow?h('button',{class:'btn sm ghost'},t(S.playYou)):null;
  const cnt=h('div',{class:'cnt'},'·');stEl=h('div',{class:'status'});
  let hands='both';const segH=sc.nv>1?h('div',{class:'seg sm',role:'group'}):null;
  if(segH)[['both',L10N.both],['R',L10N.rh],['L',L10N.lh]].forEach(([v,l])=>segH.appendChild(h('button',{'data-h':v,'aria-pressed':String(v===hands),onclick:()=>{hands=v;segH.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.h===v)))}},t(l))));
  const nb=sc.bars.length;let loopOn=false,la=1,lb=nb,metOn=def.metronome===true;
  const ctl=h('div',{class:'score-ctl'},bPlay,bYou,segH,cnt);
  const more=h('div',{class:'piece-more'});
  const showMore=!isRead&&def.controls!==false;
  if(showMore){const sl=h('input',{type:'range',min:String(Math.round(baseQ*.4)),max:String(Math.round(baseQ*1.5)),value:String(baseQ),step:'1','aria-label':t(L10N.tempo)});const tv=h('span',{class:'tv'},'♩ = '+baseQ);
    sl.addEventListener('input',()=>{qpm=+sl.value;tv.textContent='♩ = '+qpm});
    const met=h('button',{class:'btn sm ghost'+(metOn?' on':''),'aria-pressed':String(metOn)},t(L10N.metro));met.addEventListener('click',()=>{metOn=!metOn;met.classList.toggle('on',metOn);met.setAttribute('aria-pressed',String(metOn))});
    const ia=h('input',{type:'number',min:'1',max:String(nb),value:'1','aria-label':t(L10N.from)}),ib=h('input',{type:'number',min:'1',max:String(nb),value:String(nb),'aria-label':t(L10N.to)});
    const cl=()=>{la=Math.max(1,Math.min(nb,+ia.value||1));lb=Math.max(la,Math.min(nb,+ib.value||nb))};ia.addEventListener('change',cl);ib.addEventListener('change',cl);
    const lp=h('label',{class:'loop'},h('input',{type:'checkbox',onchange:e=>{loopOn=e.target.checked}}),' '+t(L10N.loop)+' ',ia,' – ',ib);
    more.append(h('span',{class:'tempo'},t(L10N.tempo)+' ',sl,tv),met,lp)}
  app(card,paper,fb,ctl,showMore?more:null,stEl);
  const timers=[];let playing=false,run=null;
  const stopPlay=()=>{timers.forEach(clearTimeout);timers.length=0;Audio.stopScheduled();playing=false;bPlay.innerHTML=ICON.play+t(S.listen);view.hl(null);cnt.textContent='·'};
  const barsSel=()=>loopOn?[la-1,lb-1]:null;
  const playOnce=()=>{const c=Audio.init();if(!c)return;const spq=60/qpm;const tl=buildTimeline(sc,barsSel());const per=sc.meter[0];const unitQ=4/sc.meter[1];
    const t0=c.currentTime+.15;const countN=Math.round(per*unitQ/beatQ);const lead=countN*beatQ*spq;
    for(let k=0;k<countN;k++){const w=t0+k*beatQ*spq;Audio.click(w,k===0,.9);timers.push(setTimeout(()=>{cnt.textContent=String(k+1)},Math.max(0,(w-c.currentTime)*1000)))}
    if(metOn)for(let q=0;q<tl.total-1e-6;q+=beatQ){Audio.click(t0+lead+q*spq,false,.35)}
    const muted=vi=>sc.nv>1&&hands!=='both'&&((hands==='R'&&vi!==0)||(hands==='L'&&vi!==1));
    tl.events.forEach(x=>{const w=t0+lead+x.t*spq;if(!muted(x.ev.v))x.notes.forEach(n=>Audio.playNote(n.m,w,n.d*spq*.95,.72));
      timers.push(setTimeout(()=>{const same=tl.events.filter(y=>Math.abs(y.t-x.t)<1e-6).map(y=>[y.ev.v,y.ev.i]);view.hl(same);if(!muted(x.ev.v))x.notes.forEach(n=>Piano.light(n.m,n.d*spq*900))},Math.max(0,(w-c.currentTime)*1000)))});
    const endMs=(t0+lead+tl.total*spq-c.currentTime)*1000;
    timers.push(setTimeout(()=>{if(loopOn&&playing){timers.length=0;playOnce()}else stopPlay()},endMs+250))};
  const obj={card,label:t(def.title),stop(){stopPlay();if(run)run.stop();run=null;Piano.clearMarks();view.hl(null)}};
  bPlay.addEventListener('click',()=>{if(playing){stopPlay();return}const c=Audio.init();if(!c){stEl.textContent=t(S.noAudio);return}
    activate(obj);if(run){run.stop();run=null}playing=true;bPlay.innerHTML=ICON.stop+t(S.stop);playOnce()});
  if(bYou)bYou.addEventListener('click',()=>{stopPlay();Audio.init();activate(obj);const steps=buildSteps(sc,hands,barsSel());if(!steps.length)return;
    stEl.className='status';stEl.textContent=t(L10N.waits);
    const show=i=>{const st=steps[i];if(!st)return;markStep(st,'next');view.hl(st.evs.map(e=>[e.v,e.i]))};show(0);
    run=stepRunner({steps,window:def.window||900,onStep:i=>show(i),
      onWrong(m,st){stEl.className='status bad';stEl.textContent=t({el:'Ψάχνουμε ',en:'We need '})+st.notes.map(n=>nn(n.m)+(n.f?' ('+t(S.finger)+' '+n.f+')':'')).join(' + ')+'.'},
      onTogether(){stEl.className='status bad';stEl.textContent=t(L10N.together)},
      onDone(mi){Piano.clearMarks();view.hl(null);bYou.textContent=t(S.again);run=null;if(isRead||follow)finishEx(lessonId,key,card,starsFor(mi,steps.length))}})});
  obj.onNote=m=>{if(run)run.note(m)};
  card._render=()=>view.draw();
  return card}
function parseAbcLyrics(sc,abc){/* names were attached in withNames */}

/* ===================================================================================================
   rhythm — tap with a click track, any meter, uneven groups (7/8 = 3+2+2, 9/8 = 2+2+2+3), patterns
   =================================================================================================== */
function exRhythm2(lessonId,def){
  const {card,key}=exCard(lessonId,def,'beat');
  const meter=def.meter||[4,4];const groups=def.groups||null;const per=meter[0];
  const bars=def.bars||(def.beats?Math.ceil(def.beats/per):2);
  let pat=def.pattern||(groups?'groups':'beats');
  /* pattern in units of the bottom number (1 = one eighth in x/8) */
  let barPat=pat==='beats'?new Array(per).fill(1):pat==='groups'?groups.slice():null;let durs;
  if(barPat){durs=[];for(let b=0;b<bars;b++)durs.push(...barPat);if(def.beats&&pat==='beats')durs=durs.slice(0,def.beats)}else durs=pat.slice();
  const total=durs.reduce((a,b)=>a+b,0);
  const onsets=[];{let a=0;durs.forEach(d=>{onsets.push(a);a+=d})}
  const defBpm=def.bpm||(meter[1]===8?160:72);let bpm=defBpm;const tempi=def.tempi||[defBpm,Math.round(defBpm*.83),Math.round(defBpm*1.17)];
  const groupStart=new Set();{let a=0;(groups||new Array(per).fill(1)).forEach(g=>{groupStart.add(a);a+=g})}
  const countLabel=u=>{const ub=u%per;if(groups){let a=0,gi=0;for(;gi<groups.length;gi++){if(ub<a+groups[gi])break;a+=groups[gi]}return ub===a?String(gi+1):'·'}return String(ub+1)};
  const beatsEl=h('div',{class:'beats'+(groups||meter[1]===8||durs.some(d=>d!==1)?' flow':'')});const cells=[];
  onsets.forEach((u,k)=>{const c=h('div',{class:'bc'+(groupStart.has(u%per)&&groups?' gs':''),style:beatsEl.classList.contains('flow')?`flex-grow:${durs[k]}`:null},countLabel(u));cells.push(c);beatsEl.appendChild(c)});
  const mtxt=h('div',{class:'meter-txt'},meter.join('/')+(groups?' = '+groups.join('+'):''));
  const cnt=h('div',{class:'cnt'},'·');const tap=h('button',{class:'tap'},t({el:'ΤΑΠ',en:'TAP'}));
  const status=h('div',{class:'status'});const bStart=h('button',{class:'btn sm'},t(S.begin));
  const unitSym=meter[1]===8?'♪':meter[1]===2?'𝅗𝅥':'♩';const bTempo=h('button',{class:'btn sm ghost'},unitSym+' = '+bpm);
  app(card,groups||meter.join('/')!=='4/4'?mtxt:null,beatsEl,h('div',{class:'tapwrap'},cnt,tap),h('div',{class:'ex-row',style:'justify-content:center'},bStart,bTempo),status);
  let run=null;
  bTempo.addEventListener('click',()=>{const k=tempi.indexOf(bpm);bpm=tempi[(k+1)%tempi.length];bTempo.textContent=unitSym+' = '+bpm});
  const doTap=()=>{tap.classList.add('hit');setTimeout(()=>tap.classList.remove('hit'),110);if(!run||run.done)return;const c=Audio.ctx;const lat=(c.outputLatency||0)+(c.baseLatency||0);const tt=c.currentTime-lat;
    let best=-1,be=1e9;onsets.forEach((u,k)=>{const e=tt-(run.start+u*run.spu);if(Math.abs(e)<Math.abs(be)&&run.hit[k]==null){be=e;best=k}});
    const lim=Math.min(.3,run.spu*Math.min(...durs)*.5);
    if(best>=0&&Math.abs(be)<lim)run.hit[best]=be;else if(tt>run.start-run.spu*.5)run.extra++};
  tap.addEventListener('pointerdown',e=>{e.preventDefault();Audio.init();if(!run||run.done){const c=Audio.ctx;if(c){const o=c.createOscillator(),g=c.createGain();o.frequency.value=320;g.gain.setValueAtTime(.25,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.08);o.connect(g);g.connect(Audio.master);o.start();o.stop(c.currentTime+.1)}}doTap()});
  const obj={card,label:t(def.title),onNote(){doTap()},onSpace(){doTap()},stop(){if(run){run.done=true;run.timers.forEach(clearTimeout)}}};
  const evaluate=()=>{run.done=true;let good=0,ok=0,sum=0,n=0;const N=onsets.length;const gT=Math.min(.12,run.spu*.3),oT=Math.min(.22,run.spu*.5);
    cells.forEach((c,k)=>{c.classList.remove('now');const e=run.hit[k];if(e==null){c.classList.add('miss')}else{sum+=e;n++;if(Math.abs(e)<=gT){good++;c.classList.add('good')}else if(Math.abs(e)<=oT){ok++;c.classList.add('okish')}else c.classList.add('miss')}});
    const score=good+ok*.5-run.extra*.5;const stars=score>=N-1?3:score>=N*.6?2:score>=N*.35?1:0;
    let msg=good+' '+t({el:'στο χρόνο',en:'on time'})+(ok?', '+ok+' '+t({el:'σχεδόν',en:'close'}):'')+'.';
    if(n>=3){const mean=sum/n;if(mean<-.05)msg+=' '+t({el:'Βιάζεσαι λίγο — περίμενε το κλικ.',en:'You are rushing a little — wait for the click.'});else if(mean>.05)msg+=' '+t({el:'Λίγο αργοπορείς — άκου το κλικ και πάτα μαζί του.',en:'A little late — tap together with the click.'})}
    cnt.textContent='·';bStart.disabled=false;bStart.textContent=t(S.again);finishEx(lessonId,key,card,stars,msg)};
  bStart.addEventListener('click',()=>{const c=Audio.init();if(!c){status.textContent=t(S.noAudio);return}activate(obj);
    cells.forEach(x=>x.classList.remove('now','good','okish','miss'));status.className='status';
    status.textContent=t({el:'Άκου ένα μέτρο κλικ για μέτρημα και μετά πάτα ΤΑΠ στα σημεία που δείχνουν οι κύκλοι (ή Space ή οποιοδήποτε πλήκτρο του πιάνου).',en:'Listen to one bar of clicks, then press TAP where the circles show (or Space, or any piano key).'});
    if(!def.meter&&!def.groups&&!def.pattern)status.textContent=t({el:'Άκου 4 κλικ μέτρημα και μετά πάτα ΤΑΠ σε κάθε κλικ (ή Space ή οποιοδήποτε πλήκτρο του πιάνου).',en:'Listen to a 4-click count-in, then press TAP on every click (or Space, or any piano key).'});
    const spu=60/bpm,t0=c.currentTime+.6;const countIn=per*(def.countIn||1);run={spu,start:t0+countIn*spu,hit:new Array(onsets.length).fill(null),extra:0,done:false,timers:[]};bStart.disabled=true;
    const clickUnits=countIn+total;
    for(let k=0;k<clickUnits;k++){const when=t0+k*spu;const u=k<countIn?k%per:(k-countIn)%per;const strong=u===0,gs=groupStart.has(u);
      Audio.click(when,strong||(gs&&!!groups),k<countIn?(strong||gs?1:.7):(strong?.8:gs?.6:.35));
      const delay=(when-c.currentTime)*1000;run.timers.push(setTimeout(()=>{if(run.done)return;if(k<countIn){cnt.textContent=countLabel(k)==='·'?'·':String(k%per+1)}else{const uu=k-countIn;cnt.textContent=countLabel(uu);const j=onsets.indexOf(uu);if(j>=0){cells.forEach(x=>x.classList.remove('now'));cells[j].classList.add('now')}}},Math.max(0,delay)))}
    run.timers.push(setTimeout(evaluate,(run.start+total*spu+.35-c.currentTime)*1000))});
  return card}

/* ===================================================================================================
   ear — higher/lower, up/down, interval, chord quality, melodic dictation
   =================================================================================================== */
function exEar2(lessonId,def){
  const mode=def.mode||'higher';if(mode==='higher'&&!def.intervals&&!def.rounds)return exEar(lessonId,def);
  if(mode==='dictation')return exDictation(lessonId,def);
  const {card,key}=exCard(lessonId,def,'ear');
  const prompt=h('div',{class:'prompt'});const status=h('div',{class:'status'});const pad=h('div',{class:'choices hidden'});
  const bStart=h('button',{class:'btn sm'},t(S.begin));const bRep=h('button',{class:'btn sm ghost hidden'},t(L10N.hearAgain));
  app(card,prompt,pad,h('div',{class:'ex-row',style:'justify-content:center'},bStart,bRep),status);
  const R=def.rounds||8;const lo=toMidi(def.low||'F3'),hi=toMidi(def.high||'C5');
  let choices,ask;
  if(mode==='higher'||mode==='updown'){const ivs=def.intervals||[12,9,7,5,4,3,2,2];choices=mode==='higher'?[[1,{el:'Ο 1ος',en:'The 1st'}],[2,{el:'Ο 2ος',en:'The 2nd'}]]:[['up',L10N.up],['down',L10N.down]];
    ask=r=>{const iv=ivs[r%ivs.length];const up=Math.random()<.5;const base=lo+Math.floor(Math.random()*Math.max(1,hi-lo-iv));const pair=up?[base,base+iv]:[base+iv,base];
      return{q:mode==='higher'?{el:'Ποιος ήχος ήταν πιο ψηλός;',en:'Which sound was higher?'}:{el:'Η δεύτερη νότα ανεβαίνει ή κατεβαίνει;',en:'Does the second note go up or down?'},ans:mode==='higher'?(up?2:1):(up?'up':'down'),play:[[pair[0]],[pair[1]]],show:''}}}
  else if(mode==='interval'){const list=def.intervals||['M2','M3','P5','P8'];list.forEach(x=>{if(!IV[x])writerErr(lessonId,def.id,'unknown interval '+x)});choices=list.map(x=>[x,{el:IV[x][1],en:IV[x][2]}]);
    ask=()=>{const x=list[Math.floor(Math.random()*list.length)];const iv=IV[x][0];const dir=def.dir==='down'?-1:def.dir==='both'?(Math.random()<.5?1:-1):1;const base=dir>0?lo+Math.floor(Math.random()*Math.max(1,hi-lo-iv)):hi-Math.floor(Math.random()*Math.max(1,hi-lo-iv));
      const a=base,b=base+dir*iv;return{q:{el:'Ποιο διάστημα άκουσες;',en:'Which interval did you hear?'},ans:x,play:def.harmonic?[[a,b]]:[[a],[b]],show:nn(a)+' – '+nn(b)}}}
  else if(mode==='chord'){const list=def.chords||['maj','min'];list.forEach(x=>{if(!CHQ[x])writerErr(lessonId,def.id,'unknown chord quality '+x)});choices=list.map(x=>[x,{el:CHQ[x][1],en:CHQ[x][2]}]);
    ask=()=>{const x=list[Math.floor(Math.random()*list.length)];const root=lo+Math.floor(Math.random()*Math.max(1,hi-lo-12));const ns=CHQ[x][0].map(s=>root+s);
      return{q:{el:'Τι συγχορδία άκουσες;',en:'Which chord did you hear?'},ans:x,play:def.broken?[...ns.map(m=>[m]),ns]:[ns],show:ns.map(m=>nn(m)).join(' – ')}}}
  else{writerErr(lessonId,def.id,'unknown ear mode '+mode);return card}
  choices.forEach(([v,l])=>pad.appendChild(h('button',{class:'btn sm ghost','data-a':String(v),onclick:()=>answer(v)},t(l))));
  let round,mistakes,cur,locked;
  const playQ=()=>{const c=Audio.init();if(!c)return;let tt=c.currentTime+.08;cur.play.forEach(g=>{g.forEach(m=>{Audio.playNote(m,tt,.8,.75);const d=(tt-c.currentTime)*1000;later(()=>Piano.light(m,650),d)});tt+=.9})};
  const next=()=>{if(round>=R){prompt.textContent='';pad.classList.add('hidden');bRep.classList.add('hidden');bStart.classList.remove('hidden');bStart.textContent=t(S.again);finishEx(lessonId,key,card,starsFromMistakes(mistakes));deactivate(obj);return}
    cur=ask(round);card._ans=cur.ans;locked=false;prompt.innerHTML=t(cur.q)+'<small>'+(round+1)+' / '+R+'</small>';status.textContent='';status.className='status';playQ()};
  const answer=v=>{if(locked)return;locked=true;const ok=String(v)===String(cur.ans);if(ok){status.className='status ok';status.textContent=t(L10N.correct)+(cur.show?' '+cur.show:'')}
    else{mistakes++;status.className='status bad';const right=choices.find(c=>String(c[0])===String(cur.ans));status.textContent=t(L10N.notQuite)+t(right[1])+(cur.show?' ('+cur.show+')':'')+'.';playQ()}round++;later(next,ok?900:2400)};
  const obj={card,label:t(def.title),stop(){}};
  bRep.addEventListener('click',playQ);
  bStart.addEventListener('click',()=>{Audio.init();activate(obj);round=0;mistakes=0;bStart.classList.add('hidden');pad.classList.remove('hidden');bRep.classList.remove('hidden');next()});
  return card}

/* melodic dictation (ear) and listen & compare: hear a phrase, play it back */
function exDictation(lessonId,def,compare){
  const {card,key}=exCard(lessonId,def,'ear');
  const prompt=h('div',{class:'prompt'});const seqEl=h('div',{class:'seq'});const status=h('div',{class:'status'});
  const bStart=h('button',{class:'btn sm'},t(S.begin));const bRep=h('button',{class:'btn sm ghost hidden'},t(L10N.hearAgain));
  const paper=compare&&def.show?h('div',{class:'paper hidden'}):null;
  app(card,prompt,paper,seqEl,h('div',{class:'ex-row',style:'justify-content:center'},bStart,bRep),status);
  let phrases;
  if(compare){phrases=def.phrases.map(p=>{const sc=parseAbc(normAbc(p));sc.warnings.forEach(w=>writerErr(lessonId,def.id,'abc: '+w));const tl=buildTimeline(sc);return{sc,abc:normAbc(p),notes:tl.events.flatMap(x=>x.notes.map(n=>({m:n.m,t:x.t,d:n.d}))),qpm:def.tempo||sc.qpm||84}})}
  else{const pool=noteList(def.pool||'C4 D4 E4 F4 G4');const start=def.start?toMidi(def.start):pool[0];const len=def.length||[3,5];const R=def.rounds||5;phrases=[];
    for(let r=0;r<R;r++){const n=Array.isArray(len)?len[0]+Math.floor(Math.random()*(len[1]-len[0]+1)):len;const ms=[start];
      while(ms.length<n){const last=ms[ms.length-1];const idx=pool.indexOf(last);let cand=def.steps!==false&&idx>=0?pool.filter((m,k)=>Math.abs(k-idx)<=2&&k!==idx):pool.filter(m=>m!==last);if(!cand.length)cand=pool;ms.push(cand[Math.floor(Math.random()*cand.length)])}
      phrases.push({notes:ms.map((m,k)=>({m,t:k,d:1})),qpm:def.tempo||84})}}
  phrases.forEach(p=>rangeCheck(lessonId,def.id,p.notes.map(n=>n.m)));
  let pi,i,mistakes,times,listening=false,rhythmOff=0,view=null;
  const playP=()=>{const c=Audio.init();if(!c)return;const p=phrases[pi];const spq=60/p.qpm;const t0=c.currentTime+.1;listening=true;
    p.notes.forEach(n=>{Audio.playNote(n.m,t0+n.t*spq,n.d*spq*.95,.75);later(()=>{Piano.light(n.m,n.d*spq*800)},(n.t*spq+.1)*1000)});
    const end=Math.max(...p.notes.map(n=>n.t+n.d))*spq;later(()=>{listening=false;prompt.innerHTML=t(L10N.yourTurn)+'<small>'+(pi+1)+' / '+phrases.length+'</small>'},end*1000+150)};
  const drawSeq=()=>{const p=phrases[pi];seqEl.innerHTML='';p.notes.forEach((n,k)=>seqEl.appendChild(h('div',{class:'sc'+(k<i?' ok':k===i?' cur':'')},k<i||(k===0&&!compare&&def.showStart!==false)?nn(n.m):'?')))};
  const startP=()=>{i=0;times=[];card._ans=phrases[pi].notes.map(n=>n.m);drawSeq();prompt.innerHTML=t(L10N.listenFirst)+'<small>'+(pi+1)+' / '+phrases.length+'</small>';
    if(paper){paper.classList.remove('hidden');paper.innerHTML='<div class="notation"></div>';view=notationView(paper.firstChild,phrases[pi].abc,phrases[pi].sc,{})}
    if(!compare&&def.showStart!==false)Piano.mark(phrases[pi].notes[0].m,'hint','');later(playP,250)};
  const obj={card,label:t(def.title),onNote(m){if(listening||pi==null||pi>=phrases.length)return;const p=phrases[pi];const exp=p.notes[i];if(!exp)return;
      if(m===exp.m){Piano.flash(m,true);times.push(performance.now());i++;drawSeq();
        if(i>=p.notes.length){let msg=t(L10N.nice);
          if(compare&&def.rhythm!==false&&p.notes.length>2){const iv=times.slice(1).map((x,k)=>x-times[k]),ref=p.notes.slice(1).map((n,k)=>n.t-p.notes[k].t);const sIv=iv.reduce((a,b)=>a+b,0),sRef=ref.reduce((a,b)=>a+b,0);
            const err=iv.map((x,k)=>Math.abs(x/sIv-ref[k]/sRef)/(ref[k]/sRef||1));const bad=err.filter(e=>e>.45).length;if(bad>0){rhythmOff++;msg=t(L10N.rhythmOff)}}
          status.className='status ok';status.textContent=msg;Piano.clearMarks();
          later(()=>{pi++;if(pi>=phrases.length){prompt.textContent='';seqEl.innerHTML='';bRep.classList.add('hidden');bStart.classList.remove('hidden');bStart.textContent=t(S.again);
              finishEx(lessonId,key,card,Math.max(1,starsFromMistakes(mistakes)-(rhythmOff>phrases.length/2?1:0)));return}status.textContent='';startP()},1000)}}
      else{Piano.flash(m,false);mistakes++;status.className='status bad';status.textContent=t({el:'Όχι αυτή. Άκου ξανά και ξεκίνα από την αρχή της φράσης.',en:'Not that one. Listen again and start the phrase from the beginning.'});i=0;times=[];drawSeq();later(playP,700)}},stop(){}};
  bRep.addEventListener('click',()=>{i=0;times=[];drawSeq();playP()});
  bStart.addEventListener('click',()=>{Audio.init();activate(obj);pi=0;mistakes=0;rhythmOff=0;status.textContent='';bStart.classList.add('hidden');bRep.classList.remove('hidden');startP();Piano.scrollTo(phrases[0].notes[0].m+4,true)});
  return card}
const exCompare=(lessonId,def)=>exDictation(lessonId,def,true);

/* ===================================================================================================
   names — note-name quiz: key → name, name → key, staff note → key
   =================================================================================================== */
function exNames(lessonId,def){
  const mode=def.mode||'key2name';const {card,key}=exCard(lessonId,def,mode==='staff2key'?'score':'find');
  const pool=def.notes?noteList(def.notes):(()=>{const a=toMidi((def.range||['C4','B4'])[0]),b=toMidi((def.range||['C4','B4'])[1]);const o=[];for(let m=a;m<=b;m++)if(def.blacks||!isBlack(m))o.push(m);return o})();
  rangeCheck(lessonId,def.id,pool);
  const R=def.rounds||10;const prompt=h('div',{class:'prompt'});const fig=h('div',{class:'paper qstaff hidden'});const pad=h('div',{class:'choices names hidden'});const status=h('div',{class:'status'});
  const bStart=h('button',{class:'btn sm'},t(S.begin));
  app(card,fig,prompt,pad,h('div',{class:'ex-row',style:'justify-content:center'},bStart),status);
  let round,mistakes,cur,locked,running=false,prev=null;
  const pcs=def.blacks?[0,1,2,3,4,5,6,7,8,9,10,11]:[0,2,4,5,7,9,11];
  const buildPad=()=>{pad.innerHTML='';pcs.forEach(pc=>pad.appendChild(h('button',{class:'btn sm ghost','data-pc':pc,onclick:()=>answer(pc)},nn(60+pc))))};
  const pick=()=>{let m;do{m=pool[Math.floor(Math.random()*pool.length)]}while(pool.length>1&&m===prev);prev=m;return m};
  const clef=def.clef||(pool.every(m=>m<60)?'bass':'treble');
  const staffOne=m=>{const step=stepOf(m);return engrave({meter:[4,4],fifths:0,voices:[{id:'1',clef,lines:[[{v:0,t:0,d:4,rest:false,notes:[{m,step,acc:isBlack(m)?1:null}],bar:0,line:0,i:0}]],events:[],count:1}],bars:[{t:0,d:4,flags:{}}],nv:1},{barNumbers:false}).replace(/<text[^>]*font-weight="bold"[^>]*>\d<\/text>/g,'')};
  const next=()=>{if(round>=R){running=false;document.body.classList.remove('quiz-nolabels');prompt.textContent='';pad.classList.add('hidden');fig.classList.add('hidden');Piano.clearMarks();bStart.classList.remove('hidden');bStart.textContent=t(S.again);finishEx(lessonId,key,card,starsFromMistakes(mistakes));return}
    cur=pick();card._ans=cur;locked=false;status.textContent='';status.className='status';Piano.clearMarks();const small='<small>'+(round+1)+' / '+R+'</small>';
    if(mode==='key2name'){Piano.mark(cur,'next','?');ensureVisible(cur);prompt.innerHTML=t(L10N.whichName)+small}
    else if(mode==='name2key'){prompt.innerHTML=t(def.octave?{el:'Πάτα το',en:'Press'}:L10N.findKey)+' <b>'+nn(cur)+'</b>'+(def.octave?' <b>'+(Math.floor(cur/12)-1)+'</b>':'')+small}
    else{fig.innerHTML=staffOne(cur);prompt.innerHTML=t(L10N.findExact)+small}
    running=true};
  const good=()=>{status.className='status ok';status.textContent=t(L10N.correct)+' '+nn(cur)+(def.octave||mode==='staff2key'?' ('+nn(cur)+(Math.floor(cur/12)-1)+')':'');round++;locked=true;later(next,800)};
  const answer=pc=>{if(locked||!running)return;if(pc===cur%12){Piano.flash(cur,true);good()}else{mistakes++;status.className='status bad';status.textContent=t({el:'Όχι. Μέτρα από τα μαύρα πλήκτρα: ',en:'No. Count from the black keys: '})+t({el:'είναι ',en:'it is '})+nn(cur)+'.';locked=true;round++;later(next,1800)}};
  const obj={card,label:t(def.title),onNote(m){if(mode==='key2name'||!running||locked)return;const ok=mode==='name2key'&&!def.octave?m%12===cur%12:m===cur;
      if(ok){Piano.flash(m,true);good()}else{Piano.flash(m,false);mistakes++;status.className='status bad';status.textContent=t(L10N.was)+nn(m)+(Math.floor(m/12)-1)+'. '+(mode==='staff2key'?t({el:'Κοίτα τη θέση στο πεντάγραμμο ξανά.',en:'Look at the position on the staff again.'}):'')}},
    stop(){running=false;document.body.classList.remove('quiz-nolabels')}};
  bStart.addEventListener('click',()=>{Audio.init();activate(obj);round=0;mistakes=0;bStart.classList.add('hidden');if(mode==='key2name'){buildPad();pad.classList.remove('hidden');document.body.classList.add('quiz-nolabels')}if(mode==='staff2key')fig.classList.remove('hidden');if(def.hideLabels!==false&&mode!=='key2name')document.body.classList.add('quiz-nolabels');next()});
  return card}

/* static notation figure for the lesson text: H.notation(abc, caption?, {names}) */
let notaN=0;const NOTA={};
function notationFig(abc,opt){const id='nf'+(++notaN);NOTA[id]={abc:normAbc(abc),opt:opt||{}};return `<div class="paper nfig" data-nota="${id}"></div>`}
function mountNotations(root){root.querySelectorAll('[data-nota]').forEach(el=>{const d=NOTA[el.dataset.nota];if(!d)return;const sc=parseAbc(d.abc);sc.warnings.forEach(w=>console.error('[notation] abc: '+w));
  const abc=d.opt.names?withNames(d.abc,sc):d.abc;const host=h('div',{class:'notation'});el.appendChild(host);notationView(host,abc,sc,{lyrics:!!d.opt.names,wrap:d.opt.wrap})})}

/* ===================================================================================================
   historical instruments: synthesized timbres for the "instruments" exercise (approximations, not samples)
   =================================================================================================== */
const TIMBRES={harpsichord:{el:'Τσέμπαλο',en:'Harpsichord'},clavichord:{el:'Κλαβικόρδο',en:'Clavichord'},fortepiano:{el:'Φορτεπιάνο',en:'Fortepiano'},piano:{el:'Σύγχρονο πιάνο',en:'Modern piano'}};
function playTimbre(m,when,dur,timbre){if(!Audio.init())return;if(timbre==='piano'||!TIMBRES[timbre])return Audio.playNote(m,when,dur,.75);
  const c=Audio.ctx;when=Math.max(when,c.currentTime);const f=440*Math.pow(2,(m-69)/12);const out=c.createGain();out.connect(Audio.master);const oscs=[];
  const add=(type,fr,gain,tau)=>{const o=c.createOscillator();o.type=type;o.frequency.value=fr;const g=c.createGain();g.gain.setValueAtTime(0,when);g.gain.linearRampToValueAtTime(gain,when+.003);g.gain.setTargetAtTime(0,when+.004,tau);o.connect(g);g.connect(out);o.start(when);o.stop(when+tau*6+.2);oscs.push(o)};
  if(timbre==='harpsichord'){/* plucked: bright, nasal, same loudness every time, short decay */
    const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=180;out.disconnect();out.connect(hp);hp.connect(Audio.master);
    add('sawtooth',f,.09,.9);add('square',f*2.0015,.035,.5);add('sawtooth',f*.999,.05,1.1)}
  else if(timbre==='clavichord'){/* very soft, thin, slight vibrato-free shimmer */
    add('triangle',f,.07,.7);add('sine',f*2,.03,.4);add('sine',f*3.003,.012,.25)}
  else{/* fortepiano: leather hammers, light and quick to fade, a little woody */
    const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(Math.min(f*7,7000),when);lp.frequency.setTargetAtTime(f*2.5,when+.02,.3);out.disconnect();out.connect(lp);lp.connect(Audio.master);
    [1,.45,.22,.12,.06].forEach((a,i)=>add('sine',f*(i+1)*Math.sqrt(1+.0004*(i+1)**2),.17*a,Math.max(.25,1.1-(m-48)*.012)/(1+.6*i)))}
  out.gain.setValueAtTime(1,when);out.gain.setTargetAtTime(0,when+dur,timbre==='harpsichord'?.05:.08);
  const v={out,oscs,start:when,m};Audio.sched.push(v);return v}
function exInstruments(lessonId,def){
  const {card,key}=exCard(lessonId,def,'ear');const ins=def.instruments||['harpsichord','fortepiano','piano'];ins.forEach(x=>{if(!TIMBRES[x])writerErr(lessonId,def.id,'unknown instrument '+x+' (use '+Object.keys(TIMBRES).join(', ')+')')});
  const sc=parseAbc(normAbc(def.abc||'L:1/8\nK:C\nc d e c | e f g2|'));sc.warnings.forEach(w=>writerErr(lessonId,def.id,'abc: '+w));const tl=buildTimeline(sc);const qpm=def.tempo||sc.qpm||96;
  const playAs=(tim)=>{const c=Audio.init();if(!c)return;Audio.stopScheduled();const spq=60/qpm,t0=c.currentTime+.08;tl.events.forEach(x=>x.notes.forEach(n=>{playTimbre(n.m,t0+x.t*spq,n.d*spq*.95,tim);later(()=>Piano.light(n.m,n.d*spq*800),(x.t*spq+.08)*1000)}))};
  const row=h('div',{class:'choices inst'});ins.forEach(x=>row.appendChild(h('button',{class:'btn sm ghost',html:ICON.play+esc(t(TIMBRES[x])),onclick:()=>{Audio.init();playAs(x)}})));
  const R=def.rounds==null?4:def.rounds;const prompt=h('div',{class:'prompt'});const pad=h('div',{class:'choices hidden'});const status=h('div',{class:'status'});
  const bStart=R?h('button',{class:'btn sm'},t({el:'Μάντεψε το όργανο',en:'Guess the instrument'})):null;const bRep=h('button',{class:'btn sm ghost hidden'},t(L10N.hearAgain));
  app(card,row,prompt,pad,h('div',{class:'ex-row',style:'justify-content:center'},bStart,bRep),status);
  if(!R)return card;
  ins.forEach(x=>pad.appendChild(h('button',{class:'btn sm ghost','data-a':x,onclick:()=>answer(x)},t(TIMBRES[x]))));
  let round,mistakes,cur,locked;const obj={card,label:t(def.title),stop(){}};
  const next=()=>{if(round>=R){prompt.textContent='';pad.classList.add('hidden');bRep.classList.add('hidden');bStart.classList.remove('hidden');finishEx(lessonId,key,card,starsFromMistakes(mistakes));return}
    let x;do{x=ins[Math.floor(Math.random()*ins.length)]}while(ins.length>1&&x===cur);cur=x;card._ans=x;locked=false;prompt.innerHTML=t({el:'Ποιο όργανο ακούς;',en:'Which instrument do you hear?'})+'<small>'+(round+1)+' / '+R+'</small>';status.textContent='';playAs(cur)};
  const answer=x=>{if(locked)return;locked=true;const ok=x===cur;if(ok){status.className='status ok';status.textContent=t(L10N.correct)}else{mistakes++;status.className='status bad';status.textContent=t(L10N.notQuite)+t(TIMBRES[cur])+'.'}round++;later(next,ok?900:2000)};
  bRep.addEventListener('click',()=>playAs(cur));
  bStart.addEventListener('click',()=>{Audio.init();activate(obj);round=0;mistakes=0;cur=null;bStart.classList.add('hidden');pad.classList.remove('hidden');bRep.classList.remove('hidden');next()});
  return card}

/* ===================================================================================================
   H.timeline(items): a row of circles with dates · H.lineage(people): teacher → pupil tree in circles
   =================================================================================================== */
function timelineHTML(items){return `<ol class="tline">${items.map(it=>`<li><span class="dot">${esc(t(it.y))}</span><b>${t(it.t)}</b>${it.d?`<span class="td">${t(it.d)}</span>`:''}</li>`).join('')}</ol>`}
let linN=0;const LIN={};
function lineageHTML(people){const id='ln'+(++linN);LIN[id]=people;return `<div class="lineage" data-lin="${id}"></div>`}
function mountLineage(root){root.querySelectorAll('[data-lin]').forEach(el=>{const P0=LIN[el.dataset.lin];if(!P0)return;const by={};P0.forEach(p=>by[p.id]=p);
  P0.forEach(p=>(p.from||[]).forEach(f=>{if(!by[f])console.error('[lineage] '+p.id+' has unknown teacher '+f)}));
  const depth=p=>p._d!=null?p._d:(p._d=(p.from&&p.from.length)?1+Math.max(...p.from.filter(f=>by[f]).map(f=>depth(by[f]))):0);P0.forEach(depth);
  const rows=[];P0.forEach(p=>{(rows[p._d]=rows[p._d]||[]).push(p)});const W=640,RH=112,R=30;const height=rows.length*RH+20;
  rows.forEach((r,ri)=>r.forEach((p,k)=>{p._x=W*(k+.5)/r.length;p._y=ri*RH+R+14}));
  let s=`<svg viewBox="0 0 ${W} ${height}" width="${W}" height="${height}" role="img" aria-label="lineage">`;
  P0.forEach(p=>(p.from||[]).forEach(f=>{const a=by[f];if(a)s+=`<line x1="${a._x}" y1="${a._y+R}" x2="${p._x}" y2="${p._y-R}" stroke="#b9ab8f" stroke-width="1.4"/>`}));
  P0.forEach(p=>{const ini=p.name.split(/\s+/).map(w=>w[0]).join('').slice(0,3);s+=`<g class="ln" data-id="${esc(p.id)}" tabindex="0" role="button" aria-label="${esc(p.name)}"><circle cx="${p._x}" cy="${p._y}" r="${R}" fill="#fff" stroke="${GOLD}" stroke-width="1.6"/><text x="${p._x}" y="${p._y+6}" text-anchor="middle" font-family="'Source Serif 4',Georgia,serif" font-size="17" fill="${INK}">${esc(ini)}</text><text x="${p._x}" y="${p._y+R+15}" text-anchor="middle" font-family="'Source Sans 3',sans-serif" font-size="11.5" fill="#5c5f66">${esc(p.name)}</text></g>`});
  s+='</svg>';const panel=h('div',{class:'lnpanel'},t({el:'Πάτα ένα όνομα.',en:'Tap a name.'}));el.innerHTML=s;el.appendChild(panel);
  const pick=idd=>{const p=by[idd];el.querySelectorAll('.ln').forEach(g=>g.classList.toggle('on',g.dataset.id===idd));
    panel.innerHTML=`<b>${esc(p.name)}</b>${p.years?` <span class="yr">(${esc(p.years)})</span>`:''}${p.from&&p.from.length?`<span class="tch">${t({el:'Μαθητής/τρια του ',en:'Pupil of '})}${p.from.map(f=>esc(by[f].name)).join(', ')}</span>`:''}<p>${t(p.d||'')}</p>${p.u?`<a href="${esc(p.u)}" target="_blank" rel="noopener">${esc(p.s||'Wikipedia')} ↗</a>`:''}`};
  el.addEventListener('click',e=>{const g=e.target.closest('.ln');if(g)pick(g.dataset.id)});el.addEventListener('keydown',e=>{const g=e.target.closest('.ln');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(g.dataset.id)}})})}

/* ===================================================================================================
   tuning — beats you can hear: unison of two strings, pure vs tempered interval, stretched octave
   sustained synthetic "strings" with slightly inharmonic partials (like the course piano sound)
   =================================================================================================== */
const PURE={P8:[2,1],P5:[3,2],P4:[4,3],M3:[5,4],m3:[6,5],M6:[5,3]};
function stringTone(f,B,gain){const c=Audio.ctx;const out=c.createGain();out.gain.value=0;out.connect(Audio.master);const os=[];
  for(let n=1;n<=6;n++){const o=c.createOscillator();o.type='sine';const g=c.createGain();g.gain.value=.11/n;o.connect(g);g.connect(out);o.start();os.push({o,n})}
  const api={set(fr){f=fr;os.forEach(x=>x.o.frequency.setTargetAtTime(f*x.n*Math.sqrt(1+B*x.n*x.n),c.currentTime,.03))},
    on(){out.gain.setTargetAtTime(gain||1,c.currentTime,.05)},off(){out.gain.setTargetAtTime(0,c.currentTime,.06);setTimeout(()=>os.forEach(x=>{try{x.o.stop()}catch(e){}}),600)}};
  api.set(f);return api}
function exTuning(lessonId,def){
  const mode=def.mode||'unison';const {card,key}=exCard(lessonId,def,'ear');const B=def.inharmonic===false?0:.0004;
  const base=440*Math.pow(2,(toMidi(def.note||(mode==='stretch'?'C4':'A3'))-69)/12);
  const status=h('div',{class:'status'});const readout=h('div',{class:'prompt beatsread'},'·');
  const bPlay=h('button',{class:'btn sm',html:ICON.play+t(S.listen)});let tones=null,playing=false;
  const stopT=()=>{if(tones)tones.forEach(x=>x.off());tones=null;playing=false;bPlay.innerHTML=ICON.play+t(S.listen)};
  const obj={card,label:t(def.title),stop:stopT};
  if(mode==='unison'){/* tune string 2 to string 1: slider in cents; done when beats < 0.4 / s for 1.5 s */
    const off0=(Math.random()<.5?-1:1)*(def.startCents||(8+Math.random()*8));let cents=off0;
    const sl=h('input',{type:'range',min:'-30',max:'30',step:'0.1',value:String(cents),class:'tune','aria-label':t({el:'Κλειδί κουρδίσματος',en:'Tuning pin'})});
    app(card,h('div',{class:'tunewrap'},h('span',null,'♭'),sl,h('span',null,'♯')),readout,h('div',{class:'ex-row',style:'justify-content:center'},bPlay),status);
    let held=0,tm=0,moves=0;
    const upd=()=>{const f2=base*Math.pow(2,cents/1200);const beat=Math.abs(f2-base);readout.innerHTML=(beat<.05?'0':beat.toFixed(1))+' <small>'+t({el:'παλμοί το δευτερόλεπτο',en:'beats per second'})+'</small>';if(tones)tones[1].set(f2);return beat};
    sl.addEventListener('input',()=>{cents=+sl.value;moves++;upd()});
    bPlay.addEventListener('click',()=>{if(playing){stopT();clearInterval(tm);return}if(!Audio.init())return;activate(obj);tones=[stringTone(base,B,.8),stringTone(base*Math.pow(2,cents/1200),B,.8)];tones.forEach(x=>x.on());playing=true;bPlay.innerHTML=ICON.stop+t(S.stop);upd();
      status.className='status';status.textContent=t({el:'Άκου το «γουά-γουά». Σύρε τον δρομέα αργά ώσπου οι παλμοί να σταματήσουν.',en:'Listen to the “wah-wah”. Move the slider slowly until the beating stops.'});
      clearInterval(tm);held=0;tm=setInterval(()=>{if(!playing){clearInterval(tm);return}const b=upd();held=b<.4?held+1:0;if(held>=6){clearInterval(tm);stopT();finishEx(lessonId,key,card,moves<40?3:moves<120?2:1,t({el:'Ταυτοφωνία: οι δύο χορδές ακούγονται σαν μία.',en:'Unison: the two strings sound as one.'}))}},250)});
    card._ans=()=>{cents=0;sl.value='0';upd()};
  }else if(mode==='interval'){/* pure ratio vs equal temperament, beats counted on the coinciding partials */
    const iv=def.interval||'P5';const R=PURE[iv];if(!R){writerErr(lessonId,def.id,'interval must be one of '+Object.keys(PURE).join(', '));return card}
    const semis=IV[iv][0];const fTemp=base*Math.pow(2,semis/12),fPure=base*R[0]/R[1];let which='temp';
    const seg=h('div',{class:'seg'});[['pure',{el:'Καθαρό '+R[0]+':'+R[1],en:'Pure '+R[0]+':'+R[1]}],['temp',{el:'Ίσο (πιάνο)',en:'Equal (piano)'}]].forEach(([v,l])=>seg.appendChild(h('button',{'data-v':v,'aria-pressed':String(v===which),onclick:()=>{which=v;seg.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===v)));upd()}},t(l))));
    const beatsOf=f2=>Math.abs(R[1]*f2-R[0]*base);/* beat between partial R1 of the upper and R0 of the lower note */
    app(card,h('div',{class:'ex-row',style:'justify-content:center'},seg),readout,h('div',{class:'ex-row',style:'justify-content:center'},bPlay),status);
    const upd=()=>{const f2=which==='pure'?fPure:fTemp;const b=beatsOf(f2);readout.innerHTML=(b<.05?'0':b.toFixed(1))+' <small>'+t({el:'παλμοί το δευτερόλεπτο',en:'beats per second'})+' · '+lab3(IV[iv])+'</small>';if(tones)tones[1].set(f2)};
    bPlay.addEventListener('click',()=>{if(playing){stopT();return}if(!Audio.init())return;activate(obj);tones=[stringTone(base,0,.8),stringTone(which==='pure'?fPure:fTemp,0,.8)];tones.forEach(x=>x.on());playing=true;bPlay.innerHTML=ICON.stop+t(S.stop);upd()});
    upd();
  }else{/* stretch: octave tuned exactly 2:1 beats against the sharp 2nd partial of the lower string */
    let which='exact';const p2=2*Math.sqrt(1+B*4);const fEx=base*2,fSt=base*p2/Math.sqrt(1+B);
    const seg=h('div',{class:'seg'});[['exact',{el:'Ακριβώς 2:1',en:'Exactly 2:1'}],['stretch',{el:'«Τεντωμένη» οκτάβα',en:'Stretched octave'}]].forEach(([v,l])=>seg.appendChild(h('button',{'data-v':v,'aria-pressed':String(v===which),onclick:()=>{which=v;seg.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===v)));upd()}},t(l))));
    app(card,h('div',{class:'ex-row',style:'justify-content:center'},seg),readout,h('div',{class:'ex-row',style:'justify-content:center'},bPlay),status);
    const upd=()=>{const f2=which==='exact'?fEx:fSt;const b=Math.abs(f2*Math.sqrt(1+B)-base*p2);const cents=1200*Math.log2(f2/fEx);readout.innerHTML=(b<.05?'0':b.toFixed(1))+' <small>'+t({el:'παλμοί/δευτ. · ',en:'beats/s · '})+(cents>0?'+':'')+cents.toFixed(1)+' cents</small>';if(tones)tones[1].set(f2)};
    bPlay.addEventListener('click',()=>{if(playing){stopT();return}if(!Audio.init())return;activate(obj);tones=[stringTone(base,B,.8),stringTone(which==='exact'?fEx:fSt,B,.6)];tones.forEach(x=>x.on());playing=true;bPlay.innerHTML=ICON.stop+t(S.stop);upd()});
    upd()}
  return card}


/* ============ lesson content helpers ============ */
const LD=n=>(window.PIANO_LESSONS||{})[n];
let REG={},regN=0,textMode=false;
const H={
  t,nx,P,nn,N:arr=>arr.map(([p,b,f])=>({m:P(p),b,f})),
  sec:o=>`<h2>${t(o)}</h2>`,
  p:o=>`<p>${t(o)}</p>`,
  ul:items=>`<ul>${items.map(i=>`<li>${t(i)}</li>`).join('')}</ul>`,
  fig:(svg,cap)=>textMode?(cap?`<p>${t(cap)}</p>`:''):`<figure class="fig"><div class="figbox">${svg}</div>${cap?`<figcaption>${t(cap)}</figcaption>`:''}</figure>`,
  note:(title,o)=>`<div class="note"><span class="nt">${t(title)}</span>${t(o)}</div>`,
  ex:(kind,def)=>{if(textMode)return `<p>${t(def.title)}. ${t(def.text||'')}</p>`;const k='x'+(++regN);REG[k]={kind,def};return `<div data-ph="${k}"></div>`},
  naming:()=>textMode?'':`<div class="note remember" data-naming></div>`,
  get kb(){return textMode?()=>'':kbSVG},get hands(){return textMode?()=>'':handsSVG},get posture(){return textMode?()=>'':postureSVG},
  get handShape(){return textMode?()=>'':handShapeSVG},get beat(){return textMode?()=>'':beatSVG},
  get staff(){return textMode?()=>'':(sc,o)=>'<div class="paper" style="display:inline-block;padding:8px 14px">'+staffSVG(sc,o)+'</div>'},
  ol:items=>`<ol>${items.map(i=>`<li>${t(i)}</li>`).join('')}</ol>`,
  quote:(o,who)=>`<blockquote class="epi"><p>${t(o)}</p>${who?`<cite>${t(who)}</cite>`:''}</blockquote>`,
  timeline:(items,cap)=>textMode?items.map(i=>t(i.y)+' '+t(i.t)+' '+t(i.d||'')).join(' '):`<figure class="fig tl">${timelineHTML(items)}${cap?`<figcaption>${t(cap)}</figcaption>`:''}</figure>`,
  lineage:(people,cap)=>textMode?people.map(p=>p.name+' '+t(p.d||'')).join(' '):`<figure class="fig lin">${lineageHTML(people)}${cap?`<figcaption>${t(cap)}</figcaption>`:''}</figure>`,
  notation:(abc,cap,opt)=>textMode?(cap?`<p>${t(cap)}</p>`:''):`<figure class="fig nota">${notationFig(abc,opt)}${cap?`<figcaption>${t(cap)}</figcaption>`:''}</figure>`,
  GOLD,lang:LANG,
};
const BUILD={find:exFind,fq:exFingerQuiz,fp:exFingerPlay,score:scoreWidget,
  seq:exSeq,scale:exScale,chord:exChord,read:(n,d)=>pieceWidget(n,d,'read'),piece:(n,d)=>pieceWidget(n,d,'piece'),
  rhythm:exRhythm2,ear:exEar2,names:exNames,compare:exCompare,instruments:exInstruments,tuning:exTuning};
function lessonText(n){const d=LD(n);if(!d)return '';textMode=true;let s='';try{s=[t(d.lede),...(d.body(H)),...[].concat(t(d.culture)||[]),...(t(d.takeaways)||[]),...(t(d.secrets)||[]),...(t(d.practice)||[])].join(' ')}finally{textMode=false}
  return s.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()}

/* ============ learn more / library ============ */
const RES=()=>window.PIANO_RES||{ITEMS:{},LESSONS:{},GROUPS:[]};
function resItem(it){const R0=RES();const ti=esc(t(it.t));const ext='target="_blank" rel="noopener"';
  const meta=[it.lv&&R0.LV[it.lv]?t(R0.LV[it.lv]):'',it.lang&&it.lang!==LANG&&R0.LANGN[it.lang]?t(R0.LANGN[it.lang]):''].filter(Boolean).join(' · ');
  return `<li>${it.a?`<span class="au">${esc(it.a)}</span>, `:''}<a href="${esc(it.u)}" ${ext}><cite>${ti}</cite></a>${it.y?` <span class="yr">(${it.y})</span>`:''}. <span class="why">${esc(t(it.d))}</span>${meta?` <span class="lvl">${meta}.</span>`:''} <span class="site">${esc(it.s||'')} ↗</span></li>`}
function resHTML(ids){const R0=RES();const items=ids.map(id=>R0.ITEMS[id]).filter(Boolean);if(!items.length)return '';
  return R0.GROUPS.map(([g,lab])=>{const xs=items.filter(it=>it.g===g);return xs.length?`<h3 class="rg rg-${g}">${t(lab)}</h3><ul class="reslist">${xs.map(resItem).join('')}</ul>`:''}).join('')}
const S_more={el:'Για να μάθεις περισσότερα',en:'Learn more'},S_lib={el:'Βιβλιοθήκη',en:'Library'};
function renderLibrary(){const col=$('#main .col');if(!col)return;const R0=RES();
  col.innerHTML=`${mnavHTML()}<header class="opener"><p class="kicker">${t(S.course)}</p><h1>${t(S_lib)}</h1><p class="orn" aria-hidden="true">❧</p></header>
  <p class="lede">${t({el:'Όλα τα βιβλία, οι παρτιτούρες, οι βιογραφίες, οι σχολές και οι ηχογραφήσεις που προτείνει το μάθημα, σε ένα μέρος. Τα βιβλία πρώτα: είναι ο καλύτερος δάσκαλος ανάμεσα στα μαθήματα.',en:'Every book, score, biography, school and recording the course recommends, in one place. Books first: they are the best teacher between lessons.'})}</p>
  <section class="more lib">${resHTML(Object.keys(R0.ITEMS))}</section>
  <p class="libnote">${t({el:'Οι σύνδεσμοι ανοίγουν σε νέα καρτέλα. Ελέγχθηκαν τον Δεκέμβριο του 2026.',en:'Links open in a new tab. Checked in December 2026.'})}</p>`;
  toc(-2)}

/* ============ settings ============ */
function namingSeg(onChange){const seg=h('div',{class:'seg',role:'group','aria-label':t(S.namingL)});
  [['let',S.nLet],['solf',S.nSolf]].forEach(([v,l])=>seg.appendChild(h('button',{'data-v':v,'aria-pressed':String(naming===v),onclick:()=>{setNaming(v)}},t(l))));return seg}
function setNaming(v){if(v===naming)return;naming=v;Store.set('pl.naming',v);rerender()}
let labelsOn=Store.get('pl.labels',true);
function applyLabels(){document.body.classList.toggle('nolabels',!labelsOn);const b=$('#lblBtn');if(b)b.classList.toggle('on',labelsOn)}
function setLabels(v){labelsOn=v;Store.set('pl.labels',v);applyLabels();const p=$('#setPanel');if(p&&!p.hidden)buildSettings()}
function buildSettings(){const p=$('#setPanel');if(!p)return;p.innerHTML='';
  const lseg=h('div',{class:'seg'});[[true,S.on],[false,S.off]].forEach(([v,l])=>lseg.appendChild(h('button',{'aria-pressed':String(labelsOn===v),onclick:()=>setLabels(v)},t(l))));
  p.append(h('h4',null,t(S.settings)),h('div',{class:'row'},h('span',null,t(S.namingL)),namingSeg()),h('div',{class:'row'},h('span',null,t(S.keyLabels)),lseg),h('p',{style:'margin:14px 0 0;font-size:13px;color:var(--mut)'},t(S.setNote)))}
function initSettings(){const b=$('#setBtn'),p=$('#setPanel');if(!b||!p)return;
  b.addEventListener('click',e=>{e.stopPropagation();p.hidden=!p.hidden;b.setAttribute('aria-expanded',String(!p.hidden));if(!p.hidden)buildSettings()});
  p.addEventListener('click',e=>e.stopPropagation());document.addEventListener('click',()=>{if(!p.hidden){p.hidden=true;b.setAttribute('aria-expanded','false')}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!p.hidden){p.hidden=true}})}

/* ============ contents (left column + phone select) ============ */
function tocDrawer(){const el=$('#toc');if(!el||el.dataset.dr)return;el.dataset.dr=1;
  const sc=h('div',{class:'scrim',hidden:true});document.body.appendChild(sc);
  const close=h('button',{class:'tocx','aria-label':t({el:'Κλείσιμο',en:'Close'}),html:ICON.x});el.prepend(close);
  const set=o=>{document.body.classList.toggle('toc-open',o);sc.hidden=!o;document.querySelectorAll('.tocbtn').forEach(b=>b.setAttribute('aria-expanded',String(o)));
    if(o){const c=el.querySelector('[aria-current=page]');if(c)el.scrollTop=Math.max(0,c.offsetTop-el.clientHeight/3)}};
  close.onclick=()=>set(false);sc.onclick=()=>set(false);document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
  document.addEventListener('click',e=>{if(e.target.closest('.tocbtn'))set(!document.body.classList.contains('toc-open'))});}
function mnavHTML(){return `<div class="mnav"><button class="tocbtn" aria-controls="toc" aria-expanded="false" aria-label="${t({el:'Περιεχόμενα',en:'Contents'})}">${ICON.menu}</button><select id="mn" aria-label="${t(S.home)}"></select></div>`}
function toc(cur){const el=$('#toc');tocDrawer();
  if(el){const xb=el.querySelector('.tocx');el.innerHTML=`<a href="${REL}index.html" class="home" ${cur?'':'aria-current="page"'}>${t(S.home)}</a><a href="${REL}library.html" class="home lib" ${cur===-2?'aria-current="page"':''}>${t(S_lib)}</a>`+LEVELS.map(L=>`<h4>${t(S.level)} ${L.n} · ${esc(t(L.t))}</h4>`+L.ls.map((r,i)=>{const n=L.lo+i;const tt=esc(ltitle(n));
    return isReady(n)?`<a href="${url(n)}" class="${progress.done[n]?'done':''}" ${cur===n?'aria-current="page"':''}><span class="n">${n}</span><span>${tt}</span></a>`:`<a class="soon" aria-disabled="true"><span class="n">${n}</span><span>${tt}</span></a>`}).join('')).join('');if(xb)el.prepend(xb);
    const c=el.querySelector('[aria-current=page]');if(c&&cur)requestAnimationFrame(()=>{el.scrollTop=Math.max(0,c.offsetTop-el.clientHeight/3)})}
  const m=$('#mn');if(m){m.innerHTML=`<option value="${REL}index.html">${t(S.home)}</option><option value="${REL}library.html" ${cur===-2?'selected':''}>${t(S_lib)}</option>`+LEVELS.map(L=>`<optgroup label="${t(S.level)} ${L.n} · ${esc(t(L.t))}">`+L.ls.map((r,i)=>{const n=L.lo+i;return `<option value="${url(n)}" ${isReady(n)?'':'disabled'} ${cur===n?'selected':''}>${n}. ${esc(ltitle(n))}${isReady(n)?'':' ('+t(S.soon)+')'}</option>`}).join('')+'</optgroup>').join('');m.onchange=()=>location.href=m.value}}

/* ============ course home ============ */
function renderHome(){const col=$('#main .col');if(!col)return;
  const done=Object.keys(progress.done).filter(k=>progress.done[k]).length;
  const first=READY.find(n=>!progress.done[n])||READY[0];
  const H2=(o)=>t(o);
  const lvHTML=LEVELS.map(L=>{const lo=L.lo,hi=lo+L.ls.length-1,k=L.ls.filter((r,i)=>progress.done[lo+i]).length;
    return `<h2 class="lvhead" id="level-${L.n}">${t(S.level)} ${L.n} · ${esc(t(L.t))} <span class="sub">${t(S.lessons)} ${lo}–${hi}${k?` · ${k} ${t(S.doneN)}`:''}</span></h2>
    <p class="lvdesc">${esc(t(L.d))}</p>
    <div class="grid100">${L.ls.map((r,i)=>{const n=lo+i,tt=esc(ltitle(n));return isReady(n)?`<a href="${url(n)}" class="${progress.done[n]?'done':''}" data-lesson="${n}"><span class="n">${n}</span><span>${tt}</span></a>`:`<span class="it"><span class="n">${n}</span><span>${tt}</span><span class="sn">${t(S.soon)}</span></span>`}).join('')}</div>`}).join('');
  col.innerHTML=`${mnavHTML()}
  <header class="opener">
   <h1>${t(S.course)}</h1><p class="byline">by Lambros Kazan</p><p class="orn" aria-hidden="true">❧</p></header>
   <p class="lede">${t({el:'Από την πρώτη φορά που κάθεσαι στο πιάνο ως τα πρώτα σου κομμάτια. Εκατό μαθήματα σε οκτώ επίπεδα, για παιδιά από 10 ετών και για μεγάλους, με εξήγηση, πιάνο στην οθόνη που σε ακούει, άσκηση για το δικό σου πιάνο και ένα μικρό τεστ.',en:'From the first time you sit at the piano to your first pieces. One hundred lessons in eight levels, for ages 10 and up, each with a clear explanation, an on-screen piano that listens to you, a task for your own piano and a short quiz.'})}</p>
   <p class="free">${t({el:'Δωρεάν, ολόκληρο.',en:'Free, all of it.'})}</p>
   <div class="progline"><a class="btn" id="startbtn" href="${url(first)}">${done?t(S.cont)+first:t(S.start)}</a><span class="pt" id="prog">${done} ${t(S.ofTotal)}</span></div>
   <div class="bar"><i style="width:${done/TOTAL*100}%"></i></div>
  <h2>${t({el:'Πώς δουλεύει κάθε μάθημα',en:'How each lesson works'})}</h2>
  <ol class="howto"><li><b>${t({el:'Διάβασε',en:'Read'})}</b> ${t({el:'Μια σύντομη, καθαρή εξήγηση.',en:'A short, plain explanation.'})}</li>
   <li><b>${t({el:'Παίξε',en:'Play'})}</b> ${t({el:'Ασκήσεις στο πιάνο της οθόνης, στο πληκτρολόγιο ή σε πιάνο MIDI.',en:'Exercises on the on-screen piano, your computer keys or a MIDI piano.'})}</li>
   <li><b>${t({el:'Εξασκήσου',en:'Practise'})}</b> ${t({el:'Μια εργασία για το δικό σου πιάνο.',en:'A task for your own piano.'})}</li>
   <li><b>${t({el:'Έλεγξε',en:'Check'})}</b> ${t({el:'Τρεις ερωτήσεις. Η πρόοδος μένει σε αυτή τη συσκευή.',en:'Three questions. Progress stays on this device.'})}</li></ol>
  <div class="note remember"><span class="nt">${t(S.namingL)}</span><div class="inlineset"><span>${t({el:'Οι νότες μπορούν να λέγονται C D E F G A B ή {C} {D} {E}… σε όλο το μάθημα.',en:'Notes can be called C D E F G A B or Do Re Mi… throughout the course.'})}</span><span data-namingseg></span></div></div>
  <div id="levels">${lvHTML}</div>
  <div class="note"><span class="nt">${t({el:'Ήχος και πιάνο',en:'Sound and keyboard'})}</span>${t({el:'Παίζεις με το ποντίκι ή το δάχτυλο, με τα πλήκτρα A S D F G H J K του υπολογιστή ή με ένα πιάνο MIDI. Στο iPhone, αν δεν ακούς ήχο, έλεγξε ότι το κινητό δεν είναι στο αθόρυβο.',en:'Play with the mouse or a finger, with the computer keys A S D F G H J K, or with a MIDI piano. On iPhone, if you hear nothing, check that the phone is not on silent.'})}</div>`;
  const ns=col.querySelector('[data-namingseg]');if(ns)ns.replaceWith(namingSeg());
  toc(0)}

/* ============ lesson page ============ */
let curLesson=0;
function updMark(n){const b=$('#mark');if(b)b.textContent=progress.done[n]?t(S.completed):t(S.mark)}
function renderLesson(n){const col=$('#main .col');const d=LD(n);if(!col||!d)return;curLesson=n;
  if(Active&&Active.stop)Active.stop();Active=null;Audio.stopScheduled&&Audio.stopScheduled();Piano.clearMarks();setDockLabel(null);
  REG={};regN=0;exCounter=0;
  const L=lvOf(n);const body=d.body(H).join('\n');
  const list=a=>`<ul>${(t(a)||[]).map(x=>`<li>${x}</li>`).join('')}</ul>`;
  const ready=READY;const prev=[...ready].reverse().find(k=>k<n),next=ready.find(k=>k>n);
  col.innerHTML=`${mnavHTML()}
  <p class="crumb runhead"><span><a href="${REL}index.html">${t(S.course)}</a> · <a href="${REL}index.html#level-${L.n}">${t(S.level)} ${L.n} · ${esc(t(L.t))}</a></span><span class="folio">${n}</span></p>
  <header class="opener"><p class="kicker">${t(S.lesson)} ${n} ${t(S.of)} ${TOTAL}</p>
  <h1>${esc(ltitle(n))}</h1><p class="orn" aria-hidden="true">❧</p></header>
  <div class="goals"><b>${t(S.goals)}</b>${list(d.goals)}</div>
  <p class="lede">${t(d.lede)}</p>
  ${body}
  ${d.culture?`<aside class="culture"><span class="nt">${t({el:'Μουσική παιδεία',en:'Musical culture'})}</span>${[].concat(t(d.culture)).map(x=>`<p>${x}</p>`).join('')}</aside>`:''}
  <div class="note remember"><span class="nt">${t(S.remember)}</span>${list(d.takeaways)}</div>
  <div class="note"><span class="nt">${t(S.secrets)}</span>${list(d.secrets)}</div>
  <div class="try"><h3>${t(S.tryIt)}</h3><ol>${(t(d.practice)||[]).map(x=>`<li>${x}</li>`).join('')}</ol></div>
  <aside class="footnotes" id="fnotes" hidden></aside>
  <section class="quiz" id="quiz"></section>
  ${(RES().LESSONS[n]||[]).length?`<section class="more" id="more"><h2>${t(S_more)}</h2>${resHTML(RES().LESSONS[n])}<p class="libnote"><a href="${REL}library.html">${t({el:'Όλα στη Βιβλιοθήκη του μαθήματος →',en:'Everything in the course Library →'})}</a></p></section>`:''}
  ${d.teacher?`<details class="teacher"><summary>${t(S.teacher)}</summary><ul>${d.teacher.map(x=>`<li>${t(x)}</li>`).join('')}</ul></details>`:''}
  <nav class="pager" aria-label="${t(S.lessons)}">${prev?`<a href="${url(prev)}" class="btn ghost pv" title="${t(S.prevL)}">← ${prev}. ${esc(ltitle(prev))}</a>`:`<a href="${REL}index.html" class="btn ghost pv">← ${t(S.home)}</a>`}${next?`<a href="${url(next)}" class="btn nx" title="${t(S.nextL)}">${next}. ${esc(ltitle(next))} →</a>`:`<a href="${REL}index.html" class="btn nx">${t(S.home)} →</a>`}</nav>`;
  col.querySelectorAll('[data-ph]').forEach(ph=>{const r=REG[ph.dataset.ph];const f=BUILD[r.kind];if(!f){console.error(`[lesson ${n}] unknown exercise kind '${r.kind}'`);ph.remove();return}
    let node;try{node=f(n,r.def)}catch(e){console.error(`[lesson ${n} · exercise ${r.def&&r.def.id}] ${e&&e.message}`);ph.remove();return}ph.replaceWith(node)});
  mountNotations(col);mountLineage(col);
  col.querySelectorAll('[data-naming]').forEach(el=>{el.innerHTML=`<span class="nt">${t(S.namingL)}</span><p style="margin:0 0 10px">${t({el:'Σε αυτό το μάθημα μπορείς να βλέπεις τις νότες ως C D E F G A B (αμερικάνικο σύστημα) ή ως Ντο Ρε Μι Φα Σολ Λα Σι (ευρωπαϊκό). Άλλαξέ το εδώ ή όποτε θες από τις Ρυθμίσεις, πάνω δεξιά.',en:'In this course you can see note names as C D E F G A B (letters) or as Do Re Mi Fa Sol La Si (solfège). Change it here, or any time in Settings at the top right.'})}</p>`;el.appendChild(namingSeg())});
  quiz(n,d);toc(n);
  if(window.PIANO_GLOSSARY)window.PIANO_GLOSSARY.init(col);
}
function quiz(n,d){const q=$('#quiz');const Q=t(d.quiz);if(!q||!Q)return;
  q.innerHTML=`<h2 style="margin-top:14px">${t(S.check)}</h2>`+Q.map((x,qi)=>`<div class="q" data-q="${qi}"><p>${qi+1}. ${x[0]}</p>${x[1].map((o,oi)=>`<button data-o="${oi}">${o}</button>`).join('')}<div class="why" hidden></div></div>`).join('')+`<p id="qres"></p><button class="btn" id="mark"></button>`;
  updMark(n);let got=0,ans=0;
  q.querySelectorAll('.q').forEach(qd=>qd.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||qd.dataset.a)return;const qi=+qd.dataset.q,x=Q[qi],oi=+b.dataset.o;qd.dataset.a=1;ans++;
    const ok=oi===x[2];if(ok)got++;b.classList.add(ok?'right':'wrong');if(!ok)qd.querySelectorAll('button')[x[2]].classList.add('right');
    const w=qd.querySelector('.why');w.hidden=false;w.innerHTML=(ok?t(S.right):t(S.wrong))+x[3];
    if(ans===Q.length){$('#qres').textContent=t(S.scored).replace('{a}',got).replace('{b}',Q.length);progress.quiz[n]=Math.max(progress.quiz[n]||0,got);saveProgress()}}));
  $('#mark').onclick=()=>{if(progress.done[n])delete progress.done[n];else progress.done[n]=1;saveProgress();updMark(n);toc(n)}}

/* search highlight from ?q= */
function highlightQuery(){let q='';try{q=new URLSearchParams(location.search).get('q')||''}catch(e){}if(!q)return;
  const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ς/g,'σ');
  const ws=fold(q).split(/\s+/).filter(w=>w.length>1);if(!ws.length)return;let first=null;
  const walk=document.createTreeWalker($('#main .col'),NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('.plate,script,select,.mnav,svg')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  const nodes=[];while(walk.nextNode())nodes.push(walk.currentNode);
  for(const node of nodes){const txt=node.nodeValue,f=fold(txt);let best=-1,bw='';for(const w of ws){const i=f.indexOf(w);if(i>-1&&(best<0||i<best)){best=i;bw=w}}
    if(best<0||f.length!==txt.length)continue;const r=document.createRange();r.setStart(node,best);r.setEnd(node,best+bw.length);const m=document.createElement('mark');m.className='hit';try{r.surroundContents(m);if(!first)first=m}catch(e){}}
  if(first)setTimeout(()=>first.scrollIntoView({block:'center'}),60)}

/* ============ re-render after a setting changes ============ */
function rerender(){const y=window.scrollY;
  if(window.PAGE==='home')renderHome();else if(window.PAGE==='lesson')renderLesson(curLesson);
  Piano.relabel();buildSettings();window.scrollTo(0,y);if(window.PIANO_SEARCH)window.PIANO_SEARCH.reset()}

/* ============ dock ============ */
function dockSize(){const d=$('#dock');if(d)document.documentElement.style.setProperty('--dockH',d.offsetHeight+'px')}
function initDock(){const d=$('#dock');if(!d)return;document.body.classList.add('has-dock');
  const ld=LD(window.LESSON_N);if(ld&&ld.range){const a=toMidi(ld.range[0]),b=toMidi(ld.range[1]);if(a%12||b%12||b<=a)console.error(`[lesson ${window.LESSON_N}] range must go from a C to a higher C, e.g. ['C2','C6']`);else{Piano.from=a;Piano.to=b}}
  Piano.build();applyLabels();setDockLabel(null);
  $('#lblBtn').textContent=t(S.labels);$('#lblBtn').addEventListener('click',()=>setLabels(!labelsOn));
  $('#minBtn').addEventListener('click',()=>{const min=document.body.classList.toggle('dock-min');$('#minBtn').innerHTML=min?ICON.up:ICON.down;dockSize()});
  $('#octDown').addEventListener('click',()=>$('#kbScroll').scrollBy({left:-Piano.W*7,behavior:'smooth'}));
  $('#octUp').addEventListener('click',()=>$('#kbScroll').scrollBy({left:Piano.W*7,behavior:'smooth'}));
  let lastW=Piano.W;window.addEventListener('resize',()=>{const w=Piano.dims().W;if(w!==lastW){lastW=w;Piano.build()}dockSize()});
  dockSize();requestAnimationFrame(()=>{dockSize();Piano.scrollTo(MIDDLE_C+4)});
  /* computer keyboard */
  const KEYMAP={KeyA:0,KeyW:1,KeyS:2,KeyE:3,KeyD:4,KeyF:5,KeyT:6,KeyG:7,KeyY:8,KeyH:9,KeyU:10,KeyJ:11,KeyK:12,KeyO:13,KeyL:14,KeyP:15,Semicolon:16,Quote:17};
  const kbDown=new Map();
  window.addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const tg=e.target;if(tg&&(tg.tagName==='INPUT'||tg.tagName==='TEXTAREA'||tg.tagName==='SELECT'))return;
    if(e.code==='Space'&&Active&&Active.onSpace){e.preventDefault();if(!e.repeat){Audio.init();Active.onSpace()}return}
    if(e.code==='KeyZ'){Piano.octShift=Math.max(-12,Piano.octShift-12);toast(t(S.octave)+' '+(4+Piano.octShift/12));return}
    if(e.code==='KeyX'){Piano.octShift=Math.min(12,Piano.octShift+12);toast(t(S.octave)+' '+(4+Piano.octShift/12));return}
    if(!(e.code in KEYMAP))return;e.preventDefault();if(e.repeat||kbDown.has(e.code))return;const m=60+KEYMAP[e.code]+Piano.octShift;kbDown.set(e.code,m);Piano.press(m,'keys')});
  window.addEventListener('keyup',e=>{const m=kbDown.get(e.code);if(m==null)return;kbDown.delete(e.code);Piano.release(m)});
  window.addEventListener('blur',()=>{kbDown.forEach(m=>Piano.release(m));kbDown.clear()});
  /* Web MIDI (feature-detected, silent on failure) */
  const mb=$('#midiBtn');
  function connectMidi(user){if(!navigator.requestMIDIAccess)return;try{navigator.requestMIDIAccess().then(acc=>{const hook=()=>{let n=0;acc.inputs.forEach(inp=>{n++;inp.onmidimessage=ev=>{const [st,d1,d2]=ev.data;const cmd=st&0xf0;if(cmd===0x90&&d2>0)Piano.press(d1,'midi',.35+.65*d2/127);else if(cmd===0x80||(cmd===0x90&&d2===0))Piano.release(d1)}});if(user)toast(t(n?S.midiOn:S.midiNone));mb.classList.toggle('on',n>0)};hook();acc.onstatechange=()=>hook()}).catch(()=>{})}catch(e){}}
  if(navigator.requestMIDIAccess&&mb){mb.classList.remove('hidden');mb.addEventListener('click',()=>{Audio.init();connectMidi(true)});
    try{navigator.permissions&&navigator.permissions.query({name:'midi'}).then(p=>{if(p.state==='granted')connectMidi(false)}).catch(()=>{})}catch(e){}}
}
let resizeT=0;window.addEventListener('resize',()=>{clearTimeout(resizeT);resizeT=setTimeout(()=>{document.querySelectorAll('.plate.score').forEach(c=>c._render&&c._render());document.querySelectorAll('.nfig .notation').forEach(c=>c._redraw&&c._redraw())},200)});

/* ============ public API (search, glossary, tests) ============ */
window.PIANO={nn,nx,t,LANG,REL,TOTAL,url,ltitle,lgoal,isReady,ready:READY,lessonText,lvOf,get naming(){return naming},setNaming,S};

/* ============ init ============ */
initSettings();
if(window.PAGE==='home')renderHome();
else if(window.PAGE==='lesson'){initDock();renderLesson(window.LESSON_N);highlightQuery();loadAbc()}
else if(window.PAGE==='library')renderLibrary();
else toc(-1);
})();
