/* Piano 0→100 glossary: hover/tap definitions for bold terms (EN + EL). Note names follow the note-name setting. */
(function(){
const D={
 octave:["The distance from one note to the next note of the same name, eight white keys up or down: from one {C} to the next {C}.","Η απόσταση από μια νότα ως την επόμενη με το ίδιο όνομα, οκτώ λευκά πλήκτρα πιο πάνω ή πιο κάτω: από ένα {C} ως το επόμενο {C}."],
 midc:["The {C} nearest the middle of the keyboard, usually under the maker’s name. In scientific pitch it is {C}4.","Το {C} που είναι πιο κοντά στη μέση του πληκτρολογίου, συνήθως κάτω από το όνομα της μάρκας. Στη διεθνή αρίθμηση είναι το {C}4."],
 fingering:["The numbers 1–5 written by the notes, telling you which finger to use. Thumb is 1, little finger 5, on both hands.","Οι αριθμοί 1–5 δίπλα στις νότες που σου λένε ποιο δάχτυλο να χρησιμοποιήσεις. Ο αντίχειρας είναι το 1 και ο μικρός το 5, και στα δύο χέρια."],
 beat:["The steady pulse of the music, like a heartbeat. You count it: 1, 2, 3, 4.","Ο σταθερός παλμός της μουσικής, σαν τον χτύπο της καρδιάς. Τον μετράμε: 1, 2, 3, 4."],
 quarter:["A filled note head with a stem. It lasts one beat in 4/4, 3/4 and 2/4.","Νότα με γεμάτο κεφάλι και ουρά. Κρατάει έναν χτύπο στα 4/4, 3/4 και 2/4."],
 bar:["A group of beats between two bar lines. The time signature says how many beats each bar has.","Μια ομάδα χτύπων ανάμεσα σε δύο διαστολές. Ο ρυθμικός δείκτης λέει πόσους χτύπους έχει κάθε μέτρο."],
 ts44:["Time signature: four beats in every bar, each beat a quarter note. Also called common time.","Ρυθμικός δείκτης: τέσσερις χτύποι σε κάθε μέτρο, και ο κάθε χτύπος είναι ένα τέταρτο."],
 staff:["The five lines and four spaces on which music is written. Higher on the staff means a higher note.","Οι πέντε γραμμές και τα τέσσερα διαστήματα όπου γράφεται η μουσική. Πιο ψηλά στο πεντάγραμμο σημαίνει πιο ψηλή νότα."],
 wrist:["At the piano it stays roughly level with the back of the hand: neither dropped nor raised, and always loose.","Στο πιάνο μένει περίπου στο ύψος της ράχης του χεριού: ούτε πεσμένος ούτε σηκωμένος, και πάντα χαλαρός."],
 natshape:["The gentle curve your fingers take when your arm hangs loosely. The shape to keep at the keyboard.","Η απαλή καμπύλη που παίρνουν τα δάχτυλα όταν το χέρι κρέμεται χαλαρά. Αυτό το σχήμα κρατάμε στο πιάνο."],
};
const KEYS={octave:['octave','οκτάβα'],midc:['middle {C}','μεσαίο {C}'],fingering:['fingering','δακτυλισμός'],beat:['beat','χτύπο','χτύπος'],
 quarter:['quarter note','τέταρτο'],bar:['bars','bar','μέτρα','μέτρο'],ts44:['4/4'],staff:['staff','πεντάγραμμο'],wrist:['wrist','καρπός'],natshape:['natural shape','φυσικό σχήμα']};
const norm=s=>s.toLowerCase().replace(/\s+/g,' ').trim().replace(/^(the|a|ο|η|το|οι|τα|τον|την|του|της|των) /,'').replace(/[:.,;!?]+$/,'').replace(/^[“"«]|[”"»]$/g,'').trim();
const L=(window.LANG==='el')?1:0;
let tip=null,cur=null,bound=false;
const hide=()=>{if(tip){tip.remove();tip=null}if(cur){cur.classList.remove('on');cur=null}};
const show=b=>{hide();cur=b;b.classList.add('on');tip=document.createElement('div');tip.className='gltip';tip.setAttribute('role','tooltip');
  const h1=document.createElement('b');h1.textContent=b.dataset.term;tip.appendChild(h1);tip.appendChild(document.createTextNode(b.dataset.tip));document.body.appendChild(tip);
  const r=b.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight,vw=document.documentElement.clientWidth;
  let x=r.left+r.width/2-w/2;x=Math.max(8,Math.min(x,vw-w-8));let y=r.top-h-10;if(y<8)y=r.bottom+10;
  tip.style.left=(x+scrollX)+'px';tip.style.top=(y+scrollY)+'px'};
function init(root){const nx=window.PIANO?window.PIANO.nx:(s=>s);const G={};
 /* terms defined by the lesson itself: lesson.terms = {id:{match:{el:[...],en:[...]}, def:{el,en}}} */
 const LT=(window.PIANO_LESSONS||{})[window.LESSON_N];if(LT&&LT.terms)for(const k in LT.terms){const x=LT.terms[k];if(!x.def||!x.match){console.error('[lesson '+window.LESSON_N+'] terms.'+k+' needs match and def');continue}D[k]=[x.def.en,x.def.el];KEYS[k]=[...(x.match.el||[]),...(x.match.en||[])]}
 for(const k in KEYS)for(const term of KEYS[k]){
   // match the term with either note-name system
   G[norm(nx(term))]=k;}
 root.querySelectorAll('b').forEach(b=>{if(b.closest('.plate,#quiz,.gltip,h1,h2,h3,.note>.nt,.goals>b'))return;
  if(b.children.length)return;const k=G[norm(b.textContent)];if(!k)return;
  b.classList.add('gl');b.tabIndex=0;b.dataset.tip=nx(D[k][L]);b.dataset.term=b.textContent.replace(/[:.]+$/,'');
  b.addEventListener('mouseenter',()=>show(b));b.addEventListener('mouseleave',hide);
  b.addEventListener('focus',()=>show(b));b.addEventListener('blur',hide);
  b.addEventListener('click',e=>{e.stopPropagation();if(cur===b)hide();else show(b)});});
 // book-style footnotes: number each term at its first use and list the definitions at the end of the lesson
 const fn=root.querySelector('#fnotes');if(fn){const seen=[];root.querySelectorAll('b.gl').forEach(b=>{const k=b.dataset.tip;if(seen.some(x=>x.tip===k))return;seen.push({tip:k,term:b.dataset.term});
   const sup=document.createElement('sup');sup.className='fn';sup.textContent=seen.length;b.after(sup)});
  if(seen.length){fn.hidden=false;fn.innerHTML='<h3>'+(L?'Σημειώσεις':'Notes')+'</h3><ol>'+seen.map(x=>'<li><b>'+x.term.replace(/</g,'&lt;')+'.</b> '+x.tip.replace(/</g,'&lt;')+'</li>').join('')+'</ol>'}}
 if(!bound){bound=true;document.addEventListener('click',hide);addEventListener('scroll',hide,{passive:true});document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()})}}
window.PIANO_GLOSSARY={init,terms:KEYS};
})();
