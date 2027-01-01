/* Echos · Traditional Instrument Tuner · by Lambros Kazan
   Version and build are set in VERSION below. */
(function(){
'use strict';
const VERSION='1.14',BUILD=window.ECHOS_BUILD||'dev';
const D=window.ECHOS_DATA,I18=window.ECHOS_I18N;
/* Έτοιμα όργανα: τα υπόλοιπα κρυμμένα μέχρι να ολοκληρωθούν (?all=1 για δοκιμή) */
const READY=['pontic-lyra','bouzouki-3','bouzouki-4','baglamas','tzouras','laouto','cretan-laouto','oud','ud-turkish','baglama','cura','divan-sazi','cretan-lyra','guitar','ukulele','violin','arabic-violin','viola','cello','bass','greek-mandolin','greek-mandola','mandolin','santouri','kanonaki','kanun','qanun'];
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
/* 1.07: the app opens on the chromatic tuner; "Choose an instrument" sits under it. An instrument's tuner uses the same panel. */
const PAGES={'pontic-lyra':'lyra/','bouzouki-3':'bouzouki/','bouzouki-4':'bouzouki/?i=bouzouki-4','baglamas':'baglamas/','tzouras':'tzouras/','laouto':'laouto/','cretan-laouto':'laouto/','oud':'oud/','ud-turkish':'oud/','baglama':'saz/','cura':'saz/','divan-sazi':'saz/','cretan-lyra':'cretan-lyra/','guitar':'guitar/','ukulele':'ukulele/','violin':'violin/','arabic-violin':'violin/?i=arabic-violin','viola':'viola/','cello':'cello/','bass':'bass/','greek-mandolin':'mandolino/','greek-mandola':'mandolino/?i=greek-mandola','mandolin':'mandolino/?i=mandolin','santouri':'santouri/','kanonaki':'kanonaki/','kanun':'kanonaki/?i=kanun','qanun':'kanonaki/?i=qanun'};
function show(v){if(v==='home'){openInst('chromatic');return}const t=v==='tuner',ch=S.inst==='chromatic';
 $('#tuner').hidden=!t;$('#help').hidden=v!=='help';$('#home').hidden=!(t&&ch);$('#backBtn').hidden=t&&ch;$('#chromBtn').hidden=!(t&&!ch);
 window.scrollTo(0,0);if(v!=='tuner')micStop()}
$('#backBtn').onclick=()=>{if(!$('#help').hidden)openInst(S.inst||'chromatic',true);else openInst('chromatic',true)};
$('#brandLink').onclick=e=>{e.preventDefault();openInst('chromatic',true)};
let helpFrom='home';

function applyLang(){T=I18[S.lang];document.documentElement.lang=S.lang;document.documentElement.dir=T.dir;$('#langCode').textContent=S.lang.toUpperCase();
 $('#q').placeholder=T.search;$('#chromL').textContent=T.backChrom;$('#helpL').textContent=T.help;$('#pickL').textContent=T.pick;
 $('#strL').textContent=T.strings;$('#tunL').textContent=T.tuning;$('#intL').textContent=T.intervals;$('#dTargetL').textContent=T.target;$('#dHeardL').textContent=T.heard;$('#dLamp').textContent=T.inTune;
 $('#privL').textContent=T.privacy;$('#moreLink').textContent=T.more;$('#refBtn').setAttribute('aria-label',T.refTone);$('#backBtn').setAttribute('aria-label',T.back);
 $('#mEt').textContent=T.et;$('#mPure').textContent=T.pure;$('#mMk').textContent=T.makam;$('#sysL').textContent=T.sys;$('#mkL').textContent=T.scale;$('#tonL').textContent=T.tonic;
 $('#a4L').textContent=T.a4;$('#ahL').textContent=T.transpose;$('#micL').textContent=running?T.stop:T.micStart;
 $('#foot').textContent='Echos '+VERSION+' · build '+BUILD+' · by Lambros Kazan';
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
 $('#finder').hidden=D.instruments.length<=6;
 $('#grid').innerHTML=list.map(x=>`<div class="tile"><button class="tbtn" data-i="${x.id}">${discHTML(x)}<b>${tr(x.names)}</b><small>${x.names.local&&x.names.local!==tr(x.names)?x.names.local:tr((D.groups.find(g=>g.id===x.group)||{}).names)}</small></button>${PAGES[x.id]?`<a class="go" href="${PAGES[x.id]}">${T.more}</a>`:''}</div>`).join('');
}
$('#chips').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;S.grp=b.dataset.g;save();drawHome()};
$('#q').oninput=drawHome;
$('#grid').onclick=e=>{const b=e.target.closest('.tbtn');if(b)openInst(b.dataset.i)};
$('#chromBtn').onclick=()=>openInst('chromatic');
$('#helpBtn').onclick=()=>{helpFrom='home';drawHelp();show('help')};
$('#langBtn').onclick=()=>{$('#langList').innerHTML=Object.keys(I18).map(k=>`<button data-l="${k}" class="${k===S.lang?'on':''}">${I18[k].name}</button>`).join('');$('#langSheet').hidden=false};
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
 const isC=x.id==='chromatic';$('#iPhoto').hidden=isC;
 $('#iPhoto').innerHTML=isC?'':discHTML(x,'disc').replace('class="disc"','class="disc" style="width:100%;height:100%;max-width:none;margin:0;box-shadow:none"');
 $('#iName').textContent=isC?T.chrom:tr(x.names);$('#iLocal').textContent=isC?T.chromSub:(x.names.local&&x.names.local!==tr(x.names)?x.names.local:T.tunerWord);
 $('#moreLink').hidden=!PAGES[x.id];if(PAGES[x.id])$('#moreLink').href=PAGES[x.id];
 $('#tuningSel').innerHTML=x.tunings.map((u,i)=>`<option value="${i}">${tr(u.names)}</option>`).join('');
 $('#tuningSel').value=S.tun;$('#tuningSel').hidden=x.id==='chromatic';
 const chrom=x.id==='chromatic'||!!x.free;
 $('#strWrap').hidden=chrom;$('#tunWrap').hidden=x.id==='chromatic';
 $('#strings').innerHTML=chrom?'':t.courses.map((c,i)=>`<button class="str ${i===sel?(S.auto?'auto':'on'):''} ${done[i]?'done':''}" data-c="${i}"><b>${noteName(parseNote(c[0])+(S.trans||0),false)}</b><small>${t.labels&&t.labels[i]?t.labels[i]:x.octFree?'':noteTxt(parseNote(c[0])+(S.trans||0)).replace(/^\D+/,'')}${c.length>1?(Math.abs(parseNote(c[1])-parseNote(c[0]))>=11?' 8ve':' ×'+c.length):''}${i===(t.ref||0)&&S.mode==='pure'?' ★':''}</small></button>`).join('');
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
function setA4(v){S.a4=Math.round(Math.max(400,Math.min(480,+v||440))*10)/10;save();drawTuner()}
$('#a4').onchange=e=>setA4(e.target.value);$('#aDown').onclick=()=>setA4(S.a4-1);$('#aUp').onclick=()=>setA4(S.a4+1);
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
async function micStart(){if(NATIVE){ac();const ok=await nativeStart();if(ok){buf=new Float32Array(4096);an=null;running=true;$('#micBtn').classList.add('on');$('#micBtn').setAttribute('aria-pressed','true');$('#micL').textContent=T.stop;$('#statusL').textContent=T.listen;$('#statusL').className='status';loop();return}}
 try{const a=ac();stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
 const src=a.createMediaStreamSource(stream);const hp=a.createBiquadFilter();hp.type='highpass';hp.frequency.value=38;an=a.createAnalyser();an.fftSize=4096;src.connect(hp).connect(an);buf=new Float32Array(an.fftSize);
 running=true;$('#micBtn').classList.add('on');$('#micBtn').setAttribute('aria-pressed','true');$('#micL').textContent=T.stop;$('#statusL').textContent=T.listen;$('#statusL').className='status';loop()}
 catch(e){$('#statusL').textContent=T.noMic;$('#statusL').className='status'}}
function micStop(){running=false;cancelAnimationFrame(raf);if(NATIVE&&nRing){try{webkit.messageHandlers.mic.postMessage({action:'stop'})}catch(e){}nRing=null}if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}$('#micBtn').classList.remove('on');$('#micBtn').setAttribute('aria-pressed','false');$('#micL').textContent=T.micStart;setNeedle(null)}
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
  if(Math.abs(m-b.midi)>3.5&&S.auto){target=Math.round(m);label=noteName(target,!x.octFree)}else{target=b.midi;label=noteName(target,!x.octFree);if(S.auto&&b.ci!==sel){sel=b.ci;$$('.str').forEach(e=>e.classList.toggle('auto',+e.dataset.c===sel))}}}
 let c=(m-target)*100;ema=ema==null?c:ema*.7+c*.3;c=ema;
 const tol=x.tol||3;const ok=Math.abs(c)<=tol;const now=performance.now();const sg=(c>0?'+':c<0?'−':'')+Math.abs(c).toFixed(1);
 $('#noteL').innerHTML=label;const dOff=Math.round((target-Math.round(target))*100);$('#sciL').textContent=noteTxtEn(target)+(Math.abs(dOff)>=4?(dOff>0?' +':' −')+Math.abs(dOff)+'¢':'');
 $('#centsL').textContent=sg+' cents';$('#centsL').className='cents '+(ok?'ok':c<0?'lo':'hi');$('#hzL').textContent=f.toFixed(2)+' Hz';
 $('#dRead').textContent=sg+'¢';$('#dRead').setAttribute('class','dread'+(ok?' ok':''));$('#dTarget').textContent=mf(target).toFixed(2);$('#dHeard').textContent=f.toFixed(2);$('#ring').setAttribute('opacity',ok?1:0);
 if(ok){if(!inTuneSince)inTuneSince=now;if(now-inTuneSince>650&&x.id!=='chromatic'&&!x.free&&S.mode!=='makam'&&!done[sel]){done[sel]=1;const e=document.querySelector(`.str[data-c="${sel}"]`);if(e)e.classList.add('done');try{if(window.webkit&&webkit.messageHandlers&&webkit.messageHandlers.haptic)webkit.messageHandlers.haptic.postMessage('ok');else if(navigator.vibrate)navigator.vibrate(30)}catch(_){}}}
 else inTuneSince=0;
 $('#statusL').textContent=ok?T.inTune:(c<0?T.flat:T.sharp);$('#statusL').className='status'+(ok?' ok':'');setNeedle(c,tol)}
