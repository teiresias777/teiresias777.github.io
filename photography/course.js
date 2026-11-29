/* Photography 0→100 · shared course engine · © Lambros Kazan */
(()=>{
const $=id=>document.getElementById(id);
const LANG=window.LANG||'en';
const LEVELS_EL=[
 {t:'Τα θεμέλια',d:'Πώς δουλεύει η κάμερα, πώς την κρατάς, τα modes, το focus, τα αρχεία και η πρώτη σου photo walk.',ls:['Πώς η κάμερα φτιάχνει μια εικόνα','Κάμερες και μεγέθη sensor','Φακοί: focal length και γωνία λήψης','Κρατώντας την κάμερα σταθερή','Ρυθμίσεις κάμερας: τα απαραίτητα','Shooting modes: Auto, P, A, S, M','Focusing','Autofocus areas και tracking','RAW και JPEG','Κάρτες μνήμης, μπαταρίες και φροντίδα αρχείων','Το κινητό σου ως σοβαρή κάμερα','Να βλέπεις πριν φωτογραφίσεις','Κάδρο: οριζόντιο ή κάθετο','Πήγαινε πιο κοντά','Απλό φως: δίπλα σε ένα παράθυρο','Φωτογραφίζοντας έξω στο φως της ημέρας','Τα πιο συνηθισμένα λάθη','Έλεγχος των φωτογραφιών στην κάμερα','Μεταφορά, backup και οργάνωση','Project του Level 1: η πρώτη σου photo walk']},
 {t:'Έκθεση και χρόνος',d:'Aperture, shutter speed και ISO, μέτρηση φωτός, πάγωμα και απόδοση κίνησης, long exposures και δύσκολο φως.',ls:['Τι είναι η έκθεση (exposure)','Aperture και f-numbers','Aperture και depth of field','Shutter speed','Παγώνοντας τον χρόνο','Δείχνοντας την κίνηση: blur και panning','Long exposure, light trails και timelapse','ISO και noise','Metering, exposure compensation και exposure lock','Το histogram και το dynamic range','Manual exposure και Auto ISO','Bracketing και HDR','Δύσκολο φως: κόντρα φως, χιόνι, παραλία, νύχτα και σκηνή','Project του Level 2: μία σκηνή, δέκα εκθέσεις']},
 {t:'Φως, φακοί και σύνθεση',d:'Να βλέπεις και να πλάθεις το φως, το χρώμα, το κάδρο, τις οπτικές γωνίες, τις αντανακλάσεις και τι κάνει κάθε φακός σε μια σκηνή.',ls:['Να βλέπεις το φως: σκληρό, μαλακό και κατεύθυνση','Golden hour, blue hour και καιρός','Νύχτα και τεχνητό φως','White balance και χρώμα','Modifiers και flash','Το κάδρο: κανόνας των τρίτων, κέντρο και ισορροπία','Γραμμές, σχήματα, patterns και συμμετρία','Foreground, επίπεδα και βάθος','Οπτική γωνία: χαμηλά, ψηλά και μέσα από πράγματα','Αντανακλάσεις','Telephoto compression: η θεωρία','Telephoto compression: στην πράξη','Wide, ultra-wide και fisheye','Project του Level 3: μελέτη φωτός και φακών']},
 {t:'Πορτραίτα και άνθρωποι',d:'Πρώτα η εμπιστοσύνη: η ψυχολογία του πορτραίτου, πώς το συναίσθημα φτάνει στη φωτογραφία, καθοδήγηση, φως και δουλειά με ανθρώπους.',ls:['Πριν από την κάμερα: εμπιστοσύνη','Σπάζοντας τον πάγο','Πώς τα συναισθήματα και οι σκέψεις φτάνουν στη φωτογραφία','Καθοδήγηση χωρίς πόζες','Μάτια, βλέμμα και η στιγμή','Πρόσωπα και φακοί','Χέρια, σώματα, ζευγάρια και ομάδες','Πορτραίτα με φυσικό φως','Studio light: low key και high key','Environmental και επαγγελματικά πορτραίτα','Conceptual και fine-art πορτραίτα','Παιδιά, οικογένειες και εγκυμοσύνη','Ηθική, συναίνεση και model releases','Project του Level 4: ένα portrait session']},
 {t:'Είδη φωτογραφίας',d:'Δρόμος, ταξίδι, τοπία, πόλεις, νυχτερινός ουρανός, εκδηλώσεις, αθλήματα, άγρια ζωή, macro, drones και εμπορική δουλειά.',ls:['Street photography','Ταξιδιωτική φωτογραφία','Τοπία και θαλασσινά τοπία','Πόλεις, αρχιτεκτονική και μνημεία','Ο νυχτερινός ουρανός και το φεγγάρι','Εκδηλώσεις, γάμοι και συναυλίες','Αθλήματα, χορός και δράση','Άγρια ζωή, πουλιά και κατοικίδια','Macro και close-up','Φωτογραφία με drone','Προϊόντα, φαγητό και εμπορική φωτογραφία','Project του Level 5: μια φωτογραφική ιστορία']},
 {t:'Ειδικές τεχνικές',d:'Focus stacking, πανοράματα, tilt-shift, υποβρύχια, light painting, multiple exposures, χειροκίνητοι φακοί και δημιουργικά looks.',ls:['Focus stacking','Πανοράματα, κάθετα πανοράματα και φωτογραφίες 360°','Tilt-shift','Υποβρύχια φωτογραφία','Light painting και light trails','Multiple exposures και φαντάσματα','Μέσα από γυαλί, βροχή και crystal balls','Conceptual φωτογραφία','Ασπρόμαυρο, retro και film looks','Χειροκίνητοι και vintage φακοί','Ένα χρώμα: selective colour','Project του Level 6: μια δημιουργική σειρά']},
 {t:'Editing και επαγγελματική δουλειά',d:'Το workflow από το RAW ως την εκτύπωση, Lightroom, χρώμα, retouching, metadata, portfolio, πνευματικά δικαιώματα και έσοδα από τη δουλειά σου.',ls:['Το workflow: RAW, master, export','Επιλέγοντας τις καλύτερές σου φωτογραφίες','Lightroom: import και catalogue','Οι βασικές ρυθμίσεις','Colour grading','Masks και εργαλεία AI','Retouching πορτραίτων με τιμιότητα','Compositing και εφέ','Metadata, keywords και Title Photo','Export, εκτύπωση και colour management','Portfolio, website και social media','Πνευματικά δικαιώματα και licensing','Τιμές, πελάτες και πωλήσεις','Το στυλ σου και το τελικό project']}];
const U=LANG==='el'?{sim:'Προσομοίωση',home:'Αρχική του μαθήματος',lv:'Level',soon:'σύντομα',lessons:'μαθήματα',done:'ολοκληρώθηκαν',of100:'από 100 μαθήματα ολοκληρώθηκαν',cont:'Συνέχεια',start:'Ξεκίνα το μάθημα 1',check:'Έλεγξε τον εαυτό σου',mark:'Σήμανση ως ολοκληρωμένο',completed:'Ολοκληρώθηκε ✓',right:'Σωστά. ',wrong:'Όχι ακριβώς. ',scored:(a,b)=>`Βρήκες ${a} από ${b}.`,exc:' Εξαιρετικά.',rev:' Ξαναδιάβασε το μάθημα και δοκίμασε πάλι αργότερα.'}:{sim:'Simulation',home:'Course home',lv:'Level',soon:'soon',lessons:'lessons',done:'done',of100:'of 100 lessons completed',cont:'Continue',start:'Start lesson 1',check:'Check yourself',mark:'Mark lesson as completed',completed:'Completed ✓',right:'Correct. ',wrong:'Not quite. ',scored:(a,b)=>`You scored ${a} of ${b}.`,exc:' Excellent.',rev:' Review the lesson and try again later.'};
const ROOT=LANG==='el'?'/photography/el/':'/photography/';
const IMG={colosseum:'/photography/img/colosseum.jpg',water:'/photography/img/thessaloniki-waterfront.jpg',edinburgh:'/photography/img/edinburgh-wide.jpg',model:'/dof-lab/subj/model-1.webp',model2:'/dof-lab/subj/model-2.webp',books:'/dof-lab/bg/sofia-book-stairs.jpg',dream:'/dof-lab/bg/singapore-dream.jpg',terrace:'/photography/img/terrace-hills.jpg'};
const LEVELS=[
 {n:1,t:'Foundations',d:'How a camera works, holding it, the modes, focusing, files and your first photo walk.',ls:['How a camera makes a picture','Cameras and sensor sizes','Lenses: focal length and angle of view','Holding the camera steady','Camera settings: the essentials','Shooting modes: Auto, P, A, S, M','Focusing','Autofocus areas and tracking','RAW and JPEG','Memory cards, batteries and file care','Your phone as a serious camera','Seeing before shooting','Framing: horizontal or vertical','Getting closer','Simple light: shooting by a window','Shooting outdoors in daylight','Avoiding the most common mistakes','Reviewing your photos on the camera','Transferring, backing up and organising','Level 1 project: your first photo walk']},
 {n:2,t:"Exposure & time",d:"Aperture, shutter speed and ISO, reading light, freezing and showing motion, long exposures and difficult light.",ls:["What exposure is", "Aperture and f-numbers", "Aperture and depth of field", "Shutter speed", "Freezing time", "Showing motion: blur and panning", "Long exposure, light trails and timelapse", "ISO and noise", "Metering, compensation and exposure lock", "The histogram and dynamic range", "Manual exposure and Auto ISO", "Bracketing and HDR", "Difficult light: backlight, snow, beach, night and stage", "Level 2 project: one scene, ten exposures"]},
 {n:3,t:"Light, lenses & composition",d:"Seeing and shaping light, colour, the frame, points of view, reflections and what each lens does to a scene.",ls:["Seeing light: hard, soft and direction", "Golden hour, blue hour and weather", "Night and artificial light", "White balance and colour", "Modifiers and flash", "The frame: thirds, centre and balance", "Lines, shapes, patterns and symmetry", "Foreground, layers and depth", "Point of view: low, high and through things", "Reflections", "Telephoto compression: the theory", "Telephoto compression: in practice", "Wide, ultra-wide and fisheye", "Level 3 project: a light and lens study"]},
 {n:4,t:"Portraits & people",d:"Trust first: the psychology of portraits, how emotion reaches the photo, directing, light and working with people.",ls:["Before the camera: trust", "Breaking the ice", "How emotions and thoughts reach the photo", "Directing without posing", "Eyes, gaze and the moment", "Faces and lenses", "Hands, bodies, couples and groups", "Natural-light portraits", "Studio light: low key and high key", "Environmental and professional portraits", "Conceptual and fine-art portraits", "Children, families and maternity", "Ethics, consent and releases", "Level 4 project: a portrait session"]},
 {n:5,t:"Genres",d:"The street, travel, landscapes, cities, the night sky, events, sport, wildlife, macro, drones and commercial work.",ls:["Street photography", "Travel photography", "Landscapes and seascapes", "Cities, architecture and monuments", "The night sky and the moon", "Events, weddings and concerts", "Sport, dance and action", "Wildlife, birds and pets", "Macro and close-up", "Drone photography", "Product, food and commercial", "Level 5 project: a photo story"]},
 {n:6,t:"Special techniques",d:"Focus stacking, panoramas, tilt-shift, underwater, light painting, multiple exposures, manual lenses and creative looks.",ls:["Focus stacking", "Panoramas, vertical panoramas and 360° photos", "Tilt-shift", "Underwater photography", "Light painting and light trails", "Multiple exposures and ghosts", "Through glass, rain and crystal balls", "Conceptual photography", "Black and white, retro and film looks", "Manual and vintage lenses", "One colour: selective colour", "Level 6 project: a creative series"]},
 {n:7,t:"Editing & professional",d:"The workflow from RAW to print, Lightroom, colour, retouching, metadata, your portfolio, copyright and earning from your work.",ls:["The workflow: RAW, master, export", "Selecting your best photos", "Lightroom: import and catalogue", "The basic adjustments", "Colour grading", "Masks and AI tools", "Retouching portraits honestly", "Compositing and effects", "Metadata, keywords and Title Photo", "Export, print and colour management", "Portfolio, website and social media", "Copyright and licensing", "Pricing, clients and selling", "Your style and the final project"]}];
let _o=1;for(const L of LEVELS){L.lo=_o;_o+=L.ls.length}
if(LANG==='el')LEVELS.forEach((L,i)=>{L.t=LEVELS_EL[i].t;L.d=LEVELS_EL[i].d;L.ls=LEVELS_EL[i].ls});

const READY=window.COURSE_READY||[];
const pad=n=>String(n).padStart(2,'0'),url=n=>`${ROOT}lesson-${pad(n)}/`;
const lvOf=n=>LEVELS.find(L=>n>=L.lo&&n<L.lo+L.ls.length),title=n=>{const L=lvOf(n);return L.ls[n-L.lo]};
const store={get(){try{return JSON.parse(localStorage.getItem('p0100')||'{}')}catch(e){return{}}},set(v){try{localStorage.setItem('p0100',JSON.stringify(v))}catch(e){}}};
const ST=Object.assign({done:{},quiz:{}},store.get());if(Array.isArray(ST.done))ST.done={};
const save=()=>store.set(ST);
const isReady=n=>READY.includes(n);

function toc(cur){const el=$('toc');if(!el)return;
 el.innerHTML=`<a href="${ROOT}" class="home" ${cur?'':'aria-current="page"'}>${U.home}</a>`+LEVELS.map(L=>`<h4>Level ${L.n} · ${L.t}</h4>`+L.ls.map((t,i)=>{const n=L.lo+i;
  return isReady(n)?`<a href="${url(n)}" class="${ST.done[n]?'done':''}" ${cur===n?'aria-current="page"':''}><span class="n">${n}</span><span>${t}</span></a>`:`<a class="soon"><span class="n">${n}</span><span>${t}</span></a>`}).join('')).join('');
 const a=el.querySelector('[aria-current=page]');if(a)a.scrollIntoView({block:'center'});
 const m=$('mn');if(m){m.innerHTML=`<option value="${ROOT}">${U.home}</option>`+LEVELS.map(L=>`<optgroup label="Level ${L.n} · ${L.t}">`+L.ls.map((t,i)=>{const n=L.lo+i;return `<option value="${url(n)}" ${isReady(n)?'':'disabled'} ${cur===n?'selected':''}>${n}. ${t}${isReady(n)?'':' ('+U.soon+')'}</option>`}).join('')+'</optgroup>').join('');m.onchange=()=>location.href=m.value}}

function home(){const v=$('levels');if(!v)return;const done=Object.keys(ST.done).length;
 $('prog').textContent=`${done} ${U.of100}`;$('progbar').style.width=done+'%';
 const first=READY.find(n=>!ST.done[n])||READY[0];$('startbtn').href=url(first);$('startbtn').textContent=done?U.cont:U.start;
 v.innerHTML=LEVELS.map(L=>{const lo=L.lo,k=L.ls.filter((t,i)=>ST.done[lo+i]).length;return `<h2 id="level-${L.n}">Level ${L.n} · ${L.t} <span style="font:400 16px 'Source Sans 3';color:var(--mut)">${U.lessons} ${lo}–${lo+L.ls.length-1}${k?` · ${k} ${U.done}`:''}</span></h2><p style="color:var(--mut)">${L.d}</p>
 <div class="grid100">${L.ls.map((t,i)=>{const n=lo+i;return isReady(n)?`<a href="${url(n)}" class="${ST.done[n]?'done':''}"><span class="n">${n}</span>${t}</a>`:`<span><span class="n">${n}</span>${t} · ${U.soon}</span>`}).join('')}</div>`}).join('');toc(0)}

function lesson(){const L=window.LESSON;if(!L)return;const n=L.n;
 toc(n);
 document.querySelectorAll('[data-plate]').forEach(el=>{const f=PL[el.dataset.plate];if(f)try{f(el)}catch(e){console.error(e)}});
 const q=$('quiz');if(q&&L.quiz){q.innerHTML=`<h2 style="margin-top:12px">${U.check}</h2>`+L.quiz.map((x,qi)=>`<div class="q" data-q="${qi}"><p>${qi+1}. ${x[0]}</p>${x[1].map((o,oi)=>`<button data-o="${oi}">${o}</button>`).join('')}<div class="why" hidden></div></div>`).join('')+`<p id="qres" style="font-weight:600"></p><button class="btn" id="mark">${ST.done[n]?U.completed:U.mark}</button>`;
  const ans={};q.querySelectorAll('.q').forEach(qd=>qd.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||qd.dataset.a)return;const qi=+qd.dataset.q,x=L.quiz[qi],oi=+b.dataset.o;qd.dataset.a=1;
   b.classList.add(oi===x[2]?'right':'wrong');if(oi!==x[2])qd.querySelectorAll('button')[x[2]].classList.add('right');const w=qd.querySelector('.why');w.hidden=false;w.textContent=(oi===x[2]?U.right:U.wrong)+x[3];
   ans[qi]=oi===x[2];if(Object.keys(ans).length===L.quiz.length){const sc=Object.values(ans).filter(Boolean).length;ST.quiz[n]=sc;save();$('qres').textContent=U.scored(sc,L.quiz.length)+(sc===L.quiz.length?U.exc:U.rev)}}));
  $('mark').onclick=()=>{ST.done[n]=1;save();$('mark').textContent=U.completed;toc(n)}}
 const pg=$('pager');if(pg){const prev=[...READY].reverse().find(k=>k<n),next=READY.find(k=>k>n);
  pg.innerHTML=(prev?`<a class="btn ghost" href="${url(prev)}">← ${prev}. ${title(prev)}</a>`:`<a class="btn ghost" href="${ROOT}">← ${U.home}</a>`)+(next?`<a class="btn" href="${url(next)}">${next}. ${title(next)} →</a>`:`<a class="btn" href="${ROOT}">${U.home} →</a>`)}}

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
 <p class="cap"><b>${U.sim}</b> · Light from the scene passes the lens and the aperture, and reaches the sensor when the shutter opens. Change the aperture or the time and watch the brightness.</p>`;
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
 <p class="cap"><b>${U.sim}</b> · Left: sensor sizes to scale. Right: what each sensor records with the same 35 mm lens from the same spot. Photo © Lambros Kazan</p>`;
 const set=i=>{const k=1/S[i][4],f=$('f12');f.style.width=k*100+'%';f.style.height=k*100+'%';f.style.left=(1-k)*50+'%';f.style.top=(1-k)*50+'%';f.style.backgroundSize=`${100/k}% ${100/k}%`;
  $('c12').textContent=`${S[i][0]} · ${S[i][1]} · crop ×${S[i][4]} · a 35 mm lens looks like ${Math.round(35*S[i][4])} mm on full frame`};segOn('s12',v=>set(+v));set(1)};

