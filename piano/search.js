/* Piano 0→100 · keyword search across lessons (EL / EN). Accent- and case-insensitive.
   The lesson text comes from search-el.js / search-en.js, made by build.py from every ready lesson (all levels),
   loaded only when the reader first uses the search box. Note tokens {C} are resolved here, so results follow the naming setting. */
(function(){
const P=window.PIANO;if(!P)return;const EL=P.LANG==='el';
const T=EL?{none:'Δεν βρέθηκε μάθημα με αυτές τις λέξεις.',lesson:'Μάθημα',more:n=>`και ${n} ακόμη μαθήματα`}:{none:'No lesson contains these words.',lesson:'Lesson',more:n=>`and ${n} more lessons`};
const fold=s=>{let o='';for(const c of s){const b=c.normalize('NFD')[0].toLowerCase();o+=(b==='ς'?'σ':b)}return o};
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const terms=q=>fold(q).split(/[\s,.;:!?·«»"“”()]+/).filter(w=>w.length>1||/\d/.test(w));
let IDX=null,loading=null;
function loadIndex(){if(window.PIANO_INDEX)return Promise.resolve();if(loading)return loading;
 loading=new Promise(res=>{const s=document.createElement('script');s.src=(window.ASSET||'')+'search-'+P.LANG+'.js?b='+(window.BUILD||'');s.onload=s.onerror=()=>res();document.head.appendChild(s)});return loading}
function build(){const X=window.PIANO_INDEX||{};IDX=[];for(let n=1;n<=P.TOTAL;n++){const t=P.ltitle(n)+' · '+P.lgoal(n);const x=P.isReady(n)?P.nx(X[n]||''):'';IDX.push({n,t,x,ft:fold(t),fx:fold(x),ready:P.isReady(n)})}}
const count=(s,w)=>{let n=0,i=0;while((i=s.indexOf(w,i))>-1){n++;i+=w.length}return n};
function search(q){const ws=terms(q);if(!ws.length)return[];if(!IDX)build();const out=[];
 for(const L of IDX){let sc=0,ok=true;for(const w of ws){const a=count(L.ft,w),b=count(L.fx,w);if(!a&&!b){ok=false;break}sc+=a*20+b}
  if(ok){if(ws.length>1){const ph=ws.join(' ');sc+=count(L.ft,ph)*200+count(L.fx,ph)*30}if(L.ready)sc+=5;out.push({L,sc})}}
 return out.sort((a,b)=>b.sc-a.sc||a.L.n-b.L.n).map(r=>({...r,ws}))}
function mark(text,ftext,ws){const R=[];for(const w of ws){let i=0;while((i=ftext.indexOf(w,i))>-1){R.push([i,i+w.length]);i+=w.length}}
 R.sort((a,b)=>a[0]-b[0]);let o='',p=0;for(const [a,b] of R){if(a<p)continue;o+=esc(text.slice(p,a))+'<mark>'+esc(text.slice(a,b))+'</mark>';p=b}return o+esc(text.slice(p))}
function snip(L,ws){const src=L.fx.length?L:{x:L.t,fx:L.ft};const i=Math.min(...ws.map(w=>{const k=src.fx.indexOf(w);return k<0?1e9:k}));if(i>=1e9)return mark(L.t,L.ft,ws);
 let a=Math.max(0,i-60),b=Math.min(src.x.length,i+110);while(a>0&&src.x[a-1]!==' ')a--;while(b<src.x.length&&src.x[b]!==' ')b++;
 return (a>0?'…':'')+mark(src.x.slice(a,b),src.fx.slice(a,b),ws)+(b<src.x.length?'…':'')}
function init(){const inp=document.getElementById('srq'),box=document.getElementById('srr');if(!inp)return;let sel=-1,res=[],tm=0;
 const render=()=>{const q=inp.value.trim();if(!q){box.hidden=true;return}res=search(q);sel=-1;
  if(!res.length){box.innerHTML=`<p class="sr-none">${T.none}</p>`;box.hidden=false;return}
  const show=res.slice(0,8);box.innerHTML=show.map(r=>{const L=r.L;const href=L.ready?P.url(L.n)+'?q='+encodeURIComponent(q):'';
    const inner=`<span class="sr-n">${T.lesson} ${L.n}${L.ready?'':' · '+P.t(P.S.soon)}</span><span class="sr-t">${esc(P.ltitle(L.n))}</span><span class="sr-x">${snip(L,r.ws)}</span>`;
    return L.ready?`<a class="sr" href="${href}">${inner}</a>`:`<div class="sr" style="opacity:.6">${inner}</div>`}).join('')+(res.length>8?`<p class="sr-none">${T.more(res.length-8)}</p>`:'');box.hidden=false};
 const go=()=>loadIndex().then(()=>{if(!window.PIANO_INDEX_USED){window.PIANO_INDEX_USED=1;IDX=null}render()});
 inp.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(go,80)});inp.addEventListener('focus',()=>{loadIndex();if(inp.value.trim())go()});
 inp.addEventListener('keydown',e=>{const items=[...box.querySelectorAll('a.sr')];
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!items.length)return;e.preventDefault();sel=(sel+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;items.forEach((a,i)=>a.classList.toggle('on',i===sel));items[sel].scrollIntoView({block:'nearest'})}
  else if(e.key==='Enter'){const a=items[sel<0?0:sel];if(a){e.preventDefault();location.href=a.href}}
  else if(e.key==='Escape'){box.hidden=true;inp.blur()}});
 document.addEventListener('click',e=>{if(!e.target.closest('.srch'))box.hidden=true});
 document.addEventListener('keydown',e=>{if(e.key==='/'&&document.activeElement!==inp&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();inp.focus()}})}
window.PIANO_SEARCH={search,reset(){IDX=null}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
