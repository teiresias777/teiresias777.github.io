/* Photography 0→100 · shared course engine · © Lambros Kazan */
(()=>{
const $=id=>document.getElementById(id);
const ROOT='/photography/';
const IMG={colosseum:'/photography/img/colosseum.jpg',water:'/photography/img/thessaloniki-waterfront.jpg',edinburgh:'/photography/img/edinburgh-wide.jpg',model:'/dof-lab/subj/model-1.webp',model2:'/dof-lab/subj/model-2.webp',books:'/dof-lab/bg/sofia-book-stairs.jpg',dream:'/dof-lab/bg/singapore-dream.jpg',terrace:'/photography/img/terrace-hills.jpg'};
const LEVELS=[
 {n:1,t:'Foundations',d:'How a camera works, holding it, the modes, focusing, files and your first photo walk.',ls:['How a camera makes a picture','Cameras and sensor sizes','Lenses: focal length and angle of view','Holding the camera steady','Camera settings: the essentials','Shooting modes: Auto, P, A, S, M','Focusing','Autofocus areas and tracking','RAW and JPEG','Memory cards, batteries and file care','Your phone as a serious camera','Seeing before shooting','Framing: horizontal or vertical','Getting closer','Simple light: shooting by a window','Shooting outdoors in daylight','Avoiding the most common mistakes','Reviewing your photos on the camera','Transferring, backing up and organising','Level 1 project: your first photo walk']},
 {n:2,t:"Exposure & time",d:"Aperture, shutter speed and ISO, reading light, freezing and showing motion, long exposures and difficult light.",ls:["What exposure is", "Aperture and f-numbers", "Aperture and depth of field", "Shutter speed", "Freezing time", "Showing motion: blur and panning", "Long exposure: water, clouds and light trails", "ISO and noise", "Metering, compensation and exposure lock", "The histogram and dynamic range", "Manual exposure and Auto ISO", "Bracketing and HDR", "Difficult light: backlight, snow, beach, night and stage", "Level 2 project: one scene, ten exposures"]},
 {n:3,t:"Light, lenses & composition",d:"Seeing and shaping light, colour, the frame, points of view, reflections and what each lens does to a scene.",ls:["Seeing light: hard, soft and direction", "Golden hour, blue hour and weather", "Night and artificial light", "White balance and colour", "Modifiers and flash", "The frame: thirds, centre and balance", "Lines, shapes, patterns and symmetry", "Foreground, layers and depth", "Point of view: low, high and through things", "Reflections", "Telephoto compression: the theory", "Telephoto compression: in practice", "Wide, ultra-wide and fisheye", "Level 3 project: a light and lens study"]},
 {n:4,t:"Portraits & people",d:"Trust first: the psychology of portraits, how emotion reaches the photo, directing, light and working with people.",ls:["Before the camera: trust", "Breaking the ice", "How emotions and thoughts reach the photo", "Directing without posing", "Eyes, gaze and the moment", "Faces and lenses", "Hands, bodies, couples and groups", "Natural-light portraits", "Studio light: low key and high key", "Environmental and professional portraits", "Conceptual and fine-art portraits", "Children, families and maternity", "Ethics, consent and releases", "Level 4 project: a portrait session"]},
 {n:5,t:"Genres",d:"The street, travel, landscapes, cities, the night sky, events, sport, wildlife, macro, drones and commercial work.",ls:["Street photography", "Travel photography", "Landscapes and seascapes", "Cities, architecture and monuments", "The night sky and the moon", "Events, weddings and concerts", "Sport, dance and action", "Wildlife, birds and pets", "Macro and close-up", "Drone photography", "Product, food and commercial", "Level 5 project: a photo story"]},
 {n:6,t:"Special techniques",d:"Focus stacking, panoramas, tilt-shift, underwater, light painting, multiple exposures, manual lenses and creative looks.",ls:["Focus stacking", "Panoramas and vertical panoramas", "Tilt-shift", "Underwater photography", "Light painting and light trails", "Multiple exposures and ghosts", "Through glass, rain and crystal balls", "Conceptual photography", "Black and white, retro and film looks", "Manual and vintage lenses", "One colour: selective colour", "Level 6 project: a creative series"]},
 {n:7,t:"Editing & professional",d:"The workflow from RAW to print, Lightroom, colour, retouching, metadata, your portfolio, copyright and earning from your work.",ls:["The workflow: RAW, master, export", "Selecting your best photos", "Lightroom: import and catalogue", "The basic adjustments", "Colour grading", "Masks and AI tools", "Retouching portraits honestly", "Compositing and effects", "Metadata, keywords and Title Photo", "Export, print and colour management", "Portfolio, website and social media", "Copyright and licensing", "Pricing, clients and selling", "Your style and the final project"]}];
let _o=1;for(const L of LEVELS){L.lo=_o;_o+=L.ls.length}

const READY=window.COURSE_READY||[];
const pad=n=>String(n).padStart(2,'0'),url=n=>`${ROOT}lesson-${pad(n)}/`;
const lvOf=n=>LEVELS.find(L=>n>=L.lo&&n<L.lo+L.ls.length),title=n=>{const L=lvOf(n);return L.ls[n-L.lo]};
const store={get(){try{return JSON.parse(localStorage.getItem('p0100')||'{}')}catch(e){return{}}},set(v){try{localStorage.setItem('p0100',JSON.stringify(v))}catch(e){}}};
const ST=Object.assign({done:{},quiz:{}},store.get());if(Array.isArray(ST.done))ST.done={};
const save=()=>store.set(ST);
const isReady=n=>READY.includes(n);

function toc(cur){const el=$('toc');if(!el)return;
 el.innerHTML=`<a href="${ROOT}" class="home" ${cur?'':'aria-current="page"'}>Course home</a>`+LEVELS.map(L=>`<h4>Level ${L.n} · ${L.t}</h4>`+L.ls.map((t,i)=>{const n=L.lo+i;
  return isReady(n)?`<a href="${url(n)}" class="${ST.done[n]?'done':''}" ${cur===n?'aria-current="page"':''}><span class="n">${n}</span><span>${t}</span></a>`:`<a class="soon"><span class="n">${n}</span><span>${t}</span></a>`}).join('')).join('');
 const a=el.querySelector('[aria-current=page]');if(a)a.scrollIntoView({block:'center'});
 const m=$('mn');if(m){m.innerHTML=`<option value="${ROOT}">Course home</option>`+LEVELS.map(L=>`<optgroup label="Level ${L.n} · ${L.t}">`+L.ls.map((t,i)=>{const n=L.lo+i;return `<option value="${url(n)}" ${isReady(n)?'':'disabled'} ${cur===n?'selected':''}>${n}. ${t}${isReady(n)?'':' (soon)'}</option>`}).join('')+'</optgroup>').join('');m.onchange=()=>location.href=m.value}}

function home(){const v=$('levels');if(!v)return;const done=Object.keys(ST.done).length;
 $('prog').textContent=`${done} of 100 lessons completed`;$('progbar').style.width=done+'%';
 const first=READY.find(n=>!ST.done[n])||READY[0];$('startbtn').href=url(first);$('startbtn').textContent=done?'Continue':'Start lesson 1';
 v.innerHTML=LEVELS.map(L=>{const lo=L.lo,k=L.ls.filter((t,i)=>ST.done[lo+i]).length;return `<h2 id="level-${L.n}">Level ${L.n} · ${L.t} <span style="font:400 16px 'Source Sans 3';color:var(--mut)">lessons ${lo}–${lo+L.ls.length-1}${k?` · ${k} done`:''}</span></h2><p style="color:var(--mut)">${L.d}</p>
 <div class="grid100">${L.ls.map((t,i)=>{const n=lo+i;return isReady(n)?`<a href="${url(n)}" class="${ST.done[n]?'done':''}"><span class="n">${n}</span>${t}</a>`:`<span><span class="n">${n}</span>${t} · soon</span>`}).join('')}</div>`}).join('');toc(0)}

function lesson(){const L=window.LESSON;if(!L)return;const n=L.n;
 toc(n);
 document.querySelectorAll('[data-plate]').forEach(el=>{const f=PL[el.dataset.plate];if(f)try{f(el)}catch(e){console.error(e)}});
 const q=$('quiz');if(q&&L.quiz){q.innerHTML=`<h2 style="margin-top:12px">Check yourself</h2>`+L.quiz.map((x,qi)=>`<div class="q" data-q="${qi}"><p>${qi+1}. ${x[0]}</p>${x[1].map((o,oi)=>`<button data-o="${oi}">${o}</button>`).join('')}<div class="why" hidden></div></div>`).join('')+`<p id="qres" style="font-weight:600"></p><button class="btn" id="mark">${ST.done[n]?'Completed ✓':'Mark lesson as completed'}</button>`;
  const ans={};q.querySelectorAll('.q').forEach(qd=>qd.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||qd.dataset.a)return;const qi=+qd.dataset.q,x=L.quiz[qi],oi=+b.dataset.o;qd.dataset.a=1;
   b.classList.add(oi===x[2]?'right':'wrong');if(oi!==x[2])qd.querySelectorAll('button')[x[2]].classList.add('right');const w=qd.querySelector('.why');w.hidden=false;w.textContent=(oi===x[2]?'Correct. ':'Not quite. ')+x[3];
   ans[qi]=oi===x[2];if(Object.keys(ans).length===L.quiz.length){const sc=Object.values(ans).filter(Boolean).length;ST.quiz[n]=sc;save();$('qres').textContent=`You scored ${sc} of ${L.quiz.length}.${sc===L.quiz.length?' Excellent.':' Review the lesson and try again later.'}`}}));
  $('mark').onclick=()=>{ST.done[n]=1;save();$('mark').textContent='Completed ✓';toc(n)}}
 const pg=$('pager');if(pg){const prev=[...READY].reverse().find(k=>k<n),next=READY.find(k=>k>n);
  pg.innerHTML=(prev?`<a class="btn ghost" href="${url(prev)}">← ${prev}. ${title(prev)}</a>`:`<a class="btn ghost" href="${ROOT}">← Course home</a>`)+(next?`<a class="btn" href="${url(next)}">${next}. ${title(next)} →</a>`:`<a class="btn" href="${ROOT}">Course home →</a>`)}}