PL.focal=el=>{
 const F=[16,24,35,50,85,135,200,400,800];
 el.innerHTML=`<div style="position:relative;aspect-ratio:3/2;border-radius:6px;overflow:hidden;background:#000"><img src="${IMG.colosseum}" alt="The Colosseum photographed at 16 mm" style="width:100%;height:100%;object-fit:cover;display:block"><svg id="fR" viewBox="0 0 300 200" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"></svg></div>
 <div style="margin-top:12px">${seg('sF',F.map(f=>[f,f+' mm']),35)}</div>
 <svg viewBox="0 0 640 170" width="100%" role="img" aria-label="Angle of view from above" style="margin-top:10px"><g id="fFan"></g><rect x="10" y="78" width="26" height="16" rx="3" fill="#16161a"/><text x="24" y="112" text-anchor="middle" font-size="12" fill="#5c5f66">camera</text></svg>
 <p class="cap" id="cF"></p>
 <p class="cap"><b>${U.sim}</b> · The photo is a 16 mm view. Each frame shows what a longer lens records from the same spot; below, the angle of view seen from above. Photo © Lambros Kazan</p>`;
 const ang=f=>2*Math.atan(18/f),set=f=>{f=+f;let r='';for(const x of F){const k=16/x,w=300*k,h=200*k,on=x===f;if(x===16)continue;r+=`<rect x="${150-w/2}" y="${100-h/2}" width="${Math.max(w,on?3:1.5)}" height="${Math.max(h,on?2:1)}" fill="none" stroke="${on?'#fff':'rgba(255,255,255,.45)'}" stroke-width="${on?2:.8}" vector-effect="non-scaling-stroke"/>`}
  if(f>16){const k=16/f,x0=150-150*k,y0=100-100*k,x1=150+150*k,y1=100+100*k,d='rgba(0,0,0,.5)';r=`<rect x="0" y="0" width="300" height="${y0}" fill="${d}"/><rect x="0" y="${y1}" width="300" height="${200-y1}" fill="${d}"/><rect x="0" y="${y0}" width="${x0}" height="${y1-y0}" fill="${d}"/><rect x="${x1}" y="${y0}" width="${300-x1}" height="${y1-y0}" fill="${d}"/>`+r}
  $('fR').innerHTML=r;let fan='';for(const x of F){const a=ang(x)/2,L=600,on=x===f;fan+=`<path d="M36 86 L${36+L} ${86-Math.tan(a)*L} L${36+L} ${86+Math.tan(a)*L} Z" fill="${on?'rgba(138,28,43,.25)':'none'}" stroke="${on?'#8a1c2b':'#d6d6da'}" stroke-width="${on?2:1}"/>`}$('fFan').innerHTML=fan;
  const d=ang(f)*180/Math.PI;$('cF').textContent=`${f} mm on full frame · horizontal angle of view ${d<10?d.toFixed(1):d.toFixed(0)}° · ${(f/16).toFixed(f<160?1:0)}× the magnification of 16 mm · ${f<=35?'wide-angle':f<=60?'normal':f<=135?'short telephoto':f<=300?'telephoto':'super-telephoto'}`};
 segOn('sF',set);set(35)};

