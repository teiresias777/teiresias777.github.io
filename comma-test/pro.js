/* Comma Pro 1.01 · app screens · build 20261223.1045 · by Lambros Kazan
   Turns the long page into four app screens with a bottom tab bar.
   It only adds classes and a few elements; the tuner code is untouched. */
(function(){
  const $=s=>document.querySelector(s);
  const body=document.body;
  const KEY='stretch-pro-view';

  // Version under the title, read from the footer so it is never out of step
  const fv=document.querySelector('footer .fv');
  const m=fv&&fv.textContent.match(/(\d+\.\d{2})/);
  const h1=document.querySelector('header.hero h1');
  if(h1&&m&&!document.querySelector('.pro-ver')){
    const v=document.createElement('div');v.className='pro-ver';v.textContent='Version '+m[1]+' · by Lambros Kazan';
    h1.insertAdjacentElement('afterend',v);
  }

  // Reference sound controls become one compact strip under the buttons
  const snd=document.querySelector('.snd');
  if(snd)snd.classList.add('pro-snd');

  // Round instrument buttons with captions; reference-sound controls move to Setup
  const mic=document.getElementById('micBtn'),ref=document.getElementById('refBtn');
  if(mic&&!document.getElementById('capMic')){
    [[mic,'capMic'],[ref,'capRef']].forEach(([b,id])=>{const w=document.createElement('div');w.className='rbtn';b.parentNode.insertBefore(w,b);w.appendChild(b);
      const c=document.createElement('span');c.className='rcap';c.id=id;w.appendChild(c)});
    new MutationObserver(()=>{try{relabel()}catch(e){}}).observe(mic,{attributes:true,attributeFilter:['class']});
  }
  const setp=document.querySelector('.panel.set');
  if(snd&&setp&&snd.parentNode!==setp){const h=setp.querySelector('h2,h3,.ph,header');(h&&h.parentNode===setp?h:setp.firstElementChild).insertAdjacentElement('afterend',snd);snd.classList.add('in-setup')}

  // Records screen (client & piano archive) placeholder
  if(!$('#v-records')){
    const r=document.createElement('section');
    r.id='v-records';r.className='panel pro-records';
    r.innerHTML='<h3>Client &amp; piano records</h3><p class="sm">Your own archive of clients and pianos: make, model, serial and year, pitch found and left, work done, notes, and a reminder for the next tuning. Coming in the next version.</p>';
    const foot=document.querySelector('.wrap>footer');
    foot?foot.insertAdjacentElement('beforebegin',r):document.querySelector('.wrap').appendChild(r);
  }

  // Bottom tab bar
  const I={
    tune:'<svg viewBox="0 0 24 24"><path d="M4 16a8 8 0 1 1 16 0"/><path d="M12 16l3.5-6"/><circle cx="12" cy="16" r="1.4"/></svg>',
    setup:'<svg viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>',
    tables:'<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="14" rx="2.5"/><path d="M4 10h16M10 10v9"/></svg>',
    records:'<svg viewBox="0 0 24 24"><circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19c.7-3.2 3-5 5.5-5s4.8 1.8 5.5 5"/><circle cx="16.5" cy="9.5" r="2.4"/><path d="M15.5 14.2c2.4.1 4.3 1.7 5 4.8"/></svg>',
    card:'<svg viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><circle cx="8.5" cy="11" r="2"/><path d="M6 15.6c.6-1.3 1.5-1.9 2.5-1.9s1.9.6 2.5 1.9M14 10h4M14 13h4"/></svg>'
  };
  const L={tune:'Tune',setup:'Setup',tables:'Tables',records:'Clients',card:'My card'};
  if(!$('#proTabs')){
    const nav=document.createElement('nav');nav.id='proTabs';
    nav.innerHTML=Object.keys(I).map(k=>`<button data-pv="${k}" aria-label="${L[k]}"><span class="pi">${I[k]}</span><span class="pl">${L[k]}</span></button>`).join('');
    body.appendChild(nav);
    nav.addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(b.dataset.pv)});
  }
  function go(v){
    ['tune','setup','tables','records','card'].forEach(k=>body.classList.toggle('pv-'+k,k===v));
    try{if(window.StretchRecords&&StretchRecords.show)StretchRecords.show(v==='card'?'card':v==='records'?'list':null)}catch(e){}
    document.querySelectorAll('#proTabs button').forEach(b=>b.classList.toggle('on',b.dataset.pv===v));
    try{localStorage.setItem(KEY,v)}catch(e){}
    window.scrollTo(0,0);
    if(typeof drawKb==='function')requestAnimationFrame(()=>{try{drawKb()}catch(e){}});
  }

  const PT={
   en:{listen:'Listen',ref:'Reference',stop:'Stop',tune:'Tune',setup:'Setup',tables:'Tables',records:'Clients',card:'My card',ver:'Version',rh:'Client & piano records',rt:'Your own archive of clients and pianos: make, model, serial and year, pitch found and left, work done, notes, and a reminder for the next tuning. Coming in the next version.'},
   el:{listen:'Άκου',ref:'Αναφορά',stop:'Στοπ',tune:'Κούρδισμα',setup:'Ρυθμίσεις',tables:'Πίνακες',records:'Πελάτες',card:'Κάρτα',ver:'Έκδοση',rh:'Αρχείο πελατών & πιάνων',rt:'Το δικό σου αρχείο πελατών και πιάνων: μάρκα, μοντέλο, σειριακός και χρονιά, τόνος που βρήκες και που άφησες, εργασίες, σημειώσεις και υπενθύμιση για το επόμενο κούρδισμα. Έρχεται στην επόμενη έκδοση.'},
   de:{listen:'Hören',ref:'Referenz',stop:'Stopp',tune:'Stimmen',setup:'Setup',tables:'Tabellen',records:'Kunden',card:'Karte',ver:'Version',rh:'Kunden- & Klavierkartei',rt:'Ihre eigene Kartei für Kunden und Instrumente: Marke, Modell, Seriennummer und Baujahr, vorgefundene und hinterlassene Tonhöhe, ausgeführte Arbeiten, Notizen und eine Erinnerung an die nächste Stimmung. Kommt in der nächsten Version.'},
   fr:{listen:'Écouter',ref:'Référence',stop:'Stop',tune:'Accorder',setup:'Réglages',tables:'Tableaux',records:'Clients',card:'Carte',ver:'Version',rh:'Fichier clients & pianos',rt:'Votre propre fichier de clients et de pianos : marque, modèle, numéro de série et année, diapason trouvé et laissé, travaux effectués, notes et rappel du prochain accord. Dans la prochaine version.'},
   it:{listen:'Ascolta',ref:'Riferimento',stop:'Stop',tune:'Accorda',setup:'Impostazioni',tables:'Tabelle',records:'Clienti',card:'Biglietto',ver:'Versione',rh:'Archivio clienti e pianoforti',rt:'Il tuo archivio di clienti e pianoforti: marca, modello, numero di serie e anno, intonazione trovata e lasciata, lavori eseguiti, note e promemoria per la prossima accordatura. Nella prossima versione.'},
   es:{listen:'Escuchar',ref:'Referencia',stop:'Parar',tune:'Afinar',setup:'Ajustes',tables:'Tablas',records:'Clientes',card:'Tarjeta',ver:'Versión',rh:'Archivo de clientes y pianos',rt:'Tu propio archivo de clientes y pianos: marca, modelo, número de serie y año, afinación encontrada y dejada, trabajos realizados, notas y recordatorio de la próxima afinación. En la próxima versión.'},
   pt:{listen:'Ouvir',ref:'Referência',stop:'Parar',tune:'Afinar',setup:'Ajustes',tables:'Tabelas',records:'Clientes',card:'Cartão',ver:'Versão',rh:'Arquivo de clientes e pianos',rt:'Seu próprio arquivo de clientes e pianos: marca, modelo, número de série e ano, afinação encontrada e deixada, serviços feitos, notas e lembrete da próxima afinação. Na próxima versão.'},
   ja:{listen:'聴く',ref:'基準音',stop:'停止',tune:'調律',setup:'設定',tables:'表',records:'顧客',card:'名刺',ver:'バージョン',rh:'顧客・ピアノ記録',rt:'顧客とピアノの記録：メーカー、モデル、製造番号と年式、調律前後のピッチ、作業内容、メモ、次回調律のリマインダー。次のバージョンで追加予定。'},
   zh:{listen:'聆听',ref:'参考音',stop:'停止',tune:'调律',setup:'设置',tables:'表格',records:'客户',card:'名片',ver:'版本',rh:'客户与钢琴档案',rt:'您自己的客户与钢琴档案：品牌、型号、序列号与年份、调律前后音高、所做工作、备注，以及下次调律提醒。将在下一版本推出。'},
   ru:{listen:'Слушать',ref:'Эталон',stop:'Стоп',tune:'Настройка',setup:'Параметры',tables:'Таблицы',records:'Клиенты',card:'Визитка',ver:'Версия',rh:'Картотека клиентов и инструментов',rt:'Ваша картотека клиентов и инструментов.'},
   ko:{listen:'듣기',ref:'기준음',stop:'정지',tune:'조율',setup:'설정',tables:'표',records:'고객',card:'명함',ver:'버전',rh:'고객 및 피아노 기록',rt:'나만의 고객·피아노 기록: 제조사, 모델, 일련번호와 연식, 조율 전후 피치, 작업 내용, 메모, 다음 조율 알림. 다음 버전에서 제공됩니다.'}};
  const lang=()=>{const l=(document.documentElement.lang||'en').slice(0,2);return PT[l]?l:'en'};
  function relabel(){const T=PT[lang()];
    document.querySelectorAll('#proTabs button').forEach(b=>{const k=b.dataset.pv;b.querySelector('.pl').textContent=T[k];b.setAttribute('aria-label',T[k])});
    const v=document.querySelector('.pro-ver');if(v&&m)v.textContent=T.ver+' '+m[1]+' · by Lambros Kazan';
    const cm=document.querySelector('#capMic'),cr=document.querySelector('#capRef');
    if(cm)cm.textContent=document.getElementById('micBtn').classList.contains('on')?T.stop:T.listen;
    if(cr)cr.textContent=T.ref;
    const r=document.querySelector('#v-records');if(r&&!r.dataset.live){r.querySelector('h3').textContent=T.rh;r.querySelector('p').textContent=T.rt}}
  new MutationObserver(relabel).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  body.classList.add('pro-app');
  let start='tune';try{start=localStorage.getItem(KEY)||'tune'}catch(e){}
  go(start);relabel();
  window.StretchProGo=go;
  addEventListener('resize',()=>{if(typeof drawKb==='function')try{drawKb()}catch(e){}});
})();