// ---------------- plates ----------------
const PL={};
const seg=(id,items,cur)=>`<div class="seg" id="${id}">${items.map(([v,l])=>`<button data-v="${v}" aria-pressed="${String(v)===String(cur)}">${l}</button>`).join('')}</div>`;
const segOn=(id,fn)=>{$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;for(const x of $(id).children)x.setAttribute('aria-pressed',x===b);fn(b.dataset.v)}};

PL.camera=el=>{
 el.innerHTML=`<svg viewBox="0 0 700 260" width="100%" role="img" aria-label="Cross-section of a camera">
  <rect x="40" y="120" width="10" height="70" fill="#7a5a3a"/><circle cx="45" cy="105" r="34" fill="#4f8a3c"/><g id="rays"></g>
  <ellipse cx="300" cy="130" rx="16" ry="70" fill="#d8e6f2" stroke="#7b8a99" stroke-width="2"/>
  <rect x="318" y="58" width="6" height="0" fill="#16161a" id="apT"/><rect x="318" y="0" width="6" height="0" fill="#16161a" id="apB"/>
  <rect x="330" y="50" width="250" height="160" rx="10" fill="none" stroke="#16161a" stroke-width="3"/>
  <rect x="520" y="70" width="6" height="120" fill="#8a1c2b" id="shut"/><rect x="560" y="70" width="10" height="120" fill="#5c5f66"/>
  <g transform="translate(588 168) scale(.42 -.42)"><rect x="40" y="120" width="10" height="70" fill="#7a5a3a"/><circle cx="45" cy="105" r="34" fill="#4f8a3c"/></g>
  <text x="300" y="232" text-anchor="middle" font-size="14" fill="#5c5f66">lens</text><text x="321" y="248" text-anchor="middle" font-size="14" fill="#5c5f66">aperture</text>
  <text x="523" y="232" text-anchor="middle" font-size="14" fill="#5c5f66">shutter</text><text x="565" y="248" text-anchor="middle" font-size="14" fill="#5c5f66">sensor</text><text x="45" y="225" text-anchor="middle" font-size="14" fill="#5c5f66">scene</text></svg>
 <div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,200px);gap:16px;align-items:center;margin-top:8px">
  <div class="ctl" style="margin:0"><div><label>Aperture <output id="o11a"></output></label><input type="range" id="r11a" min="0" max="6" step="1" value="3"></div>
  <div><label>Shutter time <output id="o11s"></output></label><input type="range" id="r11s" min="0" max="6" step="1" value="3"></div><div><button class="btn ghost" id="b11">Take the photo</button></div></div>
  <div><div style="aspect-ratio:3/2;border-radius:6px;overflow:hidden;background:#000"><img id="i11" src="${IMG.colosseum}" alt="Resulting photo" style="width:100%;height:100%;object-fit:cover;display:block"></div><p class="cap" id="c11" style="margin-top:6px"></p></div></div>
 <p class="cap"><b>Plate</b> · Light from the scene passes the lens and the aperture, and reaches the sensor when the shutter opens. Change the aperture or the time and watch the brightness.</p>`;
 const AP=[2,2.8,4,5.6,8,11,16],SH=[1/1000,1/500,1/250,1/125,1/60,1/30,1/15],SHT=['1/1000 s','1/500 s','1/250 s','1/125 s','1/60 s','1/30 s','1/15 s'];
 const upd=()=>{const ai=+$('r11a').value,si=+$('r11s').value,N=AP[6-ai],t=SH[si];$('o11a').textContent='f/'+N;$('o11s').textContent=SHT[si];
  const h=8+ai*9;$('apT').setAttribute('y',58);$('apT').setAttribute('height',Math.max(0,72-h));$('apB').setAttribute('y',130+h);$('apB').setAttribute('height',Math.max(0,72-h));
  let r='';for(const y of[-1,0,1]){const yy=130+y*h*.8;r+=`<path d="M45 105 L300 ${yy} L560 ${130-(yy-130)*.5}" stroke="#f0b429" stroke-width="2" opacity=".8" fill="none"/>`}$('rays').innerHTML=r;
  const stops=Math.log2((t/(1/125))*Math.pow(5.6/N,2));$('i11').style.filter=`brightness(${Math.pow(2,stops*.8).toFixed(3)})`;
  $('c11').textContent=Math.abs(stops)<.3?'Correct exposure':stops>0?`${stops.toFixed(1)} stops too bright`:`${(-stops).toFixed(1)} stops too dark`};
 $('r11a').oninput=upd;$('r11s').oninput=upd;$('b11').onclick=()=>{const s=$('shut');s.style.transition='opacity .1s';s.style.opacity=0;setTimeout(()=>s.style.opacity=1,Math.max(120,SH[+$('r11s').value]*4000))};upd()};