PL.settings=el=>{
 const S=[['Image quality','RAW (or RAW + JPEG). The most information, the most freedom later. Lesson 9 explains why.'],['Image size','Largest. You can always make a photo smaller, never bigger.'],['Date, time and time zone','Set them correctly. Your archive will be sorted by them for the rest of your life.'],['Copyright and artist name','Type your name once. It is written into every file the camera makes.'],['Beep and focus sound','Off. Quieter for you, for the people you photograph and for the room.'],['Image review','2 seconds, or off. Look at the scene, not at the screen.'],['Grid display','On (3×3). It helps keep horizons level and the frame tidy.'],['Highlight alert (“blinkies”)','On. Areas burnt to pure white flash on playback.'],['Release without card','Off. The camera refuses to “shoot” with no card in it.'],['Auto power off','1 to 2 minutes. It saves the battery without interrupting you.'],['Back-button focus','Optional for now. Lesson 8 shows why many professionals use it.']];
 el.innerHTML=`<div style="display:grid;gap:8px">${S.map(([t,d],i)=>`<label style="display:flex;gap:10px;align-items:flex-start;border:1px solid var(--line);border-radius:8px;padding:10px 12px;cursor:pointer"><input type="checkbox" data-i="${i}" style="margin-top:4px;width:18px;height:18px;accent-color:#8a1c2b"><span><b>${t}</b><br><span style="color:var(--mut)">${d}</span></span></label>`).join('')}</div>
 <p style="font-weight:600;margin:12px 0 0" id="setP"></p><p class="cap"><b>${U.sim}</b> · A setup checklist for a new camera. Tick each item as you set it; your ticks are saved on this device.</p>`;
 const k='p0100.set';let v={};try{v=JSON.parse(localStorage.getItem(k)||'{}')}catch(e){}
 const upd=()=>{const n=Object.values(v).filter(Boolean).length;$('setP').textContent=n===S.length?'All set. Your camera is ready.':`${n} of ${S.length} set`};
 el.querySelectorAll('input').forEach(c=>{c.checked=!!v[c.dataset.i];c.onchange=()=>{v[c.dataset.i]=c.checked;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}upd()}});upd()};

PL.shake=el=>{
 el.innerHTML=`<canvas id="cv13" style="width:100%;aspect-ratio:3/2;display:block;border-radius:6px;background:#ddd"></canvas>
 <div class="ctl"><div><label>Focal length <output id="o13f"></output></label><input type="range" id="r13f" min="0" max="5" step="1" value="2"></div>
 <div><label>Shutter speed <output id="o13s"></output></label><input type="range" id="r13s" min="0" max="8" step="1" value="5"></div>
 <div><label>Help</label>${seg('s13',[[0,'Hand-held'],[4,'+ 4-stop IS'],[99,'Tripod']],0)}</div></div>
 <p class="cap" id="c13"></p><p class="cap"><b>${U.sim}</b> · A simulation of hand shake. The longer the lens and the slower the shutter, the more the picture smears. Photo © Lambros Kazan</p>`;
 const F=[16,24,50,100,200,400],T=[1/2000,1/1000,1/500,1/250,1/125,1/60,1/30,1/8,1/2],TT=['1/2000','1/1000','1/500','1/250','1/125','1/60','1/30','1/8','1/2'];let help=0;
 const im=new Image();im.src=IMG.colosseum;const cv=$('cv13'),c=cv.getContext('2d');
 const draw=()=>{const f=F[+$('r13f').value],t=T[+$('r13s').value];$('o13f').textContent=f+' mm';$('o13s').textContent=TT[+$('r13s').value]+' s';
  const W=cv.width=Math.min(1200,cv.clientWidth*(devicePixelRatio||1)),H=cv.height=Math.round(W/1.5);if(!im.complete||!im.naturalWidth)return;
  const ratio=t*f/Math.pow(2,help),amp=help>50?0:W*0.0035*ratio,n=amp<0.6?1:18;c.clearRect(0,0,W,H);c.globalAlpha=1/n;
  for(let k=0;k<n;k++){const u=n>1?k/(n-1)-.5:0;c.drawImage(im,Math.cos(.7)*u*amp+Math.sin(u*6)*amp*.15,Math.sin(.7)*u*amp*.6+Math.cos(u*5)*amp*.2,W,H)}c.globalAlpha=1;
  $('c13').textContent=help>50?'On a tripod: sharp at any speed, as long as the subject stays still.':ratio<=1?`Sharp. The safe speed for ${f} mm is about ${fmtT(snapT(1/f))}${help?', and stabilization gives you more room':''}.`:`Shake visible: ${ratio.toFixed(1)}× slower than safe. Use ${fmtT(snapT(Math.pow(2,help)/f))} or faster.`};
 im.onload=draw;$('r13f').oninput=draw;$('r13s').oninput=draw;segOn('s13',v=>{help=+v;draw()});new ResizeObserver(draw).observe(cv)};

PL.modes=el=>{
 const M=[['Auto','camera','camera','camera','Quick snaps when you have no time to think.'],['P','camera (you can shift)','camera (you can shift)','you or auto','Like Auto, but you keep control of ISO, flash and colour.'],['A / Av','you','camera','you or auto','Portraits and landscapes: you control background blur and depth.'],['S / Tv','camera','you','you or auto','Sport, children, water, anything where motion matters.'],['M','you','you','you or auto','Studio, panoramas, night, any steady light.']];
 el.innerHTML=`${seg('s14',M.map((m,i)=>[i,m[0]]),2)}<div id="t14" style="margin-top:14px"></div><p class="cap"><b>${U.sim}</b> · Who sets each value in each mode.</p>`;
 const set=i=>{const m=M[i],cell=v=>`<td style="color:${v.startsWith('you')?'var(--acc)':'var(--mut)'};font-weight:${v.startsWith('you')?700:400}">${v}</td>`;
  $('t14').innerHTML=`<table><tr><th>Aperture</th><th>Shutter speed</th><th>ISO</th></tr><tr>${cell(m[1])}${cell(m[2])}${cell(m[3])}</tr></table><p style="margin:6px 0 0"><b>${m[0]}:</b> ${m[4]}</p>`};segOn('s14',v=>set(+v));set(2)};

PL.focus=el=>{
 const P=[['near','The object, not the person','floating-book','The focus is on the floating book, not on the woman behind it: she becomes a soft presence and the book becomes the subject. Where you focus decides what the photo is about.'],
  ['eye','The eye','eagle-owl','The focus is on the eyes. Everything else may soften, but the gaze must be sharp. Shot with an iPhone 16 Pro Max.'],
  ['through','Through the foreground','roller-bird-dark','The leaves in front and the branches behind are soft; only the bird on its branch is sharp. Focusing through a blurred foreground isolates the subject and adds depth.']];
 el.innerHTML=`<div style="border-radius:6px;overflow:hidden;background:#111"><img id="fgI" src="/photography/img/${P[0][2]}.jpg" alt="" style="width:100%;max-height:70vh;object-fit:contain;display:block;margin:0 auto"></div>
 <div style="margin-top:12px;text-align:center">${seg('sFG',P.map(p=>[p[0],p[1]]),'near')}</div><p class="cap" id="fgC" style="text-align:center"></p>
 <p class="cap"><b>${U.sim}</b> · Three photographs, three choices of where the focus goes. Photos © Lambros Kazan</p>`;
 const set=v=>{const p=P.find(x=>x[0]===v);$('fgI').src=`/photography/img/${p[2]}.jpg`;$('fgI').alt=p[3];$('fgC').textContent=p[3]};segOn('sFG',set);set('near')};