/* ---- White precision dial, like an old medical instrument (1.01 · 20261223.1055) ---- */
(function(){
  const svg=document.querySelector('#meter svg');if(!svg||svg.dataset.dial)return;svg.dataset.dial='1';
  const NS='http://www.w3.org/2000/svg';
  const defs=svg.querySelector('defs');
  defs.insertAdjacentHTML('beforeend',
    '<radialGradient id="dFace" cx=".5" cy=".95" r="1"><stop offset="0" stop-color="#fffdf7"/><stop offset=".7" stop-color="#f4efe3"/><stop offset="1" stop-color="#e6dfcf"/></radialGradient>'+
    '<linearGradient id="dRing" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7f7f7"/><stop offset=".35" stop-color="#9b9ea6"/><stop offset=".6" stop-color="#e9eaee"/><stop offset="1" stop-color="#6d7079"/></linearGradient>'+
    '<linearGradient id="dGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'+
    '<radialGradient id="dHub" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#b9bcc4"/><stop offset="1" stop-color="#55585f"/></radialGradient>');
  // face and chrome ring behind everything
  const g=document.createElementNS(NS,'g');g.setAttribute('class','dial-face');
  g.innerHTML='<rect x="3" y="1.5" width="294" height="155" rx="20" fill="url(#dRing)"/>'+
    '<rect x="7" y="5.5" width="286" height="147" rx="16" fill="url(#dFace)" stroke="rgba(0,0,0,.25)" stroke-width=".6"/>'+
    '<text x="150" y="118" text-anchor="middle" class="dial-brand">CENTS</text>';
  defs.insertAdjacentElement('afterend',g);
  // scale arc: fine black line, tuned zone in deep green, ends in a faint red
  const arcs=svg.querySelectorAll(':scope>path');
  arcs.forEach(p=>{if(p.id==='zone')return;p.setAttribute('stroke','none')});
  const scale=document.createElementNS(NS,'path');
  scale.setAttribute('d','M30 140 A120 120 0 0 1 270 140');scale.setAttribute('fill','none');
  scale.setAttribute('stroke','#1c1c1c');scale.setAttribute('stroke-width','.9');scale.setAttribute('class','dial-arc');
  g.insertAdjacentElement('afterend',scale);
  const zone=svg.querySelector('#zone');
  if(zone){zone.removeAttribute('filter');zone.setAttribute('stroke','#2f8f5b');zone.setAttribute('stroke-width','6');zone.setAttribute('opacity','.9')}
  // needle: thin black with a red tip, no glow
  const ng=svg.querySelector('#needleG');
  if(ng){ng.innerHTML='<line x1="150" y1="148" x2="150" y2="30" stroke="#151515" stroke-width="1.5" stroke-linecap="round"/>'+
    '<line x1="150" y1="44" x2="150" y2="22" stroke="#c4302b" stroke-width="1.7" stroke-linecap="round"/>'+
    ''}
  // chrome hub
  const hubs=[...svg.querySelectorAll(':scope>circle')];
  if(hubs[0]){hubs[0].setAttribute('r','8.5');hubs[0].setAttribute('fill','url(#dHub)');hubs[0].setAttribute('stroke','rgba(0,0,0,.45)');hubs[0].setAttribute('stroke-width','.6')}
  if(hubs[1]){hubs[1].setAttribute('r','3');hubs[1].setAttribute('fill','#2a2a2a')}
  if(hubs[2]){hubs[2].setAttribute('r','1');hubs[2].setAttribute('fill','#d9d9d9')}
  // ticks pushed outward so the numbers stay clear
  const tk=svg.querySelector('#ticks');
  if(tk){tk.innerHTML=[...Array(11)].map((_,i)=>{const a=(-81+i*16.2)*Math.PI/180,r1=119,r2=i%5?111:105;
    return `<line x1="${(150+Math.sin(a)*r1).toFixed(2)}" y1="${(140-Math.cos(a)*r1).toFixed(2)}" x2="${(150+Math.sin(a)*r2).toFixed(2)}" y2="${(140-Math.cos(a)*r2).toFixed(2)}"/>`}).join('')}
  const zt=svg.querySelector('text.slab[style]');if(zt)zt.setAttribute('y','52');
  // glass reflection on top
  const glass=document.createElementNS(NS,'path');
  glass.setAttribute('d','M10 22 Q10 8 24 8 L276 8 Q290 8 290 22 L290 58 Q150 30 10 70 Z');
  glass.setAttribute('fill','url(#dGlass)');glass.setAttribute('pointer-events','none');
  svg.appendChild(glass);
})();

