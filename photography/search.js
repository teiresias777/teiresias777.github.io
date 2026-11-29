/* Photography 0→100 — keyword search across lessons (EN / EL). Accent- and case-insensitive. */
(function(){
const EL=window.LANG==='el',ROOT=EL?'/photography/el/':'/photography/';
const T=EL?{none:'Δεν βρέθηκε μάθημα με αυτές τις λέξεις.',lesson:'Μάθημα',hits:n=>n===1?'1 αναφορά':n+' αναφορές',more:n=>`και ${n} ακόμη μαθήματα`}
 :{none:'No lesson contains these words.',lesson:'Lesson',hits:n=>n===1?'1 mention':n+' mentions',more:n=>`and ${n} more lessons`};
// same-length normaliser: one output char per input char, so positions map back to the original text
const fold=s=>{let o='';for(const c of s){const b=c.normalize('NFD')[0].toLowerCase();o+=(b==='ς'?'σ':b)}return o};
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const terms=q=>fold(q).split(/[\s,.;:!?·«»"“”()]+/).filter(w=>w.length>1||/\d/.test(w));
let IDX=null,loading=null;
const load=()=>loading||(loading=fetch(`/photography/search-${EL?'el':'en'}.json?b=${(document.querySelector('script[src*="search.js"]')?.src.split('b=')[1]||'')}`).then(r=>r.json()).then(d=>{IDX=d.map(L=>({...L,ft:fold(L.t),fx:fold(L.x)}));return IDX}));
const count=(s,w)=>{let n=0,i=0;while((i=s.indexOf(w,i))>-1){n++;i+=w.length}return n};
function search(q){const ws=terms(q);if(!ws.length||!IDX)return[];const out=[];
 for(const L of IDX){let sc=0,hits=0,ok=true;for(const w of ws){const a=count(L.ft,w),b=count(L.fx,w);if(!a&&!b){ok=false;break}sc+=a*20+b;hits+=a+b}
  if(ok){if(ws.length>1){const ph=ws.join(' ');sc+=count(L.ft,ph)*200+count(L.fx,ph)*30}out.push({L,sc,hits})}}
 return out.sort((a,b)=>b.sc-a.sc||a.L.n-b.L.n).map(r=>({...r,ws}))}
function mark(text,ftext,ws){ // highlight all terms in text (using folded copy for positions)
 const R=[];for(const w of ws){let i=0;while((i=ftext.indexOf(w,i))>-1){R.push([i,i+w.length]);i+=w.length}}
 R.sort((a,b)=>a[0]-b[0]);let o='',p=0;for(const [a,b] of R){if(a<p)continue;o+=esc(text.slice(p,a))+'<mark>'+esc(text.slice(a,b))+'</mark>';p=b}return o+esc(text.slice(p))}
function snip(L,ws){const pi=ws.length>1?L.fx.indexOf(ws.join(' ')):-1;const i=pi>-1?pi:Math.min(...ws.map(w=>{const k=L.fx.indexOf(w);return k<0?1e9:k}));if(i>=1e9)return'';
 let a=Math.max(0,i-60),b=Math.min(L.x.length,i+110);while(a>0&&L.x[a-1]!==' ')a--;while(b<L.x.length&&L.x[b]!==' ')b++;
 return (a>0?'…':'')+mark(L.x.slice(a,b),L.fx.slice(a,b),ws)+(b<L.x.length?'…':'')}
const url=(n,q)=>`${ROOT}lesson-${String(n).padStart(2,'0')}/?q=${encodeURIComponent(q)}`;
function init(){const inp=document.getElementById('srq'),box=document.getElementById('srr');if(!inp)return;let sel=-1,res=[],tm=0;
 const render=()=>{const q=inp.value.trim();if(!q){box.hidden=true;return}res=search(q);sel=-1;
  if(!res.length){box.innerHTML=`<p class="sr-none">${T.none}</p>`;box.hidden=false;return}
  const show=res.slice(0,8);box.innerHTML=show.map((r,i)=>`<a class="sr" href="${url(r.L.n,q)}" data-i="${i}"><span class="sr-n">${T.lesson} ${r.L.n} · ${T.hits(r.hits)}</span><span class="sr-t">${mark(r.L.t,r.L.ft,r.ws)}</span><span class="sr-x">${snip(r.L,r.ws)}</span></a>`).join('')+(res.length>8?`<p class="sr-none">${T.more(res.length-8)}</p>`:'');box.hidden=false};
 const go=()=>{clearTimeout(tm);tm=setTimeout(()=>IDX?render():load().then(render),120)};
 inp.addEventListener('focus',()=>load());inp.addEventListener('input',go);
 inp.addEventListener('keydown',e=>{const a=[...box.querySelectorAll('a.sr')];
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!a.length)return;e.preventDefault();sel=(sel+(e.key==='ArrowDown'?1:-1)+a.length)%a.length;a.forEach((x,i)=>x.classList.toggle('on',i===sel));a[sel].scrollIntoView({block:'nearest'})}
  else if(e.key==='Enter'){const t=a[sel>-1?sel:0];if(t){e.preventDefault();location.href=t.href}}
  else if(e.key==='Escape'){box.hidden=true;inp.blur()}});
 document.addEventListener('click',e=>{if(!e.target.closest('.srch'))box.hidden=true});
 inp.addEventListener('focus',()=>{if(inp.value.trim())go()});
 document.addEventListener('keydown',e=>{if(e.key==='/'&&!/input|textarea|select/i.test(document.activeElement.tagName)){e.preventDefault();inp.focus()}});
 // on a lesson opened from search: highlight the words and scroll to the first one
 const q=new URLSearchParams(location.search).get('q');if(q&&window.LESSON){inp.value=q;const ws=terms(q);if(!ws.length)return;
  const root=document.querySelector('#main .col');const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('.plate,#quiz,#pager,.crumb,script,style,mark')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  const nodes=[];while(walk.nextNode())nodes.push(walk.currentNode);let first=null;
  for(const t of nodes){const s=t.nodeValue,f=fold(s);if(!ws.some(w=>f.includes(w)))continue;const sp=document.createElement('span');sp.innerHTML=mark(s,f,ws);t.replaceWith(sp);if(!first)first=sp.querySelector('mark')}
  root.querySelectorAll('mark').forEach(m=>m.classList.add('hit'));
  if(first)setTimeout(()=>first.scrollIntoView({block:'center'}),300)}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