PL.afareas=el=>{
 const A=[['single','Single point'],['zone','Zone'],['wide','Wide / auto'],['eye','Eye detection']],IW=1637,IH=2048;
 el.innerHTML=`<div style="position:relative;aspect-ratio:${IW}/${IH};max-width:440px;margin:0 auto;border-radius:6px;overflow:hidden"><img src="/photography/img/woman-in-sea.jpg" alt="A woman in the sea at golden hour, looking into the lens" style="position:absolute;inset:0;width:100%;height:100%"><svg id="afo" viewBox="0 0 ${IW} ${IH}" style="position:absolute;inset:0;width:100%;height:100%"></svg></div>
 <div style="margin-top:12px;text-align:center">${seg('sAF',A,'single')}</div><p class="cap" id="cAF"></p><p class="cap"><b>${U.sim}</b> · What each autofocus area mode looks at. Photo © Lambros Kazan</p>`;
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
 <p class="cap"><b>${U.sim}</b> · Left half: the JPEG. Right half: the RAW. Both were shot 3½ stops too dark, then brightened in editing. Drag the slider to 0 to see how they came out of the camera. Simulation using a photo © Lambros Kazan.</p>`;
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
 <p class="cap"><b>${U.sim}</b> · About how many photos fit on a card. Real sizes vary with the scene and the camera.</p>`;
 const CS=[32,64,128,256,512,1024],MP=[12,20,24,33,45,61];let fm='raw';
 const upd=()=>{const g=CS[+$('rCs').value],mp=MP[+$('rCm').value];$('oCs').textContent=g>=1024?'1 TB':g+' GB';$('oCm').textContent=mp+' MP';
  const raw=mp*1.15,jpg=mp*.45,per=fm==='jpg'?jpg:fm==='raw'?raw:raw+jpg,n=Math.floor(g*1000/per);$('oCn').textContent=`≈ ${n.toLocaleString('en')} photos`;
  $('oCt').textContent=`About ${per.toFixed(0)} MB per photo · enough for ${Math.max(1,Math.round(n/300))} days of shooting 300 photos a day`};
 $('rCs').oninput=upd;$('rCm').oninput=upd;segOn('sCf',v=>{fm=v;upd()});upd()};

PL.orient=el=>{
 el.innerHTML=`<div style="display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:12px;align-items:end"><div><div style="aspect-ratio:3/2;border-radius:6px;overflow:hidden"><img src="/photography/img/singapore-dream-hires.jpg" alt="The DREAM letters in Singapore, horizontal" style="width:100%;height:100%;object-fit:cover"></div><p class="cap">Horizontal: space, calm, the place</p></div>
 <div><div style="aspect-ratio:2/3;border-radius:6px;overflow:hidden"><img src="/photography/img/st-peters-vertical-pano.jpg" alt="St Peter's Basilica, a vertical panorama" style="width:100%;height:100%;object-fit:cover"></div><p class="cap">Vertical: height, depth, a person</p></div></div>
 <p class="cap"><b>${U.sim}</b> · Left, a horizontal frame that reads across, from the letters to the skyline. Right, a vertical panorama that pulls the eye from the floor to the vault. Photos © Lambros Kazan</p>`};

PL.bitdepth=el=>{
 el.innerHTML=`<canvas id="cvB" width="900" height="300" style="width:100%;display:block;border-radius:6px"></canvas>
 <div class="ctl"><div><label>Edit strength (contrast and brightening) <output id="oB"></output></label><input type="range" id="rB" min="0" max="10" step="1" value="6"></div></div>
 <p class="cap"><b>${U.sim}</b> · A dark evening sky, edited hard. Top: an 8-bit JPEG has 256 levels per colour and breaks into bands. Bottom: a 14-bit RAW has 16,384 levels and stays smooth. Simulation.</p>`;
 const cv=$('cvB'),c=cv.getContext('2d');
 const draw=()=>{const k=+$('rB').value;$('oB').textContent=k?`×${(1+k*.5).toFixed(1)}`:'none';const W=900,H=300,o=c.createImageData(W,H),d=o.data;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const t=x/W,orig=[.02+.10*t,.03+.07*t,.10+.10*t];const bits=y<H/2?256:16384;const g=1+k*.5;
   for(let ch=0;ch<3;ch++){let v=Math.round(orig[ch]*(bits-1))/(bits-1);v=Math.min(1,Math.pow(v*g*1.6,0.8));d[(y*W+x)*4+ch]=v*255}d[(y*W+x)*4+3]=255}
  c.putImageData(o,0,0);c.fillStyle='#fff';c.fillRect(0,H/2-1,W,2);c.font='600 20px "Source Sans 3",sans-serif';c.fillStyle='rgba(0,0,0,.55)';c.fillRect(10,10,140,30);c.fillRect(10,H/2+10,150,30);c.fillStyle='#fff';c.fillText('8-bit JPEG',20,32);c.fillText('14-bit RAW',20,H/2+32)};
 $('rB').oninput=draw;draw()};

PL.mistakes=el=>{
 const M=[['none','The photo','Level horizon, correct exposure, sharp focus, nothing cut.','none'],['tilt','Crooked horizon','Water, sea and buildings make a tilt obvious. Turn on the grid and level the camera, or straighten it later.','rotate(3.5deg) scale(1.12)'],['burn','Burnt highlights','The sky is pure white with no detail left. Use exposure compensation (−) and check the highlight alert.','brightness(1.9) contrast(.85)'],['dark','Too dark','The camera was fooled by a bright scene, or the ISO was too low. Use exposure compensation (+).','brightness(.38)'],['soft','Missed focus','The focus point was on the wrong thing. Choose the point yourself (lessons 7 and 8).','blur(3px)'],['shake','Camera shake','The shutter was too slow for the lens. Use 1/focal length or faster, or support the camera (lesson 4).','url(#shk)']];
 el.innerHTML=`<svg width="0" height="0" style="position:absolute"><filter id="shk"><feGaussianBlur stdDeviation="5 0"/></filter></svg><div style="aspect-ratio:2/3;max-width:420px;margin:0 auto;border-radius:6px;overflow:hidden;background:#000"><img id="mI" src="/photography/img/white-tower-long-exposure.jpg" alt="The White Tower of Thessaloniki from the sea wall" style="width:100%;height:100%;object-fit:cover;transition:filter .3s,transform .3s"></div>
 <div style="margin-top:12px;text-align:center">${seg('sM',M.map(m=>[m[0],m[1]]),'none')}</div><p class="cap" id="cM" style="text-align:center"></p><p class="cap"><b>${U.sim}</b> · Five common mistakes, simulated on one photo. Photo © Lambros Kazan</p>`;
 const set=v=>{const m=M.find(x=>x[0]===v),i=$('mI');i.style.transform=m[3].startsWith('rotate')?m[3]:'none';i.style.filter=m[3].startsWith('rotate')||m[3]==='none'?'none':m[3];$('cM').textContent=m[2]};segOn('sM',set);set('none')};

PL.closer=el=>{
 const L=[['Full body','blue-dress-low-angle','The whole figure and the sky around her: the place and the gesture.'],['American (mid-thigh)','suit-purple-tie','Cut at mid-thigh: the person dominates, the space still breathes.'],['Medium (waist up)','vintage-camera-portrait','Waist up: body language, hands and face together.'],['Head and shoulders','lowkey-dark-hair','The face leads; the background becomes darkness and texture.'],['Close-up','closeup-split-bw','Only the face: expression, skin, eyes. Nothing else competes.']];
 el.innerHTML=`<div style="aspect-ratio:4/5;max-width:440px;margin:0 auto;border-radius:6px;overflow:hidden;background:#111"><img id="zC" src="/photography/img/${L[0][1]}.jpg" alt="" style="width:100%;height:100%;object-fit:contain;display:block"></div>
 <div class="ctl" style="max-width:440px;margin:12px auto 0"><div><label>Step closer <output id="oC"></output></label><input type="range" id="rC" min="0" max="4" value="0"></div></div>
 <p class="cap" style="text-align:center" id="cC"></p><p class="cap"><b>${U.sim}</b> · Five shot sizes, from full body to close-up, in five portraits. Photos © Lambros Kazan</p>`;
 const upd=()=>{const l=L[+$('rC').value];$('oC').textContent=l[0];$('cC').textContent=l[2];$('zC').src=`/photography/img/${l[1]}.jpg`;$('zC').alt=l[0]};$('rC').oninput=upd;upd()};