/* ---- Watch-grade dial details: windows, fine track, signature, guilloché (1.01 · 20261223.1100) ---- */
(function(){
  const svg=document.querySelector('#meter svg');if(!svg||svg.dataset.watch)return;svg.dataset.watch='1';
  const NS='http://www.w3.org/2000/svg';const face=svg.querySelector('.dial-face');if(!face)return;
  // guilloché: very fine concentric rings from the hub
  let gl='';for(let r=14;r<=150;r+=3.2)gl+=`<circle cx="150" cy="140" r="${r.toFixed(1)}"/>`;
  face.insertAdjacentHTML('beforeend',`<g class="guil" clip-path="url(#dClip)">${gl}</g>`);
  svg.querySelector('defs').insertAdjacentHTML('beforeend','<clipPath id="dClip"><rect x="7" y="5.5" width="286" height="147" rx="16"/></clipPath>');
  // fine track: every 0.5 cent between the existing marks
  let ft='';for(let i=0;i<=40;i++){if(i%2===0)continue;const a=(-81+i*4.05)*Math.PI/180;
    ft+=`<line x1="${(150+Math.sin(a)*119).toFixed(2)}" y1="${(140-Math.cos(a)*119).toFixed(2)}" x2="${(150+Math.sin(a)*116.2).toFixed(2)}" y2="${(140-Math.cos(a)*116.2).toFixed(2)}"/>`}
  face.insertAdjacentHTML('afterend',`<g class="ftrack">${ft}</g>`);
  // signature and two windows like a watch date window
  const sig=svg.querySelector('.dial-brand');
  if(sig){sig.textContent='COMMA PRO';sig.setAttribute('y','86');
    sig.insertAdjacentHTML('afterend','<text x="150" y="96" text-anchor="middle" class="dial-sub">PRECISION ±0.1 ¢ · Hz</text>')}
  const win=(x,lab,id)=>`<g class="dwin"><text x="${x}" y="109" text-anchor="middle" class="dwl">${lab}</text><rect x="${x-27}" y="112" width="54" height="17" rx="2.6"/><text x="${x}" y="125" text-anchor="middle" class="dwv" id="${id}">—</text></g>`;
  const ndl=svg.querySelector('#needleG');
  ndl.insertAdjacentHTML('beforebegin',win(110,'TARGET','dwT')+win(190,'HEARD','dwH'));
  const T=document.getElementById('dwT'),H=document.getElementById('dwH');
  const num=el=>{const m=(el&&el.textContent||'').match(/(\d+(?:[.,]\d+)?)\s*Hz/);return m?parseFloat(m[1].replace(',','.')):null};
  // both windows show the string's own frequency, from the same reading as the cents (1.02)
  window.StretchWin=()=>{const t=num(document.getElementById('tg')),r=window.RD;T.textContent=t?t.toFixed(2):'—';let lk=false;try{lk=window.CommaPro&&CommaPro.keyLocked(__T.S.key)}catch(e){}H.textContent=lk?'🔒 Pro':r&&r.f?r.f.toFixed(2):'—'};
  setInterval(window.StretchWin,200);

})();