/* ---------- meter (1.07 · brass meter after Comma, same as the Pontic lyra page 1.02) ---------- */
const PVX=200,PVY=262,MAXA=55,RR=184; // ±50 cents -> ±55°
const NS='http://www.w3.org/2000/svg',mkE=(n,at)=>{const e=document.createElementNS(NS,n);for(const k in at)e.setAttribute(k,at[k]);return e};
const angR=c=>(c/50*MAXA-90)*Math.PI/180,ptR=(c,r)=>[PVX+r*Math.cos(angR(c)),PVY+r*Math.sin(angR(c))];
const arcR=(r,c1,c2)=>{const [x1,y1]=ptR(c1,r),[x2,y2]=ptR(c2,r);return `M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}`};
(function drawTicks(){const g=$('#ticks');
 g.appendChild(mkE('path',{d:arcR(RR,-50,50),fill:'none',stroke:'#1d1812','stroke-width':1.2}));
 g.appendChild(mkE('path',{d:arcR(RR-14,-50,-15),fill:'none',stroke:'#bdb4a2','stroke-width':5,opacity:.7}));
 g.appendChild(mkE('path',{d:arcR(RR-14,15,50),fill:'none',stroke:'#bdb4a2','stroke-width':5,opacity:.7}));
 for(let c=-50;c<=50;c++){const big=c%25===0,mid=c%5===0,len=big?20:mid?13:6,[x1,y1]=ptR(c,RR),[x2,y2]=ptR(c,RR-len);
  g.appendChild(mkE('line',{x1,y1,x2,y2,stroke:c===0?'#c2362b':'#1d1812','stroke-width':big?2.4:mid?1.4:.6}));
  if(big){const [tx,ty]=ptR(c,RR-38);const t=mkE('text',{x:tx,y:ty+6,'text-anchor':'middle',class:'dlab','font-size':c===0?18:16});t.textContent=c===0?'0':(c>0?'+':'−')+Math.abs(c);g.appendChild(t)}}
 const sc=$('#screws');[[9,9],[391,9],[9,291],[391,291]].forEach(([x,y],i)=>{sc.appendChild(mkE('circle',{cx:x,cy:y,r:5.2,fill:'url(#screwG)',stroke:'#3e2c10','stroke-width':.8}));
  const a=(i*37+20)*Math.PI/180;sc.appendChild(mkE('line',{x1:x-4*Math.cos(a),y1:y-4*Math.sin(a),x2:x+4*Math.cos(a),y2:y+4*Math.sin(a),stroke:'#3e2c10','stroke-width':1.3}))})})();