PL.window=el=>{
 el.innerHTML=`<svg viewBox="0 0 640 300" width="100%" role="img" aria-label="Plan of a room with a window and a subject"><rect x="20" y="20" width="600" height="260" fill="#faf9f7" stroke="#16161a" stroke-width="2"/><rect x="18" y="80" width="6" height="140" fill="#9cc7e8"/><text x="34" y="74" font-size="14" fill="#5c5f66">window</text>
 <g id="wLight"></g><circle id="wSub" cx="200" cy="150" r="16" fill="#8a1c2b"/><text id="wT" x="200" y="190" text-anchor="middle" font-size="13" fill="#16161a">subject</text><g id="wCam"></g></svg>
 <div style="margin-top:8px">${seg('sW',[['side','Side light'],['front','Facing the window'],['back','Back to the window']],'side')}</div><p class="cap" id="cW"></p>
 <p class="cap"><b>${U.sim}</b> · Seen from above. Where you place the subject and the camera changes the whole mood.</p>`;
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
 <p class="cap"><b>${U.sim}</b> · How the colour and height of daylight change from sunrise to sunset.</p>`;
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
 <p class="cap"><b>${U.sim}</b> · The histogram counts how many pixels have each brightness, from black (left) to white (right). Photo © Lambros Kazan</p>`;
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
 <p class="cap"><b>${U.sim}</b> · The 3-2-1 rule: if one copy is lost, stolen or burnt, you still have two, and at least one of them is far from the others.</p>`};

// ---------- Level 2 plates ----------
const fmtT=t=>t>=3600?(+(t/3600).toFixed(1))+' h':t>=60?Math.round(t/60)+' min':t>=1?Math.round(t)+' s':'1/'+Math.round(1/t)+' s';
const SHL=[1/8000,1/4000,1/2000,1/1000,1/500,1/250,1/125,1/60,1/30,1/15,1/8,1/4,1/2,1];
const FN=[1.4,2,2.8,4,5.6,8,11,16,22];
const ISOL=[100,200,400,800,1600,3200,6400,12800,25600];
const NOMT=[1/8000,1/4000,1/2000,1/1000,1/500,1/250,1/125,1/60,1/30,1/15,1/8,1/4,1/2,1,2,4,8,15,30,60,120,240,480,960,1920,3840,7680,15360,30720];
const snapT=t=>NOMT.reduce((a,b)=>Math.abs(Math.log2(b/t))<Math.abs(Math.log2(a/t))?b:a);
const ISO3=[100,125,160,200,250,320,400,500,640,800,1000,1250,1600,2000,2500,3200,4000,5000,6400,8000,10000,12800,16000,20000,25600];
const snapISO=v=>ISO3.reduce((a,b)=>Math.abs(Math.log2(b/v))<Math.abs(Math.log2(a/v))?b:a);
const noiseOn=(cv,amt,chroma)=>{const W=cv.width,H=cv.height,c=cv.getContext('2d'),d=c.getImageData(0,0,W,H),a=d.data;
 for(let i=0;i<a.length;i+=4){const g=(Math.random()+Math.random()+Math.random()-1.5)*amt;const r=chroma?(Math.random()-.5)*amt*chroma:0,b=chroma?(Math.random()-.5)*amt*chroma:0;
  a[i]=Math.max(0,Math.min(255,a[i]+g+r));a[i+1]=Math.max(0,Math.min(255,a[i+1]+g));a[i+2]=Math.max(0,Math.min(255,a[i+2]+g+b))}c.putImageData(d,0,0)};

PL.triangle=el=>{
 el.innerHTML=`<div style="position:relative;aspect-ratio:3/2;border-radius:6px;overflow:hidden;background:#111"><canvas id="trC" style="width:100%;height:100%;display:block"></canvas></div>
 <div class="ctl"><div><label>Aperture <output id="trOa"></output></label><input type="range" id="trA" min="0" max="8" step="1" value="4"></div>
 <div><label>Shutter speed <output id="trOs"></output></label><input type="range" id="trS" min="0" max="13" step="1" value="7"></div>
 <div><label>ISO <output id="trOi"></output></label><input type="range" id="trI" min="0" max="8" step="1" value="2"></div></div>
 <p style="margin:12px 0 0"><button class="btn ghost" id="trEq" type="button">Same exposure, different look</button></p>
 <div id="trT" style="margin-top:10px"></div>
 <p class="cap"><b>${U.sim}</b> · A simulation. Start at f/5.6, 1/60 s, ISO 400, the correct exposure for this dusk scene. Each click on a slider is one stop. Photo © Lambros Kazan</p>`;
 const im=new Image();im.src='/photography/img/storm-port-wide.jpg';const cv=$('trC');let eq=0;
 const E=[[4,7,2],[2,9,2],[6,5,2],[7,6,4],[1,8,0],[8,4,5]];
 const draw=()=>{const a=+$('trA').value,s=+$('trS').value,i=+$('trI').value,N=FN[a],t=SHL[s],iso=ISOL[i];
  $('trOa').textContent='f/'+N;$('trOs').textContent=fmtT(t);$('trOi').textContent=iso;
  const ev=i-2+(s-7)-(a-4),evr=ev;
  const W=cv.width=Math.min(1100,cv.clientWidth*(devicePixelRatio||1)),H=cv.height=Math.round(W/1.5),c=cv.getContext('2d');
  if(im.complete&&im.naturalWidth){const r=im.naturalWidth/im.naturalHeight,sh=im.naturalWidth/1.5;c.filter=`brightness(${Math.pow(2,Math.max(-5,Math.min(4,ev))*.75).toFixed(3)})`;c.drawImage(im,0,(im.naturalHeight-sh)/2,im.naturalWidth,sh,0,0,W,H);c.filter='none';
   if(iso>800)noiseOn(cv,Math.min(70,6*Math.sqrt(iso/800)),iso>3200?.8:.3)}
  const dof=N<=2?'very shallow: only a thin slice is sharp':N<=4?'shallow':N<=8?'medium: most of the scene is sharp':'deep: near and far are sharp (but beyond f/11 diffraction softens detail)';
  const mo=t<=1/1000?'freezes almost any movement':t<=1/250?'freezes people walking':t<=1/60?'safe hand-held with a normal lens; fast motion blurs':t<=1/8?'risk of shake without stabilization; moving things blur':'a tripod is needed; water and people turn to blur';
  const no=iso<=400?'clean':iso<=1600?'fine grain, barely visible':iso<=6400?'visible noise, still usable':'heavy noise, colour blotches';
  const ex=Math.abs(evr)<.2?'<b style="color:#1d6b3a">Correct exposure</b>':evr>0?`<b style="color:#8a1c2b">${evr} stop${evr>1?'s':''} too bright</b>`:`<b style="color:#8a1c2b">${-evr} stop${evr<-1?'s':''} too dark</b>`;
  $('trT').innerHTML=`<p style="margin:0 0 6px">${ex}</p><ul style="margin:0"><li><b>f/${N}</b> → depth of field ${dof}.</li><li><b>${fmtT(t)}</b> → ${mo}.</li><li><b>ISO ${iso}</b> → ${no}.</li></ul>`};
 im.onload=draw;['trA','trS','trI'].forEach(k=>$(k).oninput=draw);
 $('trEq').onclick=()=>{eq=(eq+1)%E.length;const [a,s,i]=E[eq];$('trA').value=a;$('trS').value=s;$('trI').value=i;draw()};new ResizeObserver(draw).observe(cv)};

PL.fstops=el=>{
 const ST=[1,1.4,2,2.8,4,5.6,8,11,16,22];
 el.innerHTML=`<div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:16px;align-items:center">
 <svg id="fsS" viewBox="0 0 200 200" style="width:100%;max-width:260px;display:block;margin:auto"></svg><div id="fsT"></div></div>
 <div class="ctl"><div><label>Aperture <output id="fsO"></output></label><input type="range" id="fsR" min="0" max="9" step="1" value="3"></div>
 <div><label>Lens</label>${seg('fsL',[[1,'Ideal (f-stop)'],[.8,'Real cine lens (T-stop)']],1)}</div></div>
 <p class="cap"><b>${U.sim}</b> · The opening drawn to scale. Each full stop halves the area, so half the light reaches the sensor.</p>`;
 let tr=1;const draw=()=>{const k=+$('fsR').value,N=ST[k],r=86/N*1.0,area=1/(N*N);$('fsO').textContent='f/'+N;
  let s=`<circle cx="100" cy="100" r="96" fill="#16161a"/><circle cx="100" cy="100" r="${Math.max(2,r*(N<1.2?1:1))}" fill="#f4e7c7"/>`;
  for(let i=0;i<9;i++){const a=i/9*Math.PI*2;s+=`<line x1="${100+Math.cos(a)*r}" y1="${100+Math.sin(a)*r}" x2="${100+Math.cos(a+.9)*96}" y2="${100+Math.sin(a+.9)*96}" stroke="#2e2e35" stroke-width="2"/>`}
  $('fsS').innerHTML=s;const T=N/Math.sqrt(tr),rel=Math.pow(2,Math.round(2*Math.log2(N/2.8)));
  $('fsT').innerHTML=`<p style="margin:0;font:600 30px 'Source Serif 4',serif">f/${N}${tr<1?` <span style="font-size:20px;color:var(--mut)">≈ T${T.toFixed(1)}</span>`:''}</p>
  <ul style="margin:8px 0 0"><li>Opening diameter on a 50 mm lens: <b>${(50/N).toFixed(1)} mm</b></li><li>Light compared with f/2.8: <b>${rel===1?'the same':rel>1?'1/'+rel+' as much':(1/rel)+'× more'}</b></li>
  <li>${tr<1?`This lens loses about ${Math.round((1-tr)*100)}% of the light in its glass, so it behaves like ${'f/'+T.toFixed(1)} for exposure, while its depth of field stays that of f/${N}.`:'An ideal lens: every bit of light through the opening reaches the sensor.'}</li></ul>`};
 $('fsR').oninput=draw;segOn('fsL',v=>{tr=+v;draw()});draw()};

PL.dof=el=>{
 const FL=[14,24,35,50,85,135,200,400];
 el.innerHTML=`<canvas id="dfC" style="width:100%;height:120px;display:block;background:#f6f5f3;border-radius:6px"></canvas>
 <div class="ctl"><div><label>Sensor</label>${seg('dfS',[['.03','Full frame'],['.02','APS-C'],['.015','Micro 4/3']],'.03')}</div>
 <div><label>Focal length <output id="dfOf"></output></label><input type="range" id="dfF" min="0" max="7" step="1" value="3"></div>
 <div><label>Aperture <output id="dfOa"></output></label><input type="range" id="dfA" min="0" max="8" step="1" value="4"></div>
 <div><label>Focus distance <output id="dfOd"></output></label><input type="range" id="dfD" min="0" max="100" step="1" value="40"></div></div>
 <div id="dfT" style="margin-top:10px"></div>
 <p class="cap"><b>${U.sim}</b> · A depth-of-field calculator. The green band is what looks sharp in a normal-size print. The scale is logarithmic, from 30 cm to 100 m. For pictures, try <a href="/dof-lab/">DoF Lab</a>.</p>`;
 let coc=.03;const cv=$('dfC');
 const draw=()=>{const f=FL[+$('dfF').value],N=FN[+$('dfA').value],s=0.3*Math.pow(10,+$('dfD').value/100*2.2)*1000;
  $('dfOf').textContent=f+' mm';$('dfOa').textContent='f/'+N;$('dfOd').textContent=s<1000?Math.round(s/10)+' cm':(s/1000).toFixed(s<10000?1:0)+' m';
  const Hh=f*f/(N*coc)+f,near=s*(Hh-f)/(Hh+s-2*f),far=s<Hh?s*(Hh-f)/(Hh-s):Infinity;
  const W=cv.width=cv.clientWidth*(devicePixelRatio||1),H=cv.height=120*(devicePixelRatio||1),c=cv.getContext('2d'),k=H/120;
  const X=m=>Math.max(0,Math.min(W,(Math.log10(m/300)/Math.log10(100000/300))*W));
  c.fillStyle='#e3e1dc';c.fillRect(0,50*k,W,24*k);c.fillStyle='#2f7d4a';c.fillRect(X(near),50*k,(far===Infinity?W:X(far))-X(near),24*k);
  c.fillStyle='#8a1c2b';c.fillRect(X(s)-1.5*k,40*k,3*k,44*k);c.fillStyle='#5c5f66';c.font=`${12*k}px "Source Sans 3",sans-serif`;
  [[300,'30 cm'],[1000,'1 m'],[3000,'3 m'],[10000,'10 m'],[30000,'30 m'],[100000,'100 m']].forEach(([m,l])=>{c.fillRect(X(m),76*k,1,6*k);c.fillText(l,Math.min(W-40*k,X(m)+2*k),96*k)});
  c.fillStyle='#16161a';c.fillText('focus',X(s)+4*k,36*k);
  const fm=v=>v===Infinity?'infinity':v<1000?Math.round(v/10)+' cm':(v/1000).toFixed(v<10000?2:1)+' m';
  $('dfT').innerHTML=`<ul style="margin:0"><li>Sharp from <b>${fm(near)}</b> to <b>${fm(far)}</b>${far===Infinity?'':` (total ${fm(far-near)})`}.</li><li>In front of the focus point: <b>${fm(s-near)}</b>; behind it: <b>${far===Infinity?'everything':fm(far-s)}</b>.</li><li>Hyperfocal distance: <b>${fm(Hh)}</b>. Focus there and everything from ${fm(Hh/2)} to infinity is sharp.</li></ul>`};
 ['dfF','dfA','dfD'].forEach(id=>$(id).oninput=draw);segOn('dfS',v=>{coc=+v;draw()});new ResizeObserver(draw).observe(cv)};

PL.shutter=el=>{
 el.innerHTML=`<canvas id="shC" style="width:100%;aspect-ratio:2/1;display:block;border-radius:6px;background:#f6f5f3"></canvas>
 <div class="ctl"><div><label>Shutter speed <output id="shO"></output></label><input type="range" id="shR" min="0" max="13" step="1" value="6"></div></div>
 <p class="cap" id="shT"></p><p class="cap"><b>${U.sim}</b> · A drawing, not a photo: a fan turning 10 times a second and a ball crossing the frame in one second. The shutter stays open for the time you choose; everything that moves during that time is recorded as a smear.</p>`;
 const cv=$('shC');
 const draw=()=>{const t=SHL[+$('shR').value];$('shO').textContent=fmtT(t);
  const W=cv.width=Math.min(1100,cv.clientWidth*(devicePixelRatio||1)),H=cv.height=W/2,c=cv.getContext('2d');c.clearRect(0,0,W,H);
  const n=Math.min(60,Math.max(1,Math.round(t*600)));c.globalAlpha=Math.min(1,1.6/n);
  for(let k=0;k<n;k++){const u=n>1?k/(n-1):0,tt=u*t;
   const ang=tt*10*Math.PI*2;c.save();c.translate(W*.27,H*.5);c.rotate(ang);c.fillStyle='#8a1c2b';for(let b=0;b<3;b++){c.rotate(Math.PI*2/3);c.beginPath();c.ellipse(0,-H*.2,H*.06,H*.19,0,0,7);c.fill()}c.restore();
   const x=W*.55+Math.min(W*.4,tt*W*.4);c.fillStyle='#1f4e79';c.beginPath();c.arc(x,H*.5,H*.08,0,7);c.fill()}
  c.globalAlpha=1;c.fillStyle='#16161a';c.beginPath();c.arc(W*.27,H*.5,H*.03,0,7);c.fill();
  $('shT').textContent=t<=1/2000?'Frozen: the fan blades and the ball are sharp.':t<=1/250?'The ball is almost sharp; the tips of the fan blades, the fastest part, already blur.':t<=1/30?'The blades smear into wide fans; the ball leaves a short trail.':t<=1/8?'The fan becomes a disc; the ball is a clear streak.':'Long exposure: the fan is a blurred circle and the ball a long streak. Only still things stay sharp.'};
 $('shR').oninput=draw;new ResizeObserver(draw).observe(cv)};

PL.movecalc=el=>{
 const SP=[[5,'Walking'],[15,'Running'],[30,'Cyclist'],[50,'Bird in flight'],[100,'Car on the road'],[300,'Racing car']];
 el.innerHTML=`<div class="ctl"><div><label>Subject</label>${seg('mcS',SP.map(([v,l])=>[v,l]),15)}</div></div>
 <div class="ctl"><div><label>Shutter speed <output id="mcO"></output></label><input type="range" id="mcR" min="0" max="10" step="1" value="5"></div>
 <div><label>Width of the scene in the frame <output id="mcOw"></output></label><input type="range" id="mcW" min="0" max="4" step="1" value="1"></div></div>
 <div id="mcT" style="margin-top:10px"></div>
 <p class="cap"><b>${U.sim}</b> · How far the subject moves while the shutter is open, and how many pixels that is across a 6000-pixel-wide photo. Below about 2 pixels it looks frozen.</p>`;
 let v=15;const WS=[2,5,10,30,100];
 const draw=()=>{const t=SHL[+$('mcR').value],w=WS[+$('mcW').value];$('mcO').textContent=fmtT(t);$('mcOw').textContent=w+' m';
  const ms=v/3.6,d=ms*t,px=d/w*6000;
  $('mcT').innerHTML=`<p style="margin:0">At ${v} km/h the subject moves <b>${d<1?(d*100).toFixed(d<.1?1:0)+' cm':d.toFixed(1)+' m'}</b> during ${fmtT(t)}: that is <b>${px<10?px.toFixed(1):Math.round(px)} pixels</b>. ${px<=2?'<b style="color:#1d6b3a">Frozen.</b>':px<=8?'<b>Slight blur</b>, visible when you zoom in.':'<b style="color:#8a1c2b">Visible motion blur.</b>'}</p>
  <p class="cap" style="margin-top:6px">Freezing needs about ${fmtT(NOMT.filter(x=>x<=2*w/6000/ms).pop()||1/8000)} or faster. Moving towards you instead of across the frame? You can use a shutter speed about two to three times slower.</p>`};
 segOn('mcS',x=>{v=+x;draw()});$('mcR').oninput=draw;$('mcW').oninput=draw;draw()};

PL.pan=el=>{
 el.innerHTML=`<canvas id="pnC" style="width:100%;aspect-ratio:2/1;display:block;border-radius:6px;background:#dfe6ec"></canvas>
 <div class="ctl"><div><label>Camera</label>${seg('pnM',[['still','Still'],['pan','Panning with the subject']],'pan')}</div>
 <div><label>Shutter speed <output id="pnO"></output></label><input type="range" id="pnR" min="0" max="6" step="1" value="3"></div></div>
 <p class="cap" id="pnT"></p><p class="cap"><b>${U.sim}</b> · A drawing: a cyclist passing at 25 km/h in front of a street.</p>`;
 const T=[1/1000,1/250,1/125,1/60,1/30,1/15,1/8],cv=$('pnC');let mode='pan';
 const bld=[...Array(14)].map((_,i)=>({x:i*0.09,w:.06+((i*37)%5)/100,h:.35+((i*53)%7)/14,c:['#9aa7b4','#c58b6b','#e0c88c','#7f8f86','#b9a3c4','#d7b49e'][i%6]}));
 const draw=()=>{const t=T[+$('pnR').value];$('pnO').textContent=fmtT(t);
  const W=cv.width=Math.min(1100,cv.clientWidth*(devicePixelRatio||1)),H=cv.height=W/2,c=cv.getContext('2d');c.fillStyle='#dfe6ec';c.fillRect(0,0,W,H);
  const shift=t*7*W*.45,n=Math.min(40,Math.max(1,Math.round(shift/(W*.004))));
  const street=(dx)=>{bld.forEach(b=>{c.fillStyle=b.c;const x=((b.x*W+dx)%(W*1.26)+W*1.26)%(W*1.26)-W*.13;c.fillRect(x,H*.72-b.h*H*.6,b.w*W,b.h*H*.6);c.fillStyle='rgba(255,255,255,.55)';for(let y=H*.72-b.h*H*.6+8;y<H*.68;y+=H*.06)c.fillRect(x+b.w*W*.2,y,b.w*W*.6,H*.02)});c.fillStyle='#55585e';c.fillRect(0,H*.72,W,H*.28)};
  const rider=(dx)=>{const x=W*.45+dx,y=H*.78;c.strokeStyle='#16161a';c.lineWidth=W*.006;[[-.07],[.07]].forEach(([o])=>{c.beginPath();c.arc(x+o*W,y,W*.05,0,7);c.stroke()});
   c.beginPath();c.moveTo(x-.07*W,y);c.lineTo(x,y-.06*W);c.lineTo(x+.07*W,y);c.moveTo(x,y-.06*W);c.lineTo(x+.03*W,y-.17*W);c.stroke();c.fillStyle='#8a1c2b';c.fillRect(x-.01*W,y-.2*W,.045*W,.1*W);c.beginPath();c.arc(x+.03*W,y-.23*W,.025*W,0,7);c.fillStyle='#d9a07a';c.fill()};
  c.globalAlpha=1;if(mode==='still'){street(0);c.globalAlpha=Math.min(1,1.5/n);for(let k=0;k<n;k++)rider(-shift/2+shift*k/Math.max(1,n-1));}
  else{c.globalAlpha=Math.min(1,1.5/n);for(let k=0;k<n;k++)street(shift/2-shift*k/Math.max(1,n-1));c.globalAlpha=1;c.fillStyle='#55585e';rider(0)}
  c.globalAlpha=1;
  $('pnT').textContent=mode==='still'?(t<=1/500?'Camera still, fast shutter: everything frozen, the cyclist looks parked.':'Camera still: the street is sharp, the cyclist is a blur. Good for showing a crowd rushing past a still point.'):(t<=1/250?'Panning at a fast shutter speed: everything sharp, the movement is lost. Slow down.':t<=1/30?'Panning: the cyclist sharp, the street streaked. This is the classic panning shot.':'Panning very slowly: strong streaks, but the subject also starts to blur. Take many frames; a few will be sharp.')};
 segOn('pnM',v=>{mode=v;draw()});$('pnR').oninput=draw;new ResizeObserver(draw).observe(cv)};

PL.nd=el=>{
 el.innerHTML=`<div class="ctl"><div><label>Correct shutter speed without filter <output id="ndO"></output></label><input type="range" id="ndR" min="0" max="13" step="1" value="6"></div>
 <div><label>ND filter</label>${seg('ndS',[[3,'ND8 · 3 stops'],[6,'ND64 · 6'],[10,'ND1000 · 10'],[15,'15 stops']],10)}</div></div>
 <div id="ndT" style="margin-top:12px;font-size:18px"></div>
 <p class="cap"><b>${U.sim}</b> · Each stop of filter doubles the time. Above 30 s, most cameras need Bulb mode and a remote, or a built-in long-exposure timer.</p>`;
 let nd=10;const draw=()=>{const t=SHL[+$('ndR').value],r=NOMT[Math.min(NOMT.length-1,NOMT.indexOf(snapT(t))+nd)];$('ndO').textContent=fmtT(t);
  $('ndT').innerHTML=`${fmtT(t)} → with ${nd} stops: <b>${fmtT(r)}</b>${r>30?' <span class="cap">(Bulb)</span>':''}<p class="cap" style="margin:6px 0 0">${r<1/30?'Still short: water stays textured.':r<1?'Water starts to soften.':r<15?'Waves become mist, moving people become ghosts.':'Water like glass, clouds stretched into streaks, crowds disappear.'}</p>`};
 $('ndR').oninput=draw;segOn('ndS',v=>{nd=+v;draw()});draw()};

PL.timelapse=el=>{
 const D=[5,10,20,30,45,60,90,120,180,240,360,480];
 el.innerHTML=`<div class="ctl"><div><label>Real time to record <output id="tlOd"></output></label><input type="range" id="tlD" min="0" max="11" step="1" value="5"></div>
 <div><label>Length of the final clip</label>${seg('tlL',[[5,'5 s'],[10,'10 s'],[20,'20 s'],[30,'30 s']],10)}</div>
 <div><label>Frame rate</label>${seg('tlF',[[24,'24'],[25,'25'],[30,'30']],25)}</div></div>
 <div id="tlT" style="margin-top:12px"></div>
 <p class="cap"><b>${U.sim}</b> · A timelapse calculator. Storage uses about 30 MB per RAW and 10 MB per JPEG from a 24–33 MP camera.</p>`;
 let L=10,fps=25;const draw=()=>{const d=D[+$('tlD').value],fr=L*fps,iv=Math.max(1,Math.round(d*60/fr));$('tlOd').textContent=d<60?d+' min':(d/60)+' h';
  $('tlT').innerHTML=`<ul style="margin:0"><li>Frames needed: <b>${fr}</b></li><li>Interval: one photo every <b>${iv} s</b></li><li>Card space: <b>${(fr*30/1000).toFixed(1)} GB</b> in RAW, ${(fr*10/1000).toFixed(1)} GB in JPEG</li>
  <li>Shutter speed for smooth motion: about <b>${fmtT(snapT(iv/2))}</b> (half the interval, “the 180° rule”), with an ND filter in daylight</li></ul>`};
 $('tlD').oninput=draw;segOn('tlL',v=>{L=+v;draw()});segOn('tlF',v=>{fps=+v;draw()});draw()};

PL.noise=el=>{
 el.innerHTML=`<div style="position:relative;aspect-ratio:3/2;border-radius:6px;overflow:hidden;background:#111"><canvas id="nzC" style="width:100%;height:100%;display:block"></canvas></div>
 <div class="ctl"><div><label>ISO <output id="nzO"></output></label><input type="range" id="nzR" min="0" max="8" step="1" value="0"></div>
 <div><label>View</label>${seg('nzV',[[1,'Whole frame'],[3,'100% crop']],1)}</div></div>
 <p class="cap" id="nzT"></p><p class="cap"><b>${U.sim}</b> · A simulation of sensor noise in a night scene; the exposure stays the same, only the ISO and the light hitting the sensor change. Photo © Lambros Kazan</p>`;
 const im=new Image();im.src='/photography/img/bench-night-bokeh.jpg';const cv=$('nzC');let z=1;
 const draw=()=>{const iso=ISOL[+$('nzR').value];$('nzO').textContent=iso;if(!im.complete||!im.naturalWidth)return;
  const W=cv.width=Math.min(900,cv.clientWidth*(devicePixelRatio||1)),H=cv.height=Math.round(W/1.5),c=cv.getContext('2d');
  const sw=im.naturalWidth/z,sh=sw/1.5;c.drawImage(im,(im.naturalWidth-sw)*.6,(im.naturalHeight-sh)*.5,sw,sh,0,0,W,H);
  const amt=iso<=100?0:4*Math.sqrt(iso/100)*(z>1?1.3:.8);if(amt)noiseOn(cv,amt,iso>=3200?1:.4);
  $('nzT').textContent=iso<=400?'Clean. On any modern camera, noise is invisible here.':iso<=1600?'A fine, even grain in the dark areas. Nobody will notice it in a print.':iso<=6400?'Noise is clear in the shadows at 100%, but the photo is sharp and usable. A blurred photo at ISO 400 is worse.':'Heavy grain and colour blotches. Use noise reduction in editing, or accept it as part of the night.'};
 im.onload=draw;$('nzR').oninput=draw;segOn('nzV',v=>{z=+v;draw()});new ResizeObserver(draw).observe(cv)};

PL.meter=el=>{
 const M=[['matrix','Evaluative / Matrix',-.3,null,'Reads the whole frame in zones and compares it with thousands of scenes. Here it gives a sensible middle: some detail in the walls, the light at the end very bright.'],
  ['centre','Centre-weighted',-1.6,[.5,.42,.28],'Gives most weight to the centre, which is the bright opening. The walls fall dark, the people become silhouettes.'],
  ['spotw','Spot on the wall',1.8,[.2,.62,.04],'Measures only a tiny circle on the dark wall and makes it mid-grey: the walls show detail, the light at the end burns to white.'],
  ['spotl','Spot on the light',-3.2,[.5,.4,.04],'Measures the bright opening and makes it mid-grey: everything else goes black. Perfect if you want pure silhouettes.'],
  ['hl','Highlight-weighted',-1,null,'Protects the brightest parts from clipping (Nikon, some Sony and Fujifilm models). The opening keeps some detail; the walls go very dark, to be brightened in editing.']];
 el.innerHTML=`<div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:16px;align-items:center"><div style="position:relative;border-radius:6px;overflow:hidden;aspect-ratio:2/3;max-height:460px;margin:auto;width:100%"><img id="mtI" src="/photography/img/tunnel-silhouettes-concept.jpg" alt="Tunnel with two silhouettes walking towards the light" style="width:100%;height:100%;object-fit:cover;transition:filter .25s"><div id="mtM" style="position:absolute;border:2px solid #ffd54a;border-radius:50%;pointer-events:none;display:none"></div></div>
 <div>${seg('mtS',M.map(m=>[m[0],m[1]]),'matrix')}<p id="mtT" style="margin-top:10px"></p></div></div>
 <p class="cap"><b>${U.sim}</b> · A simulation of what each metering mode does with the same scene. The yellow circle shows where the camera measures. Photo © Lambros Kazan</p>`;
 const set=k=>{const m=M.find(x=>x[0]===k);$('mtI').style.filter=`brightness(${Math.pow(2,m[2]*.7).toFixed(3)})${m[2]>1?' contrast(.9)':''}`;const mk=$('mtM');
  if(m[3]){Object.assign(mk.style,{display:'block',left:m[3][0]*100+'%',top:m[3][1]*100+'%',width:m[3][2]*200+'%',aspectRatio:'1',transform:'translate(-50%,-50%)'})}else mk.style.display='none';
  $('mtT').innerHTML=`<b>${m[1]}</b> · ${m[2]>0?'+':''}${m[2].toFixed(1)} stops compared with the photo as published.<br>${m[4]}`};
 segOn('mtS',set);set('matrix')};

PL.drange=el=>{
 const SC=[[7,'Overcast day'],[11,'Sunny landscape'],[15,'Backlit at sunset'],[18,'Night street with lamps']],CA=[[10,'Phone, single frame'],[12,'APS-C camera'],[14,'Full-frame camera'],[17,'Bracketed / phone HDR']];
 el.innerHTML=`<svg id="drS" viewBox="0 0 640 190" style="width:100%;display:block"></svg>
 <div class="ctl"><div><label>Scene</label>${seg('drA',SC,11)}</div><div><label>Camera</label>${seg('drB',CA,14)}</div></div>
 <p class="cap" id="drT"></p><p class="cap"><b>${U.sim}</b> · Dynamic range in stops. The scene must fit inside what the sensor can record; the rest becomes pure black or pure white. Figures are typical, at base ISO.</p>`;
 let s=11,cm=14;const draw=()=>{const u=30,x0=20,mid=x0+10*u;const sl=mid-s/2*u,cl=mid-cm/2*u-u*1;
  let g=`<text x="${x0}" y="22" font-size="14" fill="#5c5f66">Scene: ${s} stops</text><rect x="${sl}" y="30" width="${s*u}" height="36" rx="4" fill="url(#gr)"/>
  <text x="${x0}" y="100" font-size="14" fill="#5c5f66">Camera: ${cm} stops</text><rect x="${cl}" y="108" width="${cm*u}" height="36" rx="4" fill="none" stroke="#16161a" stroke-width="2"/>
  <defs><linearGradient id="gr"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff" /></linearGradient></defs>`;
  const lostS=Math.max(0,cl-sl),lostH=Math.max(0,(sl+s*u)-(cl+cm*u));
  if(lostS)g+=`<rect x="${sl}" y="28" width="${lostS}" height="40" fill="none" stroke="#8a1c2b" stroke-width="3" stroke-dasharray="5 3"/><text x="${sl}" y="168" font-size="13" fill="#8a1c2b">${(lostS/u).toFixed(0)} stops → pure black</text>`;
  if(lostH)g+=`<rect x="${cl+cm*u}" y="28" width="${lostH}" height="40" fill="none" stroke="#8a1c2b" stroke-width="3" stroke-dasharray="5 3"/><text x="${Math.min(470,cl+cm*u)}" y="185" font-size="13" fill="#8a1c2b">${(lostH/u).toFixed(0)} stops → pure white</text>`;
  $('drS').innerHTML=g;
  $('drT').textContent=!lostS&&!lostH?'Everything fits: you can keep detail from the deepest shadow to the brightest light in one frame.':lostH&&lostS?'The scene is wider than the sensor at both ends. Choose what to protect (usually the highlights), or bracket.':lostH?'The brightest part does not fit. Expose less to save it and brighten the shadows later, or bracket.':'The darkest part does not fit. Expose a little more, or accept black shadows.'};
 segOn('drA',v=>{s=+v;draw()});segOn('drB',v=>{cm=+v;draw()});draw()};