/* ---- Cents reading printed on the dial face (1.01 · 20261223.1100) ---- */
(function(){
  const svg=document.querySelector('#meter svg');if(!svg||svg.dataset.read)return;svg.dataset.read='1';
  const sig=svg.querySelector('.dial-brand'),sub=svg.querySelector('.dial-sub');
  if(sig)sig.setAttribute('y','100');if(sub)sub.style.display='none';
  const ndl=svg.querySelector('#needleG');
  ndl.insertAdjacentHTML('beforebegin','<text x="150" y="86" text-anchor="middle" class="dread" id="dRead">—</text>');
  const R=document.getElementById('dRead'),C=document.getElementById('cents');
  const upd=()=>{const t=(C.textContent||'').trim();R.textContent=t||'—';
    const col=getComputedStyle(C).color;const m=col.match(/\d+/g)||[];const green=m.length>2&&(+m[1]>+m[0]+40)&&(+m[1]>+m[2]+20);
    R.classList.toggle('ok',green)};
  new MutationObserver(upd).observe(C,{childList:true,characterData:true,subtree:true,attributes:true});
  setInterval(upd,250);upd();
})();

/* ---- Laboratory / medical instrument finish (1.01 · 20261223.1215) ----
   black bakelite case, plain white enamel, anti-parallax mirror band, slotted screws,
   engraved nameplate and a green pilot lamp that lights when the note is in tune. */
