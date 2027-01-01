/* Echos · Traditional Instrument Tuner · by Lambros Kazan
   Version and build are set in VERSION below. */
(function(){
'use strict';
const VERSION='1.06',BUILD=window.ECHOS_BUILD||'dev';
const D=window.ECHOS_DATA,I18=window.ECHOS_I18N;
/* Έτοιμα όργανα: τα υπόλοιπα κρυμμένα μέχρι να ολοκληρωθούν (?all=1 για δοκιμή) */
const READY=['pontic-lyra'];
if(!/[?&]all=1/.test(location.search)){D.instruments=D.instruments.filter(x=>READY.includes(x.id));D.groups=D.groups.filter(g=>D.instruments.some(x=>x.group===g.id))}
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const LS='echos-v1';
let S={lang:null,a4:440,mode:'et',inst:null,tun:0,auto:true,sys:null,mk:null,ton:null,trans:0,grp:'all'};
try{Object.assign(S,JSON.parse(localStorage.getItem(LS)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}};
if(!S.lang||!I18[S.lang]){const L=(navigator.languages||[navigator.language||'en']).map(x=>String(x).slice(0,2).toLowerCase());S.lang=L.find(l=>I18[l])||'en'}
let T=I18[S.lang];
const tr=(o)=>{if(o==null)return'';if(typeof o==='string')return o;return o[S.lang]||o.en||''};

/* ---------- notes ---------- */
const NN=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const SOL={el:['Ντο','Ντο♯','Ρε','Μι♭','Μι','Φα','Φα♯','Σολ','Λα♭','Λα','Σι♭','Σι'],
 tr:['Do','Do♯','Re','Mi♭','Mi','Fa','Fa♯','Sol','La♭','La','Si♭','Si'],
 ar:['دو','دو♯','ري','مي♭','مي','فا','فا♯','صول','لا♭','لا','سي♭','سي'],
 fa:['دو','دو♯','ر','می♭','می','فا','فا♯','سل','لا♭','لا','سی♭','سی'],
 en:['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B']};
function parseNote(n){ // 'C#4','Bb3','E4-50' (cents offset)
 const m=/^([A-Ga-g])([#b♯♭]?)(-?\d)([+-]\d+(?:\.\d+)?)?$/.exec(String(n).trim());if(!m)return null;
 const base={c:0,d:2,e:4,f:5,g:7,a:9,b:11}[m[1].toLowerCase()];const acc=m[2]==='#'||m[2]==='♯'?1:m[2]==='b'||m[2]==='♭'?-1:0;
 return (+m[3]+1)*12+base+acc+(m[4]?+m[4]/100:0)} // midi (float)
const mf=m=>S.a4*Math.pow(2,(m-69)/12);
const fm=f=>69+12*Math.log2(f/S.a4);
function noteName(m,withOct=true){const r=Math.round(m),pc=((r%12)+12)%12,oct=Math.floor(r/12)-1;const L=SOL[S.lang]||SOL.en;return L[pc]+(withOct?'<sup>'+oct+'</sup>':'')}
function noteTxt(m){const r=Math.round(m),pc=((r%12)+12)%12,oct=Math.floor(r/12)-1;return (SOL[S.lang]||SOL.en)[pc]+oct}

/* ---------- views ---------- */
function show(v){['home','tuner','help'].forEach(id=>$('#'+id).hidden=id!==v);$('#backBtn').hidden=v==='home';window.scrollTo(0,0);if(v!=='tuner')micStop()}
$('#backBtn').onclick=()=>{if(!$('#help').hidden&&S.inst!=null&&helpFrom==='tuner')openInst(S.inst,true);else show('home')};
let helpFrom='home';

function applyLang(){T=I18[S.lang];document.documentElement.lang=S.lang;document.documentElement.dir=T.dir;$('#langCode').textContent=S.lang.toUpperCase();
 $('#hTitle').textContent=T.hTitle;$('#hSub').textContent=T.hSub;$('#q').placeholder=T.search;$('#chromL').textContent=T.chrom;$('#helpL').textContent=T.help;
 $('#mEt').textContent=T.et;$('#mPure').textContent=T.pure;$('#mMk').textContent=T.makam;$('#sysL').textContent=T.sys;$('#mkL').textContent=T.scale;$('#tonL').textContent=T.tonic;
 $('#a4L').textContent=T.a4;$('#ahL').textContent=T.transpose;$('#micL').textContent=running?T.stop:T.start;
 const f='Echos '+VERSION+' · build '+BUILD+' · by Lambros Kazan';$('#foot').textContent=f;$('#foot2').textContent=T.privacy+' · '+f;
 drawHome();if(!$('#tuner').hidden)drawTuner();if(!$('#help').hidden)drawHelp()}

/* ---------- home ---------- */
const SIL={bowed:'<svg class="sil" viewBox="0 0 60 100"><path d="M22 8h16l2 10c-3 2-4 6-3 10 6 8 8 20 8 34 0 18-6 30-15 30S15 80 15 62c0-14 2-26 8-34 1-4 0-8-3-10z"/><path d="M27 20v66M30 20v66M33 20v66"/><path d="M8 40Q30 30 56 46"/></svg>',
 plucked:'<svg class="sil" viewBox="0 0 60 100"><ellipse cx="30" cy="74" rx="18" ry="20"/><circle cx="30" cy="68" r="5"/><path d="M27 6h6v48h-6z"/><path d="M29 8v84M31 8v84"/><path d="M24 4h12"/></svg>',
 wind:'<svg class="sil" viewBox="0 0 60 100"><path d="M27 6h6v86h-6z"/><circle cx="30" cy="30" r="1.6"/><circle cx="30" cy="42" r="1.6"/><circle cx="30" cy="54" r="1.6"/><circle cx="30" cy="66" r="1.6"/></svg>',
 dulcimer:'<svg class="sil" viewBox="0 0 60 100"><path d="M10 30h40l-8 44H18z"/><path d="M14 38h32M15 46h30M16 54h28M17 62h26"/></svg>'};
function discHTML(x,cls='disc'){const n=tr(x.names);return `<div class="${cls}">${SIL[x.kind]||'<span class="mono">'+(n||'?').slice(0,1)+'</span>'}<img src="img/inst/${x.id}.jpg" alt="" loading="lazy" onerror="this.remove()" onload="var p=this.parentNode;p.querySelectorAll('.mono,.sil').forEach(function(e){e.remove()})"></div>`}
function drawHome(){
 const q=($('#q').value||'').trim().toLowerCase();
 $('#chips').innerHTML=[{id:'all',names:{en:T.all,el:T.all,tr:T.all,ar:T.all,fa:T.all}}].concat(D.groups).map(g=>`<button class="chip ${S.grp===g.id?'on':''}" data-g="${g.id}">${tr(g.names)}</button>`).join('');
 const list=D.instruments.filter(x=>(S.grp==='all'||x.group===S.grp)&&(!q||JSON.stringify(x.names).toLowerCase().includes(q)||(x.alias||'').toLowerCase().includes(q)));
 $('#grid').innerHTML=list.map(x=>`<button class="tile" data-i="${x.id}">${discHTML(x)}<b>${tr(x.names)}</b><small>${x.names.local&&x.names.local!==tr(x.names)?x.names.local:tr((D.groups.find(g=>g.id===x.group)||{}).names)}</small></button>`).join('');
}
$('#chips').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;S.grp=b.dataset.g;save();drawHome()};
$('#q').oninput=drawHome;
$('#grid').onclick=e=>{const b=e.target.closest('.tile');if(b)openInst(b.dataset.i)};
$('#chromBtn').onclick=()=>openInst('chromatic');
$('#helpBtn').onclick=()=>{helpFrom='home';drawHelp();show('help')};
$('#langBtn').onclick=()=>{$('#langList').innerHTML=Object.keys(I18).map(k=>`<button data-l="${k}">${I18[k].name}</button>`).join('');$('#langSheet').hidden=false};
$('#langSheet').onclick=e=>{const b=e.target.closest('button');if(b){S.lang=b.dataset.l;save();applyLang()}$('#langSheet').hidden=true};

/* ---------- instrument / tuning ---------- */
const CHROM={id:'chromatic',kind:'plucked',names:{en:'Chromatic',el:'Χρωματικό',tr:'Kromatik',ar:'لوني',fa:'کروماتیک'},tunings:[{names:{en:'Any note'},courses:[]}],method:null};
const inst=()=>S.inst==='chromatic'?CHROM:D.instruments.find(x=>x.id===S.inst)||D.instruments[0];
const tun=()=>{const x=inst();return x.tunings[Math.min(S.tun,x.tunings.length-1)]};
let sel=0,done={};
function openInst(id,keep){if(S.inst!==id){S.tun=0;done={}}S.inst=id;const x=inst();
 if(x.system&&D.systems[x.system]&&!keep){S.sys=x.system;S.mk=null;S.ton=null}if(x.free&&!keep)S.mode='makam';
 save();sel=0;drawTuner();show('tuner')}
function targets(){ // [{course, k, midi}]
 const t=tun(),out=[];const tr0=S.trans||0;
 const refC=t.ref||0,refM=parseNote(t.courses[refC]?t.courses[refC][0]:'A4')+tr0;
 t.courses.forEach((c,ci)=>c.forEach((n,k)=>{let m=parseNote(n)+tr0;if(S.mode==='pure'&&ci!==refC){m=pureOf(m,refM)}else if(S.mode==='pure'&&k>0){m=refM+Math.round(m-refM)}out.push({ci,k,midi:m})}));return out}
// Pythagorean ratios: what players get tuning by pure 4ths, 5ths and octaves
const PY={0:1,1:256/243,2:9/8,3:32/27,4:81/64,5:4/3,6:729/512,7:3/2,8:128/81,9:27/16,10:16/9,11:243/128};
function pureOf(m,ref){const d=Math.round(m-ref),oct=Math.floor(d/12),r=((d%12)+12)%12;return ref+12*oct+12*Math.log2(PY[r])+(m-Math.round(m))}
function drawTuner(){const x=inst(),t=tun();
 $('#iPhoto').innerHTML=discHTML(x,'disc').replace('class="disc"','class="disc" style="width:100%;height:100%"');
 $('#iName').textContent=tr(x.names);$('#iLocal').textContent=x.names.local||'';
 $('#tuningSel').innerHTML=x.tunings.map((u,i)=>`<option value="${i}">${tr(u.names)}</option>`).join('');
 $('#tuningSel').value=S.tun;$('#tuningSel').hidden=x.id==='chromatic';
 const chrom=x.id==='chromatic'||!!x.free;
 $('#strings').innerHTML=chrom?'':t.courses.map((c,i)=>`<button class="str ${i===sel&&!S.auto?'on':''} ${done[i]?'done':''}" data-c="${i}"><b>${noteName(parseNote(c[0])+(S.trans||0),false)}</b><small>${t.labels&&t.labels[i]?t.labels[i]:x.octFree?'':noteTxt(parseNote(c[0])+(S.trans||0)).replace(/^\D+/,'')}${c.length>1?(Math.abs(parseNote(c[1])-parseNote(c[0]))>=11?' 8ve':' ×'+c.length):''}${i===(t.ref||0)&&S.mode==='pure'?' ★':''}</small></button>`).join('');
 $('#autoBtn').classList.toggle('on',S.auto);$('#autoBtn').hidden=chrom;
 $$('#modeSeg button').forEach(b=>b.classList.toggle('on',b.dataset.m===S.mode));
 $('#mPure').hidden=chrom;if(chrom&&S.mode==='pure')S.mode='et';
 $('#a4').value=S.a4;
 const tl=[{v:0,n:T.none}].concat((x.transpose||D.transpose).map(o=>({v:o.v,n:tr(o.names)})));
 $('#ahSel').innerHTML=tl.map(o=>`<option value="${o.v}">${o.n}</option>`).join('');$('#ahSel').value=S.trans||0;
 $('#method').innerHTML=(S.mode==='pure'?T.pureNote:S.mode==='makam'?T.mkNote:T.etNote)+(x.method?'<br><br><b>'+T.method+':</b> '+tr(x.method):'')+(t.note?'<br>'+tr(t.note):'');
 drawMakam()}
$('#tuningSel').onchange=e=>{S.tun=+e.target.value;done={};save();drawTuner()};
$('#strings').onclick=e=>{const b=e.target.closest('.str');if(!b)return;sel=+b.dataset.c;S.auto=false;save();drawTuner();playRef()};
$('#autoBtn').onclick=()=>{S.auto=!S.auto;save();drawTuner()};
$('#modeSeg').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.mode=b.dataset.m;save();drawTuner()};
$('#a4').onchange=e=>{S.a4=Math.max(400,Math.min(480,+e.target.value||440));save();drawTuner()};
$('#ahSel').onchange=e=>{S.trans=+e.target.value;save();drawTuner()};

/* ---------- makam ---------- */
function sysList(){return Object.keys(D.systems)}
function curSys(){if(!S.sys||!D.systems[S.sys])S.sys=sysList()[0];return D.systems[S.sys]}
function curMk(){const s=curSys();let m=s.scales.find(z=>z.id===S.mk);if(!m){m=s.scales[0];S.mk=m.id;S.ton=null}return m}
function curTon(){const m=curMk();if(!S.ton||parseNote(S.ton)==null)S.ton=m.tonic||'D4';return parseNote(S.ton)}
function drawMakam(){const on=S.mode==='makam';$('#mkPanel').hidden=!on;if(!on)return;const s=curSys(),m=curMk();
 $('#sysSel').innerHTML=sysList().map(k=>`<option value="${k}">${tr(D.systems[k].names)}</option>`).join('');$('#sysSel').value=S.sys;
 $('#mkSel').innerHTML=s.scales.map(z=>`<option value="${z.id}">${tr(z.names)}</option>`).join('');$('#mkSel').value=m.id;
 const tons=[];for(let k=parseNote('C3');k<=parseNote('B4');k++)tons.push(k);curTon();
 $('#tonSel').innerHTML=tons.map(k=>`<option value="${noteTxtEn(k)}">${noteTxt(k)}</option>`).join('');$('#tonSel').value=noteTxtEn(Math.round(parseNote(S.ton)));
 $('#ladder').innerHTML=m.cents.map((c,i)=>`<div class="deg" data-d="${i}"><b>${m.labels&&m.labels[i]?m.labels[i]:degLabel(curTon()+c/100)}</b><small>${Math.round(c)}¢</small></div>`).join('');
 $('#mkNote').textContent=tr(m.note)||tr(s.note)||''}
function noteTxtEn(m){const r=Math.round(m),pc=((r%12)+12)%12;return NN[pc]+(Math.floor(r/12)-1)}
function degLabel(m){const r=Math.round(m),d=Math.round((m-r)*100);return (SOL[S.lang]||SOL.en)[((r%12)+12)%12]+(Math.abs(d)>=8?(d>0?'+':'−')+Math.abs(d):'')}
$('#sysSel').onchange=e=>{S.sys=e.target.value;S.mk=null;S.ton=null;save();drawMakam()};
$('#mkSel').onchange=e=>{S.mk=e.target.value;S.ton=null;save();drawMakam()};
$('#tonSel').onchange=e=>{S.ton=e.target.value;save();drawMakam()};

/* ---------- audio: reference tones ---------- */
let AC=null;const ac=()=>{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC};
function pluck(f,dur=2.6,bright=.5){const a=ac(),sr=a.sampleRate,N=Math.floor(sr*dur),buf=a.createBuffer(1,N,sr),d=buf.getChannelData(0);
 const P=sr/f,L=Math.max(2,Math.floor(P)),frac=P-L,line=new Float32Array(L+2);for(let i=0;i<line.length;i++)line[i]=(Math.random()*2-1);
 // Karplus–Strong with fractional delay (allpass-ish linear interp) and decay control
 let idx=0;const damp=.996-Math.min(.02,f/40000),mix=.5+bright*.25;let last=0;
 for(let i=0;i<N;i++){const a0=line[idx],a1=line[(idx+1)%L];const v=a0*(1-frac)+a1*frac;const nv=damp*(mix*v+(1-mix)*last);last=v;line[idx]=nv;d[i]=v*.55;idx=(idx+1)%L}
 for(let i=0;i<200&&i<N;i++)d[i]*=i/200;for(let i=N-2000;i<N;i++)if(i>0)d[i]*=(N-i)/2000;
 const s=a.createBufferSource(),g=a.createGain();s.buffer=buf;g.gain.value=.9;s.connect(g).connect(a.destination);s.start();return ()=>{g.gain.setTargetAtTime(0,a.currentTime,.05);try{s.stop(a.currentTime+.3)}catch(e){}}}
function bowed(f,dur=2.6){const a=ac(),t=a.currentTime,o=a.createOscillator(),o2=a.createOscillator(),lp=a.createBiquadFilter(),g=a.createGain(),lfo=a.createOscillator(),lg=a.createGain();
 o.type='sawtooth';o2.type='sawtooth';o.frequency.value=f;o2.frequency.value=f*1.0012;lp.type='lowpass';lp.frequency.value=Math.min(5000,f*6);lp.Q.value=.7;
 lfo.frequency.value=5.2;lg.gain.value=f*.0025;lfo.connect(lg);lg.connect(o.frequency);lg.connect(o2.frequency);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.18);g.gain.setValueAtTime(.16,t+dur-.4);g.gain.linearRampToValueAtTime(0,t+dur);
 o.connect(lp);o2.connect(lp);lp.connect(g).connect(a.destination);[o,o2,lfo].forEach(z=>{z.start(t);z.stop(t+dur+.05)});return ()=>{g.gain.cancelScheduledValues(a.currentTime);g.gain.setTargetAtTime(0,a.currentTime,.05)}}
let stopTone=null;
function playRef(){if(stopTone){stopTone();stopTone=null}const x=inst();let m;
 if(S.mode==='makam'){m=curTon()}else if(x.id==='chromatic'||x.free){m=lastMidi!=null?Math.round(lastMidi):69}else{const tg=targets().filter(z=>z.ci===sel);m=(tg[0]||{midi:69}).midi}
 const f=mf(m);stopTone=x.kind==='bowed'?bowed(f):pluck(f)}
$('#refBtn').onclick=playRef;

/* ---------- audio: pitch detection (YIN) ---------- */
let running=false,stream=null,an=null,raf=0,buf=null,lastMidi=null;const hist=[];let ema=null,inTuneSince=0;
const MINF=45,MAXF=2600;
function yin(b,sr){const n=b.length;let rms=0;for(let i=0;i<n;i++)rms+=b[i]*b[i];rms=Math.sqrt(rms/n);if(rms<.006)return null;
 const half=Math.min(n>>1,Math.ceil(sr/MINF)+2),W=n-half,d=new Float32Array(half);
 for(let t=1;t<half;t++){let s=0;for(let i=0;i<W;i++){const x=b[i]-b[i+t];s+=x*x}d[t]=s}
 let run=0;d[0]=1;for(let t=1;t<half;t++){run+=d[t];d[t]=d[t]*t/(run||1)}
 const tmin=Math.floor(sr/MAXF);let tau=-1;for(let t=tmin;t<half-1;t++){if(d[t]<.18){while(t+1<half&&d[t+1]<d[t])t++;tau=t;break}}
 if(tau<0){let mi=1e9;for(let t=tmin;t<half-1;t++)if(d[t]<mi){mi=d[t];tau=t}if(mi>.35)return null}
 const x0=d[tau-1]||d[tau],x2=d[tau+1]||d[tau],bb=(x2-x0)/2,aa=(x0+x2-2*d[tau])/2;return sr/(aa?tau-bb/(2*aa):tau)}
/* Inside the iPhone app the microphone is read natively (Apple measurement mode, no automatic gain) and the samples arrive here */
const NATIVE=!!(window.webkit&&webkit.messageHandlers&&webkit.messageHandlers.mic);let nRing=null,nW=0,nRate=48000,nLast=0;
function nativeStart(){return new Promise(res=>{let ok=false;const t=setTimeout(()=>res(false),6000);
 window.__nmStarted=(g,rate)=>{clearTimeout(t);if(!g){res(false);return}nRate=rate||48000;nRing=new Float32Array(8192);nW=0;res(true)};
 window.__nmRate=r=>{nRate=r};
 window.__nm=b64=>{const bin=atob(b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);const f=new Float32Array(u.buffer);for(let i=0;i<f.length;i++){nRing[nW]=f[i];nW=(nW+1)&8191}nLast=performance.now()};
 try{webkit.messageHandlers.mic.postMessage({action:'start'})}catch(e){clearTimeout(t);res(false)}})}
function nativeRead(out){const n=out.length;let r=(nW-n+8192)&8191;for(let i=0;i<n;i++){out[i]=nRing[r];r=(r+1)&8191}}
async function micStart(){if(NATIVE){ac();const ok=await nativeStart();if(ok){buf=new Float32Array(4096);an=null;running=true;$('#micBtn').classList.add('on');$('#micL').textContent=T.stop;$('#statusL').textContent=T.listen;$('#statusL').className='status';loop();return}}
 try{const a=ac();stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
 const src=a.createMediaStreamSource(stream);const hp=a.createBiquadFilter();hp.type='highpass';hp.frequency.value=38;an=a.createAnalyser();an.fftSize=4096;src.connect(hp).connect(an);buf=new Float32Array(an.fftSize);
 running=true;$('#micBtn').classList.add('on');$('#micL').textContent=T.stop;$('#statusL').textContent=T.listen;$('#statusL').className='status';loop()}
 catch(e){$('#statusL').textContent=T.noMic;$('#statusL').className='status'}}
function micStop(){running=false;cancelAnimationFrame(raf);if(NATIVE&&nRing){try{webkit.messageHandlers.mic.postMessage({action:'stop'})}catch(e){}nRing=null}if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}$('#micBtn').classList.remove('on');$('#micL').textContent=T.start;setNeedle(null)}
$('#micBtn').onclick=()=>running?micStop():micStart();
function loop(){raf=requestAnimationFrame(loop);let sr;if(an){an.getFloatTimeDomainData(buf);sr=ac().sampleRate}else{if(!nRing)return;nativeRead(buf);sr=nRate;if(performance.now()-nLast>1500&&performance.now()-(loop.k||0)>3000){loop.k=performance.now();try{webkit.messageHandlers.mic.postMessage({action:'restart'})}catch(e){}}}const f=yin(buf,sr);
 if(!f||f<MINF||f>MAXF){if(hist.length)hist.shift();if(!hist.length){ema=null;setNeedle(null)}return}
 hist.push(f);if(hist.length>5)hist.shift();const fs=[...hist].sort((a,b)=>a-b)[hist.length>>1];const m=fm(fs);lastMidi=m;evaluate(m,fs)}
function evaluate(m,f){const x=inst();let target,label;
 if(S.mode==='makam'){const mk=curMk(),ton=curTon();const rel=(m-ton)*100;const oct=Math.floor(rel/1200);let best=null,bd=1e9,bi=0;
  for(let o=oct-1;o<=oct+1;o++)mk.cents.concat([1200]).forEach((c,i)=>{const v=o*1200+c,dd=Math.abs(rel-v);if(dd<bd){bd=dd;best=v;bi=i%mk.cents.length}});
  target=ton+best/100;label=mk.labels&&mk.labels[bi]?mk.labels[bi]:noteName(target);
  $$('.deg').forEach(e=>e.classList.toggle('on',+e.dataset.d===bi))}
 else if(x.id==='chromatic'||x.free){target=Math.round(m);label=noteName(target)}
 else{const tg=targets().map(z=>x.octFree?Object.assign({},z,{midi:z.midi+12*Math.round((m-z.midi)/12)}):z);let pool=S.auto?tg:tg.filter(z=>z.ci===sel);if(!pool.length)pool=tg;let b=pool[0],bd=1e9;pool.forEach(z=>{const dd=Math.abs(m-z.midi);if(dd<bd){bd=dd;b=z}});
  if(Math.abs(m-b.midi)>3.5&&S.auto){target=Math.round(m);label=noteName(target,!x.octFree)}else{target=b.midi;label=noteName(target,!x.octFree);if(S.auto&&b.ci!==sel){sel=b.ci;$$('.str').forEach(e=>e.classList.toggle('on',+e.dataset.c===sel))}}}
 let c=(m-target)*100;ema=ema==null?c:ema*.7+c*.3;c=ema;
 $('#noteL').innerHTML=label;$('#centsL').textContent=(c>0?'+':c<0?'−':'')+Math.abs(c).toFixed(1)+'¢';$('#hzL').textContent=f.toFixed(2)+' Hz · '+T.theory+' '+mf(target).toFixed(2)+' Hz';
 const tol=x.tol||3;const ok=Math.abs(c)<=tol;const now=performance.now();
 if(ok){if(!inTuneSince)inTuneSince=now;if(now-inTuneSince>650&&x.id!=='chromatic'&&!x.free&&S.mode!=='makam'&&!done[sel]){done[sel]=1;const e=document.querySelector(`.str[data-c="${sel}"]`);if(e)e.classList.add('done');try{if(window.webkit&&webkit.messageHandlers&&webkit.messageHandlers.haptic)webkit.messageHandlers.haptic.postMessage('ok');else if(navigator.vibrate)navigator.vibrate(30)}catch(_){}}}
 else inTuneSince=0;
 $('#statusL').textContent=ok?T.inTune:(c<0?T.flat:T.sharp);$('#statusL').className='status'+(ok?' ok':'');setNeedle(c,tol)}
function setNeedle(c,tol=3){const ang=c==null?0:Math.max(-60,Math.min(60,c*1.2));$('#needle').setAttribute('transform',`rotate(${ang} 160 170)`);$('#needle').style.opacity=c==null?.35:1;
 if(c==null){$('#noteL').textContent='–';$('#centsL').innerHTML='&nbsp;';$('#hzL').innerHTML='&nbsp;'}
 const a=tol*1.2*Math.PI/180,r=130;$('#zone').setAttribute('d',`M${160+r*Math.sin(-a)} ${170-r*Math.cos(a)} A${r} ${r} 0 0 1 ${160+r*Math.sin(a)} ${170-r*Math.cos(a)}`)}
(function ticks(){let h='';for(let c=-50;c<=50;c+=5){const a=c*1.2*Math.PI/180,R=140,r=c%25===0?122:c%10===0?128:132;h+=`<line x1="${160+R*Math.sin(a)}" y1="${170-R*Math.cos(a)}" x2="${160+r*Math.sin(a)}" y2="${170-r*Math.cos(a)}" stroke="#e9c98a" stroke-opacity="${c%25===0?.9:.45}" stroke-width="${c%25===0?2:1.2}"/>`;if(c%25===0)h+=`<text x="${160+112*Math.sin(a)}" y="${174-112*Math.cos(a)}" fill="#a89a85" font-size="11" text-anchor="middle">${c>0?'+'+c:c}</text>`}$('#ticks').innerHTML=h})();

/* ---------- help ---------- */
function drawHelp(){const groups=D.groups;let h=`<h2>${T.helpTitle}</h2><p>${T.helpIntro}</p><p>${T.helpUse}</p><p>${T.privacy}</p>`;
 groups.forEach(g=>{const xs=D.instruments.filter(x=>x.group===g.id);if(!xs.length)return;h+=`<h3>${tr(g.names)}</h3><ul>`;
  xs.forEach(x=>{h+=`<li><b>${tr(x.names)}</b>${x.names.local?' · '+x.names.local:''} — ${x.tunings.map(u=>tr(u.names)+': '+u.courses.map(c=>c.map(n=>noteTxt(parseNote(n))).join('/')).join(' – ')).join('; ')}. <i>${T.conf[x.conf]||''}</i>${x.caveat?'<br>'+tr(x.caveat):''}${(x.sources||[]).length?'<div class="src">'+T.sources+': '+x.sources.map(u=>`<a href="${u}" target="_blank" rel="noopener">${u.replace(/^https?:\/\/(www\.)?/,'').slice(0,60)}</a>`).join(' · ')+'</div>':''}</li>`});h+='</ul>'});
 Object.keys(D.systems).forEach(k=>{const s=D.systems[k];h+=`<h3>${tr(s.names)}</h3><p>${tr(s.note)||''}</p>${(s.sources||[]).length?'<div class="src">'+T.sources+': '+s.sources.map(u=>`<a href="${u}" target="_blank" rel="noopener">${u.replace(/^https?:\/\/(www\.)?/,'').slice(0,60)}</a>`).join(' · ')+'</div>':''}`});
 h+=`<p class="foot">Echos ${VERSION} · build ${BUILD} · by Lambros Kazan</p>`;$('#help').innerHTML=h}

window.addEventListener('pagehide',micStop);
document.addEventListener('visibilitychange',()=>{if(document.hidden)micStop()});
applyLang();
if(S.inst&&location.hash==='#t')openInst(S.inst,true);
window.__echos={S,targets,evaluate,parseNote};
})();