PL.sensors=el=>{
 const S=[['Full frame','36 × 24 mm',36,24,1],['APS-C','23.5 × 15.6 mm',23.5,15.6,1.53],['Micro Four Thirds','17.3 × 13 mm',17.3,13,2],['1″ type','13.2 × 8.8 mm',13.2,8.8,2.7],['Phone main camera','9.7 × 7.3 mm',9.7,7.3,3.7]];
 el.innerHTML=`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:16px"><svg viewBox="0 0 340 230" width="100%" role="img" aria-label="Sensor sizes to scale">${S.map(([n,,w,h],i)=>`<rect x="10" y="10" width="${w*9}" height="${h*9}" fill="${['#16161a','#8a1c2b','#c4573f','#e0a13d','#7b8a99'][i]}" opacity="${.9-i*.08}"/>`).join('')}${S.slice(0,3).map(([n,,w,h])=>`<text x="${10+w*9-6}" y="${10+h*9-8}" text-anchor="end" font-size="12" fill="#fff">${n}</text>`).join('')}</svg>
 <div>${seg('s12',S.map((s,i)=>[i,s[0]]),1)}<div style="position:relative;margin-top:12px;aspect-ratio:3/2;border-radius:6px;overflow:hidden"><img src="${IMG.colosseum}" alt="" style="width:100%;height:100%;object-fit:cover;display:block;opacity:.4"><div id="f12" style="position:absolute;border:2px solid #fff;box-shadow:0 0 0 999px rgba(0,0,0,.35);background:url('${IMG.colosseum}') center/100% 100%"></div></div><p class="cap" id="c12"></p></div></div>
 <p class="cap"><b>Plate</b> · Left: sensor sizes to scale. Right: what each sensor records with the same 35 mm lens from the same spot. Photo © Lambros Kazan</p>`;
 const set=i=>{const k=1/S[i][4],f=$('f12');f.style.width=k*100+'%';f.style.height=k*100+'%';f.style.left=(1-k)*50+'%';f.style.top=(1-k)*50+'%';f.style.backgroundSize=`${100/k}% ${100/k}%`;
  $('c12').textContent=`${S[i][0]} · ${S[i][1]} · crop ×${S[i][4]} · a 35 mm lens looks like ${Math.round(35*S[i][4])} mm on full frame`};segOn('s12',v=>set(+v));set(1)};

PL.focal=el=>{
 const F=[16,24,35,50,85,135,200,400,800];
 el.innerHTML=`<div style="position:relative;aspect-ratio:3/2;border-radius:6px;overflow:hidden;background:#000"><img src="${IMG.colosseum}" alt="The Colosseum photographed at 16 mm" style="width:100%;height:100%;object-fit:cover;display:block"><svg id="fR" viewBox="0 0 300 200" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"></svg></div>
 <div style="margin-top:12px">${seg('sF',F.map(f=>[f,f+' mm']),35)}</div>
 <svg viewBox="0 0 640 170" width="100%" role="img" aria-label="Angle of view from above" style="margin-top:10px"><g id="fFan"></g><rect x="10" y="78" width="26" height="16" rx="3" fill="#16161a"/><text x="24" y="112" text-anchor="middle" font-size="12" fill="#5c5f66">camera</text></svg>
 <p class="cap" id="cF"></p>
 <p class="cap"><b>Plate</b> · The photo is a 16 mm view. Each frame shows what a longer lens records from the same spot; below, the angle of view seen from above. Photo © Lambros Kazan</p>`;
 const ang=f=>2*Math.atan(18/f),set=f=>{f=+f;let r='';for(const x of F){const k=16/x,w=300*k,h=200*k,on=x===f;if(x===16)continue;r+=`<rect x="${150-w/2}" y="${100-h/2}" width="${Math.max(w,on?3:1.5)}" height="${Math.max(h,on?2:1)}" fill="none" stroke="${on?'#fff':'rgba(255,255,255,.45)'}" stroke-width="${on?2:.8}" vector-effect="non-scaling-stroke"/>`}
  if(f>16){const k=16/f,x0=150-150*k,y0=100-100*k,x1=150+150*k,y1=100+100*k,d='rgba(0,0,0,.5)';r=`<rect x="0" y="0" width="300" height="${y0}" fill="${d}"/><rect x="0" y="${y1}" width="300" height="${200-y1}" fill="${d}"/><rect x="0" y="${y0}" width="${x0}" height="${y1-y0}" fill="${d}"/><rect x="${x1}" y="${y0}" width="${300-x1}" height="${y1-y0}" fill="${d}"/>`+r}
  $('fR').innerHTML=r;let fan='';for(const x of F){const a=ang(x)/2,L=600,on=x===f;fan+=`<path d="M36 86 L${36+L} ${86-Math.tan(a)*L} L${36+L} ${86+Math.tan(a)*L} Z" fill="${on?'rgba(138,28,43,.25)':'none'}" stroke="${on?'#8a1c2b':'#d6d6da'}" stroke-width="${on?2:1}"/>`}$('fFan').innerHTML=fan;
  const d=ang(f)*180/Math.PI;$('cF').textContent=`${f} mm on full frame · horizontal angle of view ${d<10?d.toFixed(1):d.toFixed(0)}° · ${(f/16).toFixed(f<160?1:0)}× the magnification of 16 mm · ${f<=35?'wide-angle':f<=60?'normal':f<=135?'short telephoto':f<=300?'telephoto':'super-telephoto'}`};
 segOn('sF',set);set(35)};