(function(){
  const svg=document.querySelector('#meter svg');if(!svg||svg.dataset.med)return;svg.dataset.med='1';
  const defs=svg.querySelector('defs');
  defs.insertAdjacentHTML('beforeend',
   '<linearGradient id="mCase" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3530"/><stop offset=".12" stop-color="#1b1815"/><stop offset=".85" stop-color="#0f0d0b"/><stop offset="1" stop-color="#2b2723"/></linearGradient>'+
   '<radialGradient id="mFace" cx=".5" cy=".9" r="1.05"><stop offset="0" stop-color="#ffffff"/><stop offset=".75" stop-color="#f7f5ef"/><stop offset="1" stop-color="#e9e5da"/></radialGradient>'+
   '<linearGradient id="mMirror" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f949c"/><stop offset=".25" stop-color="#eef1f5"/><stop offset=".5" stop-color="#a9aeb6"/><stop offset=".75" stop-color="#f4f6f9"/><stop offset="1" stop-color="#8a8f97"/></linearGradient>'+
   '<radialGradient id="mScrew" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#f2f2f2"/><stop offset=".55" stop-color="#9da0a6"/><stop offset="1" stop-color="#4b4e54"/></radialGradient>'+
   '<radialGradient id="mLampOff" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#8fa596"/><stop offset="1" stop-color="#2e3d33"/></radialGradient>'+
   '<radialGradient id="mLampOn" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#e9ffef"/><stop offset=".35" stop-color="#5fe08e"/><stop offset="1" stop-color="#17733b"/></radialGradient>');
  const face=svg.querySelector('.dial-face');if(!face)return;
  const rects=face.querySelectorAll('rect');
  if(rects[0]){rects[0].setAttribute('fill','url(#mCase)');rects[0].setAttribute('rx','14')}
  if(rects[1]){rects[1].setAttribute('fill','url(#mFace)');rects[1].setAttribute('rx','9');rects[1].setAttribute('x','9');rects[1].setAttribute('y','7.5');rects[1].setAttribute('width','282');rects[1].setAttribute('height','143')}
  const gu=face.querySelector('.guil');if(gu)gu.style.display='none';
  // mirror band under the scale (read the needle where it hides its own reflection)
  const P=(r,a)=>[(150+Math.sin(a*Math.PI/180)*r).toFixed(2),(140-Math.cos(a*Math.PI/180)*r).toFixed(2)];
  const [ax1,ay1]=P(115.6,-81),[ax2,ay2]=P(115.6,81),[bx1,by1]=P(112.6,-81),[bx2,by2]=P(112.6,81);
  face.insertAdjacentHTML('beforeend',
   `<path class="mirror" d="M${ax1} ${ay1} A115.6 115.6 0 0 1 ${ax2} ${ay2} L${bx2} ${by2} A112.6 112.6 0 0 0 ${bx1} ${by1} Z" fill="url(#mMirror)" opacity=".7" stroke="#7d8188" stroke-width=".25"/>`);
  // slotted screws in the four corners of the case
  const screw=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})"><circle r="3.4" fill="url(#mScrew)" stroke="#111" stroke-width=".4"/><line x1="-2.6" y1="0" x2="2.6" y2="0" stroke="#2a2a2a" stroke-width=".9"/></g>`;
  face.insertAdjacentHTML('afterbegin','');
  face.insertAdjacentHTML('beforeend','');
  svg.insertAdjacentHTML('beforeend',screw(15,13,25)+screw(285,13,-40)+screw(15,145,70)+screw(285,145,-15));
  // engraved nameplate bottom-left, pilot lamp bottom-right
  const ndl=svg.querySelector('#needleG');
  ndl.insertAdjacentHTML('beforebegin',

   '<g class="mlamp"><circle cx="262" cy="137.5" r="6.4" fill="#1a1a1a"/><circle id="mLamp" cx="262" cy="137.5" r="4.6" fill="url(#mLampOff)"/><text x="246" y="140" text-anchor="end">IN TUNE</text></g>');
  // tuned zone: thin dark green band inside the mirror
  const zone=svg.querySelector('#zone');if(zone){zone.setAttribute('stroke','#2f6e47');zone.setAttribute('stroke-width','3.2');zone.setAttribute('opacity','.85')}
  // needle: blued steel with a lance tip and counterweight
  if(ndl){const keep=[...ndl.children].filter(e=>e.tagName!=='line');ndl.innerHTML=
    '<line x1="150" y1="146" x2="150" y2="26" stroke="#141820" stroke-width="1.25" stroke-linecap="round"/>'+
    '<path d="M150 18 L151.4 30 L148.6 30 Z" fill="#a3262a"/>';keep.forEach(e=>ndl.appendChild(e))}
  // lamp follows the in-tune state
  const meter=document.getElementById('meter'),lamp=document.getElementById('mLamp');
  const upd=()=>{const on=meter&&meter.classList.contains('good');lamp.setAttribute('fill',on?'url(#mLampOn)':'url(#mLampOff)');lamp.classList.toggle('on',on)};
  if(meter)new MutationObserver(upd).observe(meter,{attributes:true,attributeFilter:['class']});upd();
  const sig=svg.querySelector('.dial-brand');if(sig)sig.textContent='COMMA PRO · No. 1·03';
})();