PL.manual=el=>{
 el.innerHTML=`<div style="position:relative;aspect-ratio:3/2;border-radius:6px 6px 0 0;overflow:hidden;background:#111"><canvas id="maC" style="width:100%;height:100%;display:block"></canvas><span id="maB" style="position:absolute;left:10px;top:10px;font:600 13px/1 Inter,sans-serif;padding:6px 10px;border-radius:999px;background:rgba(0,0,0,.6);color:#fff"></span></div><svg id="maS" viewBox="0 0 640 80" style="width:100%;display:block;background:#16161a;border-radius:0 0 6px 6px"></svg>
 <div class="ctl"><div><label>Aperture <output id="maOa"></output></label><input type="range" id="maA" min="0" max="8" step="1" value="2"></div>
 <div><label>Shutter speed <output id="maOs"></output></label><input type="range" id="maS2" min="0" max="13" step="1" value="4"></div>
 <div><label>ISO <output id="maOi"></output></label><input type="range" id="maI" min="0" max="8" step="1" value="3"></div>
 <div><label>Auto ISO</label>${seg('maX',[[0,'Off'],[1,'On']],0)}</div>
 <div><label>Light <output id="maOl"></output></label><input type="range" id="maL" min="-3" max="3" step="1" value="0"></div></div>
 <p class="cap" id="maT"></p><p class="cap"><b>${U.sim}</b> · The photo as it would come out, and the exposure scale in the viewfinder below it. Change the light to see a bird fly from sun into shade. With Auto ISO on, your aperture and shutter stay fixed and only the ISO follows the light. Photo © Lambros Kazan</p>`;
 let au=0;const mim=new Image(),mcv=document.createElement('canvas');let mL=null,mw=900,mh=600,mT=0;
 mim.onload=()=>{mh=Math.round(mw*mim.naturalHeight/mim.naturalWidth);mcv.width=mw;mcv.height=mh;const c=mcv.getContext('2d');c.drawImage(mim,0,0,mw,mh);mL=c.getImageData(0,0,mw,mh).data;draw()};mim.src=IMG.water;
 const lin=v=>Math.pow(v/255,2.2);const LUT=new Float32Array(256);for(let i=0;i<256;i++)LUT[i]=lin(i);
 const paint=(ev,iso)=>{if(!mL)return;const cv=$('maC');cv.width=mw;cv.height=mh;const g=Math.pow(2,Math.max(-5,Math.min(5,ev))),o=new Uint8ClampedArray(mL.length);
  for(let i=0;i<mL.length;i+=4){for(let k=0;k<3;k++)o[i+k]=255*Math.pow(Math.min(1,LUT[mL[i+k]]*g),1/2.2);o[i+3]=255}
  cv.getContext('2d').putImageData(new ImageData(o,mw,mh),0,0);const n=Math.max(0,Math.log2(iso/800));if(n>0)noiseOn(cv,n*4,n>2?.8:0)};
 const draw=()=>{const a=+$('maA').value,s=+$('maS2').value,L=+$('maL').value,N=FN[a],t=SHL[s];
  let iso=ISOL[+$('maI').value];const need=800*Math.pow(2,-L+(a-2)-(s-4));
  if(au){iso=snapISO(Math.max(100,Math.min(25600,need)));$('maI').disabled=true}else $('maI').disabled=false;
  const ev=Math.log2(iso/need);$('maOa').textContent='f/'+N;$('maOs').textContent=fmtT(t);$('maOi').textContent=au?'Auto '+iso:iso;$('maOl').textContent=L>0?'+'+L+' (sun)':L<0?L+' (shade)':'0';
  const x=320+Math.max(-3.3,Math.min(3.3,ev))*80;let g='';for(let k=-3;k<=3;k++){g+=`<rect x="${320+k*80-1}" y="20" width="2" height="${k?14:22}" fill="#fff"/><text x="${320+k*80}" y="60" fill="#fff" font-size="13" text-anchor="middle">${k>0?'+'+k:k}</text>`;if(k<3)for(let j=1;j<3;j++)g+=`<rect x="${320+k*80+j*26.7-1}" y="26" width="2" height="8" fill="#9a9a9a"/>`}
  g+=`<path d="M${x} 14 l-7 -10 h14 z" fill="${Math.abs(ev)<.17?'#7fd18b':'#ffb74a'}"/>`;$('maS').innerHTML=g;
  clearTimeout(mT);mT=setTimeout(()=>paint(ev,iso),30);const r=Math.round(ev);$('maB').textContent=Math.abs(ev)<.17?'Correct exposure':r>0?`Overexposed +${r}`:`Underexposed ${r}`;$('maB').style.background=Math.abs(ev)<.17?'rgba(46,125,60,.85)':'rgba(0,0,0,.6)';
  $('maT').textContent=Math.abs(ev)<.17?'The needle is on 0: the camera thinks the exposure is correct.':ev>0?`Over by ${Math.round(ev)} stop${Math.round(ev)>1?'s':''}: ${au?'Auto ISO has reached its limit.':'make the photo darker (smaller aperture, faster shutter or lower ISO).'}`:`Under by ${Math.round(-ev)} stop${Math.round(-ev)>1?'s':''}: ${au?'Auto ISO has reached its limit.':'open the aperture, slow the shutter or raise the ISO.'}`};
 ['maA','maS2','maI','maL'].forEach(k=>$(k).oninput=draw);segOn('maX',v=>{au=+v;draw()});draw()};