PL.settings=el=>{
 const S=[['Image quality','RAW (or RAW + JPEG). The most information, the most freedom later. Lesson 9 explains why.'],['Image size','Largest. You can always make a photo smaller, never bigger.'],['Date, time and time zone','Set them correctly. Your archive will be sorted by them for the rest of your life.'],['Copyright and artist name','Type your name once. It is written into every file the camera makes.'],['Beep and focus sound','Off. Quieter for you, for the people you photograph and for the room.'],['Image review','2 seconds, or off. Look at the scene, not at the screen.'],['Grid display','On (3×3). It helps keep horizons level and the frame tidy.'],['Highlight alert (“blinkies”)','On. Areas burnt to pure white flash on playback.'],['Release without card','Off. The camera refuses to “shoot” with no card in it.'],['Auto power off','1 to 2 minutes. It saves the battery without interrupting you.'],['Back-button focus','Optional for now. Lesson 8 shows why many professionals use it.']];
 el.innerHTML=`<div style="display:grid;gap:8px">${S.map(([t,d],i)=>`<label style="display:flex;gap:10px;align-items:flex-start;border:1px solid var(--line);border-radius:8px;padding:10px 12px;cursor:pointer"><input type="checkbox" data-i="${i}" style="margin-top:4px;width:18px;height:18px;accent-color:#8a1c2b"><span><b>${t}</b><br><span style="color:var(--mut)">${d}</span></span></label>`).join('')}</div>
 <p style="font-weight:600;margin:12px 0 0" id="setP"></p><p class="cap"><b>Plate</b> · A setup checklist for a new camera. Tick each item as you set it; your ticks are saved on this device.</p>`;
 const k='p0100.set';let v={};try{v=JSON.parse(localStorage.getItem(k)||'{}')}catch(e){}
 const upd=()=>{const n=Object.values(v).filter(Boolean).length;$('setP').textContent=n===S.length?'All set. Your camera is ready.':`${n} of ${S.length} set`};
 el.querySelectorAll('input').forEach(c=>{c.checked=!!v[c.dataset.i];c.onchange=()=>{v[c.dataset.i]=c.checked;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}upd()}});upd()};

PL.shake=el=>{
 el.innerHTML=`<canvas id="cv13" style="width:100%;aspect-ratio:3/2;display:block;border-radius:6px;background:#ddd"></canvas>
 <div class="ctl"><div><label>Focal length <output id="o13f"></output></label><input type="range" id="r13f" min="0" max="5" step="1" value="2"></div>
 <div><label>Shutter speed <output id="o13s"></output></label><input type="range" id="r13s" min="0" max="8" step="1" value="5"></div>
 <div><label>Help</label>${seg('s13',[[0,'Hand-held'],[4,'+ 4-stop IS'],[99,'Tripod']],0)}</div></div>
 <p class="cap" id="c13"></p><p class="cap"><b>Plate</b> · A simulation of hand shake. The longer the lens and the slower the shutter, the more the picture smears. Photo © Lambros Kazan</p>`;
 const F=[16,24,50,100,200,400],T=[1/2000,1/1000,1/500,1/250,1/125,1/60,1/30,1/8,1/2],TT=['1/2000','1/1000','1/500','1/250','1/125','1/60','1/30','1/8','1/2'];let help=0;
 const im=new Image();im.src=IMG.colosseum;const cv=$('cv13'),c=cv.getContext('2d');
 const draw=()=>{const f=F[+$('r13f').value],t=T[+$('r13s').value];$('o13f').textContent=f+' mm';$('o13s').textContent=TT[+$('r13s').value]+' s';
  const W=cv.width=Math.min(1200,cv.clientWidth*(devicePixelRatio||1)),H=cv.height=Math.round(W/1.5);if(!im.complete||!im.naturalWidth)return;
  const ratio=t*f/Math.pow(2,help),amp=help>50?0:W*0.0035*ratio,n=amp<0.6?1:18;c.clearRect(0,0,W,H);c.globalAlpha=1/n;
  for(let k=0;k<n;k++){const u=n>1?k/(n-1)-.5:0;c.drawImage(im,Math.cos(.7)*u*amp+Math.sin(u*6)*amp*.15,Math.sin(.7)*u*amp*.6+Math.cos(u*5)*amp*.2,W,H)}c.globalAlpha=1;
  $('c13').textContent=help>50?'On a tripod: sharp at any speed, as long as the subject stays still.':ratio<=1?`Sharp. The safe speed for ${f} mm is about 1/${f} s${help?', and stabilization gives you more room':''}.`:`Shake visible: ${ratio.toFixed(1)}× slower than safe. Use 1/${Math.round(f/Math.pow(2,help))} s or faster.`};
 im.onload=draw;$('r13f').oninput=draw;$('r13s').oninput=draw;segOn('s13',v=>{help=+v;draw()});new ResizeObserver(draw).observe(cv)};

PL.modes=el=>{
 const M=[['Auto','camera','camera','camera','Quick snaps when you have no time to think.'],['P','camera (you can shift)','camera (you can shift)','you or auto','Like Auto, but you keep control of ISO, flash and colour.'],['A / Av','you','camera','you or auto','Portraits and landscapes: you control background blur and depth.'],['S / Tv','camera','you','you or auto','Sport, children, water, anything where motion matters.'],['M','you','you','you or auto','Studio, panoramas, night, any steady light.']];
 el.innerHTML=`${seg('s14',M.map((m,i)=>[i,m[0]]),2)}<div id="t14" style="margin-top:14px"></div><p class="cap"><b>Plate</b> · Who sets each value in each mode.</p>`;
 const set=i=>{const m=M[i],cell=v=>`<td style="color:${v.startsWith('you')?'var(--acc)':'var(--mut)'};font-weight:${v.startsWith('you')?700:400}">${v}</td>`;
  $('t14').innerHTML=`<table><tr><th>Aperture</th><th>Shutter speed</th><th>ISO</th></tr><tr>${cell(m[1])}${cell(m[2])}${cell(m[3])}</tr></table><p style="margin:6px 0 0"><b>${m[0]}:</b> ${m[4]}</p>`};segOn('s14',v=>set(+v));set(2)};

PL.focus=el=>{
 const P=[['near','The object, not the person','floating-book','The focus is on the floating book, not on the woman behind it: she becomes a soft presence and the book becomes the subject. Where you focus decides what the photo is about.'],
  ['eye','The eye','eagle-owl','The focus is on the eyes. Everything else may soften, but the gaze must be sharp. Shot with an iPhone 16 Pro Max.'],
  ['through','Through the foreground','roller-bird-dark','The leaves in front and the branches behind are soft; only the bird on its branch is sharp. Focusing through a blurred foreground isolates the subject and adds depth.']];
 el.innerHTML=`<div style="border-radius:6px;overflow:hidden;background:#111"><img id="fgI" src="/photography/img/${P[0][2]}.jpg" alt="" style="width:100%;max-height:70vh;object-fit:contain;display:block;margin:0 auto"></div>
 <div style="margin-top:12px;text-align:center">${seg('sFG',P.map(p=>[p[0],p[1]]),'near')}</div><p class="cap" id="fgC" style="text-align:center"></p>
 <p class="cap"><b>Plate</b> · Three photographs, three choices of where the focus goes. Photos © Lambros Kazan</p>`;
 const set=v=>{const p=P.find(x=>x[0]===v);$('fgI').src=`/photography/img/${p[2]}.jpg`;$('fgI').alt=p[3];$('fgC').textContent=p[3]};segOn('sFG',set);set('near')};