/* ---- Appearance: Classic book (default) · Night · Automatic (1.01 · 20261223.1215) ---- */
(function(){
  const K='stretch-theme';let mode='paper';try{mode=localStorage.getItem(K)||'paper'}catch(e){}
  const mq=window.matchMedia?matchMedia('(prefers-color-scheme: dark)'):null;
  const apply=()=>{const paper=mode==='paper'||(mode==='auto'&&!(mq&&mq.matches));
    document.documentElement.classList.toggle('theme-paper',paper);
    try{window.webkit.messageHandlers.theme.postMessage(paper?'wood':'dark')}catch(e){}
    document.querySelectorAll('#themeSeg button').forEach(b=>b.classList.toggle('on',b.dataset.t===mode))};
  if(mq&&mq.addEventListener)mq.addEventListener('change',apply);
  const L={en:['Appearance','Classic','Night','Automatic'],el:['Εμφάνιση','Κλασικό','Νυχτερινό','Αυτόματο'],de:['Darstellung','Klassisch','Nacht','Automatisch'],fr:['Apparence','Classique','Nuit','Automatique'],it:['Aspetto','Classico','Notte','Automatico'],es:['Apariencia','Clásico','Noche','Automático'],pt:['Aparência','Clássico','Noite','Automático'],ja:['表示','クラシック','夜間','自動'],zh:['外观','经典','夜间','自动'],ko:['화면','클래식','야간','자동'],ru:['Оформление','Классика','Ночь','Авто']};
  const build=()=>{const set=document.querySelector('.panel.set');if(!set)return;let box=document.getElementById('themeBox');
    const T=L[(document.documentElement.lang||'en').slice(0,2)]||L.en;
    if(!box){box=document.createElement('div');box.id='themeBox';const first=set.querySelector('h2,h3,.ph,header');(first&&first.parentNode===set?first:set.firstElementChild).insertAdjacentElement('afterend',box)}
    box.innerHTML=`<p class="lab">${T[0]}</p><div class="seg" id="themeSeg"><button data-t="paper">${T[1]}</button><button data-t="night">${T[2]}</button><button data-t="auto">${T[3]}</button></div>`;
    box.querySelectorAll('button').forEach(b=>b.onclick=()=>{mode=b.dataset.t;try{localStorage.setItem(K,mode)}catch(e){}apply()});apply()};
  apply();build();
  new MutationObserver(build).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();

/* ---- Full-screen dial (button) and landscape (turn the phone) · 1.01 · 20261223.1230 ---- */
(function(){
  const m=document.getElementById('meter');if(!m||document.getElementById('dfBtn'))return;
  const b=document.createElement('button');b.id='dfBtn';b.type='button';b.setAttribute('aria-label','Full screen');
  b.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
  m.appendChild(b);
  const x=document.createElement('button');x.id='dfX';x.type='button';x.setAttribute('aria-label','Close');x.textContent='×';m.appendChild(x);
  const body=document.body;
  const sync=()=>{if(typeof drawKb==='function')try{drawKb()}catch(e){}};
  b.onclick=()=>{body.classList.add('dfull');sync()};
  x.onclick=()=>{body.classList.remove('dfull');sync()};
  const mq=matchMedia('(orientation: landscape) and (max-height: 560px)');
  const land=()=>{const on=mq.matches&&body.classList.contains('pv-tune');body.classList.toggle('land',on);sync()};
  mq.addEventListener?mq.addEventListener('change',land):mq.addListener(land);
  new MutationObserver(land).observe(body,{attributes:true,attributeFilter:['class']});
  addEventListener('resize',land);land();
})();

/* ---- Analog instrument in a mahogany case (1.01 · 20261223.1310) ----
   wooden case with brass bezel and brass screws, discreet maker's mark, bigger frequency windows,
   ±10 labels clear of the scale, lamp beside the hub, drawn arrows instead of emoji. */
(function(){
  const svg=document.querySelector('#meter svg');if(!svg||svg.dataset.wood)return;svg.dataset.wood='1';
  const defs=svg.querySelector('defs');
  let grain='';let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
  for(let i=0;i<34;i++){const y=rnd()*160,a=2+rnd()*5,ph=rnd()*6;let d=`M-5 ${y.toFixed(1)}`;for(let x=0;x<=310;x+=20)d+=` Q${x+10} ${(y+Math.sin(ph+x/40)*a).toFixed(1)} ${x+20} ${(y+Math.sin(ph+(x+20)/40)*a*.6).toFixed(1)}`;
    grain+=`<path d="${d}" stroke="rgba(${rnd()<.5?'20,6,2':'255,200,150'},${(.06+rnd()*.12).toFixed(2)})" stroke-width="${(.3+rnd()*1.1).toFixed(2)}" fill="none"/>`}
  defs.insertAdjacentHTML('beforeend',
   '<linearGradient id="wBase" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6a2f19"/><stop offset=".45" stop-color="#4a1f10"/><stop offset="1" stop-color="#2e1309"/></linearGradient>'+
   '<linearGradient id="wGloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".18" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient>'+
   '<linearGradient id="wBrass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3dc9a"/><stop offset=".3" stop-color="#b88a3a"/><stop offset=".55" stop-color="#f0d593"/><stop offset="1" stop-color="#8a6326"/></linearGradient>'+
   '<radialGradient id="wScrew" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#fff3c8"/><stop offset=".5" stop-color="#c9a052"/><stop offset="1" stop-color="#6d4c1b"/></radialGradient>'+
   `<clipPath id="wClip"><rect x="3" y="1.5" width="294" height="155" rx="14"/></clipPath>`);
  const face=svg.querySelector('.dial-face');const rects=face.querySelectorAll('rect');
  if(rects[0]){rects[0].setAttribute('fill','url(#wBase)');
    rects[0].insertAdjacentHTML('afterend',`<g clip-path="url(#wClip)">${grain}</g><rect x="3" y="1.5" width="294" height="155" rx="14" fill="url(#wGloss)"/>`)}
  if(rects[1]){rects[1].setAttribute('stroke','url(#wBrass)');rects[1].setAttribute('stroke-width','2.6')}
  svg.querySelectorAll('circle[fill="url(#mScrew)"]').forEach(c=>c.setAttribute('fill','url(#wScrew)'));
  // discreet maker's mark under the zero, like a watch
  const sig=svg.querySelector('.dial-brand');if(sig){sig.textContent='COMMA';sig.setAttribute('y','52');sig.classList.add('mark')}
  // ±10 below the end of the scale, clear of the tick marks
  const sL=document.getElementById('sL'),sR=document.getElementById('sR');
  if(sL){sL.setAttribute('x','24');sL.setAttribute('y','147')}if(sR){sR.setAttribute('x','276');sR.setAttribute('y','147')}
  // bigger frequency windows
  const W=[['dwT',105],['dwH',195]];
  svg.querySelectorAll('.dwin').forEach((g,i)=>{const cx=W[i][1];const r=g.querySelector('rect'),l=g.querySelector('.dwl'),v=g.querySelector('.dwv');
    r.setAttribute('x',cx-33);r.setAttribute('y','109');r.setAttribute('width','66');r.setAttribute('height','22');r.setAttribute('rx','3');
    l.setAttribute('x',cx);l.setAttribute('y','105.5');v.setAttribute('x',cx);v.setAttribute('y','125.5')});
  // pilot lamp next to the hub, label to its right
  const lampG=svg.querySelector('.mlamp');
  if(lampG){const cs=lampG.querySelectorAll('circle');cs.forEach(c=>{c.setAttribute('cx','176');c.setAttribute('cy','143')});cs[0].setAttribute('r','5.6');cs[1].setAttribute('r','4');
    const t=lampG.querySelector('text');t.setAttribute('x','184');t.setAttribute('y','145.6');t.setAttribute('text-anchor','start')}
  // arrows drawn, not emoji
  const arr=d=>`<svg viewBox="0 0 24 24" width="20" height="20"><path d="${d}" fill="currentColor"/></svg>`;
  const kp=document.getElementById('kPrev'),kn=document.getElementById('kNext');
  if(kp)kp.innerHTML=arr('M16 4 L6 12 L16 20 Z');if(kn)kn.innerHTML=arr('M8 4 L18 12 L8 20 Z');
})();
/* keep the end labels (±10 / ±50) below the end of the scale, clear of ticks and windows */
(function(){const L=document.getElementById('labs');if(!L)return;
  const fix=()=>{const ts=[...L.querySelectorAll('text')];if(!ts.length)return;
    const xs=ts.map(t=>+t.getAttribute('x'));const mn=Math.min(...xs),mx=Math.max(...xs);
    ts.forEach(t=>{const x=+t.getAttribute('x');if(t.dataset.moved)return;
      if(x===mn){t.setAttribute('x','27');t.setAttribute('y','146');t.setAttribute('text-anchor','start');t.dataset.moved=1}
      else if(x===mx){t.setAttribute('x','273');t.setAttribute('y','146');t.setAttribute('text-anchor','end');t.dataset.moved=1}
      else{const s=x<150?-1:1,a=40.5*Math.PI/180;t.setAttribute('x',(150+s*Math.sin(a)*97).toFixed(1));t.setAttribute('y',(145-Math.cos(a)*97).toFixed(1));t.classList.add('mid');t.dataset.moved=1}})};
  new MutationObserver(fix).observe(L,{childList:true});fix()})();
/* scale arc ends where the scale ends (±81°), as on a real meter */
(function(){const a=document.querySelector('#meter .dial-arc');if(!a)return;
  const P=g=>[(150+Math.sin(g*Math.PI/180)*120).toFixed(2),(140-Math.cos(g*Math.PI/180)*120).toFixed(2)];
  const [x1,y1]=P(-81),[x2,y2]=P(81);a.setAttribute('d',`M${x1} ${y1} A120 120 0 0 1 ${x2} ${y2}`)})();
/* ---- Photoreal instrument (1.01 · 20261223.1630) ----
   The case, brass bezel, screws and enamel are a photograph (instrument.jpg). The scale, numbers,
   needle and lamp stay live on top. The photo's blank face is mapped onto the old face (9,7.5)-(291,150.5). */
(function(){
  const svg=document.querySelector('#meter svg');if(!svg||svg.dataset.photo)return;svg.dataset.photo='1';
  const VB=[-13.02,-17.64,325.3,193.5];
  svg.setAttribute('viewBox',VB.join(' '));
  svg.insertAdjacentHTML('afterbegin',`<image class="photo-case" href="instrument.jpg" x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" preserveAspectRatio="none"/>`);
  const face=svg.querySelector('.dial-face');
  if(face){const rs=face.querySelectorAll(':scope>rect');rs.forEach((r,i)=>{if(i===0||r.getAttribute('fill')==='url(#wGloss)')r.style.display='none'});
    face.querySelectorAll(':scope>g[clip-path]').forEach(g=>g.style.display='none');
    const fr=[...rs].find(r=>r.getAttribute('width')==='282');if(fr){fr.setAttribute('fill','none');fr.setAttribute('stroke','none')}}
  svg.querySelectorAll('circle[fill="url(#wScrew)"],circle[fill="url(#mScrew)"]').forEach(c=>{const g=c.closest('g');(g||c).style.display='none'});
  const gu=svg.querySelector('.guil');if(gu)gu.style.display='none';
  svg.style.setProperty('--vbw',VB[2]);
})();
/* bigger frequency windows for presbyopia (1.01 · 20261223.1650) */
(function(){const svg=document.querySelector('#meter svg');if(!svg)return;
  svg.querySelectorAll('.dwin').forEach((g,i)=>{const cx=i?196:104;const r=g.querySelector('rect'),l=g.querySelector('.dwl'),v=g.querySelector('.dwv');
    r.setAttribute('x',cx-38);r.setAttribute('y','106');r.setAttribute('width','76');r.setAttribute('height','26');
    l.setAttribute('x',cx);l.setAttribute('y','102.5');v.setAttribute('x',cx);v.setAttribute('y','126.2')})})();

/* ---- Strobe on/off in Setup (1.01 · 20261223.1655) ---- */
(function(){
  const K='stretch-strobe';let on=true;try{on=localStorage.getItem(K)!=='off'}catch(e){}
  const L={en:['Strobe bar','Show','Hide'],el:['Λωρίδα strobe','Εμφάνιση','Απόκρυψη'],ru:['Строб-полоса','Показать','Скрыть'],
   de:['Strobe-Leiste','Anzeigen','Ausblenden'],fr:['Barre stroboscopique','Afficher','Masquer'],it:['Barra strobo','Mostra','Nascondi'],
   es:['Barra estroboscópica','Mostrar','Ocultar'],pt:['Barra estroboscópica','Mostrar','Ocultar'],ja:['ストロボバー','表示','非表示'],zh:['频闪条','显示','隐藏'],ko:['스트로브 바','표시','숨기기']};
  const apply=()=>{document.body.classList.toggle('no-strobe',!on);
    document.querySelectorAll('#strobeSeg button').forEach(b=>b.classList.toggle('on',(b.dataset.s==='on')===on))};
  const build=()=>{const tb=document.getElementById('themeBox');if(!tb)return setTimeout(build,100);
    let box=document.getElementById('strobeBox');if(!box){box=document.createElement('div');box.id='strobeBox';tb.insertAdjacentElement('afterend',box)}
    const T=L[(document.documentElement.lang||'en').slice(0,2)]||L.en;
    box.innerHTML=`<p class="lab">${T[0]}</p><div class="seg" id="strobeSeg"><button data-s="on">${T[1]}</button><button data-s="off">${T[2]}</button></div>`;
    box.querySelectorAll('button').forEach(b=>b.onclick=()=>{on=b.dataset.s==='on';try{localStorage.setItem(K,on?'on':'off')}catch(e){}apply()});apply()};
  build();new MutationObserver(build).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
/* the needle passes behind the windows and the cents reading (1.02 · 20261223.1640) */
(function(){const n=document.getElementById('needleG'),w=document.querySelector('#meter .dwin');if(n&&w)w.parentNode.insertBefore(n,w)})();