/* the needle has inertia: a damped spring follows the reading */
const NEEDLE={target:0,a:0,v:0,t:0,raf:0};let zoneTol=null;
function needlePaint(){const t=`rotate(${NEEDLE.a.toFixed(3)} ${PVX} ${PVY})`;$('#needle').setAttribute('transform',t);$('#needleSh').setAttribute('transform','translate(3 4) '+t)}
function needleFrame(ts){const dt=Math.min(.05,NEEDLE.t?(ts-NEEDLE.t)/1000:.016);NEEDLE.t=ts;const k=140,c=2*Math.sqrt(k)*.62;
 NEEDLE.v+=(k*(NEEDLE.target-NEEDLE.a)-c*NEEDLE.v)*dt;NEEDLE.a+=NEEDLE.v*dt;
 if(Math.abs(NEEDLE.target-NEEDLE.a)<.01&&Math.abs(NEEDLE.v)<.01){NEEDLE.a=NEEDLE.target;NEEDLE.v=0;NEEDLE.raf=0;NEEDLE.t=0;needlePaint();return}
 needlePaint();NEEDLE.raf=requestAnimationFrame(needleFrame)}
function setNeedle(c,tol){tol=tol||inst().tol||3;if(tol!==zoneTol){zoneTol=tol;$('#zone').setAttribute('d',arcR(RR+7,-tol,tol))}
 if(c==null){$('#noteL').textContent='–';['#sciL','#centsL','#hzL'].forEach(k=>$(k).innerHTML='&nbsp;');$('#centsL').className='cents';
  ['#dRead','#dTarget','#dHeard'].forEach(k=>$(k).textContent='—');$('#dRead').setAttribute('class','dread');$('#ring').setAttribute('opacity',0);c=0}
 NEEDLE.target=Math.max(-50,Math.min(50,c))/50*MAXA;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){NEEDLE.a=NEEDLE.target;NEEDLE.v=0;needlePaint();return}
 if(!NEEDLE.raf)NEEDLE.raf=requestAnimationFrame(needleFrame)}