PL.afareas=el=>{
 const A=[['single','Single point'],['zone','Zone'],['wide','Wide / auto'],['eye','Eye detection']],IW=1637,IH=2048;
 el.innerHTML=`<div style="position:relative;aspect-ratio:${IW}/${IH};max-width:440px;margin:0 auto;border-radius:6px;overflow:hidden"><img src="/photography/img/woman-in-sea.jpg" alt="A woman in the sea at golden hour, looking into the lens" style="position:absolute;inset:0;width:100%;height:100%"><svg id="afo" viewBox="0 0 ${IW} ${IH}" style="position:absolute;inset:0;width:100%;height:100%"></svg></div>
 <div style="margin-top:12px;text-align:center">${seg('sAF',A,'single')}</div><p class="cap" id="cAF"></p><p class="cap"><b>Plate</b> · What each autofocus area mode looks at. Photo © Lambros Kazan</p>`;
 const cols=7,rows=9,cw=IW*.84/cols,ch=IH*.88/rows,ex=.4127*IW,ey=.288*IH,gx=ex-2.5*cw,gy=ey-2.5*ch,sq=Math.min(cw,ch)*.62,sw=IW/300;
 const grid=()=>{let o='';for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)o+=`<rect x="${gx+x*cw+(cw-sq)/2}" y="${gy+y*ch+(ch-sq)/2}" width="${sq}" height="${sq}" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="${sw}"/>`;return o};
 const cell=(x,y)=>[gx+x*cw+(cw-sq)/2,gy+y*ch+(ch-sq)/2];
 const ew=.072*IW,eh=.045*IH;
 const [sx,sy]=cell(2,2),[zx,zy]=cell(2,1),[zx2,zy2]=cell(4,3);
 const T={single:[`${grid()}<rect x="${sx}" y="${sy}" width="${sq}" height="${sq}" fill="none" stroke="#ff3b30" stroke-width="${sw*3}"/>`,'One small point that you place yourself, here on her eye. Precise; ideal for still subjects and for choosing exactly what is sharp.'],
  zone:[`${grid()}<rect x="${zx}" y="${zy}" width="${zx2+sq-zx}" height="${zy2+sq-zy}" fill="none" stroke="#ff3b30" stroke-width="${sw*3}"/>`,'A group of points. The camera chooses the nearest subject inside the zone; good for action that moves a little within the frame.'],
  wide:[`${grid()}<rect x="${gx}" y="${gy}" width="${cols*cw}" height="${rows*ch}" fill="none" stroke="#ff3b30" stroke-width="${sw*3}"/>`,'The camera decides where to focus anywhere in the frame. Fast, but it may choose the wrong thing: the water, an earring, the shoulder.'],
  eye:[`<rect x="${.33*IW}" y="${.17*IH}" width="${.31*IW}" height="${.29*IH}" rx="${IW*.01}" fill="none" stroke="#fff" stroke-width="${sw*1.5}" stroke-opacity=".85"/><rect x="${ex-ew/2}" y="${ey-eh/2}" width="${ew}" height="${eh}" rx="${IW*.006}" fill="none" stroke="#34c759" stroke-width="${sw*2.5}"/>`,'The camera finds the face (white) and the nearest eye (green), and keeps following them as she moves. Use it for people and animals.']};
 segOn('sAF',v=>{$('afo').innerHTML=T[v][0];$('cAF').textContent=T[v][1]});$('afo').innerHTML=T.single[0];$('cAF').textContent=T.single[1]};

PL.rawjpeg=el=>{
 el.innerHTML=`<canvas id="cv16" style="width:100%;display:block;border-radius:6px;background:#111"></canvas>
 <div class="ctl"><div><label>Brighten in editing <output id="o16"></output></label><input type="range" id="r16" min="0" max="3.5" step="0.1" value="3"></div></div>
 <p class="cap"><b>Plate</b> · Left half: the JPEG. Right half: the RAW. Both were shot 3½ stops too dark, then brightened in editing. Drag the slider to 0 to see how they came out of the camera. Simulation using a photo © Lambros Kazan.</p>`;
 const im=new Image();im.src='/photography/img/port-sunset-red.jpg';const cv=$('cv16'),c=cv.getContext('2d');let lin=null,W=0,H=0,nz=null,bn=null;
 const prep=()=>{W=900;const ih=Math.round(W*im.naturalHeight/im.naturalWidth);H=Math.round(W*0.9);cv.width=W;cv.height=H;c.drawImage(im,0,-(ih-H)*.5,W,ih);const d=c.getImageData(0,0,W,H).data;
  lin=new Float32Array(W*H*3);for(let i=0,j=0;i<d.length;i+=4,j+=3)for(let k=0;k<3;k++)lin[j+k]=Math.pow(d[i+k]/255,2.2);
  nz=new Float32Array(W*H*3);for(let i=0;i<nz.length;i++)nz[i]=(Math.random()+Math.random()+Math.random()-1.5);
  bn=new Float32Array(Math.ceil(W/8)*Math.ceil(H/8)*3);for(let i=0;i<bn.length;i++)bn[i]=(Math.random()-.5)};
 const U=Math.pow(2,-3.5);
 const draw=()=>{if(!lin)return;const s=+$('r16').value;$('o16').textContent='+'+s.toFixed(1)+' stops';const g=Math.pow(2,s),o=c.createImageData(W,H),d=o.data,half=W/2,bw=Math.ceil(W/8);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const p=y*W+x,j=p*3,i=p*4;
   for(let k=0;k<3;k++){let L=lin[j+k]*U,v;
    if(x<half){// JPEG: camera curve, crushed blacks, 8-bit, blotchy chroma noise, then edited
     const noise=nz[j+k]*0.004+bn[(Math.floor(y/8)*bw+Math.floor(x/8))*3+k]*0.012*(k===1?-1:1);
     let e=Math.pow(Math.max(0,L+noise*0.25),1/2.2);e=Math.max(0,(e-0.05)/(1-0.05));e=Math.round(e*255)/255;
     v=Math.pow(e,2.2)*g;if(k===2)v*=1.04;if(k===0)v*=0.97}
    else{v=(L+nz[j+k]*0.0015*U)*g}
    d[i+k]=Math.max(0,Math.min(255,Math.pow(Math.max(0,v),1/2.2)*255))}d[i+3]=255}
  c.putImageData(o,0,0);c.fillStyle='#fff';c.fillRect(half-1,0,2,H);c.font='600 22px "Source Sans 3",sans-serif';c.fillStyle='rgba(0,0,0,.55)';c.fillRect(10,10,80,32);c.fillRect(half+10,10,74,32);c.fillStyle='#fff';c.fillText('JPEG',22,34);c.fillText('RAW',half+22,34)};
 im.onload=()=>{prep();draw()};$('r16').oninput=draw};