PL.bracket=el=>{
 el.innerHTML=`<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">${['−2','0','+2'].map((l,i)=>`<figure style="margin:0"><canvas id="brC${i}" style="width:100%;aspect-ratio:3/2;display:block;border-radius:4px;background:#222"></canvas><figcaption style="text-align:center">${l} EV</figcaption></figure>`).join('')}</div>
 <figure style="margin:10px 0 0"><canvas id="brM" style="width:100%;aspect-ratio:3/2;display:block;border-radius:6px;background:#222"></canvas><figcaption id="brT">Merged</figcaption></figure>
 <div class="ctl"><div><label>Merge style</label>${seg('brX',[['nat','Natural'],['hdr','Overdone “HDR look”']],'nat')}</div></div>
 <p class="cap"><b>${U.sim}</b> · Three single frames, simulated, and the final merged photograph. Photo © Lambros Kazan</p>`;
 const im=new Image();im.src='/photography/img/edinburgh-wide.jpg';let st='nat',L=null,w=840,h=560;
 const lin=v=>Math.pow(v/255,2.2),enc=v=>255*Math.pow(Math.max(0,Math.min(1,v)),1/2.2);
 const run=()=>{if(!L)return;const ex=[-2,0,2].map(e=>{const o=new Uint8ClampedArray(L.length);const g=Math.pow(2,e);for(let i=0;i<L.length;i+=4){for(let k=0;k<3;k++){const x=enc(lin(L[i+k])*g*1.15)/255;o[i+k]=255*Math.max(0,Math.min(1,.5+(x-.5)*1.45))}o[i+3]=255}return o});
  ex.forEach((o,i)=>{const cv=$('brC'+i);cv.width=w;cv.height=h;cv.getContext('2d').putImageData(new ImageData(o,w,h),0,0)});
  const m=new Uint8ClampedArray(L.length),sg=st==='hdr'?.12:.22;
  for(let i=0;i<L.length;i+=4){let ws=0,r=0,g=0,b=0;for(const o of ex){const l=(o[i]*.3+o[i+1]*.59+o[i+2]*.11)/255,wt=Math.exp(-Math.pow(l-.5,2)/(2*sg*sg))+1e-4;ws+=wt;r+=o[i]*wt;g+=o[i+1]*wt;b+=o[i+2]*wt}
   r/=ws;g/=ws;b/=ws;if(st==='hdr'){const l=(r+g+b)/3,s=1.6;r=l+(r-l)*s;g=l+(g-l)*s;b=l+(b-l)*s}m[i]=r;m[i+1]=g;m[i+2]=b;m[i+3]=255}
  const cv=$('brM');cv.width=w;cv.height=h;const c=cv.getContext('2d');if(st==='nat')c.putImageData(new ImageData(L,w,h),0,0);else c.putImageData(new ImageData(m,w,h),0,0);
  $('brT').textContent=st==='hdr'?'Overdone: grey highlights, glowing edges and colours like a cartoon. This is what gave HDR a bad name.':'Merged naturally: the stormy sky keeps its clouds and the street keeps the detail in its shadows, closer to what your eyes saw.'};
 im.onload=()=>{const t=document.createElement('canvas');t.width=w;t.height=h;const c=t.getContext('2d'),sh=im.naturalWidth/1.5;c.drawImage(im,0,(im.naturalHeight-sh)*.42,im.naturalWidth,sh,0,0,w,h);L=new Uint8ClampedArray(c.getImageData(0,0,w,h).data);run()};
 segOn('brX',v=>{st=v;run()})};