/* ---------- help ---------- */
function drawHelp(){const groups=D.groups;let h=`<h2>${T.helpTitle}</h2><p>${T.helpIntro}</p><p>${T.helpUse}</p><p>${T.privacy}</p>`;
 groups.forEach(g=>{const xs=D.instruments.filter(x=>x.group===g.id);if(!xs.length)return;h+=`<h3>${tr(g.names)}</h3><ul>`;
  xs.forEach(x=>{h+=`<li><b>${tr(x.names)}</b>${x.names.local?' · '+x.names.local:''} — ${x.tunings.map(u=>tr(u.names)+': '+u.courses.map(c=>c.map(n=>noteTxt(parseNote(n))).join('/')).join(' – ')).join('; ')}. <i>${T.conf[x.conf]||''}</i>${x.caveat?'<br>'+tr(x.caveat):''}${(x.sources||[]).length?'<div class="src">'+T.sources+': '+x.sources.map(u=>`<a href="${u}" target="_blank" rel="noopener">${u.replace(/^https?:\/\/(www\.)?/,'').slice(0,60)}</a>`).join(' · ')+'</div>':''}</li>`});h+='</ul>'});
 Object.keys(D.systems).forEach(k=>{const s=D.systems[k];h+=`<h3>${tr(s.names)}</h3><p>${tr(s.note)||''}</p>${(s.sources||[]).length?'<div class="src">'+T.sources+': '+s.sources.map(u=>`<a href="${u}" target="_blank" rel="noopener">${u.replace(/^https?:\/\/(www\.)?/,'').slice(0,60)}</a>`).join(' · ')+'</div>':''}`});
 h+=`<p class="foot">Echos ${VERSION} · build ${BUILD} · by Lambros Kazan</p>`;$('#help').innerHTML=h}

window.addEventListener('pagehide',micStop);
document.addEventListener('visibilitychange',()=>{if(document.hidden)micStop()});
/* open the last instrument used, else the chromatic tuner */
S.inst=S.inst&&S.inst!=='chromatic'&&D.instruments.some(x=>x.id===S.inst)?S.inst:'chromatic';
applyLang();openInst(S.inst,true);setNeedle(null);
window.__echos={S,targets,evaluate,parseNote};
window.echosDebug={setNeedle,fake(c,m){m=(m==null?69:m)+c/100;lastMidi=m;evaluate(m,mf(m))}};
})();