PL.cards=el=>{
 el.innerHTML=`<div class="ctl"><div><label>Card size <output id="oCs"></output></label><input type="range" id="rCs" min="0" max="5" value="2"></div>
 <div><label>Camera resolution <output id="oCm"></output></label><input type="range" id="rCm" min="0" max="5" value="2"></div>
 <div><label>Format</label>${seg('sCf',[['jpg','JPEG'],['raw','RAW'],['both','RAW + JPEG']],'raw')}</div></div>
 <p style="font:700 30px 'Source Serif 4',serif;margin:14px 0 2px" id="oCn"></p><p class="cap" id="oCt"></p>
 <p class="cap"><b>Plate</b> · About how many photos fit on a card. Real sizes vary with the scene and the camera.</p>`;
 const CS=[32,64,128,256,512,1024],MP=[12,20,24,33,45,61];let fm='raw';
 const upd=()=>{const g=CS[+$('rCs').value],mp=MP[+$('rCm').value];$('oCs').textContent=g>=1024?'1 TB':g+' GB';$('oCm').textContent=mp+' MP';
  const raw=mp*1.15,jpg=mp*.45,per=fm==='jpg'?jpg:fm==='raw'?raw:raw+jpg,n=Math.floor(g*1000/per);$('oCn').textContent=`≈ ${n.toLocaleString('en')} photos`;
  $('oCt').textContent=`About ${per.toFixed(0)} MB per photo · enough for ${Math.max(1,Math.round(n/300))} days of shooting 300 photos a day`};
 $('rCs').oninput=upd;$('rCm').oninput=upd;segOn('sCf',v=>{fm=v;upd()});upd()};

PL.orient=el=>{
 el.innerHTML=`<div style="display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:12px;align-items:end"><div><div style="aspect-ratio:3/2;border-radius:6px;overflow:hidden"><img src="/photography/img/singapore-dream-hires.jpg" alt="The DREAM letters in Singapore, horizontal" style="width:100%;height:100%;object-fit:cover"></div><p class="cap">Horizontal: space, calm, the place</p></div>
 <div><div style="aspect-ratio:2/3;border-radius:6px;overflow:hidden"><img src="/photography/img/st-peters-vertical-pano.jpg" alt="St Peter's Basilica, a vertical panorama" style="width:100%;height:100%;object-fit:cover"></div><p class="cap">Vertical: height, depth, a person</p></div></div>
 <p class="cap"><b>Plate</b> · Left, a horizontal frame that reads across, from the letters to the skyline. Right, a vertical panorama that pulls the eye from the floor to the vault. Photos © Lambros Kazan</p>`};

PL.bitdepth=el=>{
 el.innerHTML=`<canvas id="cvB" width="900" height="300" style="width:100%;display:block;border-radius:6px"></canvas>
 <div class="ctl"><div><label>Edit strength (contrast and brightening) <output id="oB"></output></label><input type="range" id="rB" min="0" max="10" step="1" value="6"></div></div>
 <p class="cap"><b>Plate</b> · A dark evening sky, edited hard. Top: an 8-bit JPEG has 256 levels per colour and breaks into bands. Bottom: a 14-bit RAW has 16,384 levels and stays smooth. Simulation.</p>`;
 const cv=$('cvB'),c=cv.getContext('2d');
 const draw=()=>{const k=+$('rB').value;$('oB').textContent=k?`×${(1+k*.5).toFixed(1)}`:'none';const W=900,H=300,o=c.createImageData(W,H),d=o.data;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const t=x/W,orig=[.02+.10*t,.03+.07*t,.10+.10*t];const bits=y<H/2?256:16384;const g=1+k*.5;
   for(let ch=0;ch<3;ch++){let v=Math.round(orig[ch]*(bits-1))/(bits-1);v=Math.min(1,Math.pow(v*g*1.6,0.8));d[(y*W+x)*4+ch]=v*255}d[(y*W+x)*4+3]=255}
  c.putImageData(o,0,0);c.fillStyle='#fff';c.fillRect(0,H/2-1,W,2);c.font='600 20px "Source Sans 3",sans-serif';c.fillStyle='rgba(0,0,0,.55)';c.fillRect(10,10,140,30);c.fillRect(10,H/2+10,150,30);c.fillStyle='#fff';c.fillText('8-bit JPEG',20,32);c.fillText('14-bit RAW',20,H/2+32)};
 $('rB').oninput=draw;draw()};

PL.mistakes=el=>{
 const M=[['none','The photo','Level horizon, correct exposure, sharp focus, nothing cut.','none'],['tilt','Crooked horizon','Water, sea and buildings make a tilt obvious. Turn on the grid and level the camera, or straighten it later.','rotate(3.5deg) scale(1.12)'],['burn','Burnt highlights','The sky is pure white with no detail left. Use exposure compensation (−) and check the highlight alert.','brightness(1.9) contrast(.85)'],['dark','Too dark','The camera was fooled by a bright scene, or the ISO was too low. Use exposure compensation (+).','brightness(.38)'],['soft','Missed focus','The focus point was on the wrong thing. Choose the point yourself (lessons 7 and 8).','blur(3px)'],['shake','Camera shake','The shutter was too slow for the lens. Use 1/focal length or faster, or support the camera (lesson 4).','url(#shk)']];
 el.innerHTML=`<svg width="0" height="0" style="position:absolute"><filter id="shk"><feGaussianBlur stdDeviation="5 0"/></filter></svg><div style="aspect-ratio:2/3;max-width:420px;margin:0 auto;border-radius:6px;overflow:hidden;background:#000"><img id="mI" src="/photography/img/white-tower-long-exposure.jpg" alt="The White Tower of Thessaloniki from the sea wall" style="width:100%;height:100%;object-fit:cover;transition:filter .3s,transform .3s"></div>
 <div style="margin-top:12px;text-align:center">${seg('sM',M.map(m=>[m[0],m[1]]),'none')}</div><p class="cap" id="cM" style="text-align:center"></p><p class="cap"><b>Plate</b> · Five common mistakes, simulated on one photo. Photo © Lambros Kazan</p>`;
 const set=v=>{const m=M.find(x=>x[0]===v),i=$('mI');i.style.transform=m[3].startsWith('rotate')?m[3]:'none';i.style.filter=m[3].startsWith('rotate')||m[3]==='none'?'none':m[3];$('cM').textContent=m[2]};segOn('sM',set);set('none')};