PL.project=el=>{
 const K='p0100_l34',I=['The camera’s own exposure, in A or P mode','The same scene, −1 and −2 stops','The same scene, +1 and +2 stops','f/2.8 (or your widest) and f/16, same brightness','A fast shutter that freezes something moving','A slow shutter that blurs something moving','The highest ISO you dare, the same scene','A spot-metered frame on the brightest part','A spot-metered frame on the darkest part','A three-frame bracket, merged at home'];
 let S={};try{S=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
 el.innerHTML=`<p style="margin:0 0 8px"><b>Your ten exposures</b> <span class="cap" id="pjN"></span></p>${I.map((t,i)=>`<label style="display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-top:1px solid var(--line);cursor:pointer"><input type="checkbox" data-i="${i}" ${S[i]?'checked':''} style="width:22px;height:22px;flex:none;margin-top:2px"><span><b>${i+1}.</b> ${t}</span></label>`).join('')}
 <p class="cap"><b>${U.sim}</b> · Tick each frame as you take it. Your ticks stay on this device.</p>`;
 const n=()=>{$('pjN').textContent=`· ${Object.values(S).filter(Boolean).length} of 10 done`};n();
 el.querySelectorAll('input').forEach(c=>c.onchange=()=>{S[c.dataset.i]=c.checked;try{localStorage.setItem(K,JSON.stringify(S))}catch(e){};n()})};

window.COURSE={home,lesson,LEVELS};
document.addEventListener('DOMContentLoaded',()=>{if(window.LESSON)lesson();else home()});
})();
