/* Piano 0→100 · toolkit fixture: one working example of EVERY exercise kind.
   Not part of the course. test.py mounts it as a fake lesson (dist/lesson-kit/) to test the toolkit,
   and writers can copy any block from here (WRITERS.md § Exercise kinds). */
window.PIANO_LESSONS=window.PIANO_LESSONS||{};
Object.assign(window.PIANO_LESSONS,{
12:{
 range:['C2','C6'],
 ex:['seqL','scaleC','chordI','readG','rh78','rh98','earIv','earCh','dict','namesK','namesN','namesS','cmp','piece','inst','tune'],
 goals:{el:['Δοκιμή'],en:['Test']},lede:{el:'Δοκιμή εργαλείων.',en:'Toolkit test.'},
 body:H=>[
  H.sec({el:'Ακολουθία, αριστερό χέρι',en:'Sequence, left hand'}),
  H.ex('seq',{id:'seqL',title:{el:'Αριστερό χέρι',en:'Left hand'},hand:'L',seqs:[{notes:'C3 D3 E3 F3 G3',fingers:[5,4,3,2,1]},{notes:'G3 F3 E3',fingers:[1,2,3],hand:'L'}]}),
  H.ex('scale',{id:'scaleC',title:{el:'Κλίμακα Ντο',en:'C major scale'},root:'C4',type:'major',hand:'R',fingers:[1,2,3,1,2,3,4,5,4,3,2,1,3,2,1],bpm:80}),
  H.ex('chord',{id:'chordI',title:{el:'Ι–IV–V–I',en:'I–IV–V–I'},chords:[{notes:'C4 E4 G4',name:'C',fingers:[1,3,5]},{notes:'C4 F4 A4',name:'F',fingers:[1,4,5]},{notes:'B3 F4 G4',name:'G7'},'C4 E4 G4']}),
  H.ex('read',{id:'readG',title:{el:'Διάβασε',en:'Read'},abc:`M:4/4
   L:1/4
   K:C
   V:1 clef=treble
   !1!c !2!d e f|g4|]
   V:2 clef=bass
   C, E, G, E,|[C,G,]4|]`}),
  H.ex('rhythm',{id:'rh78',title:'7/8',meter:[7,8],groups:[3,2,2],bars:2,bpm:200}),
  H.ex('rhythm',{id:'rh98',title:'9/8',meter:[9,8],groups:[2,2,2,3],bars:1,pattern:[2,2,2,3],bpm:200}),
  H.ex('ear',{id:'earIv',title:'Intervals',mode:'interval',intervals:['M3','P5'],dir:'both',rounds:2}),
  H.ex('ear',{id:'earCh',title:'Major/minor',mode:'chord',chords:['maj','min'],rounds:2}),
  H.ex('ear',{id:'dict',title:'Dictation',mode:'dictation',pool:'C4 D4 E4 F4 G4',start:'C4',length:3,rounds:1,tempo:200}),
  H.ex('names',{id:'namesK',title:'key→name',mode:'key2name',range:['C4','B4'],rounds:3}),
  H.ex('names',{id:'namesN',title:'name→key',mode:'name2key',range:['C4','B4'],rounds:3}),
  H.ex('names',{id:'namesS',title:'staff→key',mode:'staff2key',clef:'bass',range:['C3','B3'],rounds:3}),
  H.ex('compare',{id:'cmp',title:'Listen & compare',phrases:['L:1/4\nK:C\nC D E2|'],show:true,tempo:240}),
  H.notation(`M:3/4
   L:1/8
   K:G
   V:1
   d2 BA GF|G6|]
   V:2 clef=bass
   G,,2 B,,2 D,2|G,,6|]`,{el:'Μεγάλο πεντάγραμμο',en:'Grand staff'}),
  H.ex('instruments',{id:'inst',title:{el:'Τρία όργανα',en:'Three instruments'},abc:'L:1/8\nQ:1/4=100\nK:C\nc d e c | e f g2|',rounds:2}),
  H.timeline([{y:{el:'π. 500 π.Χ.',en:'c. 500 BC'},t:{el:'Μονόχορδο',en:'Monochord'}},{y:'1700',t:'Cristofori'},{y:'1850',t:{el:'Σιδερένιο πλαίσιο',en:'Iron frame'}}],{el:'Χρονολόγιο',en:'Timeline'}),
  H.lineage([{id:'bee',name:'Ludwig van Beethoven',years:'1770–1827',d:{el:'Συνθέτης.',en:'Composer.'},u:'https://en.wikipedia.org/wiki/Ludwig_van_Beethoven'},{id:'cz',name:'Carl Czerny',from:['bee'],years:'1791–1857'},{id:'li',name:'Franz Liszt',from:['cz']},{id:'le',name:'Theodor Leschetizky',from:['cz']}],{el:'Δάσκαλοι',en:'Teachers'}),
  H.ex('tuning',{id:'tune',mode:'unison',note:'A3',title:{el:'Ταυτοφωνία',en:'Unison'}}),
  H.ex('tuning',{id:'tuneP5',mode:'interval',interval:'P5',note:'C4',title:{el:'Καθαρή και ίση 5η',en:'Pure and equal fifth'}}),
  H.ex('tuning',{id:'tuneOct',mode:'stretch',note:'C4',title:{el:'Τεντωμένη οκτάβα',en:'Stretched octave'}}),
  H.ex('piece',{id:'piece',title:'Piece',sub:'test',abc:`X:1
   M:2/4
   L:1/8
   Q:1/4=200
   K:C
   |: c2 e2 | g4 :|`,names:true})],
 culture:{el:'Μουσική παιδεία δοκιμή.',en:'Culture test.'},
 takeaways:{el:['α'],en:['a']},secrets:{el:['α'],en:['a']},practice:{el:['α'],en:['a']},
 quiz:{el:[['?',['α','β'],0,'.'],['?',['α','β'],0,'.'],['?',['α','β'],0,'.']],en:[['?',['a','b'],0,'.'],['?',['a','b'],0,'.'],['?',['a','b'],0,'.']]}},
});