PL.closer=el=>{
 const L=[['Full body','blue-dress-low-angle','The whole figure and the sky around her: the place and the gesture.'],['American (mid-thigh)','suit-purple-tie','Cut at mid-thigh: the person dominates, the space still breathes.'],['Medium (waist up)','vintage-camera-portrait','Waist up: body language, hands and face together.'],['Head and shoulders','lowkey-dark-hair','The face leads; the background becomes darkness and texture.'],['Close-up','closeup-split-bw','Only the face: expression, skin, eyes. Nothing else competes.']];
 el.innerHTML=`<div style="aspect-ratio:4/5;max-width:440px;margin:0 auto;border-radius:6px;overflow:hidden;background:#111"><img id="zC" src="/photography/img/${L[0][1]}.jpg" alt="" style="width:100%;height:100%;object-fit:contain;display:block"></div>
 <div class="ctl" style="max-width:440px;margin:12px auto 0"><div><label>Step closer <output id="oC"></output></label><input type="range" id="rC" min="0" max="4" value="0"></div></div>
 <p class="cap" style="text-align:center" id="cC"></p><p class="cap"><b>Plate</b> · Five shot sizes, from full body to close-up, in five portraits. Photos © Lambros Kazan</p>`;
 const upd=()=>{const l=L[+$('rC').value];$('oC').textContent=l[0];$('cC').textContent=l[2];$('zC').src=`/photography/img/${l[1]}.jpg`;$('zC').alt=l[0]};$('rC').oninput=upd;upd()};

PL.window=el=>{
 el.innerHTML=`<svg viewBox="0 0 640 300" width="100%" role="img" aria-label="Plan of a room with a window and a subject"><rect x="20" y="20" width="600" height="260" fill="#faf9f7" stroke="#16161a" stroke-width="2"/><rect x="18" y="80" width="6" height="140" fill="#9cc7e8"/><text x="34" y="74" font-size="14" fill="#5c5f66">window</text>
 <g id="wLight"></g><circle id="wSub" cx="200" cy="150" r="16" fill="#8a1c2b"/><text id="wT" x="200" y="190" text-anchor="middle" font-size="13" fill="#16161a">subject</text><g id="wCam"></g></svg>
 <div style="margin-top:8px">${seg('sW',[['side','Side light'],['front','Facing the window'],['back','Back to the window']],'side')}</div><p class="cap" id="cW"></p>
 <p class="cap"><b>Plate</b> · Seen from above. Where you place the subject and the camera changes the whole mood.</p>`;
 const P={side:[200,150,'M200 150 L200 260','Side light: half the face lit, half in soft shadow. Shape, depth, drama. Add a white card on the dark side to soften it.',[200,250]],
  front:[150,150,'','Facing the window: soft, even, flattering light with bright eyes. Stand with your back near the window, slightly to one side.',[90,150]],
  back:[90,150,'','Back to the window: a glowing outline and a soft, airy look. Expose for the face (it will be darker) and let the window go bright.',[300,150]]};
 const set=v=>{const p=P[v];$('wSub').setAttribute('cx',p[0]);$('wSub').setAttribute('cy',p[1]);$('wT').setAttribute('x',p[0]);$('wT').setAttribute('y',p[1]+36);
  $('wLight').innerHTML=`<path d="M24 80 L${p[0]} ${p[1]-14} L${p[0]} ${p[1]+14} L24 220 Z" fill="#f0b429" opacity=".22"/>`;
  $('wCam').innerHTML=`<rect x="${p[4][0]-14}" y="${p[4][1]-9}" width="28" height="18" rx="3" fill="#16161a"/><line x1="${p[4][0]}" y1="${p[4][1]}" x2="${p[0]}" y2="${p[1]}" stroke="#16161a" stroke-dasharray="4 4"/><text x="${p[4][0]}" y="${p[4][1]+30}" text-anchor="middle" font-size="13">camera</text>`;$('cW').textContent=p[3]};
 segOn('sW',set);set('side')};

PL.sun=el=>{
 el.innerHTML=`<svg viewBox="0 0 640 250" width="100%" role="img" aria-label="The sun's path through a day"><defs><linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop id="sk1" offset="0"/><stop id="sk2" offset="1"/></linearGradient><radialGradient id="sunG"><stop id="sn1" offset="0"/><stop id="sn2" offset="1" stop-opacity="0"/></radialGradient></defs>
 <rect x="0" y="0" width="640" height="200" fill="url(#skyG)"/><circle id="glow" r="60" fill="url(#sunG)"/><path d="M20 200 Q320 -40 620 200" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-dasharray="5 5"/><rect id="gnd" x="0" y="200" width="640" height="50"/><circle id="sunD" r="14"/>
 <g font-size="13" fill="#fff" style="paint-order:stroke" stroke="rgba(0,0,0,.35)" stroke-width="3"><text x="40" y="225">sunrise</text><text x="320" y="225" text-anchor="middle">midday</text><text x="600" y="225" text-anchor="end">sunset</text></g></svg>
 <div class="ctl"><div><label>Time of day <output id="oSun"></output></label><input type="range" id="rSun" min="0" max="100" value="12"></div></div><p class="cap" id="cSun"></p>
 <p class="cap"><b>Plate</b> · How the colour and height of daylight change from sunrise to sunset.</p>`;
 const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t)),rgb=c=>`rgb(${c.join(',')})`;
 const K=[[0,[22,30,70],[70,80,140],[255,120,60],[20,24,40]],[.06,[45,60,120],[240,150,110],[255,140,60],[45,40,45]],[.15,[110,150,200],[255,190,120],[255,190,90],[90,80,60]],[.3,[80,150,220],[200,225,245],[255,240,190],[110,120,80]],[.5,[60,130,215],[190,220,245],[255,255,235],[120,130,85]]];
 const at=t=>{const u=t>.5?1-t:t;let i=0;while(i<K.length-2&&K[i+1][0]<=u)i++;const A=K[i],B=K[i+1],f=Math.min(1,(u-A[0])/(B[0]-A[0]));return [1,2,3,4].map(k=>mix(A[k],B[k],f))};
 const upd=()=>{const t=+$('rSun').value/100,x=20+600*t,y=(1-t)*(1-t)*200+2*t*(1-t)*(-40)+t*t*200;$('sunD').setAttribute('cx',x);$('sunD').setAttribute('cy',y);$('glow').setAttribute('cx',x);$('glow').setAttribute('cy',y);
  const [s1,s2,sun,g]=at(t);$('sk1').setAttribute('stop-color',rgb(s1));$('sk2').setAttribute('stop-color',rgb(s2));$('sunD').setAttribute('fill',rgb(sun));$('sn1').setAttribute('stop-color',rgb(sun));$('sn2').setAttribute('stop-color',rgb(sun));$('gnd').setAttribute('fill',rgb(g));
  const h=6+t*14;$('oSun').textContent=`${Math.floor(h)}:${String(Math.round(h%1*60)).padStart(2,'0')}`;
  $('cSun').textContent=t<.06||t>.94?'Blue hour: soft, cool, even light. City lights start to glow.':t<.18||t>.82?'Golden hour: warm, low, soft light and long shadows. The favourite time for portraits and landscapes.':t<.35||t>.65?'Mid-morning or afternoon: clear light with some direction. Good for architecture and travel.':'Midday: hard light from above, short dark shadows under eyes and noses. Find open shade for people.'};$('rSun').oninput=upd;upd()};

