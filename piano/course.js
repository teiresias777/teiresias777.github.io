/* Piano 0→100 · shared course engine · © Lambros Kazan · v1.03 build 20261221.0449 */
"use strict";
(function(){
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
    return c},
  impulse(sec,decay){const c=this.ctx,n=Math.floor(c.sampleRate*sec),b=c.createBuffer(2,n,c.sampleRate);
    for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<n;i++){const x=i/n;d[i]=(Math.random()*2-1)*Math.pow(1-x,decay)*(i<c.sampleRate*.012?i/(c.sampleRate*.012):1)}}return b},
  voice(m,vel,when){
    const c=this.ctx;when=Math.max(when||0,c.currentTime);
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

/* play a sequence of notes */
function exSequence(lessonId,def){
  const {card,key}=exCard(lessonId,def,'notes');
  const prompt=h('div',{class:'prompt'});const seqEl=h('div',{class:'seq'});const status=h('div',{class:'status'});const bStart=h('button',{class:'btn sm'},t(S.begin));
  card.append(prompt,seqEl,h('div',{class:'ex-row',style:'justify-content:center'},bStart),status);
  let si,i,mistakes,running=false,missHere;
  const seqs=def.seqs.map(s=>s.map(P));
  const showHints=()=>{Piano.clearMarks();if(def.fingers)for(const f in POS.R)Piano.mark(POS.R[f],'hint',f)};
  const drawSeq=()=>{seqEl.innerHTML='';seqs[si].forEach((m,k)=>seqEl.appendChild(h('div',{class:'sc'+(k<i?' ok':k===i?' cur':'')},nn(m))));
    prompt.innerHTML=t({el:'Παίξε:',en:'Play:'})+'<small>'+(si+1)+' / '+seqs.length+'</small>'};
  const obj={card,label:t(def.title),onNote(m){if(!running)return;const exp=seqs[si][i];
    if(m===exp){Piano.flash(m,true);i++;missHere=0;if(def.fingers)showHints();drawSeq();
      if(i>=seqs[si].length){running=false;status.className='status ok';status.textContent=t({el:'Ωραία!',en:'Nice!'});
        later(()=>{si++;i=0;if(si>=seqs.length){prompt.textContent='';seqEl.innerHTML='';bStart.textContent=t(S.again);Piano.clearMarks();finishEx(lessonId,key,card,starsFromMistakes(mistakes));return}status.textContent='';running=true;drawSeq()},800)}}
    else{Piano.flash(m,false);mistakes++;missHere++;status.className='status bad';status.textContent=t({el:'Αυτό ήταν ',en:'That was '})+nn(m)+t({el:'. Ψάχνουμε ',en:'. We need '})+nn(exp)+'.';if(missHere>=2)Piano.mark(exp,'next',def.fingers?Object.keys(POS.R).find(f=>POS.R[f]===exp)||'':'')}},stop(){running=false}};
  bStart.addEventListener('click',()=>{Audio.init();activate(obj);si=0;i=0;mistakes=0;missHere=0;running=true;status.textContent='';showHints();drawSeq();Piano.scrollTo(MIDDLE_C+7,true)});
  return card}

/* rhythm tap with click track */
function exRhythm(lessonId,def){
  const {card,key}=exCard(lessonId,def,'beat');
  const BEATS=def.beats||8,PER=4;let bpm=def.bpm||72;
  const beatsEl=h('div',{class:'beats'});const cells=[];for(let k=0;k<BEATS;k++){const c=h('div',{class:'bc'},String(k%PER+1));cells.push(c);beatsEl.appendChild(c)}
  const cnt=h('div',{class:'cnt'},'·');const tap=h('button',{class:'tap'},t({el:'ΤΑΠ',en:'TAP'}));
  const status=h('div',{class:'status'});const bStart=h('button',{class:'btn sm'},t(S.begin));
  const bTempo=h('button',{class:'btn sm ghost'},'♩ = '+bpm);
  card.append(beatsEl,h('div',{class:'tapwrap'},cnt,tap),h('div',{class:'ex-row',style:'justify-content:center'},bStart,bTempo),status);
  let run=null;
  bTempo.addEventListener('click',()=>{bpm=bpm===72?60:bpm===60?84:72;bTempo.textContent='♩ = '+bpm});
  const doTap=()=>{tap.classList.add('hit');setTimeout(()=>tap.classList.remove('hit'),110);if(!run||run.done)return;const c=Audio.ctx;const lat=(c.outputLatency||0)+(c.baseLatency||0);const tt=c.currentTime-lat;
    const j=Math.round((tt-run.start)/run.spb);const err=tt-(run.start+j*run.spb);
    if(j>=0&&j<BEATS&&run.hit[j]==null&&Math.abs(err)<.3){run.hit[j]=err}else if(tt>run.start-run.spb*.5){run.extra++}};
  tap.addEventListener('pointerdown',e=>{e.preventDefault();Audio.init();if(!run||run.done){const c=Audio.ctx;if(c){const o=c.createOscillator(),g=c.createGain();o.frequency.value=320;g.gain.setValueAtTime(.25,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.08);o.connect(g);g.connect(Audio.master);o.start();o.stop(c.currentTime+.1)}}doTap()});
  const obj={card,label:t(def.title),onNote(){doTap()},onSpace(){doTap()},stop(){if(run){run.done=true;run.timers.forEach(clearTimeout)}}};
  const evaluate=()=>{run.done=true;let good=0,ok=0,sum=0,n=0;
    cells.forEach((c,k)=>{c.classList.remove('now');const e=run.hit[k];if(e==null){c.classList.add('miss')}else{sum+=e;n++;if(Math.abs(e)<=.12){good++;c.classList.add('good')}else if(Math.abs(e)<=.22){ok++;c.classList.add('okish')}else c.classList.add('miss')}});
    const score=good+ok*.5-run.extra*.5;const stars=score>=BEATS-1?3:score>=BEATS*.6?2:score>=BEATS*.35?1:0;
    let msg=good+' '+t({el:'στο χρόνο',en:'on time'})+(ok?', '+ok+' '+t({el:'σχεδόν',en:'close'}):'')+'.';
    if(n>=3){const mean=sum/n;if(mean<-.05)msg+=' '+t({el:'Βιάζεσαι λίγο — περίμενε το κλικ.',en:'You are rushing a little — wait for the click.'});else if(mean>.05)msg+=' '+t({el:'Λίγο αργοπορείς — άκου το κλικ και πάτα μαζί του.',en:'A little late — tap together with the click.'})}
    cnt.textContent='·';bStart.disabled=false;bStart.textContent=t(S.again);finishEx(lessonId,key,card,stars,msg)};
  bStart.addEventListener('click',()=>{const c=Audio.init();if(!c){status.textContent=t(S.noAudio);return}activate(obj);
    cells.forEach(x=>x.className='bc');status.className='status';status.textContent=t({el:'Άκου 4 κλικ μέτρημα και μετά πάτα ΤΑΠ σε κάθε κλικ (ή Space ή οποιοδήποτε πλήκτρο του πιάνου).',en:'Listen to a 4-click count-in, then press TAP on every click (or Space, or any piano key).'});
    const spb=60/bpm,t0=c.currentTime+.6;run={spb,start:t0+PER*spb,hit:new Array(BEATS).fill(null),extra:0,done:false,timers:[]};bStart.disabled=true;
    for(let k=0;k<PER+BEATS;k++){const when=t0+k*spb;Audio.click(when,k%PER===0,k<PER?1:.75);
      const delay=(when-c.currentTime)*1000;run.timers.push(setTimeout(()=>{if(run.done)return;if(k<PER){cnt.textContent=String(k+1)}else{cnt.textContent=String((k-PER)%PER+1);cells.forEach(x=>x.classList.remove('now'));cells[k-PER].classList.add('now')}},Math.max(0,delay)))}
    run.timers.push(setTimeout(evaluate,(run.start+BEATS*spb+.35-c.currentTime)*1000))});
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
  GOLD,lang:LANG,
};
const BUILD={find:exFind,ear:exEar,fq:exFingerQuiz,fp:exFingerPlay,seq:exSequence,rhythm:exRhythm,score:scoreWidget};
function lessonText(n){const d=LD(n);if(!d)return '';textMode=true;let s='';try{s=[t(d.lede),...(d.body(H)),...(t(d.takeaways)||[]),...(t(d.secrets)||[]),...(t(d.practice)||[])].join(' ')}finally{textMode=false}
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
  <header class="opener"><p class="kicker">${t({el:'Ένα μάθημα του Lambros Kazan',en:'A course by Lambros Kazan'})}</p>
   <h1>${t(S.course)}</h1><p class="orn" aria-hidden="true">❧</p></header>
   <p class="lede">${t({el:'Από την πρώτη φορά που κάθεσαι στο πιάνο ως τα πρώτα σου κλασικά και ελληνικά κομμάτια. Εκατό μαθήματα σε οκτώ επίπεδα, για παιδιά από 10 ετών και για μεγάλους, με εξήγηση, πιάνο στην οθόνη που σε ακούει, άσκηση για το δικό σου πιάνο και ένα μικρό τεστ.',en:'From the first time you sit at the piano to your first classical and Greek pieces. One hundred lessons in eight levels, for ages 10 and up, each with a clear explanation, an on-screen piano that listens to you, a task for your own piano and a short quiz.'})}</p>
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
  const ready=READY.filter(k=>LD(k));const prev=[...ready].reverse().find(k=>k<n),next=ready.find(k=>k>n);
  col.innerHTML=`${mnavHTML()}
  <p class="crumb runhead"><span><a href="${REL}index.html">${t(S.course)}</a> · <a href="${REL}index.html#level-${L.n}">${t(S.level)} ${L.n} · ${esc(t(L.t))}</a></span><span class="folio">${n}</span></p>
  <header class="opener"><p class="kicker">${t(S.lesson)} ${n} ${t(S.of)} ${TOTAL}</p>
  <h1>${esc(ltitle(n))}</h1><p class="orn" aria-hidden="true">❧</p></header>
  <div class="goals"><b>${t(S.goals)}</b>${list(d.goals)}</div>
  <p class="lede">${t(d.lede)}</p>
  ${body}
  <div class="note remember"><span class="nt">${t(S.remember)}</span>${list(d.takeaways)}</div>
  <div class="note"><span class="nt">${t(S.secrets)}</span>${list(d.secrets)}</div>
  <div class="try"><h3>${t(S.tryIt)}</h3><ol>${(t(d.practice)||[]).map(x=>`<li>${x}</li>`).join('')}</ol></div>
  <aside class="footnotes" id="fnotes" hidden></aside>
  <section class="quiz" id="quiz"></section>
  ${(RES().LESSONS[n]||[]).length?`<section class="more" id="more"><h2>${t(S_more)}</h2>${resHTML(RES().LESSONS[n])}<p class="libnote"><a href="${REL}library.html">${t({el:'Όλα στη Βιβλιοθήκη του μαθήματος →',en:'Everything in the course Library →'})}</a></p></section>`:''}
  ${d.teacher?`<details class="teacher"><summary>${t(S.teacher)}</summary><ul>${d.teacher.map(x=>`<li>${t(x)}</li>`).join('')}</ul></details>`:''}
  <nav class="pager" aria-label="${t(S.lessons)}">${prev?`<a href="${url(prev)}" class="btn ghost pv" title="${t(S.prevL)}">← ${prev}. ${esc(ltitle(prev))}</a>`:`<a href="${REL}index.html" class="btn ghost pv">← ${t(S.home)}</a>`}${next?`<a href="${url(next)}" class="btn nx" title="${t(S.nextL)}">${next}. ${esc(ltitle(next))} →</a>`:`<a href="${REL}index.html" class="btn nx">${t(S.home)} →</a>`}</nav>`;
  col.querySelectorAll('[data-ph]').forEach(ph=>{const r=REG[ph.dataset.ph];const node=BUILD[r.kind](n,r.def);ph.replaceWith(node)});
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
let resizeT=0;window.addEventListener('resize',()=>{clearTimeout(resizeT);resizeT=setTimeout(()=>document.querySelectorAll('.plate.score').forEach(c=>c._render&&c._render()),200)});

/* ============ public API (search, glossary, tests) ============ */
window.PIANO={nn,nx,t,LANG,REL,TOTAL,url,ltitle,lgoal,isReady,ready:READY,lessonText,lvOf,get naming(){return naming},setNaming,S};

/* ============ init ============ */
initSettings();
if(window.PAGE==='home')renderHome();
else if(window.PAGE==='lesson'){initDock();renderLesson(window.LESSON_N);highlightQuery();loadAbc()}
else if(window.PAGE==='library')renderLibrary();
else toc(-1);
})();