PL.hist=el=>{
 el.innerHTML=`<div style="display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:14px;align-items:center"><div style="aspect-ratio:3/2;border-radius:6px;overflow:hidden"><img id="hImg" src="${IMG.dream}" alt="" style="width:100%;height:100%;object-fit:cover"></div>
 <div><canvas id="hCv" width="256" height="120" style="width:100%;height:120px;background:#f6f5f3;border-radius:6px;display:block"></canvas><p class="cap" id="hCap"></p></div></div>
 <div class="ctl"><div><label>Exposure <output id="oH"></output></label><input type="range" id="rH" min="-3" max="3" step=".5" value="0"></div></div>
 <p class="cap"><b>Plate</b> · The histogram counts how many pixels have each brightness, from black (left) to white (right). Photo © Lambros Kazan</p>`;
 const im=new Image();im.src=IMG.dream;const tmp=document.createElement('canvas'),tc=tmp.getContext('2d'),hc=$('hCv').getContext('2d');let base=null;
 const upd=()=>{const ev=+$('rH').value;$('oH').textContent=(ev>0?'+':'')+ev+' EV';$('hImg').style.filter=`brightness(${Math.pow(2,ev*.8).toFixed(3)})`;if(!base)return;
  const g=Math.pow(2,ev),hist=new Array(256).fill(0),a=base.data;for(let i=0;i<a.length;i+=16){const l=(.3*a[i]+.59*a[i+1]+.11*a[i+2])/255,v=Math.min(255,Math.round(Math.pow(Math.min(1,Math.pow(l,2.2)*g),1/2.2)*255));hist[v]++}
  const mx=Math.max(...hist.slice(1,255))||1;hc.clearRect(0,0,256,120);hc.fillStyle='#16161a';for(let x=0;x<256;x++){const h=Math.min(120,hist[x]/mx*110);hc.fillRect(x,120-h,1,h)}
  const clipH=hist[255]/(a.length/16),clipS=hist[0]/(a.length/16);hc.fillStyle='#8a1c2b';if(clipH>.005)hc.fillRect(250,0,6,120);if(clipS>.005)hc.fillRect(0,0,6,120);
  $('hCap').textContent=clipH>.01?'Highlights are clipping on the right: the sky turns pure white with no detail.':clipS>.01?'Shadows are clipping on the left: dark areas become pure black.':'All tones fit between black and white: a good exposure.'};
 im.onload=()=>{tmp.width=320;tmp.height=213;tc.drawImage(im,0,0,320,213);base=tc.getImageData(0,0,320,213);upd()};$('rH').oninput=upd};

PL.backup=el=>{
 const laptop=(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-46" y="-34" width="92" height="60" rx="6" fill="#16161a"/><rect x="-40" y="-28" width="80" height="48" rx="2" fill="#9cc7e8"/><path d="M-40 14 L-18 -6 L-4 6 L10 -10 L40 14 Z" fill="#4f8a3c"/><circle cx="22" cy="-16" r="5" fill="#f0b429"/><path d="M-58 28 H58 L50 38 H-50 Z" fill="#5c5f66"/></g>`;
 const hdd=(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-30" y="-40" width="60" height="80" rx="8" fill="#5c5f66"/><rect x="-24" y="-34" width="48" height="56" rx="4" fill="#7b8a99"/><circle cx="0" cy="-6" r="18" fill="#c7ccd2"/><circle cx="0" cy="-6" r="4" fill="#5c5f66"/><circle cx="16" cy="32" r="3" fill="#34c759"/><path d="M-6 40 v14 h12 v-14" fill="none" stroke="#5c5f66" stroke-width="4"/></g>`;
 const cloud=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-44 20 a20 20 0 0 1 4-39 a28 28 0 0 1 52-6 a22 22 0 0 1 32 22 a18 18 0 0 1-6 23 Z" fill="#dbe9f6" stroke="#7b8a99" stroke-width="2"/><path d="M0 12 v-22 m-9 9 l9-9 l9 9" fill="none" stroke="#8a1c2b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
 const house=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-34 0 L0 -30 L34 0 Z" fill="#8a1c2b"/><rect x="-26" y="0" width="52" height="34" fill="#e8dcc8"/><rect x="-6" y="12" width="12" height="22" fill="#5c5f66"/></g>`;
 el.innerHTML=`<svg viewBox="0 0 660 330" width="100%" role="img" aria-label="The 3-2-1 backup rule: three copies, two kinds of storage, one copy elsewhere">
 <rect x="10" y="10" width="420" height="250" rx="14" fill="#f6f5f3" stroke="#e4e4e7"/><text x="220" y="34" text-anchor="middle" font-size="14" fill="#5c5f66">At home</text>
 <rect x="450" y="10" width="200" height="250" rx="14" fill="#f6e9eb" stroke="#e8c9cf"/><text x="550" y="34" text-anchor="middle" font-size="14" fill="#8a1c2b">Somewhere else</text>
 ${laptop(110,130)}${hdd(320,130)}${cloud(550,95)}${house(550,195)}
 <text x="550" y="150" text-anchor="middle" font-size="12" fill="#5c5f66">cloud</text><text x="550" y="250" text-anchor="middle" font-size="12" fill="#5c5f66">or a drive at a friend’s</text>
 <path d="M168 130 H280" stroke="#16161a" stroke-width="2" stroke-dasharray="6 5" marker-end="url(#ar)"/><path d="M358 110 Q440 70 498 92" fill="none" stroke="#16161a" stroke-width="2" stroke-dasharray="6 5" marker-end="url(#ar)"/>
 <defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#16161a"/></marker></defs>
 <text x="110" y="200" text-anchor="middle" font-size="13" font-weight="600">Copy 1: computer</text><text x="110" y="218" text-anchor="middle" font-size="12" fill="#5c5f66">internal drive</text>
 <text x="320" y="200" text-anchor="middle" font-size="13" font-weight="600">Copy 2: external drive</text><text x="320" y="218" text-anchor="middle" font-size="12" fill="#5c5f66">a different medium</text>
 <g font-size="15" text-anchor="middle"><circle cx="110" cy="290" r="20" fill="#8a1c2b"/><text x="110" y="296" fill="#fff" font-weight="700" font-size="20">3</text><text x="110" y="324" font-size="13">copies of every photo</text>
 <circle cx="320" cy="290" r="20" fill="#8a1c2b"/><text x="320" y="296" fill="#fff" font-weight="700" font-size="20">2</text><text x="320" y="324" font-size="13">different kinds of storage</text>
 <circle cx="550" cy="290" r="20" fill="#8a1c2b"/><text x="550" y="296" fill="#fff" font-weight="700" font-size="20">1</text><text x="550" y="324" font-size="13">copy 3, in another place</text></g></svg>
 <p class="cap"><b>Plate</b> · The 3-2-1 rule: if one copy is lost, stolen or burnt, you still have two, and at least one of them is far from the others.</p>`};

window.COURSE={home,lesson,LEVELS};
document.addEventListener('DOMContentLoaded',()=>{if(window.LESSON)lesson();else home()});
})();
