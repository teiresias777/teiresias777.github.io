/* Piano 0→100 · Level 3 · Δύο χέρια / Two hands · lessons 26–37 · © Lambros Kazan
   Writers: edit ONLY this file (and src/resources/level-3.js). Guide: WRITERS.md.
   Each lesson is a key at the start of a line:  26:{ ... },
   Note names as tokens {C} {D} … {C#} {Db}. Exercises: H.ex(kind, def). */
window.PIANO_LESSONS=window.PIANO_LESSONS||{};
Object.assign(window.PIANO_LESSONS,{

26:{
 ex:['relay','stairs','frere','echo2'],
 goals:{el:['Να περνάς μια μελωδία από το ένα χέρι στο άλλο χωρίς να ακούγεται κενό','Να ετοιμάζεις το χέρι που έρχεται πριν έρθει η σειρά του','Να διαβάζεις στο μεγάλο πεντάγραμμο ποιο χέρι παίζει και ποιο σωπαίνει','Να παίζεις «ερώτηση και απάντηση» ανάμεσα στα δύο χέρια'],
        en:['Pass a melody from one hand to the other without an audible gap','Get the next hand ready before its turn comes','Read on the grand staff which hand plays and which one rests','Play “question and answer” between the two hands']},
 lede:{el:'Ως τώρα κάθε χέρι έπαιζε μόνο του. Σήμερα τα δύο χέρια γίνονται ομάδα: η μελωδία ξεκινά στο ένα, συνεχίζει στο άλλο, και όποιος ακούει δεν πρέπει να καταλάβει πού έγινε η αλλαγή.',
       en:'Until now each hand has played on its own. Today the two hands become a team: the melody starts in one, carries on in the other, and whoever is listening should not be able to tell where the change happened.'},
 body:H=>[
  H.sec({el:'Μία μελωδία, δύο χέρια',en:'One melody, two hands'}),
  H.p({el:'Ένα χέρι έχει πέντε δάχτυλα και, στη θέση του {C}, φτάνει πέντε λευκά πλήκτρα. Πολλές μελωδίες όμως απλώνονται πιο πέρα. Η απλούστερη λύση είναι να τις <b>μοιραστούν τα δύο χέρια</b>: το ένα παίζει ένα κομμάτι, και μόλις τελειώσει, το άλλο συνεχίζει.',
       en:'A hand has five fingers and, in {C} position, it reaches five white keys. Many melodies spread further than that. The simplest answer is for the two hands to <b>share the melody</b>: one plays a stretch of it and, as soon as it finishes, the other carries on.'}),
  H.p({el:'Φαντάσου μια σκυταλοδρομία. Ο πρώτος δρομέας δεν σταματά για να δώσει τη σκυτάλη· ο δεύτερος έχει ήδη ξεκινήσει να τρέχει δίπλα του. Έτσι και στο πιάνο: το χέρι που έρχεται είναι <b>έτοιμο πάνω στα πλήκτρα του</b> πριν έρθει η σειρά του.',
       en:'Think of a relay race. The first runner does not stop to hand over the baton; the second is already running alongside. The piano works the same way: the hand that comes next is <b>ready on its keys</b> before its turn arrives.'}),
  H.fig(H.kb({from:48,to:67,W:26,names:[48,60],marks:{48:{label:5},50:{label:4},52:{label:3},53:{label:2},55:{label:1},60:{label:1},62:{label:2},64:{label:3},65:{label:4},67:{label:5}},aria:'both hands in C position'}),{el:'Και τα δύο χέρια στη θέση του {C}: το αριστερό από το {C}3 ως το {G}3, το δεξί από το μεσαίο {C} ως το {G}4.',en:'Both hands in {C} position: the left from {C}3 to {G}3, the right from middle {C} to {G}4.'}),
  H.ex('seq',{id:'relay',title:{el:'Η σκυτάλη',en:'The relay'},seqs:[
    {notes:'C4 D4 E4 F4 G4',fingers:[1,2,3,4,5],hand:'R',label:{el:'Δεξί, ανεβαίνει',en:'Right hand, up'}},
    {notes:'G3 F3 E3 D3 C3',fingers:[1,2,3,4,5],hand:'L',label:{el:'Αριστερό, κατεβαίνει',en:'Left hand, down'}},
    {notes:'C3 D3 E3 F3 G3',fingers:[5,4,3,2,1],hand:'L',label:{el:'Αριστερό, ανεβαίνει',en:'Left hand, up'}},
    {notes:'G4 F4 E4 D4 C4',fingers:[5,4,3,2,1],hand:'R',label:{el:'Δεξί, κατεβαίνει',en:'Right hand, down'}}],
   text:{el:'Βάλε και τα δύο χέρια στη θέση του {C} και άφησέ τα εκεί όλη την ώρα. Κάθε γραμμή είναι για ένα χέρι· το άλλο περιμένει ακίνητο πάνω στα πλήκτρα του.',en:'Put both hands in {C} position and leave them there the whole time. Each line is for one hand; the other waits, still, on its keys.'}}),
  H.sec({el:'Δίνω τη σκυτάλη',en:'Passing the baton'}),
  H.p({el:'Όταν παίζουν και τα δύο χέρια, η μουσική γράφεται στο <b>μεγάλο πεντάγραμμο</b>: το πάνω πεντάγραμμο, με το κλειδί του Σολ, είναι για το δεξί χέρι· το κάτω, με το κλειδί του Φα, για το αριστερό. Όσο το ένα χέρι παίζει, στο πεντάγραμμο του άλλου βλέπεις <b>παύσεις</b>.',
       en:'When both hands play, music is written on the <b>grand staff</b>: the upper staff, with the treble clef, is for the right hand; the lower one, with the bass clef, is for the left. While one hand plays, you see <b>rests</b> in the other hand’s staff.'}),
  H.notation(`M:4/4
   L:1/4
   K:C
   V:1 clef=treble
   !1!C D E F | G2 z2 | z4 | !1!C4 |]
   V:2 clef=bass
   z4 | z2 !1!G, F, | E, D, C,2 | z4 |]`,{el:'Η μελωδία ξεκινά στο δεξί, «κατεβαίνει» στο αριστερό και τελειώνει ξανά στο δεξί. Οι παύσεις δείχνουν ποιο χέρι σωπαίνει.',en:'The melody starts in the right hand, “walks down” into the left and ends in the right again. The rests show which hand is silent.'}),
  H.p({el:'Το μυστικό είναι η <b>προετοιμασία</b>. Πριν από την αλλαγή, κοίτα μπροστά στην παρτιτούρα: πού πηγαίνει η μελωδία; Όσο το πρώτο χέρι παίζει την τελευταία του νότα, το δεύτερο ακουμπά ήδη στο πρώτο του πλήκτρο. Η αλλαγή γίνεται χωρίς βιασύνη, γιατί όλα έχουν ετοιμαστεί από πριν.',
       en:'The secret is <b>preparation</b>. Before the change, look ahead in the score: where is the melody going? While the first hand plays its last note, the second is already resting on its first key. The change happens without a rush, because everything was prepared in advance.'}),
  H.p({el:'Άκου την «ένωση». Η τελευταία νότα του ενός χεριού και η πρώτη του άλλου πρέπει να ακουμπούν όπως δύο νότες του ίδιου χεριού: χωρίς τρύπα, χωρίς δυνατότερο χτύπημα στην αρχή της καινούργιας ομάδας.',
       en:'Listen to the join. The last note of one hand and the first note of the other should meet like two notes of the same hand: no hole, and no bump at the start of the new group.'}),
  H.ex('read',{id:'stairs',title:{el:'Η μεγάλη σκάλα',en:'The long staircase'},abc:`M:4/4
   L:1/4
   K:C
   V:1 clef=treble
   z4 | z2 !1!C D | E F !5!G2 | G F E D | !1!C2 z2 | z4 |]
   V:2 clef=bass
   !5!C, D, E, F, | !1!G,2 z2 | z4 | z4 | z2 !1!G, F, | E, D, !5!C,2 |]`,
   text:{el:'Η σκάλα ξεκινά χαμηλά με το αριστερό, ανεβαίνει στο δεξί και κατεβαίνει πάλι στο αριστερό. Πάτα «Παίξε εσύ»: η εφαρμογή περιμένει κάθε νότα. Πρόσεξε να μη μείνει κενό στις αλλαγές.',en:'The staircase starts low in the left hand, climbs into the right and comes back down into the left. Press “You play”: the app waits for each note. Make sure there is no gap at the changes.'}}),
  H.note({el:'Το χέρι που σωπαίνει',en:'The silent hand'},{el:'Παύση στο ένα πεντάγραμμο δεν σημαίνει ότι σταματά η μουσική. Σημαίνει ότι εκείνο το χέρι <b>ακούει</b>. Κράτα το χαλαρό, με τα δάχτυλα ακουμπισμένα στα πλήκτρα, και μέτρα μαζί με το χέρι που παίζει.',en:'A rest in one staff does not mean the music stops. It means that hand is <b>listening</b>. Keep it relaxed, fingers resting on the keys, and count along with the hand that is playing.'}),
  H.sec({el:'Ερώτηση και απάντηση',en:'Question and answer'}),
  H.p({el:'Τα δύο χέρια μπορούν και να συζητούν. Το δεξί λέει μια μικρή φράση· το αριστερό την επαναλαμβάνει μια οκτάβα πιο χαμηλά, σαν ηχώ ή σαν μια πιο βαθιά φωνή που απαντά. Αυτό το παιχνίδι το βρίσκεις σε πολλά κομμάτια, από παιδικά τραγούδια ως τις σονάτες των μεγάλων συνθετών.',
       en:'The two hands can also hold a conversation. The right hand says a short phrase; the left repeats it an octave lower, like an echo, or like a deeper voice answering. You will find this game in many pieces, from children’s songs to the sonatas of the great composers.'}),
  H.ex('piece',{id:'frere',title:'Frère Jacques',sub:{el:'γαλλικό παραδοσιακό · διασκευή για αρχάριους',en:'French traditional · arranged for beginners'},
   abc:`X:1
   M:4/4
   L:1/4
   Q:1/4=88
   K:C
   V:1 clef=treble
   |: !1!C D E C | z4 | !3!E F !5!G2 | z4 :|
   V:2 clef=bass
   |: z4 | !5!C, D, E, C, | z4 | !3!E, F, !1!G,2 :|`,
   text:{el:'Το δεξί τραγουδά κάθε φράση και το αριστερό την επαναλαμβάνει μια οκτάβα πιο χαμηλά. Δοκίμασε πρώτα με το «Μόνο δεξί» και «Μόνο αριστερό», μετά και τα δύο. Τα χέρια δεν παίζουν ποτέ ταυτόχρονα.',en:'The right hand sings each phrase and the left repeats it an octave lower. Try “Right hand” and “Left hand” first, then both. The hands never play at the same time.'}}),
  H.ex('compare',{id:'echo2',title:{el:'Άκου και παίξε: η σκάλα με τα πηδήματα',en:'Listen and play: the skipping staircase'},phrases:['L:1/4\nK:C\nC, E, G, C E G2|','L:1/4\nK:C\nG E C G, E, C,2|','L:1/4\nK:C\nC, D, E, C D E2|'],show:true,tempo:84,
   text:{el:'Άκου τη φράση και μετά παίξε την ίδια. Οι χαμηλές νότες (κάτω από το μεσαίο {C}) είναι για το αριστερό χέρι, οι ψηλές για το δεξί.',en:'Listen to the phrase, then play the same. The low notes (below middle {C}) are for the left hand, the high ones for the right.'}})],
 culture:{el:'Τα χέρια δεν μοιράζονται πάντα ήσυχα τη μελωδία· μερικές φορές το ένα πηδά πάνω από το άλλο. Ο Ιταλός Ντομένικο Σκαρλάτι (1685–1757) έγραψε 555 σονάτες για πληκτροφόρο, τις περισσότερες για τη μαθήτριά του, την πριγκίπισσα και αργότερα βασίλισσα της Ισπανίας Μαρία Βάρβαρα. Στις 3 Φεβρουαρίου 1739 κυκλοφόρησε στο Λονδίνο μια συλλογή του με τριάντα σονάτες, τα <i>Essercizi per gravicembalo</i> («Ασκήσεις για τσέμπαλο»). Η μεγάλη τους καινοτομία ήταν τα αρπέζ, οι επαναλαμβανόμενες νότες και τα <b>σταυρωτά χέρια</b>· στον πρόλογο ο Σκαρλάτι σημειώνει με «D» το δεξί χέρι και με «M» το αριστερό, για να ξέρει ο εκτελεστής ποιο χέρι παίζει κάθε νότα.',
          en:'The hands do not always share the melody quietly; sometimes one leaps over the other. The Italian Domenico Scarlatti (1685–1757) wrote 555 keyboard sonatas, most of them for his pupil Maria Barbara, princess and later queen of Spain. On 3 February 1739 a collection of thirty of his sonatas, the <i>Essercizi per gravicembalo</i> (“Exercises for harpsichord”), was published in London. Their great novelty was arpeggios, repeated notes and <b>crossed hands</b>; in the preface Scarlatti marks the right hand “D” and the left “M”, so the player knows which hand takes each note.'},
 terms:{l26_grand:{match:{el:['μεγάλο πεντάγραμμο','μεγάλου πενταγράμμου'],en:['grand staff']},def:{el:'Δύο πεντάγραμμα ενωμένα με μια αγκύλη: το πάνω (κλειδί του Σολ) συνήθως για το δεξί χέρι, το κάτω (κλειδί του Φα) για το αριστερό.',en:'Two staves joined by a brace: the upper one (treble clef) usually for the right hand, the lower one (bass clef) for the left.'}},
   l26_cross:{match:{el:['σταυρωτά χέρια'],en:['crossed hands']},def:{el:'Το ένα χέρι περνά πάνω από το άλλο για να παίξει νότες στην «περιοχή» του άλλου.',en:'One hand passes over the other to play notes in the other hand’s territory.'}}},
 takeaways:{el:['Τα δύο χέρια μπορούν να μοιραστούν μία μελωδία, σαν σκυταλοδρομία.','Το χέρι που έρχεται είναι έτοιμο στα πλήκτρα του πριν έρθει η σειρά του.','Στο μεγάλο πεντάγραμμο, το πάνω είναι για το δεξί και το κάτω για το αριστερό· οι παύσεις δείχνουν ποιο χέρι σωπαίνει.','Η ένωση πρέπει να μην ακούγεται: ούτε κενό ούτε δυνατότερο χτύπημα.'],
            en:['The two hands can share one melody, like a relay race.','The next hand is ready on its keys before its turn comes.','On the grand staff the upper staff is for the right hand and the lower for the left; rests show which hand is silent.','The join should be inaudible: no gap and no bump.']},
 secrets:{el:['<b>Κοίτα μια νότα μπροστά.</b> Τα μάτια σου πρέπει να είναι πάντα λίγο πιο μπροστά από τα δάχτυλα. Όταν το δεξί παίζει την τελευταία του νότα, τα μάτια έχουν ήδη βρει την πρώτη του αριστερού.','<b>Τραγούδησε τη μελωδία.</b> Αν μπορείς να την τραγουδήσεις χωρίς διακοπή, τα χέρια ξέρουν τι να κάνουν. Η μελωδία είναι μία, όσα χέρια κι αν τη μοιράζονται.','<b>Το χέρι που περιμένει δεν ξεκουράζεται στα γόνατα.</b> Μένει πάνω στα πλήκτρα, χαλαρό και έτοιμο. Αλλιώς κάθε αλλαγή χρειάζεται ένα ταξίδι.'],
          en:['<b>Look one note ahead.</b> Your eyes should always be a little ahead of your fingers. When the right hand plays its last note, your eyes have already found the left hand’s first.','<b>Sing the melody.</b> If you can sing it without a break, your hands know what to do. There is only one melody, however many hands share it.','<b>The waiting hand does not rest in your lap.</b> It stays on the keys, relaxed and ready. Otherwise every change needs a journey.']},
 practice:{el:['Βάλε τα δύο χέρια στη θέση του {C}. Παίξε {C}–{G} με το αριστερό και αμέσως {C}–{G} με το δεξί, σαν μία σκάλα δέκα σκαλιών. Πέντε φορές.','Κάνε το ίδιο ανάποδα: από το {G}4 με το δεξί προς τα κάτω, και συνέχισε με το αριστερό από το {G}3 ως το {C}3.','Παίξε τη «Μεγάλη σκάλα» με μετρονόμο στα 60, μετρώντας φωναχτά. Πρόσεξε τις αλλαγές: ακούγεται κενό;','Παίξε το <i>Frère Jacques</i> τραγουδώντας τη μελωδία. Μετά άλλαξε ρόλους: ξεκινά το αριστερό και απαντά το δεξί μια οκτάβα πιο ψηλά.'],
           en:['Put both hands in {C} position. Play {C}–{G} with the left hand and straight away {C}–{G} with the right, like one staircase of ten steps. Five times.','Do the same backwards: from {G}4 down with the right hand, then carry on with the left from {G}3 to {C}3.','Play “The long staircase” with a metronome at 60, counting aloud. Listen to the changes: can you hear a gap?','Play <i>Frère Jacques</i> while singing the tune. Then swap roles: the left hand starts and the right answers an octave higher.']},
 quiz:{el:[['Στο μεγάλο πεντάγραμμο, ποιο χέρι παίζει συνήθως τις νότες του κάτω πενταγράμμου;',['Το αριστερό','Το δεξί','Και τα δύο εναλλάξ'],0,'Το κάτω πεντάγραμμο, με το κλειδί του Φα, είναι για το αριστερό χέρι· το πάνω, με το κλειδί του Σολ, για το δεξί.'],
   ['Πότε ετοιμάζεται το χέρι που θα συνεχίσει τη μελωδία;',['Όταν τελειώσει τελείως το άλλο χέρι','Όσο το άλλο χέρι παίζει ακόμα τις τελευταίες του νότες','Μόνο όταν το δείχνει η παρτιτούρα με αριθμό'],1,'Όπως στη σκυταλοδρομία, ο επόμενος «τρέχει» ήδη: το χέρι ακουμπά στο πρώτο του πλήκτρο πριν έρθει η σειρά του, για να μη μείνει κενό.'],
   ['Τι σημαίνει μια παύση στο πεντάγραμμο του αριστερού χεριού, ενώ το δεξί παίζει;',['Ότι σταματά η μουσική','Ότι το αριστερό χέρι σωπαίνει και μετράει','Ότι το αριστερό πρέπει να σηκωθεί από τα πλήκτρα'],1,'Η μουσική συνεχίζει στο δεξί. Το αριστερό σωπαίνει, μένει χαλαρό πάνω στα πλήκτρα και μετράει, έτοιμο για τη σειρά του.']],
  en:[['On the grand staff, which hand usually plays the notes of the lower staff?',['The left hand','The right hand','Both, taking turns'],0,'The lower staff, with the bass clef, is for the left hand; the upper one, with the treble clef, is for the right.'],
   ['When does the hand that continues the melody get ready?',['When the other hand has completely finished','While the other hand is still playing its last notes','Only when the score shows a number'],1,'As in a relay race, the next runner is already moving: the hand rests on its first key before its turn, so that no gap is left.'],
   ['What does a rest in the left hand’s staff mean while the right hand plays?',['The music stops','The left hand is silent and counts','The left hand must leave the keys'],1,'The music carries on in the right hand. The left is silent, stays relaxed on the keys and counts, ready for its turn.']]},
 teacher:[
  {el:'Και τα δύο χέρια μένουν όλο το μάθημα στη θέση του {C} ({C}3–{G}3 και {C}4–{G}4): η «σκάλα» έχει ένα «πλατύσκαλο» {G}3→{C}4. Η προετοιμασία του επόμενου χεριού είναι ο πραγματικός στόχος.',en:'Both hands stay in {C} position for the whole lesson ({C}3–{G}3 and {C}4–{G}4): the “staircase” has a landing from {G}3 to {C}4. Preparing the next hand is the real aim.'},
  {el:'Το <i>Frère Jacques</i>: γαλλικό παραδοσιακό, με την παλαιότερη γνωστή μορφή της μελωδίας σε χειρόγραφο του 1775–1785 (Bibliothèque nationale)· ελεύθερο. Η εκδοχή εδώ κρατά μόνο τις δύο πρώτες φράσεις (όλες μέσα στη θέση του {C}), με το αριστερό ως ηχώ μία οκτάβα κάτω.',en:'<i>Frère Jacques</i>: French traditional; the oldest known form of the tune is in a manuscript dated 1775–1785 (Bibliothèque nationale): public domain. This version keeps only the first two phrases (all inside {C} position), with the left hand echoing an octave lower.'},
  {el:'Η άσκηση «Άκου και παίξε» δεν ελέγχει ποιο χέρι χρησιμοποιείται· στο κείμενο ζητάμε χαμηλές νότες με το αριστερό. Ίσως αξίζει μελλοντικά έλεγχος χεριού μέσω της περιοχής.',en:'The “Listen and play” exercise cannot check which hand is used; the text asks for low notes in the left hand. A hand check by register could be a future engine feature.'}]},

27:{
 ex:['hold1','drone','lightly'],
 goals:{el:['Να κρατάς μια νότα με το αριστερό όσο το δεξί παίζει μελωδία','Να μετράς τους χτύπους μιας κρατημένης νότας ως το τέλος','Να ακούς πώς η κρατημένη νότα «χρωματίζει» τη μελωδία','Να γνωρίσεις το ισοκράτημα, έναν από τους αρχαιότερους τρόπους συνοδείας'],
        en:['Hold a note in the left hand while the right plays a melody','Count the beats of a held note right to the end','Hear how a held note colours the melody','Meet the drone, one of the oldest ways of accompanying a tune']},
 lede:{el:'Το πρώτο βήμα για να παίξουν τα χέρια μαζί είναι το πιο ήσυχο: το ένα χέρι πατά μια νότα και την κρατά, ενώ το άλλο τραγουδά από πάνω. Ένα χέρι ακίνητο, ένα χέρι σε κίνηση.',
       en:'The first step towards playing hands together is the quietest one: one hand presses a note and holds it, while the other sings above. One hand still, one hand moving.'},
 body:H=>[
  H.sec({el:'Ένα χέρι ακίνητο, ένα σε κίνηση',en:'One hand still, one hand moving'}),
  H.p({el:'Στο προηγούμενο μάθημα τα χέρια έπαιζαν εναλλάξ. Τώρα θα παίξουν για πρώτη φορά <b>την ίδια στιγμή</b>, με τον πιο απλό τρόπο: το αριστερό πατά μία νότα στην αρχή του μέτρου και την κρατά, και το δεξί παίζει τη μελωδία από πάνω.',
       en:'In the last lesson the hands took turns. Now, for the first time, they will play <b>at the same moment</b>, in the simplest possible way: the left hand presses one note at the start of the bar and holds it, while the right hand plays the melody above.'}),
  H.p({el:'Το δύσκολο εδώ δεν είναι οι νότες· είναι να μην «κολλήσουν» τα χέρια μεταξύ τους. Όταν το δεξί δάχτυλο πατά, το αριστερό δεν πρέπει να πατήσει μαζί του, ούτε να σηκωθεί. Το αριστερό χέρι μένει <b>βαρύ και ήσυχο</b>, σαν να ακουμπά σε ένα τραπέζι.',
       en:'The hard part here is not the notes; it is keeping the hands from copying each other. When a right-hand finger presses, the left must not press with it, nor let go. The left hand stays <b>heavy and calm</b>, as if resting on a table.'}),
  H.notation(`M:4/4
   L:1/4
   K:C
   V:1 clef=treble
   !1!C D E F | G4 | G F E D | C4 |]
   V:2 clef=bass
   !5!C,4 | C,4 | !1!G,4 | !5!C,4 |]`,{el:'Η μελωδία κινείται σε τέταρτα· το αριστερό κρατά ολόκληρα, ένα σε κάθε μέτρο.',en:'The melody moves in quarter notes; the left hand holds whole notes, one per bar.'}),
  H.p({el:'Κοίτα την παρτιτούρα κάθετα: η πρώτη νότα του δεξιού και η ολόκληρη του αριστερού είναι γραμμένες <b>η μία ακριβώς κάτω από την άλλη</b>. Ό,τι στέκεται στην ίδια κάθετη γραμμή παίζεται μαζί. Στους επόμενους τρεις χτύπους παίζει μόνο το δεξί, ενώ το αριστερό συνεχίζει να ηχεί.',
       en:'Read the score vertically: the right hand’s first note and the left hand’s whole note are written <b>exactly above one another</b>. Whatever stands on the same vertical line is played together. On the next three beats only the right hand plays, while the left keeps sounding.'}),
  H.ex('read',{id:'hold1',title:{el:'Κράτα και τραγούδα',en:'Hold and sing'},abc:`M:4/4
   L:1/4
   K:C
   V:1 clef=treble
   !1!C D E F | !5!G4 | G F E D | !1!C4 | E D C D | E E E2 | D D E D | C4 |]
   V:2 clef=bass
   !5!C,4 | C,4 | !1!G,4 | !5!C,4 | C,4 | C,4 | !1!G,4 | !5!C,4 |]`,
   text:{el:'Το αριστερό παίζει στην αρχή κάθε μέτρου και κρατά ως το τέλος του. Μέτρα φωναχτά «1-2-3-4» και άφησε το αριστερό πλήκτρο μόνο όταν έρχεται το επόμενο «1».',en:'The left hand plays at the start of each bar and holds to its end. Count aloud “1-2-3-4” and release the left key only as the next “1” arrives.'}}),
  H.sec({el:'Το ισοκράτημα',en:'The drone'}),
  H.p({el:'Μια νότα που ηχεί κάτω από τη μελωδία για πολλή ώρα λέγεται <b>ισοκράτημα</b>. Είναι από τους αρχαιότερους τρόπους να συνοδεύεις ένα τραγούδι. Οι περισσότερες γκάιντες του κόσμου έχουν ως τρεις αυλούς που ηχούν συνεχώς, η λύρα με τροχό (hurdy-gurdy) έχει χορδές που ηχούν συνεχώς, και στην ινδική κλασική μουσική ένα έγχορδο, η τανπούρα, κρατά το ισοκράτημα κάτω από τη φωνή.',
       en:'A note that sounds under the melody for a long time is called a <b>drone</b>. It is one of the oldest ways to accompany a song. Most bagpipes in the world have up to three drone pipes that sound without stopping, the hurdy-gurdy has strings that sound continuously, and in Indian classical music a stringed instrument, the tanpura, holds the drone under the voice.'}),
  H.p({el:'Στο πιάνο μπορείς να φτιάξεις ισοκράτημα με δύο νότες: το {C} και το {G} μαζί, με τα δάχτυλα 5 και 1 του αριστερού. Αυτό το «άδειο», ανοιχτό άκουσμα ταιριάζει κάτω από σχεδόν κάθε μελωδία της θέσης του {C}.',
       en:'On the piano you can make a drone with two notes: {C} and {G} together, with left-hand fingers 5 and 1. This open, “empty” sound fits under almost any melody in {C} position.'}),
  H.fig(H.kb({from:48,to:67,W:26,names:[48,55,60],marks:{48:{label:5,fill:'#16161a'},55:{label:1,fill:'#16161a'},60:{label:1},62:{label:2},64:{label:3},65:{label:4},67:{label:5}},aria:'drone C and G under the right hand'}),{el:'Μαύροι κύκλοι: το ισοκράτημα {C}–{G} του αριστερού. Κόκκινοι: το δεξί, ελεύθερο να τραγουδήσει.',en:'Black circles: the left hand’s {C}–{G} drone. Red: the right hand, free to sing.'}),
  H.ex('read',{id:'drone',title:{el:'Μελωδία πάνω σε ισοκράτημα',en:'Melody over a drone'},abc:`M:3/4
   L:1/4
   K:C
   V:1 clef=treble
   !3!E D C | D E F | !5!G3 | F E D | E D C | D2 E | C3 |]
   V:2 clef=bass
   [!5!C,!1!G,]3 | [C,G,]3 | [C,G,]3 | [C,G,]3 | [C,G,]3 | [C,G,]3 | [C,G,]3 |]`,
   text:{el:'Το αριστερό πατά {C} και {G} μαζί σε κάθε μέτρο των τριών χτύπων. Άκουσε πώς η ίδια χαμηλή συγχορδία κάνει τη μελωδία να ακούγεται πιο πλούσια.',en:'The left hand presses {C} and {G} together in every three-beat bar. Hear how the same low sound makes the melody feel richer.'}}),
  H.sec({el:'Ένα τραγούδι με δύο κρατημένες νότες',en:'A song with two held notes'}),
  H.p({el:'Ένα ισοκράτημα δεν χρειάζεται να μένει πάντα στην ίδια νότα. Στο παρακάτω γερμανικό παιδικό τραγούδι το αριστερό κρατά κυρίως το {C}, αλλά σε μερικά μέτρα αλλάζει στο {G}, όταν η μελωδία «ζητά» άλλο στήριγμα. Άκου πρώτα και πρόσεξε πότε έρχεται η αλλαγή.',
       en:'A drone need not always stay on the same note. In the German children’s song below, the left hand mostly holds {C}, but in some bars it moves to {G}, when the melody asks for different support. Listen first and notice when the change comes.'}),
  H.ex('piece',{id:'lightly',title:{el:'Hänschen klein (Lightly Row)',en:'Hänschen klein (Lightly Row)'},sub:{el:'γερμανικό παιδικό τραγούδι, 19ος αι. · διασκευή για αρχάριους',en:'German children’s song, 19th c. · arranged for beginners'},
   abc:`X:1
   M:4/4
   L:1/4
   Q:1/4=96
   K:C
   V:1 clef=treble
   !5!G !3!E E2 | !4!F !2!D D2 | !1!C D E F | G G G2 | G E E2 | F D D2 | C E G G | C4 ||
   D D D D | D E F2 | E E E E | E F G2 | G E E2 | F D D2 | C E G G | C4 |]
   V:2 clef=bass
   !5!C,4 | !1!G,4 | !5!C,4 | C,4 | C,4 | !1!G,4 | !5!C,4 | C,4 ||
   !1!G,4 | G,4 | !5!C,4 | C,4 | C,4 | !1!G,4 | !5!C,4 | C,4 |]`,
   text:{el:'Δεξί στη θέση του {C}· το αριστερό παίζει μόνο ολόκληρα, {C} με το 5 και {G} με το 1. Ξεκίνα με το «Αργά» και ανέβασε τον ρυθμό μόνο όταν το αριστερό αλλάζει χωρίς να σταματά η μελωδία.',en:'Right hand in {C} position; the left plays only whole notes, {C} with finger 5 and {G} with finger 1. Start slowly and speed up only when the left hand changes without stopping the melody.'}})],
 culture:{el:'Το ισοκράτημα είναι πολύ παλιό: η συστηματική του χρήση γεννήθηκε στην οργανική μουσική της αρχαίας Νοτιοδυτικής Ασίας. Στην ευρωπαϊκή μουσική έχει έναν «ξάδερφο», το <b>οργανικό σημείο</b> (pedal point): μια μπάσα νότα που κρατιέται, ενώ από πάνω αλλάζουν οι συγχορδίες. Πήρε το αγγλικό του όνομα από τα πεντάλ του εκκλησιαστικού οργάνου, όπου ο οργανίστας μπορεί να κρατήσει μια βαθιά νότα με το πόδι όση ώρα θέλει. Η διαφορά είναι θέμα διάρκειας: ένα οργανικό σημείο είναι ένα σύντομο ισοκράτημα, και ένα ισοκράτημα ένα μακρύ οργανικό σημείο.',
          en:'The drone is very old: its systematic use began in the instrumental music of ancient Southwest Asia. In European music it has a cousin, the <b>pedal point</b>: a bass note that is held while the chords above it change. It takes its name from the organ pedals, where the organist can hold a deep note with the foot for as long as needed. The difference is one of length: a pedal point is a short drone, and a drone a long pedal point.'},
 terms:{l27_drone:{match:{el:['ισοκράτημα'],en:['drone']},def:{el:'Μια νότα (ή δύο) που ηχεί συνεχώς κάτω από τη μελωδία, όπως στις γκάιντες.',en:'A note (or two) sounding continuously under a melody, as on bagpipes.'}},
   l27_pedal:{match:{el:['οργανικό σημείο'],en:['pedal point']},def:{el:'Μπάσα νότα που κρατιέται ενώ οι συγχορδίες από πάνω αλλάζουν.',en:'A bass note held while the chords above it change.'}}},
 takeaways:{el:['Ό,τι είναι γραμμένο στην ίδια κάθετη γραμμή παίζεται μαζί.','Η κρατημένη νότα μένει πατημένη ως το τέλος της αξίας της· τη μετράς όπως κάθε άλλη.','Το χέρι που κρατά μένει βαρύ και ήσυχο· δεν πατά ξανά όταν πατά το άλλο.','Μία ή δύο νότες που ηχούν συνεχώς κάτω από τη μελωδία λέγονται ισοκράτημα.'],
            en:['Whatever is written on the same vertical line is played together.','A held note stays down for its full value; you count it like any other.','The holding hand stays heavy and calm; it does not press again when the other hand presses.','One or two notes sounding continuously under a melody are called a drone.']},
 secrets:{el:['<b>Πρώτα το αριστερό μόνο του.</b> Παίξε μόνο τις κρατημένες νότες, μετρώντας δυνατά. Όταν το αριστερό ξέρει πότε αλλάζει χωρίς να το σκέφτεσαι, πρόσθεσε το δεξί.','<b>Άκου το μπάσο να σβήνει.</b> Στο πιάνο κάθε νότα αδυνατίζει σιγά σιγά. Κράτα το πλήκτρο ως το τέλος και άκου το «ουρά» του ήχου· η μελωδία ακουμπά πάνω της.','<b>Η μελωδία πάνω, το ισοκράτημα κάτω.</b> Το δεξί τραγουδά λίγο πιο δυνατά, το αριστερό πιο απαλά. Η ισορροπία ανάμεσα στα δύο χέρια είναι από τα πρώτα μυστικά του ωραίου ήχου.'],
          en:['<b>Left hand alone first.</b> Play only the held notes, counting aloud. When the left hand knows when to change without your thinking about it, add the right.','<b>Listen to the bass fade.</b> On the piano every note slowly dies away. Hold the key to the end and listen to the tail of the sound; the melody rests on it.','<b>Melody on top, drone below.</b> The right hand sings a little louder, the left plays softer. Balance between the hands is one of the first secrets of a beautiful sound.']},
 practice:{el:['Πάτα {C}3 με το 5 του αριστερού και κράτα το, μετρώντας ως το 4. Παίξε από πάνω {C}–{D}–{E}–{F} με το δεξί. Το αριστερό δεν πρέπει να κουνηθεί.','Κάνε το ίδιο με το ισοκράτημα {C}+{G} και αυτοσχεδίασε ελεύθερα με τις πέντε νότες του δεξιού. Κάθε συνδυασμός ακούγεται καλά.','Παίξε το «Hänschen klein» μόνο με το αριστερό, λέγοντας «{C}» ή «{G}» σε κάθε μέτρο. Μετά πρόσθεσε το δεξί, αργά.','Ηχογράφησε τον εαυτό σου με το κινητό: ακούγεται το αριστερό να ηχεί ως το τέλος του μέτρου;'],
           en:['Press {C}3 with left-hand finger 5 and hold it, counting to 4. Above it play {C}–{D}–{E}–{F} with the right hand. The left hand must not move.','Do the same with the {C}+{G} drone and improvise freely with the right hand’s five notes. Every combination sounds good.','Play “Hänschen klein” with the left hand only, saying “{C}” or “{G}” in each bar. Then add the right hand, slowly.','Record yourself on your phone: does the left hand keep sounding to the end of the bar?']},
 quiz:{el:[['Δύο νότες είναι γραμμένες στην ίδια κάθετη γραμμή, μία σε κάθε πεντάγραμμο. Τι κάνεις;',['Παίζεις πρώτα την πάνω','Τις παίζεις μαζί','Παίζεις πρώτα την κάτω'],1,'Ό,τι στέκεται στην ίδια κάθετη γραμμή του μεγάλου πενταγράμμου ηχεί την ίδια στιγμή.'],
   ['Το αριστερό έχει ένα ολόκληρο στο 4/4 και το δεξί τέσσερα τέταρτα. Πόσες φορές πατά το αριστερό;',['Μία','Δύο','Τέσσερις'],0,'Το ολόκληρο πατιέται μία φορά, στον πρώτο χτύπο, και κρατιέται και τους τέσσερις χτύπους, ενώ το δεξί παίζει τα τέσσερα τέταρτα.'],
   ['Ποιο όργανο ΔΕΝ είναι γνωστό για το ισοκράτημα;',['Η γκάιντα','Η τανπούρα','Η τρομπέτα'],2,'Η γκάιντα έχει αυλούς για ισοκράτημα και η τανπούρα το κρατά στην ινδική μουσική. Η τρομπέτα παίζει μία μελωδία και δεν έχει τέτοιο μηχανισμό.']],
  en:[['Two notes are written on the same vertical line, one in each staff. What do you do?',['Play the upper one first','Play them together','Play the lower one first'],1,'Whatever stands on the same vertical line of the grand staff sounds at the same moment.'],
   ['The left hand has a whole note in 4/4 and the right hand four quarter notes. How many times does the left hand press?',['Once','Twice','Four times'],0,'The whole note is pressed once, on beat 1, and held for all four beats while the right hand plays its four quarter notes.'],
   ['Which instrument is NOT known for a drone?',['The bagpipe','The tanpura','The trumpet'],2,'The bagpipe has drone pipes and the tanpura holds the drone in Indian music. The trumpet plays a single line and has no such mechanism.']]},
 teacher:[
  {el:'Πρώτη φορά «μαζί»: μόνο ολόκληρα και παρεστιγμένα μισά στο αριστερό, πάντα στον πρώτο χτύπο, ώστε η εφαρμογή να ζητά ταυτόχρονο πάτημα μόνο εκεί.',en:'First time “together”: only whole notes and dotted halves in the left hand, always on beat 1, so the app asks for simultaneous presses only there.'},
  {el:'«Hänschen klein»: γερμανικό παιδικό τραγούδι της περιόδου Biedermeier (1815–1848)· οι στίχοι του Franz Wiedemann (1821–1882) δεν χρησιμοποιούνται. Η μελωδία είναι ελεύθερη. Γνωστό στα αγγλικά ως «Lightly Row». Το αριστερό είναι δική μας απλή διασκευή ({C}3/{G}3). Έλεγξε το δεύτερο μέρος (μέτρα 9–12).',en:'“Hänschen klein”: German children’s song from the Biedermeier period (1815–1848); Franz Wiedemann’s (1821–1882) words are not used. The tune is public domain. Known in English as “Lightly Row”. The left hand is our own simple arrangement ({C}3/{G}3). Please check the second part (bars 9–12).'},
  {el:'Στα ελληνικά χρησιμοποιώ «ισοκράτημα» για το drone (γενικός όρος) και «οργανικό σημείο» για το pedal point.',en:'In Greek I use «ισοκράτημα» for drone (general term) and «οργανικό σημείο» for pedal point.'}]},

28:{
 ex:['tog1','tog2','mary'],
 goals:{el:['Να παίζεις δύο διαφορετικές γραμμές ταυτόχρονα, αργά και σταθερά','Να διαβάζεις την παρτιτούρα κάθετα και να βρίσκεις ποιες νότες πέφτουν μαζί','Να μελετάς με τη σειρά: κάθε χέρι χωριστά, μετά μαζί και αργά','Να γνωρίσεις τις Inventions του Μπαχ, τα πιο διάσημα «μαθήματα» για δύο χέρια'],
        en:['Play two different lines at once, slowly and steadily','Read the score vertically and find which notes fall together','Practise in order: each hand alone, then together and slowly','Meet Bach’s Inventions, the most famous “lessons” for two hands']},
 lede:{el:'Ως τώρα το ένα χέρι κρατούσε και το άλλο κινούνταν. Σήμερα κινούνται και τα δύο: δύο γραμμές, δύο ρυθμοί, ένα μυαλό. Το μυστικό δεν είναι η ταχύτητα αλλά η υπομονή.',
       en:'So far one hand held while the other moved. Today both move: two lines, two rhythms, one mind. The secret is not speed but patience.'},
 body:H=>[
  H.sec({el:'Δύο γραμμές, ένα μυαλό',en:'Two lines, one mind'}),
  H.p({el:'Όταν παίζουν και τα δύο χέρια, ο εγκέφαλος δεν παρακολουθεί δύο ξεχωριστές ιστορίες. Παρακολουθεί <b>μία σειρά από στιγμές</b>: σε κάθε στιγμή κάποια πλήκτρα πατιούνται, άλλα κρατιούνται, άλλα αφήνονται. Αν σκεφτείς έτσι, τα δύο χέρια γίνονται ένα σχέδιο.',
       en:'When both hands play, the brain does not follow two separate stories. It follows <b>one series of moments</b>: at each moment some keys are pressed, some are held and some are released. Think like that, and the two hands become one pattern.'}),
  H.p({el:'Γι’ αυτό διαβάζουμε την παρτιτούρα <b>κάθετα</b>. Βάλε νοερά έναν χάρακα όρθιο πάνω στο μεγάλο πεντάγραμμο και σύρε τον από αριστερά προς τα δεξιά. Ό,τι ακουμπά ο χάρακας την ίδια στιγμή παίζεται μαζί.',
       en:'That is why we read the score <b>vertically</b>. Imagine a ruler standing upright on the grand staff and slide it from left to right. Whatever the ruler touches at the same moment is played together.'}),
  H.notation(`M:4/4
   L:1/4
   K:C
   V:1 clef=treble
   !1!C D E F | G2 E2 | F E D E | C4 |]
   V:2 clef=bass
   !5!C,2 !3!E,2 | C,2 E,2 | !4!D,2 !1!G,2 | !5!C,4 |]`,{el:'Στα χτύπους 1 και 3 πατούν και τα δύο χέρια· στους χτύπους 2 και 4 μόνο το δεξί.',en:'On beats 1 and 3 both hands press; on beats 2 and 4 only the right hand.'}),
  H.ex('read',{id:'tog1',title:{el:'Τέταρτα πάνω σε μισά',en:'Quarters over halves'},abc:`M:4/4
   L:1/4
   K:C
   V:1 clef=treble
   !1!C D E F | G2 E2 | F E D E | C4 |]
   V:2 clef=bass
   !5!C,2 !3!E,2 | C,2 E,2 | !4!D,2 !1!G,2 | !5!C,4 |]`,
   text:{el:'Παίξε πρώτα «Μόνο δεξί», μετά «Μόνο αριστερό», και στο τέλος «Και τα δύο». Η εφαρμογή περιμένει να πατήσεις μαζί τις νότες που ξεκινούν μαζί.',en:'Play “Right hand” first, then “Left hand”, and finally “Both hands”. The app waits for you to press together the notes that start together.'}}),
  H.sec({el:'Η σειρά της μελέτης',en:'The order of practice'}),
  H.p({el:'Οι πιανίστες όλου του κόσμου μελετούν ένα καινούργιο κομμάτι για δύο χέρια με την ίδια σειρά. Δεν είναι κόλπο για αρχάριους· το κάνουν και οι μεγάλοι σολίστ.',
       en:'Pianists all over the world learn a new two-hand piece in the same order. It is not a beginner’s trick; great soloists do it too.'}),
  H.ol([{el:'<b>Κάθε χέρι χωριστά</b>, ώσπου να το παίζεις χωρίς να σκέφτεσαι τις νότες ή τα δάχτυλα.',en:'<b>Each hand alone</b>, until you can play it without thinking about the notes or fingers.'},
   {el:'<b>Μαζί, πολύ αργά</b>: στη μισή ταχύτητα, ή και πιο αργά. Τόσο αργά ώστε να μην κάνεις λάθος.',en:'<b>Together, very slowly</b>: at half speed or slower. Slow enough not to make mistakes.'},
   {el:'<b>Μικρά κομμάτια</b>: ένα μέτρο, μετά δύο. Ένωσε τα κομμάτια όταν το καθένα βγαίνει καθαρό.',en:'<b>Small sections</b>: one bar, then two. Join the sections when each one is clean.'},
   {el:'<b>Σιγά σιγά πιο γρήγορα</b>, με τον μετρονόμο, λίγους χτύπους τη φορά.',en:'<b>Gradually faster</b>, with the metronome, a few clicks at a time.'}]),
  H.p({el:'Τώρα ας αλλάξουμε ρόλους: το αριστερό κινείται σε τέταρτα και το δεξί κρατά μισά. Πολλοί βρίσκουν αυτό πιο δύσκολο, γιατί το αριστερό χέρι είναι λιγότερο συνηθισμένο να «τρέχει». Γι’ αυτό ακριβώς αξίζει.',
       en:'Now let us swap roles: the left hand moves in quarter notes and the right holds halves. Many people find this harder, because the left hand is less used to running. That is exactly why it is worth it.'}),
  H.ex('read',{id:'tog2',title:{el:'Το αριστερό τρέχει',en:'The left hand runs'},abc:`M:4/4
   L:1/4
   K:C
   V:1 clef=treble
   !5!G2 !3!E2 | !4!F2 !2!D2 | !3!E2 !2!D2 | !1!C4 |]
   V:2 clef=bass
   !5!C, !3!E, !1!G, E, | !4!D, !2!F, !1!G, F, | !5!C, !3!E, !4!D, !1!G, | !5!C,4 |]`,
   text:{el:'Το αριστερό παίζει τέσσερις νότες σε κάθε μέτρο, το δεξί δύο. Μέτρα φωναχτά «1-2-3-4»: το δεξί πατά στο 1 και στο 3.',en:'The left hand plays four notes in each bar, the right hand two. Count aloud “1-2-3-4”: the right hand presses on 1 and 3.'}}),
  H.sec({el:'Το πρώτο σου τραγούδι με δύο χέρια',en:'Your first song with two hands'}),
  H.p({el:'Το «Mary Had a Little Lamb» είναι αμερικανικό παιδικό τραγούδι· οι στίχοι του τυπώθηκαν το 1830. Εδώ η μελωδία είναι στο δεξί, και το αριστερό παίζει μισά, δύο σε κάθε μέτρο. Ακολούθησε τη σειρά της μελέτης: χωριστά, μετά μαζί και αργά.',
       en:'“Mary Had a Little Lamb” is an American children’s song; its words were printed in 1830. Here the melody is in the right hand and the left plays half notes, two in each bar. Follow the order of practice: separately, then together and slowly.'}),
  H.ex('piece',{id:'mary',title:'Mary Had a Little Lamb',sub:{el:'αμερικανικό παιδικό τραγούδι, 19ος αι. · διασκευή για αρχάριους',en:'American children’s song, 19th c. · arranged for beginners'},
   abc:`X:1
   M:4/4
   L:1/4
   Q:1/4=88
   K:C
   V:1 clef=treble
   !3!E D C D | E E E2 | D D D2 | E !5!G G2 | !3!E D C D | E E E E | D D E D | !1!C4 |]
   V:2 clef=bass
   !5!C,2 !3!E,2 | !1!G,2 !3!E,2 | !1!G,2 !2!F,2 | !3!E,2 !5!C,2 | C,2 E,2 | G,2 E,2 | G,2 F,2 | !5!C,4 |]`,
   text:{el:'Ξεκίνα με το ρυθμιστικό του τέμπο χαμηλά. Όταν βγαίνει καθαρό με τα δύο χέρια, ανέβασέ το λίγο κάθε μέρα.',en:'Start with the tempo slider low. When it is clean with both hands, raise it a little each day.'}}),
  H.note({el:'Η πρώτη ηχογράφηση του Έντισον',en:'Edison’s first recording'},{el:'Το 1877 ο Τόμας Έντισον δοκίμασε τη νέα του εφεύρεση, τον φωνογράφο, απαγγέλλοντας το «Mary Had a Little Lamb». Ήταν ο πρώτος ήχος που ηχογράφησε ποτέ ο φωνογράφος του.',en:'In 1877 Thomas Edison tested his new invention, the phonograph, by reciting “Mary Had a Little Lamb”. It was the first sound his phonograph ever recorded.'})],
 culture:{el:['Τον 18ο αιώνα, για να μάθει στα παιδιά του να παίζουν με δύο ανεξάρτητα χέρια, ο Γιόχαν Σεμπάστιαν Μπαχ έγραψε μικρά κομμάτια στο τετράδιο του μεγαλύτερου γιου του, του Βίλχελμ Φρίντεμαν. Το 1723 τα αντέγραψε καθαρά σε μια συλλογή: 15 <i>Inventions</i> για δύο φωνές και 15 <i>Sinfonias</i> για τρεις, σε οκτώ ματζόρε και επτά μινόρε τονικότητες.','Η σελίδα τίτλου ξεκινά έτσι: «Ειλικρινής οδηγία, με την οποία οι φίλοι του πληκτροφόρου, και ιδίως όσοι επιθυμούν να μάθουν, μαθαίνουν με σαφή τρόπο…». Τριακόσια χρόνια μετά, οι <i>Inventions</i> μελετώνται ακόμη σε κάθε ωδείο του κόσμου. Θα τις συναντήσεις στο Επίπεδο 7.'],
          en:['In the 18th century, to teach his children to play with two independent hands, Johann Sebastian Bach wrote short pieces in the notebook of his eldest son, Wilhelm Friedemann. In 1723 he made a fair copy of them as a collection: 15 <i>Inventions</i> in two voices and 15 <i>Sinfonias</i> in three, in eight major and seven minor keys.','The title page begins: “Forthright instruction, wherewith lovers of the clavier, especially those desirous of learning, are shown in a clear way…”. Three hundred years later the <i>Inventions</i> are still studied in every conservatoire in the world. You will meet them in Level 7.']},
 takeaways:{el:['Διάβαζε κάθετα: ό,τι στέκεται στην ίδια κάθετη γραμμή παίζεται μαζί.','Σειρά μελέτης: κάθε χέρι χωριστά, μετά μαζί και πολύ αργά, σε μικρά κομμάτια.','Το αργό και σωστό χτίζει την ταχύτητα· το γρήγορο και λάθος χτίζει λάθη.','Δούλεψε και τους δύο ρόλους: το αριστερό χρειάζεται εξίσου να «τρέχει».'],
            en:['Read vertically: whatever stands on the same vertical line is played together.','Order of practice: each hand alone, then together and very slowly, in small sections.','Slow and right builds speed; fast and wrong builds mistakes.','Practise both roles: the left hand needs to run too.']},
 secrets:{el:['<b>Μέτρα φωναχτά, πάντα.</b> Όταν παίζουν δύο χέρια, η φωνή σου είναι ο μαέστρος. Αν σταματήσει η φωνή, σταματούν και τα χέρια.','<b>Τα λάθη έχουν διεύθυνση.</b> Συνήθως το ένα χέρι «αντιγράφει» το άλλο: πατά μαζί του ή αφήνει μαζί του. Βρες ποιο χέρι παρασύρεται και μελέτησε το σημείο αργά.','<b>Σταμάτα πριν κουραστείς.</b> Δέκα λεπτά συγκεντρωμένης μελέτης με τα δύο χέρια αξίζουν περισσότερο από μία ώρα αφηρημένης.'],
          en:['<b>Always count aloud.</b> When two hands play, your voice is the conductor. If the voice stops, the hands stop.','<b>Mistakes have a direction.</b> Usually one hand copies the other: it presses with it or lets go with it. Find which hand gets pulled along and practise that spot slowly.','<b>Stop before you get tired.</b> Ten minutes of focused hands-together practice are worth more than an hour of absent-minded playing.']},
 practice:{el:['Παίξε το «Τέταρτα πάνω σε μισά» με κάθε χέρι χωριστά, τρεις φορές.','Μετά μαζί, με μετρονόμο στα 50, μετρώντας φωναχτά. Ανέβασε στα 60 μόνο όταν βγαίνει δύο φορές στη σειρά χωρίς λάθος.','Μάθε το «Mary Had a Little Lamb» δύο μέτρα τη φορά: μέτρα 1–2, μετά 3–4, και ένωσέ τα.','Παίξε το «Το αριστερό τρέχει» και πρόσεξε: το δεξί μένει πατημένο για δύο χτύπους ενώ κινείται το αριστερό;'],
           en:['Play “Quarters over halves” with each hand alone, three times.','Then together, with a metronome at 50, counting aloud. Go up to 60 only when it is clean twice in a row.','Learn “Mary Had a Little Lamb” two bars at a time: bars 1–2, then 3–4, then join them.','Play “The left hand runs” and check: does the right hand stay down for two beats while the left moves?']},
 quiz:{el:[['Ποια είναι η σωστή σειρά για να μάθεις ένα κομμάτι με δύο χέρια;',['Μαζί από την αρχή, στο κανονικό τέμπο','Κάθε χέρι χωριστά, μετά μαζί και αργά','Μόνο το δεξί, το αριστερό θα έρθει μόνο του'],1,'Κάθε χέρι μαθαίνει πρώτα τον δρόμο του. Όταν ενωθούν, η αργή ταχύτητα αφήνει χρόνο στο μυαλό να συντονίσει τις δύο γραμμές.'],
   ['Το δεξί παίζει τέσσερα τέταρτα και το αριστερό δύο μισά στο ίδιο μέτρο. Σε ποιους χτύπους πατούν μαζί;',['Στο 1 και στο 3','Στο 2 και στο 4','Σε όλους'],0,'Το κάθε μισό κρατά δύο χτύπους, άρα το αριστερό πατά στο 1 και στο 3, μαζί με το πρώτο και το τρίτο τέταρτο του δεξιού.'],
   ['Για ποιον έγραψε αρχικά ο Μπαχ τα κομμάτια που έγιναν οι <i>Inventions</i>;',['Για τον βασιλιά της Πρωσίας','Για τον μεγαλύτερο γιο του, Βίλχελμ Φρίντεμαν','Για τους μαθητές ενός ωδείου στο Παρίσι'],1,'Γράφτηκαν πρώτα στο τετράδιο του Βίλχελμ Φρίντεμαν Μπαχ· το 1723 ο Μπαχ τα αντέγραψε καθαρά ως συλλογή.']],
  en:[['What is the right order for learning a two-hand piece?',['Together from the start, at full tempo','Each hand alone, then together and slowly','Only the right hand; the left will follow by itself'],1,'Each hand first learns its own path. When they are joined, a slow tempo gives the mind time to coordinate the two lines.'],
   ['The right hand plays four quarter notes and the left two half notes in the same bar. On which beats do they press together?',['On 1 and 3','On 2 and 4','On every beat'],0,'Each half note lasts two beats, so the left hand presses on 1 and 3, together with the right hand’s first and third quarter notes.'],
   ['For whom did Bach first write the pieces that became the <i>Inventions</i>?',['For the King of Prussia','For his eldest son, Wilhelm Friedemann','For the students of a Paris conservatoire'],1,'They were first written in Wilhelm Friedemann Bach’s notebook; in 1723 Bach made a fair copy of them as a collection.']]},
 teacher:[
  {el:'Τρία βήματα ανεξαρτησίας: δεξί τέταρτα/αριστερό μισά, μετά ανάποδα, μετά τραγούδι. Όλα στη θέση του {C} και για τα δύο χέρια.',en:'Three steps of independence: right quarters over left halves, then the reverse, then a song. Everything in {C} position for both hands.'},
  {el:'«Mary Had a Little Lamb»: στίχοι της Sarah Josepha Hale (1830)· η μελωδία που τραγουδιέται σήμερα είναι παραδοσιακή (όχι η εκδοχή του Lowell Mason)· ελεύθερη. Το αριστερό είναι δική μας απλή αρμονία σε μισά.',en:'“Mary Had a Little Lamb”: words by Sarah Josepha Hale (1830); the tune sung today is traditional (not Lowell Mason’s setting): public domain. The left hand is our own simple harmony in half notes.'},
  {el:'Η μετάφραση της σελίδας τίτλου του Μπαχ είναι η αγγλική της Wikipedia («Forthright instruction…»)· η ελληνική είναι δική μας απόδοση από αυτήν.',en:'The translation of Bach’s title page is Wikipedia’s English one (“Forthright instruction…”); the Greek is our rendering of it.'}]},

29:{
 ex:['par','con','mirror'],
 goals:{el:['Να ξεχωρίζεις παράλληλη, αντίθετη και πλάγια κίνηση στο χαρτί και στο αυτί','Να καταλάβεις γιατί τα ίδια δάχτυλα στα δύο χέρια φέρνουν αντίθετη κίνηση','Να παίζεις και τις δύο κινήσεις χωρίς να μπερδεύονται τα χέρια','Να γνωρίσεις το βιβλίο από το οποίο έμαθαν αντίστιξη ο Χάιντν, ο Μότσαρτ και ο Μπετόβεν'],
        en:['Tell parallel, contrary and oblique motion apart on paper and by ear','Understand why the same fingers in both hands give contrary motion','Play both kinds of motion without your hands getting confused','Meet the book from which Haydn, Mozart and Beethoven learnt counterpoint']},
 lede:{el:'Δύο χέρια μπορούν να περπατούν δίπλα δίπλα, σαν φίλοι, ή να απομακρύνονται και να ξανασμίγουν, σαν σε καθρέφτη. Και τα δύο είναι ωραία· το παράξενο είναι ποιο από τα δύο φαίνεται πιο εύκολο στα δάχτυλα.',
       en:'Two hands can walk side by side, like friends, or move apart and come back together, as in a mirror. Both are beautiful; the surprise is which one feels easier to the fingers.'},
 body:H=>[
  H.sec({el:'Τρεις τρόποι να κινηθούν δύο φωνές',en:'Three ways for two voices to move'}),
  H.ul([{el:'<b>Παράλληλη κίνηση</b>: τα δύο χέρια πηγαίνουν προς την ίδια κατεύθυνση, κρατώντας την ίδια απόσταση. Για παράδειγμα, και τα δύο ανεβαίνουν {C}–{D}–{E}, το ένα μια οκτάβα κάτω από το άλλο.',en:'<b>Parallel motion</b>: both hands go the same way, keeping the same distance. For example, both climb {C}–{D}–{E}, one an octave below the other.'},
   {el:'<b>Αντίθετη κίνηση</b>: τα χέρια πηγαίνουν προς αντίθετες κατευθύνσεις· το ένα ανεβαίνει, το άλλο κατεβαίνει.',en:'<b>Contrary motion</b>: the hands go in opposite directions; one climbs while the other descends.'},
   {el:'<b>Πλάγια κίνηση</b>: το ένα χέρι μένει στην ίδια νότα και το άλλο κινείται. Την έπαιξες ήδη στο μάθημα 27, πάνω στο ισοκράτημα.',en:'<b>Oblique motion</b>: one hand stays on the same note while the other moves. You already played it in lesson 27, over the drone.'}]),
  H.notation(`M:4/4
   L:1/4
   K:C
   V:1 clef=treble
   C D E F | C D E F | C D E F |]
   V:2 clef=bass
   C, D, E, F, | G, F, E, D, | C,4 |]`,{el:'Από αριστερά: παράλληλη, αντίθετη και πλάγια κίνηση.',en:'From left to right: parallel, contrary and oblique motion.'}),
  H.sec({el:'Το παράδοξο των δακτύλων',en:'The finger paradox'}),
  H.p({el:'Στη θέση του {C}, ο αντίχειρας του δεξιού είναι στο μεσαίο {C} και ο αντίχειρας του αριστερού στο {G}3. Οι δύο αντίχειρες κοιτάζονται, στη μέση. Γι’ αυτό, όταν τα χέρια κάνουν <b>παράλληλη κίνηση</b>, τα δάχτυλα έχουν <b>αντίθετους αριθμούς</b>: το δεξί παίζει 1-2-3, το αριστερό 5-4-3.',
       en:'In {C} position, the right thumb is on middle {C} and the left thumb on {G}3. The two thumbs face each other, in the middle. That is why, when the hands move in <b>parallel motion</b>, the fingers have <b>opposite numbers</b>: the right plays 1-2-3, the left 5-4-3.'}),
  H.p({el:'Και το αντίστροφο: όταν παίζεις <b>τα ίδια δάχτυλα</b> και με τα δύο χέρια, 1-2-3-4-5, τα χέρια κάνουν <b>αντίθετη κίνηση</b>, σαν να κοιτάζεσαι σε καθρέφτη. Γι’ αυτό η αντίθετη κίνηση συχνά φαίνεται πιο εύκολη στα δάχτυλα, αν και ακούγεται πιο περίπλοκη.',
       en:'And the other way round: when you play <b>the same fingers</b> in both hands, 1-2-3-4-5, the hands move in <b>contrary motion</b>, like a reflection in a mirror. That is why contrary motion often feels easier to the fingers, even though it sounds more complex.'}),
  H.fig(H.kb({from:48,to:67,W:26,names:[48,55,60,67],marks:{48:{label:5},50:{label:4},52:{label:3},53:{label:2},55:{label:1},60:{label:1},62:{label:2},64:{label:3},65:{label:4},67:{label:5}},arrow:[H.t({el:'← αριστερό: 1→5',en:'← left hand: 1→5'}),H.t({el:'δεξί: 1→5 →',en:'right hand: 1→5 →'})],aria:'mirror fingering'}),{el:'Ο καθρέφτης: οι αντίχειρες στη μέση. Τα ίδια δάχτυλα, 1 ως 5, απομακρύνουν τα χέρια το ένα από το άλλο.',en:'The mirror: thumbs in the middle. The same fingers, 1 to 5, take the hands away from each other.'}),
  H.ex('read',{id:'par',title:{el:'Παράλληλη κίνηση',en:'Parallel motion'},abc:`M:4/4
   L:1/4
   K:C
   V:1 clef=treble
   !1!C !2!D !3!E !4!F | !5!G F E D | !1!C4 |]
   V:2 clef=bass
   !5!C, !4!D, !3!E, !2!F, | !1!G, F, E, D, | !5!C,4 |]`,
   text:{el:'Ίδιες νότες, μια οκτάβα απόσταση, αντίθετοι αριθμοί δακτύλων. Λέγε φωναχτά τα ονόματα των νοτών· είναι ίδια και στα δύο χέρια.',en:'The same notes an octave apart, opposite finger numbers. Say the note names aloud; they are the same in both hands.'}}),
  H.ex('read',{id:'con',title:{el:'Αντίθετη κίνηση',en:'Contrary motion'},abc:`M:4/4
   L:1/4
   K:C
   V:1 clef=treble
   !1!C !2!D !3!E !4!F | !5!G F E D | !1!C4 |]
   V:2 clef=bass
   !1!G, !2!F, !3!E, !4!D, | !5!C, D, E, F, | !1!G,4 |]`,
   text:{el:'Τώρα λέγε φωναχτά τους αριθμούς των δακτύλων: είναι ίδιοι και στα δύο χέρια, 1-2-3-4-5 και πίσω.',en:'Now say the finger numbers aloud: they are the same in both hands, 1-2-3-4-5 and back.'}}),
  H.sec({el:'Ο χορός του καθρέφτη',en:'The mirror dance'}),
  H.p({el:'Στο παρακάτω κομματάκι, το πρώτο μισό είναι σε αντίθετη κίνηση (τα ίδια δάχτυλα σε κάθε χέρι) και το δεύτερο σε παράλληλη (οι ίδιες νότες σε κάθε χέρι). Πρόσεξε τη στιγμή της αλλαγής, στο μέτρο 5: εκεί αλλάζει και ο τρόπος που σκέφτεσαι.',
       en:'In the little piece below, the first half is in contrary motion (the same fingers in each hand) and the second half in parallel motion (the same notes in each hand). Watch the moment of change, in bar 5: that is where your way of thinking changes too.'}),
  H.ex('piece',{id:'mirror',title:{el:'Ο χορός του καθρέφτη',en:'The mirror dance'},sub:{el:'άσκηση σε αντίθετη και παράλληλη κίνηση',en:'study in contrary and parallel motion'},
   abc:`X:1
   M:3/4
   L:1/4
   Q:1/4=96
   K:C
   V:1 clef=treble
   !1!C !3!E !5!G | !4!F !2!D2 | !3!E !1!C E | !2!D3 | !1!C D E | F E D | E D2 | C3 |]
   V:2 clef=bass
   !1!G, !3!E, !5!C, | !4!D, !2!F,2 | !3!E, !1!G, E, | !2!F,3 | !5!C, D, E, | F, E, D, | E, D,2 | C,3 |]`,
   text:{el:'Μέτρα 1–4: τα ίδια δάχτυλα στα δύο χέρια. Μέτρα 5–8: οι ίδιες νότες στα δύο χέρια. Μάθε πρώτα κάθε μισό χωριστά, με τα δύο χέρια.',en:'Bars 1–4: the same fingers in both hands. Bars 5–8: the same notes in both hands. Learn each half separately first, hands together.'}})],
 culture:{el:'Το 1725 ο Αυστριακός συνθέτης Γιόχαν Γιόζεφ Φουξ εξέδωσε το <i>Gradus ad Parnassum</i> («Σκαλοπάτια προς τον Παρνασσό»), ένα εγχειρίδιο για την <b>αντίστιξη</b>, την τέχνη να γράφεις φωνές που κινούνται ανεξάρτητα. Λέγεται ότι ο Λεοπόλδος Μότσαρτ δίδαξε τον γιο του Βόλφγκανγκ από τις σελίδες του· ο Χάιντν έλυσε με προσοχή όλες τις ασκήσεις του, και ο Μπετόβεν το εκτιμούσε πολύ. Ένας βασικός κανόνας της αντίστιξης ταιριάζει και σε όσα έπαιξες σήμερα: η αντίθετη κίνηση δίνει στις δύο φωνές τη μεγαλύτερη ανεξαρτησία, ενώ η παράλληλη τη μικρότερη.',
          en:'In 1725 the Austrian composer Johann Joseph Fux published <i>Gradus ad Parnassum</i> (“Steps to Parnassus”), a textbook of <b>counterpoint</b>, the art of writing voices that move independently. Leopold Mozart is said to have taught his son Wolfgang from its pages; Haydn worked carefully through every one of its exercises, and Beethoven held it in great esteem. One basic rule of counterpoint fits what you played today: contrary motion gives two voices the most independence, parallel motion the least.'},
 terms:{l29_par:{match:{el:['παράλληλη κίνηση','παράλληλη'],en:['parallel motion']},def:{el:'Δύο φωνές κινούνται προς την ίδια κατεύθυνση με την ίδια απόσταση μεταξύ τους.',en:'Two voices move in the same direction, keeping the same distance apart.'}},
   l29_con:{match:{el:['αντίθετη κίνηση','αντίθετη'],en:['contrary motion']},def:{el:'Δύο φωνές κινούνται προς αντίθετες κατευθύνσεις: η μία ανεβαίνει, η άλλη κατεβαίνει.',en:'Two voices move in opposite directions: one rises, the other falls.'}},
   l29_obl:{match:{el:['πλάγια κίνηση'],en:['oblique motion']},def:{el:'Η μία φωνή μένει στην ίδια νότα ενώ η άλλη κινείται.',en:'One voice stays on the same note while the other moves.'}},
   l29_cp:{match:{el:['αντίστιξη','αντίστιξης'],en:['counterpoint']},def:{el:'Η τέχνη να συνδυάζεις δύο ή περισσότερες ανεξάρτητες μελωδίες που ακούγονται ωραία μαζί.',en:'The art of combining two or more independent melodies that sound good together.'}}},
 takeaways:{el:['Παράλληλη: ίδια κατεύθυνση. Αντίθετη: αντίθετες κατευθύνσεις. Πλάγια: η μία φωνή μένει ακίνητη.','Στη θέση του {C}, οι αντίχειρες είναι στη μέση, ο ένας απέναντι στον άλλο.','Ίδιες νότες στα δύο χέρια σημαίνει αντίθετα δάχτυλα· ίδια δάχτυλα σημαίνει αντίθετη κίνηση.','Η αντίθετη κίνηση δίνει στις φωνές τη μεγαλύτερη ανεξαρτησία.'],
            en:['Parallel: same direction. Contrary: opposite directions. Oblique: one voice stays still.','In {C} position the thumbs are in the middle, facing each other.','The same notes in both hands means opposite fingers; the same fingers means contrary motion.','Contrary motion gives the voices the most independence.']},
 secrets:{el:['<b>Σκέψου με αυτό που μένει ίδιο.</b> Στην παράλληλη κίνηση σκέψου τα ονόματα των νοτών· στην αντίθετη, τους αριθμούς των δακτύλων. Ένα πράγμα να θυμάσαι, όχι δύο.','<b>Οι κλίμακες αρχίζουν σε αντίθετη κίνηση.</b> Πολλοί δάσκαλοι βάζουν τις πρώτες κλίμακες με δύο χέρια σε αντίθετη κίνηση, ακριβώς επειδή τα δάχτυλα συμπίπτουν.','<b>Κοίτα το χέρι που κατεβαίνει.</b> Το μάτι πηγαίνει μόνο του στο χέρι που ανεβαίνει προς τα ψηλά. Δώσε λίγη προσοχή και στο άλλο: εκεί κρύβονται τα λάθη.'],
          en:['<b>Think with what stays the same.</b> In parallel motion think of the note names; in contrary motion, of the finger numbers. One thing to remember, not two.','<b>Scales begin in contrary motion.</b> Many teachers give the first hands-together scales in contrary motion, precisely because the fingers match.','<b>Watch the descending hand.</b> The eye goes naturally to the hand moving upwards. Give the other one some attention: that is where mistakes hide.']},
 practice:{el:['Στο τραπέζι, χτύπα 1-2-3-4-5 και με τα δύο χέρια μαζί. Μετά δεξί 1-2-3-4-5 και αριστερό 5-4-3-2-1 μαζί. Ποιο είναι πιο εύκολο;','Στο πιάνο, παίξε {C}–{G} και πίσω σε παράλληλη κίνηση, πέντε φορές, λέγοντας τα ονόματα.','Παίξε το ίδιο σε αντίθετη κίνηση (αριστερό από το {G}3 προς τα κάτω), λέγοντας τους αριθμούς των δακτύλων.','Μάθε «Ο χορός του καθρέφτη» με τα δύο χέρια, πρώτα τα μέτρα 1–4, μετά 5–8.'],
           en:['On a table, tap 1-2-3-4-5 with both hands together. Then right 1-2-3-4-5 with left 5-4-3-2-1. Which is easier?','At the piano, play {C}–{G} and back in parallel motion five times, saying the note names.','Play the same in contrary motion (left hand from {G}3 downwards), saying the finger numbers.','Learn “The mirror dance” hands together, first bars 1–4, then 5–8.']},
 quiz:{el:[['Το δεξί ανεβαίνει {C}–{D}–{E} και το αριστερό κατεβαίνει {G}–{F}–{E}. Τι κίνηση είναι;',['Παράλληλη','Αντίθετη','Πλάγια'],1,'Τα χέρια πηγαίνουν προς αντίθετες κατευθύνσεις: αυτό είναι αντίθετη κίνηση.'],
   ['Στη θέση του {C}, παίζεις τις ίδιες νότες με τα δύο χέρια, μια οκτάβα απόσταση. Τι γίνεται με τα δάχτυλα;',['Είναι ίδια','Έχουν αντίθετους αριθμούς','Παίζει μόνο ο αντίχειρας'],1,'Οι αντίχειρες είναι στη μέση: όταν το δεξί παίζει 1 στο {C}, το αριστερό παίζει 5 στο {C}. Παράλληλη κίνηση σημαίνει αντίθετους αριθμούς.'],
   ['Κατά την αντίστιξη, ποια κίνηση δίνει στις φωνές τη μεγαλύτερη ανεξαρτησία;',['Η αντίθετη','Η παράλληλη','Καμία, είναι ίδιες'],0,'Όταν οι φωνές πηγαίνουν σε αντίθετες κατευθύνσεις, το αυτί τις ξεχωρίζει πιο εύκολα. Στην παράλληλη κίνηση τείνουν να «ενώνονται» σε μία.']],
  en:[['The right hand climbs {C}–{D}–{E} while the left descends {G}–{F}–{E}. What motion is this?',['Parallel','Contrary','Oblique'],1,'The hands go in opposite directions: that is contrary motion.'],
   ['In {C} position you play the same notes in both hands, an octave apart. What about the fingers?',['They are the same','They have opposite numbers','Only the thumb plays'],1,'The thumbs are in the middle: when the right hand plays 1 on {C}, the left plays 5 on {C}. Parallel motion means opposite numbers.'],
   ['In counterpoint, which motion gives voices the most independence?',['Contrary','Parallel','Neither, they are the same'],0,'When voices go in opposite directions the ear tells them apart more easily. In parallel motion they tend to merge into one.']]},
 teacher:[
  {el:'Το «παράδοξο των δακτύλων» είναι ο πυρήνας: ίδια δάχτυλα = αντίθετη κίνηση. Στο σχήμα τα βέλη δείχνουν προς τα έξω (καθρέφτης).',en:'The “finger paradox” is the core idea: same fingers = contrary motion. In the figure the arrows point outwards (mirror).'},
  {el:'«Ο χορός του καθρέφτη» είναι πρωτότυπη άσκηση. Έλεγξε αν σου αρέσει το άκουσμα του μέτρου 2 ({F}4/{D}3, {D}4/{F}3) σε αντίθετη κίνηση.',en:'“The mirror dance” is an original study. Please check whether you like the sound of bar 2 ({F}4/{D}3, {D}4/{F}3) in contrary motion.'},
  {el:'Για τον Φουξ: η Wikipedia γράφει ότι ο Λεοπόλδος «λέγεται ότι» δίδαξε τον Βόλφγκανγκ από το βιβλίο· κράτησα τη διατύπωση.',en:'On Fux: Wikipedia says Leopold “is said to have” taught Wolfgang from the book; I kept that wording.'}]},

30:{
 ex:['leg','stac','hop'],
 goals:{el:['Να δένεις τις νότες μεταξύ τους χωρίς κενό (legato)','Να κάνεις τις νότες κοφτές και ελαφριές (staccato)','Να διαβάζεις τα σημάδια της άρθρωσης στην παρτιτούρα','Να ξέρεις πώς άλλαξε μέσα στους αιώνες ο «κανονικός» τρόπος να παίζεις'],
        en:['Join notes without a gap (legato)','Make notes short and light (staccato)','Read the articulation marks in the score','Know how the “normal” way of playing changed over the centuries']},
 lede:{el:'Η ίδια μελωδία μπορεί να τραγουδά ή να χοροπηδά. Οι νότες είναι ίδιες· αλλάζει ο τρόπος που τις ενώνεις ή τις χωρίζεις. Αυτό λέγεται άρθρωση, και είναι η «προφορά» της μουσικής.',
       en:'The same melody can sing or it can hop. The notes stay the same; what changes is how you join them or separate them. This is called articulation, and it is the pronunciation of music.'},
 body:H=>[
  H.sec({el:'Δεμένα: legato',en:'Joined: legato'}),
  H.p({el:'<b>Legato</b> στα ιταλικά σημαίνει «δεμένο». Κάθε νότα ακουμπά την επόμενη, χωρίς σιωπή ανάμεσα, όπως μια φωνή που τραγουδά με μία ανάσα. Το δάχτυλο που παίζει τώρα σηκώνεται <b>ακριβώς τη στιγμή</b> που πατά το επόμενο: ούτε νωρίτερα (θα έμενε τρύπα) ούτε πολύ αργότερα (θα ανακατευτούν οι νότες).',
       en:'<b>Legato</b> is Italian for “tied”. Each note touches the next, with no silence between, like a voice singing on one breath. The finger that is playing lifts <b>exactly as</b> the next one presses: not earlier (that leaves a hole) and not much later (the notes would blur).'}),
  H.p({el:'Φαντάσου ότι περπατάς: το ένα πόδι αφήνει το έδαφος τη στιγμή που το άλλο το πατά. Το βάρος περνά από δάχτυλο σε δάχτυλο με τον ίδιο τρόπο. Στην παρτιτούρα το legato σημειώνεται συχνά με μια καμπύλη γραμμή πάνω ή κάτω από τις νότες, το <b>λιγκάρισμα</b>· θα το δούμε αναλυτικά στο επόμενο μάθημα.',
       en:'Think of walking: one foot leaves the ground as the other lands. The weight passes from finger to finger in the same way. In the score, legato is often shown by a curved line over or under the notes, the <b>slur</b>; we look at it closely in the next lesson.'}),
  H.ex('seq',{id:'leg',title:{el:'Περπάτημα legato',en:'Legato walk'},seqs:[
    {notes:'C4 D4 E4 F4 G4 F4 E4 D4 C4',fingers:[1,2,3,4,5,4,3,2,1],hand:'R',label:{el:'Δεξί',en:'Right hand'}},
    {notes:'C3 D3 E3 F3 G3 F3 E3 D3 C3',fingers:[5,4,3,2,1,2,3,4,5],hand:'L',label:{el:'Αριστερό',en:'Left hand'}}],
   text:{el:'Αργά, και άκου: ακουμπά κάθε νότα την επόμενη; Στο αληθινό πιάνο, κράτα κάθε πλήκτρο πατημένο ως τη στιγμή που πατάς το επόμενο.',en:'Slowly, and listen: does every note touch the next? On a real piano, keep each key down until the moment you press the next one.'}}),
  H.sec({el:'Κοφτά: staccato',en:'Detached: staccato'}),
  H.p({el:'<b>Staccato</b> σημαίνει «ξεκολλημένο». Μια τελεία πάνω ή κάτω από τη νότα σού λέει να την κάνεις σύντομη και να την αφήσεις αμέσως, σαν μπαλάκι που αναπηδά. Η νότα ακούγεται λιγότερο, αλλά <b>ο χρόνος της δεν μικραίνει</b>: ένα τέταρτο staccato πιάνει πάλι έναν ολόκληρο χτύπο· απλώς το υπόλοιπο του χτύπου είναι σιωπή.',
       en:'<b>Staccato</b> means “detached”. A dot above or below the note tells you to make it short and let go at once, like a bouncing ball. The note sounds for less time, but <b>its place in time does not shrink</b>: a staccato quarter note still takes a whole beat; the rest of the beat is simply silence.'}),
  H.notation(`M:4/4
   L:1/4
   K:C
   (C D E F | G4) | .G .F .E .D | .C2 z2 |]`,{el:'Τα δύο πρώτα μέτρα με λιγκάρισμα (legato), τα επόμενα με τελείες (staccato).',en:'The first two bars under a slur (legato), the next ones with dots (staccato).'}),
  H.p({el:'Το staccato δεν βγαίνει από σφιγμένο δάχτυλο. Βγαίνει από ένα ελαφρύ, γρήγορο «άγγιγμα και φύγε», με χαλαρό καρπό, σαν να αγγίζεις μια ζεστή επιφάνεια. Για απαλό staccato αρκεί η κίνηση του δακτύλου· για πιο δυνατό, βοηθά ο καρπός με μια μικρή αναπήδηση.',
       en:'Staccato does not come from a tense finger. It comes from a light, quick “touch and go”, with a loose wrist, as if touching a warm surface. For a gentle staccato the finger alone is enough; for a stronger one, the wrist helps with a small bounce.'}),
  H.ex('read',{id:'stac',title:{el:'Μπαλάκια που αναπηδούν',en:'Bouncing balls'},names:true,abc:`M:4/4
   L:1/4
   K:C
   !1!.C .E !5!.G .E | .C .E .G2 | !4!.F .D !3!.E .C | !2!.D .D !1!.C2 |]`,
   text:{el:'Όλες οι νότες κοφτές. Η εφαρμογή ελέγχει τις νότες· το πόσο κοφτές είναι εξαρτάται από σένα. Άκου να μένει σιωπή ανάμεσά τους, αλλά ο χτύπος να μη βιάζεται.',en:'Every note short. The app checks the notes; how short they are is up to you. Listen for silence between them, while the beat does not hurry.'}}),
  H.note({el:'Και κάτι ανάμεσα',en:'And something in between'},{el:'Όταν δεν υπάρχει ούτε λιγκάρισμα ούτε τελεία, οι πιανίστες συνήθως παίζουν <b>non legato</b>: οι νότες δεν δένονται τελείως, αλλά δεν είναι και κοφτές. Το πόσο «δεμένα» παίζεις τότε το αποφασίζει το ύφος του κομματιού και η εποχή του.',en:'When there is neither a slur nor a dot, pianists usually play <b>non legato</b>: the notes are not fully joined, but not short either. How joined you play them then depends on the style and period of the piece.'}),
  H.sec({el:'Δύο χαρακτήρες σε ένα κομμάτι',en:'Two characters in one piece'}),
  H.p({el:'Στο παρακάτω κομματάκι οι φράσεις με λιγκάρισμα τραγουδούν και οι φράσεις με τελείες χοροπηδούν. Το αριστερό κρατά ολόκληρα και μένει πάντα legato, όποιο κι αν είναι το ύφος του δεξιού. Αυτό είναι το πρώτο σου βήμα στην <b>ανεξαρτησία της άρθρωσης</b>: κάθε χέρι με τη δική του «προφορά».',
       en:'In the little piece below, the slurred phrases sing and the dotted phrases hop. The left hand holds whole notes and always stays legato, whatever the right hand does. This is your first step in <b>independent articulation</b>: each hand with its own pronunciation.'}),
  H.ex('piece',{id:'hop',title:{el:'Κύλα και πήδα',en:'Glide and hop'},sub:{el:'άσκηση για legato και staccato',en:'study in legato and staccato'},
   abc:`X:1
   M:4/4
   L:1/4
   Q:1/4=88
   K:C
   V:1 clef=treble
   (!1!C D E F | !5!G4) | .G .E .G .E | !4!.F .D .F .D | (!3!E F G E | !2!D4) | .E .D .C .D | !1!C4 |]
   V:2 clef=bass
   !5!C,4 | C,4 | C,4 | !1!G,4 | !5!C,4 | !1!G,4 | G,4 | !5!C,4 |]`,
   text:{el:'Η εφαρμογή παίζει όλες τις νότες με την ίδια διάρκεια· τη διαφορά legato και staccato τη φτιάχνεις εσύ στο πιάνο σου. Άκουσε τον εαυτό σου: ακούγονται δύο διαφορετικοί χαρακτήρες;',en:'The app plays every note at the same length; the legato–staccato difference is yours to make on your own piano. Listen to yourself: can you hear two different characters?'}})],
 culture:{el:['Ποιος είναι ο «κανονικός» τρόπος να παίζεις, όταν η παρτιτούρα δεν λέει τίποτα; Η απάντηση άλλαξε μέσα σε λίγα χρόνια. Το 1789 ο Γερμανός δάσκαλος Ντάνιελ Γκότλομπ Τουρκ έγραφε στη <i>Klavierschule</i> του ότι οι νότες που δεν είναι ούτε staccato ούτε legato παίζονται με το δάχτυλο να σηκώνεται λίγο πριν τελειώσει η αξία τους.','Δώδεκα χρόνια αργότερα, το 1801, ο Μούτσιο Κλεμέντι, πιανίστας, συνθέτης και κατασκευαστής πιάνων στο Λονδίνο, έδινε στη μέθοδό του την αντίθετη συμβουλή: «Ο καλύτερος γενικός κανόνας είναι να κρατάς πατημένα τα πλήκτρα του οργάνου για όλη τη διάρκεια κάθε νότας». Ανάμεσα στα δύο βιβλία είχε αλλάξει και το ίδιο το όργανο: το πιάνο, που κρατά τον ήχο του περισσότερο από το τσέμπαλο, «ζητούσε» να τραγουδήσει.'],
          en:['What is the “normal” way to play when the score says nothing? The answer changed within a few years. In 1789 the German teacher Daniel Gottlob Türk wrote in his <i>Klavierschule</i> that notes which are neither staccato nor legato are played with the finger lifted a little before the end of their value.','Twelve years later, in 1801, Muzio Clementi, pianist, composer and piano maker in London, gave the opposite advice in his method: “The best general rule is to keep down the keys of the instrument, the full length of every note.” Between the two books the instrument itself had changed: the piano, which sustains its sound longer than the harpsichord, asked to sing.']},
 terms:{l30_leg:{match:{el:['legato'],en:['legato']},def:{el:'«Δεμένα»: κάθε νότα ακουμπά την επόμενη χωρίς κενό.',en:'“Tied”: each note joins the next without a gap.'}},
   l30_stac:{match:{el:['staccato'],en:['staccato']},def:{el:'«Ξεκολλημένα»: η νότα παίζεται σύντομη και αφήνεται αμέσως· σημειώνεται με τελεία.',en:'“Detached”: the note is played short and released at once; marked with a dot.'}},
   l30_nl:{match:{el:['non legato'],en:['non legato']},def:{el:'Ούτε δεμένα ούτε κοφτά: οι νότες χωρίζονται ελάχιστα.',en:'Neither joined nor short: the notes are separated very slightly.'}},
   l30_art:{match:{el:['ανεξαρτησία της άρθρωσης'],en:['independent articulation']},def:{el:'Το κάθε χέρι παίζει με διαφορετική άρθρωση την ίδια στιγμή, π.χ. το ένα legato και το άλλο staccato.',en:'Each hand uses a different articulation at the same time, e.g. one legato and the other staccato.'}}},
 takeaways:{el:['Legato: το δάχτυλο σηκώνεται τη στιγμή που πατά το επόμενο.','Staccato (τελεία): σύντομη νότα, αλλά ο χτύπος μένει ολόκληρος.','Χωρίς σημάδι, συνήθως non legato· το ύφος και η εποχή αποφασίζουν.','Κάθε χέρι μπορεί να έχει τη δική του άρθρωση.'],
            en:['Legato: the finger lifts as the next one presses.','Staccato (dot): a short note, but the beat stays whole.','Without a mark, usually non legato; style and period decide.','Each hand can have its own articulation.']},
 secrets:{el:['<b>Το legato ακούγεται, δεν φαίνεται.</b> Κλείσε τα μάτια και άκου: αν ακούς «τρύπες», δεν είναι legato, όσο ωραία κι αν κινούνται τα δάχτυλα.','<b>Staccato από πάνω, όχι από μέσα.</b> Σκέψου ότι το πλήκτρο σε «σπρώχνει» πίσω· μην το χτυπάς προς τα κάτω. Το ελαφρύ staccato είναι πάντα πιο όμορφο από το δυνατό.','<b>Η σιωπή μετράει.</b> Μετά από κάθε staccato υπάρχει μια μικρή σιωπή. Αν βιαστείς να τη γεμίσεις, ο ρυθμός τρέχει.'],
          en:['<b>Legato is heard, not seen.</b> Close your eyes and listen: if you hear holes, it is not legato, however nicely the fingers move.','<b>Staccato from above, not from inside.</b> Imagine the key pushing you back up; do not hit downwards. A light staccato is always more beautiful than a hard one.','<b>The silence counts.</b> After every staccato there is a small silence. If you rush to fill it, the rhythm runs away.']},
 practice:{el:['Παίξε {C}–{G} και πίσω legato με το δεξί, πολύ αργά, ακούγοντας τις ενώσεις. Μετά με το αριστερό.','Παίξε το ίδιο staccato, με χαλαρό καρπό. Μέτρα φωναχτά για να μη βιαστείς.','Παίξε το «Κύλα και πήδα» μόνο με το δεξί, μετά με τα δύο χέρια. Το αριστερό μένει legato όλη την ώρα.','Διάλεξε μια μελωδία που ξέρεις (π.χ. το «Mary Had a Little Lamb») και παίξ’ την μία φορά legato και μία staccato. Ποια σου ταιριάζει;'],
           en:['Play {C}–{G} and back legato with the right hand, very slowly, listening to the joins. Then with the left.','Play the same staccato, with a loose wrist. Count aloud so you do not rush.','Play “Glide and hop” with the right hand alone, then hands together. The left hand stays legato all the time.','Pick a melody you know (e.g. “Mary Had a Little Lamb”) and play it once legato and once staccato. Which suits it?']},
 quiz:{el:[['Τι σημαίνει μια τελεία πάνω από μια νότα;',['Staccato: σύντομη και ελαφριά','Ότι η νότα κρατάει μισό χτύπο παραπάνω','Ότι παίζεται πιο δυνατά'],0,'Η τελεία πάνω ή κάτω από το κεφάλι της νότας είναι το σημάδι του staccato. (Η τελεία δίπλα στη νότα είναι άλλο πράγμα: την κάνει παρεστιγμένη.)'],
   ['Ένα τέταρτο σε staccato. Πόσο χρόνο πιάνει στο μέτρο;',['Μισό χτύπο','Έναν ολόκληρο χτύπο','Τίποτα, είναι στολίδι'],1,'Η νότα ηχεί λιγότερο, αλλά το υπόλοιπο του χτύπου είναι σιωπή. Ο χτύπος δεν μικραίνει.'],
   ['Τι συμβούλευε ο Κλεμέντι το 1801 ως γενικό κανόνα;',['Να σηκώνεις το δάχτυλο νωρίς','Να κρατάς τα πλήκτρα πατημένα για όλη τη διάρκεια κάθε νότας','Να παίζεις τα πάντα staccato'],1,'Ο Κλεμέντι έγραψε ότι ο καλύτερος γενικός κανόνας είναι να κρατάς τα πλήκτρα πατημένα για όλη τη διάρκεια κάθε νότας: το legato ως βάση.']],
  en:[['What does a dot above a note mean?',['Staccato: short and light','The note lasts half a beat longer','It is played louder'],0,'A dot above or below the note head is the staccato mark. (A dot beside the note is something else: it makes it dotted.)'],
   ['A staccato quarter note. How much time does it take in the bar?',['Half a beat','A whole beat','None, it is an ornament'],1,'The note sounds for less time, but the rest of the beat is silence. The beat does not shrink.'],
   ['What did Clementi advise in 1801 as a general rule?',['Lift the finger early','Keep the keys down for the full length of every note','Play everything staccato'],1,'Clementi wrote that the best general rule is to keep the keys down the full length of every note: legato as the basis.']]},
 teacher:[
  {el:'ΑΙΤΗΜΑ ΓΙΑ ΤΗ ΜΗΧΑΝΗ: η αναπαραγωγή αγνοεί τις τελείες staccato (και τα λιγκαρίσματα) και παίζει κάθε νότα στο 95% της αξίας της. Ένα staccato στο ~50% θα έκανε το «Κύλα και πήδα» να ακούγεται όπως γράφεται. Επίσης η εφαρμογή δεν μπορεί να ελέγξει τη διάρκεια (legato/staccato) με το πληκτρολόγιο της οθόνης.',en:'ENGINE REQUEST: playback ignores staccato dots (and slurs) and plays every note at 95% of its value. Staccato at ~50% would make “Glide and hop” sound as written. The app also cannot check note length (legato/staccato) on the on-screen keyboard.'},
  {el:'Το απόσπασμα του Κλεμέντι είναι από το <i>Introduction to the Art of Playing on the Piano Forte</i> (1801), όπως παρατίθεται στο Dolmetsch Online (lesson 21, phrasing & articulation)· ο Τουρκ (1789) από την ίδια πηγή, σε παράφραση.',en:'The Clementi quotation is from <i>Introduction to the Art of Playing on the Piano Forte</i> (1801), as quoted by Dolmetsch Online (lesson 21, phrasing & articulation); Türk (1789) from the same source, paraphrased.'},
  {el:'«Κύλα και πήδα» και «Μπαλάκια που αναπηδούν»: πρωτότυπες ασκήσεις.',en:'“Glide and hop” and “Bouncing balls”: original studies.'}]},

31:{
 ex:['sigh','ode','qa'],
 goals:{el:['Να διαβάζεις το λιγκάρισμα και να ξέρεις πού αρχίζει και πού τελειώνει μια φράση','Να «αναπνέεις» στο τέλος κάθε φράσης, σηκώνοντας απαλά το χέρι','Να πλάθεις μια φράση σαν πρόταση: αρχή, κορυφή, τέλος','Να ξεχωρίζεις μια φράση-ερώτηση από μια φράση-απάντηση'],
        en:['Read a slur and know where a phrase begins and ends','“Breathe” at the end of each phrase by lifting the hand gently','Shape a phrase like a sentence: start, peak, end','Tell a question phrase from an answer phrase']},
 lede:{el:'Όταν μιλάμε, δεν λέμε όλες τις λέξεις με την ίδια ένταση και χωρίς ανάσα. Ομαδοποιούμε, τονίζουμε, σταματάμε στις τελείες. Η μουσική κάνει το ίδιο, και οι ομάδες της λέγονται φράσεις.',
       en:'When we speak, we do not say every word at the same volume and without a breath. We group words, stress some, pause at full stops. Music does the same, and its groups are called phrases.'},
 body:H=>[
  H.sec({el:'Η καμπύλη γραμμή',en:'The curved line'}),
  H.p({el:'Το <b>λιγκάρισμα</b> είναι μια καμπύλη γραμμή πάνω ή κάτω από μια ομάδα νοτών με διαφορετικά ονόματα. Λέει δύο πράγματα: παίξε αυτές τις νότες <b>legato</b>, και θεώρησέ τες <b>μία ομάδα</b>, μία ανάσα. Μη το μπερδέψεις με τη <b>σύζευξη</b>, που ενώνει δύο ίδιες νότες σε μία μεγαλύτερη.',
       en:'A <b>slur</b> is a curved line over or under a group of notes with different names. It says two things: play these notes <b>legato</b>, and treat them as <b>one group</b>, one breath. Do not confuse it with a <b>tie</b>, which joins two notes of the same pitch into one longer note.'}),
  H.p({el:'Στο τέλος του λιγκαρίσματος το χέρι <b>αναπνέει</b>: η τελευταία νότα παίζεται λίγο πιο απαλά, και ο καρπός σηκώνει το χέρι από το πλήκτρο με μια ήρεμη κίνηση, σαν να ανασηκώνεις την πένα στο τέλος μιας λέξης. Η επόμενη φράση ξεκινά καθαρά, από ψηλά.',
       en:'At the end of the slur the hand <b>breathes</b>: the last note is played a little softer, and the wrist lifts the hand off the key in one calm movement, like lifting a pen at the end of a word. The next phrase begins cleanly, from above.'}),
  H.p({el:'Το πιο μικρό λιγκάρισμα έχει δύο νότες. Στην εποχή του μπαρόκ και του κλασικισμού το έλεγαν συχνά «στεναγμό»: η πρώτη νότα βαριά, η δεύτερη ελαφριά. Ο καρπός πέφτει στην πρώτη και κυλά προς τα πάνω στη δεύτερη· «πέσε και σήκω».',
       en:'The smallest slur has two notes. In the Baroque and Classical eras it was often heard as a “sigh”: the first note heavy, the second light. The wrist drops into the first and rolls up out of the second: “drop and lift”.'}),
  H.notation(`M:4/4
   L:1/4
   K:C
   (G E) (F D) | (E C) D2 | (C D E F) | (G4) |]`,{el:'Μικρά λιγκαρίσματα δύο νοτών («στεναγμοί») και ένα μεγάλο λιγκάρισμα τεσσάρων.',en:'Small two-note slurs (“sighs”) and one long four-note slur.'}),
  H.ex('read',{id:'sigh',title:{el:'Πέσε και σήκω',en:'Drop and lift'},names:true,abc:`M:4/4
   L:1/4
   K:C
   (!5!G !3!E) (!4!F !2!D) | (!3!E !1!C) !2!D2 | (!3!E !2!D) (!4!F !3!E) | (!2!D !1!C) z2 |]`,
   text:{el:'Σε κάθε ζευγάρι: η πρώτη νότα με βάρος, η δεύτερη απαλή και κοντή, και το χέρι σηκώνεται. Η εφαρμογή ελέγχει τις νότες· το «πέσε και σήκω» είναι δική σου δουλειά.',en:'In each pair: the first note with weight, the second soft and short, and the hand lifts. The app checks the notes; the drop and lift are up to you.'}}),
  H.sec({el:'Η φράση σαν πρόταση',en:'The phrase as a sentence'}),
  H.p({el:'Μια <b>φράση</b> είναι μια μουσική πρόταση, συνήθως δύο ή τέσσερα μέτρα. Όπως μια πρόταση, έχει αρχή, μια λέξη πιο σημαντική από τις άλλες, και τέλος. Η πιο σημαντική στιγμή, η <b>κορυφή</b>, είναι συχνά η πιο ψηλή ή η πιο μακριά νότα. Η φράση «ανεβαίνει» προς αυτήν και μετά «ησυχάζει».',
       en:'A <b>phrase</b> is a musical sentence, usually two or four bars long. Like a sentence, it has a beginning, one word more important than the others, and an end. The most important moment, the <b>peak</b>, is often the highest or the longest note. The phrase grows towards it and then settles.'}),
  H.p({el:'Οι φράσεις συχνά έρχονται σε ζευγάρια. Η πρώτη τελειώνει «ανοιχτή», σαν <b>ερώτηση</b>, σε μια νότα που θέλει να συνεχίσει. Η δεύτερη τελειώνει «κλειστή», σαν <b>απάντηση</b>, στη βασική νότα, εδώ το {C}. Άκουσε τη γνωστή μελωδία του Μπετόβεν από το μάθημα 23: η πρώτη φράση σταματά στο {D}, η δεύτερη στο {C}.',
       en:'Phrases often come in pairs. The first ends “open”, like a <b>question</b>, on a note that wants to go on. The second ends “closed”, like an <b>answer</b>, on the home note, here {C}. Listen to Beethoven’s well-known melody from lesson 23: the first phrase stops on {D}, the second on {C}.'}),
  H.ex('compare',{id:'qa',title:{el:'Ερώτηση και απάντηση',en:'Question and answer'},show:true,tempo:96,phrases:['L:1/4\nK:C\nE E F G | G F E D | C C D E | E3/2 D/ D2|','L:1/4\nK:C\nE E F G | G F E D | C C D E | D3/2 C/ C2|'],
   text:{el:'Άκου και παίξε κάθε φράση με το δεξί. Πρόσεξε το τέλος: η πρώτη μένει «στον αέρα», η δεύτερη «φτάνει σπίτι».',en:'Listen to each phrase and play it with the right hand. Notice the ending: the first is left hanging, the second arrives home.'}}),
  H.sec({el:'Πλάθω τη φράση',en:'Shaping the phrase'}),
  H.p({el:'Τώρα η ίδια μελωδία με δύο χέρια και με λιγκαρίσματα φράσης. Κάθε λιγκάρισμα είναι τέσσερα μέτρα, μία ανάσα. Παίξε την κορυφή κάθε φράσης λίγο πιο ζεστά, άφησε το τέλος να ησυχάσει, και σήκωσε απαλά το χέρι πριν από την επόμενη.',
       en:'Now the same melody with two hands and phrase slurs. Each slur is four bars, one breath. Play the peak of each phrase a little warmer, let the end settle, and lift the hand gently before the next.'}),
  H.ex('piece',{id:'ode',title:{el:'Ωδή στη χαρά',en:'Ode to Joy'},sub:{el:'L. van Beethoven, Συμφωνία αρ. 9 · διασκευή για αρχάριους',en:'L. van Beethoven, Symphony No. 9 · arranged for beginners'},
   abc:`X:1
   M:4/4
   L:1/4
   Q:1/4=92
   K:C
   V:1 clef=treble
   (!3!E E !4!F !5!G | G F E D | !1!C C D E | E3/2 D/ D2) | (!3!E E F G | G F E D | !1!C C D E | !2!D3/2 !1!C/ C2) |]
   V:2 clef=bass
   !5!C,4 | !1!G,4 | !5!C,4 | !1!G,4 | !5!C,4 | !1!G,4 | !5!C,4 | !1!G,2 !5!C,2 |]`,
   text:{el:'Πρώτα μόνο το δεξί, τραγουδώντας. Σημάδεψε με το μολύβι την κορυφή κάθε φράσης. Μετά με το αριστερό, που κρατά ολόκληρα σαν ήσυχο στήριγμα.',en:'First the right hand alone, singing. Mark the peak of each phrase with a pencil. Then add the left hand, holding whole notes like a quiet support.'}})],
 culture:{el:'Η ιδέα ότι η μουσική «μιλά» είναι παλιά. Ο Γιόχαν Μάτεζον (1681–1764) από το Αμβούργο, συνθέτης, τραγουδιστής και συγγραφέας, είναι γνωστός ιδιαίτερα για τα κείμενά του για τη σχέση της μουσικής με τη ρητορική, την τέχνη του λόγου, κυρίως στο μεγάλο βιβλίο του <i>Der vollkommene Capellmeister</i> («Ο τέλειος αρχιμουσικός», 1739). Ο ίδιος Μάτεζον έμεινε στην ιστορία και για ένα επεισόδιο του 1704: σε έναν ξαφνικό καβγά κατά τη διάρκεια μιας όπεράς του, παραλίγο να σκοτώσει τον φίλο του Χέντελ με το ξίφος του· τη ζωή του Χέντελ τη γλίτωσε ένα μεγάλο κουμπί του σακακιού του. Οι δύο συμφιλιώθηκαν και αλληλογραφούσαν σε όλη τους τη ζωή.',
          en:'The idea that music speaks is old. Johann Mattheson (1681–1764) of Hamburg, composer, singer and writer, is known especially for his writings on the relationship between music and rhetoric, the art of speech, above all in his great book <i>Der vollkommene Capellmeister</i> (“The Complete Music Director”, 1739). Mattheson also went down in history for an episode in 1704: in a sudden quarrel during a performance of one of his operas, he nearly killed his friend Handel with his sword; Handel was saved by a large button on his coat. The two were reconciled and corresponded for the rest of their lives.'},
 terms:{l31_slur:{match:{el:['λιγκάρισμα','λιγκαρίσματος'],en:['slur']},def:{el:'Καμπύλη γραμμή πάνω από νότες με διαφορετικό όνομα: παίξ’ τες δεμένα, σαν μία ομάδα.',en:'A curved line over notes of different pitch: play them joined, as one group.'}},
   l31_tie:{match:{el:['σύζευξη'],en:['tie']},def:{el:'Καμπύλη που ενώνει δύο ίδιες νότες· η δεύτερη δεν ξαναπαίζεται, απλώς κρατιέται.',en:'A curve joining two notes of the same pitch; the second is not played again, only held.'}},
   l31_phrase:{match:{el:['φράση'],en:['phrase']},def:{el:'Μια μουσική «πρόταση», συνήθως 2 ή 4 μέτρα, που τελειώνει με μια μικρή ανάσα.',en:'A musical “sentence”, usually 2 or 4 bars long, ending with a small breath.'}}},
 takeaways:{el:['Λιγκάρισμα: παίξε δεμένα και σαν μία ομάδα. Σύζευξη: ένωσε δύο ίδιες νότες.','Στο τέλος του λιγκαρίσματος το χέρι αναπνέει: πιο απαλή νότα, ήρεμο σήκωμα.','Η φράση έχει αρχή, κορυφή και τέλος, σαν πρόταση.','Οι φράσεις συχνά έρχονται ως ερώτηση και απάντηση.'],
            en:['Slur: play joined and as one group. Tie: join two notes of the same pitch.','At the end of a slur the hand breathes: a softer note, a calm lift.','A phrase has a start, a peak and an end, like a sentence.','Phrases often come as question and answer.']},
 secrets:{el:['<b>Τραγούδησέ την πρώτα.</b> Όπου παίρνεις ανάσα τραγουδώντας, εκεί τελειώνει η φράση. Η φωνή ξέρει τη φράση πριν τη μάθουν τα δάχτυλα.','<b>Καμία νότα δεν είναι ίδια με την επόμενη.</b> Σε μια φράση κάθε νότα είναι λίγο πιο δυνατή ή λίγο πιο απαλή από τη γειτονική της. Οι ίσες νότες ακούγονται σαν μηχανή.','<b>Το σήκωμα είναι μέρος του ρυθμού.</b> Η ανάσα στο τέλος της φράσης δεν πρέπει να καθυστερεί τον επόμενο χτύπο. Κλέψε τον χρόνο της από την τελευταία νότα, όχι από την επόμενη φράση.'],
          en:['<b>Sing it first.</b> Where you take a breath while singing, there the phrase ends. The voice knows the phrase before the fingers learn it.','<b>No note equals the next.</b> In a phrase each note is a little louder or softer than its neighbour. Equal notes sound like a machine.','<b>The lift is part of the rhythm.</b> The breath at the end of a phrase must not delay the next beat. Steal its time from the last note, not from the next phrase.']},
 practice:{el:['Παίξε τους «στεναγμούς» {G}–{E}, {F}–{D}, {E}–{C}: πέσε στην πρώτη, σήκω στη δεύτερη. Δέκα ζευγάρια με το δεξί, δέκα με το αριστερό.','Τραγούδησε την «Ωδή στη χαρά» και σημάδεψε πού παίρνεις ανάσα. Σύγκρινε με τα λιγκαρίσματα της άσκησης.','Παίξε την «Ωδή» με το δεξί, κάνοντας μια μικρή ανάσα στο τέλος του μέτρου 4 και του 8.','Πρόσθεσε το αριστερό. Η κορυφή της φράσης ακούγεται ακόμη πάνω από το μπάσο;'],
           en:['Play the “sighs” {G}–{E}, {F}–{D}, {E}–{C}: drop into the first, lift out of the second. Ten pairs with the right hand, ten with the left.','Sing the “Ode to Joy” and mark where you breathe. Compare with the slurs in the exercise.','Play the “Ode” with the right hand, taking a small breath at the end of bars 4 and 8.','Add the left hand. Can you still hear the peak of the phrase above the bass?']},
 quiz:{el:[['Ποια είναι η διαφορά λιγκαρίσματος και σύζευξης;',['Καμία, είναι το ίδιο σημάδι','Το λιγκάρισμα ενώνει διαφορετικές νότες, η σύζευξη δύο ίδιες','Η σύζευξη σημαίνει staccato'],1,'Το λιγκάρισμα δένει νότες με διαφορετικό όνομα σε μία ομάδα. Η σύζευξη ενώνει δύο ίδιες νότες σε μία μακρύτερη· η δεύτερη δεν ξαναπαίζεται.'],
   ['Τι κάνει το χέρι στο τέλος ενός λιγκαρίσματος;',['Πατά πιο δυνατά','Αναπνέει: πιο απαλή νότα και ήρεμο σήκωμα','Μένει πατημένο ως την επόμενη φράση'],1,'Το τέλος του λιγκαρίσματος είναι μια μικρή ανάσα: η τελευταία νότα πιο απαλή, και ο καρπός σηκώνει το χέρι για να ξεκινήσει καθαρά η επόμενη φράση.'],
   ['Μια φράση τελειώνει στη βασική νότα του κομματιού. Πώς ακούγεται;',['Σαν ερώτηση','Σαν απάντηση, «κλειστή»','Σαν λάθος'],1,'Όταν η φράση καταλήγει στη βασική νότα (εδώ το {C}), ακούγεται ολοκληρωμένη, σαν απάντηση. Αν σταματήσει αλλού, π.χ. στο {D}, μένει ανοιχτή σαν ερώτηση.']],
  en:[['What is the difference between a slur and a tie?',['None, it is the same mark','A slur joins different notes, a tie two of the same pitch','A tie means staccato'],1,'A slur binds notes of different pitch into one group. A tie joins two notes of the same pitch into one longer note; the second is not played again.'],
   ['What does the hand do at the end of a slur?',['Press harder','Breathe: a softer note and a calm lift','Stay down until the next phrase'],1,'The end of a slur is a small breath: the last note softer, and the wrist lifts the hand so the next phrase starts cleanly.'],
   ['A phrase ends on the home note of the piece. How does it sound?',['Like a question','Like an answer, “closed”','Like a mistake'],1,'When a phrase lands on the home note (here {C}) it sounds complete, like an answer. If it stops elsewhere, e.g. on {D}, it stays open like a question.']]},
 teacher:[
  {el:'«Ωδή στη χαρά»: Μπετόβεν (1770–1827), Συμφωνία αρ. 9 (1824)· ελεύθερη. Στο μάθημα 23 παίζεται με το δεξί· εδώ προσθέτουμε λιγκαρίσματα φράσης και αριστερό ({C}3/{G}3 σε ολόκληρα). Ο ρυθμός των μέτρων 4 και 8 (παρεστιγμένο τέταρτο–όγδοο) προϋποθέτει το μάθημα 22.',en:'“Ode to Joy”: Beethoven (1770–1827), Symphony No. 9 (1824): public domain. Lesson 23 plays it with the right hand; here we add phrase slurs and a left hand ({C}3/{G}3 in whole notes). The rhythm of bars 4 and 8 (dotted quarter–eighth) assumes lesson 22.'},
  {el:'Το «στεναγμός» για το δίνοτο λιγκάρισμα είναι συνηθισμένη διδακτική εικόνα (Seufzer), όχι ιστορικός όρος με αυστηρή έννοια· το διατύπωσα προσεκτικά.',en:'“Sigh” for the two-note slur is a common teaching image (Seufzer), not a strict historical term; I worded it carefully.'},
  {el:'Για τον Μάτεζον: η Wikipedia δεν αναφέρει τον όρο «Klangrede»· έμεινα σε ό,τι γράφει (μουσική και ρητορική, 1713 και 1739, επεισόδιο με τον Χέντελ το 1704).',en:'On Mattheson: Wikipedia does not mention “Klangrede”; I kept to what it states (music and rhetoric, 1713 and 1739, the 1704 episode with Handel).'}]},

32:{
 ex:['bk','n2k','acc','bachm'],
 goals:{el:['Να ονομάζεις κάθε μαύρο πλήκτρο με δίεση ή με ύφεση, π.χ. {C#} και {Db}','Να διαβάζεις διέσεις, υφέσεις και αναιρέσεις στην παρτιτούρα','Να ξέρεις ότι ένα σημάδι αλλοίωσης ισχύει ως το τέλος του μέτρου','Να μάθεις από πού ήρθαν τα σύμβολα ♯, ♭ και ♮'],
        en:['Name every black key with a sharp or a flat, e.g. {C#} and {Db}','Read sharps, flats and naturals in the score','Know that an accidental lasts until the end of the bar','Learn where the signs ♯, ♭ and ♮ came from']},
 lede:{el:'Τα μαύρα πλήκτρα σε βοηθούσαν ως τώρα να βρίσκεις τα λευκά. Σήμερα αποκτούν δικά τους ονόματα. Δεν είναι καινούργια ονόματα· είναι δανεικά από τους λευκούς γείτονές τους.',
       en:'Until now the black keys have helped you find the white ones. Today they get names of their own. They are not new names; they are borrowed from their white neighbours.'},
 body:H=>[
  H.sec({el:'Ένα πλήκτρο, δύο ονόματα',en:'One key, two names'}),
  H.p({el:'Από ένα πλήκτρο στο αμέσως διπλανό του, λευκό ή μαύρο, η απόσταση λέγεται <b>ημιτόνιο</b>: είναι το μικρότερο βήμα του πιάνου. Η <b>δίεση</b> (♯) ανεβάζει μια νότα κατά ένα ημιτόνιο, στο πλήκτρο ακριβώς δεξιά της. Η <b>ύφεση</b> (♭) την κατεβάζει κατά ένα ημιτόνιο, στο πλήκτρο ακριβώς αριστερά της.',
       en:'From one key to the very next one, white or black, the distance is called a <b>semitone</b>: the smallest step on the piano. A <b>sharp</b> (♯) raises a note by a semitone, to the key just to its right. A <b>flat</b> (♭) lowers it by a semitone, to the key just to its left.'}),
  H.p({el:'Έτσι το μαύρο πλήκτρο ανάμεσα στο {C} και το {D} έχει δύο ονόματα: είναι το {C#}, αν το δεις από το {C}, και το {Db}, αν το δεις από το {D}. Ένα πλήκτρο, δύο ονόματα, όπως ένα σπίτι στη γωνία δύο δρόμων έχει δύο διευθύνσεις. Τα δύο ονόματα λέγονται <b>εναρμόνια</b>.',
       en:'So the black key between {C} and {D} has two names: it is {C#} if you see it from {C}, and {Db} if you see it from {D}. One key, two names, like a house on the corner of two streets with two addresses. The two names are called <b>enharmonic</b>.'}),
  H.fig(H.kb({from:60,to:71,W:40,names:true,marks:{61:{label:'♯♭',fill:'#16161a'},63:{label:'♯♭',fill:'#16161a'},66:{label:'♯♭',fill:'#16161a'},68:{label:'♯♭',fill:'#16161a'},70:{label:'♯♭',fill:'#16161a'}},aria:'black keys with two names'}),{el:'Κάθε μαύρο πλήκτρο έχει δύο ονόματα: {C#} = {Db}, {D#} = {Eb}, {F#} = {Gb}, {G#} = {Ab}, {A#} = {Bb}.',en:'Every black key has two names: {C#} = {Db}, {D#} = {Eb}, {F#} = {Gb}, {G#} = {Ab}, {A#} = {Bb}.'}),
  H.p({el:'Θυμάσαι τα δύο ζευγάρια λευκών χωρίς μαύρο ανάμεσα, {E}–{F} και {B}–{C}; Εκεί το ημιτόνιο είναι από λευκό σε λευκό. Γι’ αυτό το {E#} είναι στην πράξη το πλήκτρο {F}, και το {Cb} το πλήκτρο {B}. Θα τα συναντάς σπάνια, αλλά υπάρχουν.',
       en:'Remember the two pairs of white keys with no black key between them, {E}–{F} and {B}–{C}? There the semitone goes from white to white. That is why {E#} is in practice the key {F}, and {Cb} the key {B}. You will meet them rarely, but they exist.'}),
  H.ex('names',{id:'bk',mode:'key2name',blacks:true,notes:'C#4 D#4 F#4 G#4 A#4',rounds:10,title:{el:'Πώς λέγεται το μαύρο;',en:'What is the black key called?'},text:{el:'Ένα μαύρο πλήκτρο φωτίζεται. Πάτα το κουμπί με το όνομά του, και μετά πες φωναχτά και το άλλο του όνομα. Βρες το από τους λευκούς γείτονες.',en:'A black key lights up. Tap the button with its name, then say its other name aloud. Find it from its white neighbours.'}}),
  H.ex('names',{id:'n2k',mode:'name2key',blacks:true,range:['C4','B4'],rounds:10,title:{el:'Βρες το πλήκτρο',en:'Find the key'},text:{el:'Θα δεις ένα όνομα, π.χ. «{F#}». Βρες πρώτα το λευκό ({F}) και μετά πήγαινε ένα ημιτόνιο: δεξιά για δίεση, αριστερά για ύφεση.',en:'You will see a name, e.g. “{F#}”. First find the white key ({F}), then move one semitone: right for a sharp, left for a flat.'}}),
  H.sec({el:'Τα σημάδια στην παρτιτούρα',en:'The signs in the score'}),
  H.p({el:'Στην παρτιτούρα η δίεση, η ύφεση ή η <b>αναίρεση</b> (♮) γράφεται <b>πριν από</b> τη νότα, στην ίδια γραμμή ή στο ίδιο διάστημα. Λέγονται όλα μαζί <b>σημεία αλλοίωσης</b>. Η αναίρεση ακυρώνει μια δίεση ή ύφεση και φέρνει τη νότα πίσω στο λευκό της πλήκτρο.',
       en:'In the score a sharp, flat or <b>natural</b> (♮) is written <b>before</b> the note, on the same line or space. Together they are called <b>accidentals</b>. A natural cancels a sharp or flat and brings the note back to its white key.'}),
  H.p({el:'Ο σημαντικότερος κανόνας: ένα σημείο αλλοίωσης <b>ισχύει ως το τέλος του μέτρου</b>, για κάθε νότα στην ίδια θέση. Με τη διαστολή όλα επιστρέφουν στο κανονικό. Μερικές φορές οι συνθέτες ξαναγράφουν ένα σημάδι στο επόμενο μέτρο μόνο για υπενθύμιση· λέγεται <b>σημείο ευγενείας</b>.',
       en:'The most important rule: an accidental <b>lasts until the end of the bar</b>, for every note in the same position. At the bar line everything goes back to normal. Sometimes composers write a sign again in the next bar just as a reminder; this is a <b>courtesy accidental</b>.'}),
  H.notation(`M:4/4
   L:1/4
   K:C
   D E ^F G | A2 G ^F | G ^F =F E | D4 |]`,{el:'Στο μέτρο 2 το {F} μένει {F#} χωρίς νέο σημάδι· στο μέτρο 3 η αναίρεση το ξαναφέρνει στο {F}.',en:'In bar 2 the {F} stays {F#} without a new sign; in bar 3 the natural brings it back to {F}.'}),
  H.ex('read',{id:'acc',title:{el:'Δίεση και αναίρεση',en:'Sharp and natural'},names:true,abc:`M:4/4
   L:1/4
   K:C
   !1!D !2!E !3!^F !4!G | !5!A2 !4!G !3!^F | !4!G !3!^F =F !2!E | !1!D4 |]`,
   text:{el:'Δεξί χέρι με τον αντίχειρα στο {D}. Το 3 παίζει το {F#}, που είναι μαύρο: σπρώξε λίγο το χέρι προς το καπάκι. Πρόσεξε το μέτρο 3, όπου το ίδιο δάχτυλο γλιστρά από το {F#} στο {F}.',en:'Right hand with the thumb on {D}. Finger 3 plays {F#}, which is black: move the hand slightly towards the fallboard. Watch bar 3, where the same finger slides from {F#} to {F}.'}}),
  H.sec({el:'Ένα όνομα από νότες',en:'A name made of notes'}),
  H.p({el:'Στα γερμανικά το {Bb} λέγεται «B» και το {B} λέγεται «H». Έτσι το επώνυμο του Μπαχ γράφεται με τέσσερις νότες: <b>{Bb} – {A} – {C} – {B}</b>. Ο ίδιος το χρησιμοποίησε στην τελευταία φούγκα της <i>Τέχνης της φούγκας</i>, και μετά από αυτόν ο Σούμαν, ο Λιστ, ο Μπραμς και πολλοί άλλοι έγραψαν έργα πάνω σε αυτό το «όνομα».',
       en:'In German {Bb} is called “B” and {B} is called “H”. So Bach’s surname can be spelled with four notes: <b>{Bb} – {A} – {C} – {B}</b>. He used it himself in the last fugue of <i>The Art of Fugue</i>, and after him Schumann, Liszt, Brahms and many others wrote works on this “name”.'}),
  H.ex('compare',{id:'bachm',title:{el:'Παίξε το όνομα του Μπαχ',en:'Play Bach’s name'},show:true,tempo:60,phrases:['L:1/2\nK:C\n_B A | c =B|'],
   text:{el:'Άκουσε τις τέσσερις νότες και παίξ’ τες: {Bb}4, {A}4, {C}5, {B}4. Πρόσεξε την αναίρεση πριν από το τελευταίο {B}: χωρίς αυτήν θα ήταν πάλι {Bb}.',en:'Listen to the four notes and play them: {Bb}4, {A}4, {C}5, {B}4. Notice the natural before the last {B}: without it, it would still be {Bb}.'}})],
 culture:{el:'Γιατί η ύφεση μοιάζει με μικρό «b»; Στον Μεσαίωνα η νότα {B} τραγουδιόταν με δύο τρόπους: λίγο πιο χαμηλά, «μαλακά» (το σημερινό {Bb}), ή πιο ψηλά, «σκληρά» (το σημερινό {B}). Το μαλακό το έγραφαν με ένα στρογγυλό b, και από αυτό βγήκε η ύφεση ♭. Το σκληρό το έγραφαν με ένα τετράγωνο b, που με τον καιρό χωρίστηκε σε δύο σύμβολα: την αναίρεση ♮ και τη δίεση ♯. Το τετράγωνο b παραμορφώθηκε επίσης στο γράμμα H, γι’ αυτό στα γερμανικά το {B} λέγεται ακόμα σήμερα «H» και το {Bb} «B».',
          en:'Why does the flat look like a small “b”? In the Middle Ages the note {B} was sung in two ways: a little lower, “soft” (today’s {Bb}), or higher, “hard” (today’s {B}). The soft one was written with a round b, and from it came the flat ♭. The hard one was written with a square b, which over time split into two signs: the natural ♮ and the sharp ♯. The square b was also deformed into the letter H, which is why in German {B} is still called “H” today and {Bb} “B”.'},
 terms:{l32_semi:{match:{el:['ημιτόνιο'],en:['semitone']},def:{el:'Η μικρότερη απόσταση στο πιάνο: από ένα πλήκτρο στο αμέσως διπλανό του.',en:'The smallest distance on the piano: from one key to the very next.'}},
   l32_sharp:{match:{el:['δίεση'],en:['sharp']},def:{el:'Σημάδι ♯: ανεβάζει τη νότα κατά ένα ημιτόνιο.',en:'Sign ♯: raises a note by one semitone.'}},
   l32_flat:{match:{el:['ύφεση'],en:['flat']},def:{el:'Σημάδι ♭: κατεβάζει τη νότα κατά ένα ημιτόνιο.',en:'Sign ♭: lowers a note by one semitone.'}},
   l32_nat:{match:{el:['αναίρεση'],en:['natural']},def:{el:'Σημάδι ♮: ακυρώνει δίεση ή ύφεση.',en:'Sign ♮: cancels a sharp or flat.'}},
   l32_enh:{match:{el:['εναρμόνια'],en:['enharmonic']},def:{el:'Δύο ονόματα για τον ίδιο ήχο στο πιάνο, όπως {C#} και {Db}.',en:'Two names for the same sound on the piano, like {C#} and {Db}.'}},
   l32_acc:{match:{el:['σημεία αλλοίωσης'],en:['accidentals']},def:{el:'Διέσεις, υφέσεις και αναιρέσεις μπροστά από νότες· ισχύουν ως το τέλος του μέτρου.',en:'Sharps, flats and naturals in front of notes; they last until the end of the bar.'}}},
 takeaways:{el:['Δίεση ♯: ένα ημιτόνιο πάνω. Ύφεση ♭: ένα ημιτόνιο κάτω. Αναίρεση ♮: πίσω στο λευκό.','Κάθε μαύρο πλήκτρο έχει δύο ονόματα, π.χ. {C#} = {Db}.','Ένα σημείο αλλοίωσης ισχύει ως το τέλος του μέτρου.','Ανάμεσα σε {E}–{F} και {B}–{C} το ημιτόνιο είναι από λευκό σε λευκό.'],
            en:['Sharp ♯: a semitone up. Flat ♭: a semitone down. Natural ♮: back to the white key.','Every black key has two names, e.g. {C#} = {Db}.','An accidental lasts until the end of the bar.','Between {E}–{F} and {B}–{C} the semitone goes from white to white.']},
 secrets:{el:['<b>Κοίτα αριστερά της νότας.</b> Τα σημεία αλλοίωσης κρύβονται μπροστά από τη νότα, όχι πάνω της. Μάθε το μάτι να «σκανάρει» λίγο αριστερά πριν παίξει.','<b>Το χέρι μπαίνει μέσα.</b> Όταν έρχεται μαύρο πλήκτρο, φέρε όλο το χέρι λίγο πιο κοντά στο καπάκι, αντί να τεντώνεις μόνο ένα δάχτυλο.','<b>Μολύβι στη μέση του μέτρου.</b> Αν ξεχνάς μια δίεση που ισχύει ακόμα, σημείωσέ την με μολύβι στη δεύτερη νότα. Κάθε επαγγελματίας το κάνει.'],
          en:['<b>Look to the left of the note.</b> Accidentals hide in front of the note, not on it. Train your eye to scan slightly to the left before you play.','<b>The hand moves in.</b> When a black key comes, bring the whole hand a little closer to the fallboard, instead of stretching one finger.','<b>A pencil mid-bar.</b> If you forget a sharp that is still in force, pencil it in on the second note. Every professional does this.']},
 practice:{el:['Παίξε όλα τα μαύρα πλήκτρα μιας οκτάβας, από κάτω προς τα πάνω, λέγοντας τα ονόματα με διέσεις: {C#}, {D#}, {F#}, {G#}, {A#}.','Κατέβα πίσω λέγοντας τα ονόματα με υφέσεις: {Bb}, {Ab}, {Gb}, {Eb}, {Db}.','Παίξε τη «Δίεση και αναίρεση» τρεις φορές, λέγοντας φωναχτά «{F#}» και «{F}» στο μέτρο 3.','Παίξε το μοτίβο {Bb}–{A}–{C}–{B} αργά, και μετά ένα ημιτόνιο πιο ψηλά. Ποια ονόματα έχουν τώρα οι νότες;'],
           en:['Play all the black keys of one octave from bottom to top, naming them with sharps: {C#}, {D#}, {F#}, {G#}, {A#}.','Go back down naming them with flats: {Bb}, {Ab}, {Gb}, {Eb}, {Db}.','Play “Sharp and natural” three times, saying “{F#}” and “{F}” aloud in bar 3.','Play the motif {Bb}–{A}–{C}–{B} slowly, then a semitone higher. What are the note names now?']},
 quiz:{el:[['Ποιο είναι άλλο όνομα για το {C#};',['{Db}','{Cb}','{D#}'],0,'Το {C#} είναι ένα ημιτόνιο πάνω από το {C}, δηλαδή ένα ημιτόνιο κάτω από το {D}: το ίδιο πλήκτρο με το {Db}.'],
   ['Στο ίδιο μέτρο, μετά από ένα {F#}, εμφανίζεται ξανά ένα {F} χωρίς σημάδι. Τι παίζεις;',['{F}','{F#}','{G}'],1,'Το σημείο αλλοίωσης ισχύει ως το τέλος του μέτρου. Χρειάζεται αναίρεση για να γυρίσεις στο {F}.'],
   ['Από τι προήλθε το σύμβολο της ύφεσης;',['Από ένα στρογγυλό b','Από τον αριθμό 6','Από ένα τετράγωνο b'],0,'Το στρογγυλό b σήμαινε το «μαλακό» {Bb} και έγινε η ύφεση. Από το τετράγωνο b προήλθαν η αναίρεση και η δίεση.']],
  en:[['What is another name for {C#}?',['{Db}','{Cb}','{D#}'],0,'{C#} is a semitone above {C}, which is a semitone below {D}: the same key as {Db}.'],
   ['In the same bar, after an {F#}, another {F} appears without a sign. What do you play?',['{F}','{F#}','{G}'],1,'An accidental lasts until the end of the bar. You need a natural to go back to {F}.'],
   ['Where does the flat sign come from?',['A round b','The number 6','A square b'],0,'The round b stood for the “soft” {Bb} and became the flat. The natural and the sharp came from the square b.']]},
 teacher:[
  {el:'Η κλίμακα του {D} (με {F#}) εμφανίζεται εδώ μόνο ως θέση πέντε δακτύλων· οι κλίμακες και οι οπλισμοί έρχονται στο Επίπεδο 4 (μαθήματα 38–42).',en:'{D} with {F#} appears here only as a five-finger position; scales and key signatures come in Level 4 (lessons 38–42).'},
  {el:'ΑΙΤΗΜΑ ΓΙΑ ΤΗ ΜΗΧΑΝΗ: το κουίζ ονομάτων δείχνει ένα μόνο όνομα για κάθε μαύρο πλήκτρο (ένα κουμπί ανά πλήκτρο). Μια επιλογή flats:true ή εναλλαγή δίεσης/ύφεσης θα εξασκούσε και τα ονόματα με ύφεση· ως τότε το κείμενο ζητά να λέει ο μαθητής φωναχτά το άλλο όνομα.',en:'ENGINE REQUEST: the names quiz shows one name per black key (one button per key). A flats:true option, or alternating sharp/flat names, would also drill the flat names; until then the text asks the pupil to say the other name aloud.'},
  {el:'Πηγές: Wikipedia «Accidental (music)» (στρογγυλό/τετράγωνο b, H) και «BACH motif».',en:'Sources: Wikipedia “Accidental (music)” (round/square b, H) and “BACH motif”.'}]},

33:{
 range:['C2','C6'],
 ex:['pos','jump','rooms'],
 goals:{el:['Να μετακινείς το χέρι σε νέα θέση χωρίς να χάνεις τον χρόνο','Να χρησιμοποιείς τις παύσεις και τις μακριές νότες για να αλλάξεις θέση','Να κοιτάς την καινούργια θέση πριν φτάσει εκεί το χέρι','Να γνωρίσεις τη θέση του {G} και για τα δύο χέρια'],
        en:['Move your hand to a new position without losing time','Use rests and long notes to change position','Look at the new position before the hand gets there','Learn {G} position for both hands']},
 lede:{el:'Πέντε δάχτυλα, πέντε πλήκτρα: η θέση του {C} σε έφερε ως εδώ. Όμως το πιάνο έχει 88 πλήκτρα, και η μουσική θέλει να ταξιδέψει. Σήμερα μαθαίνεις να μετακομίζεις με το χέρι χωρίς να σταματά η μουσική.',
       en:'Five fingers, five keys: {C} position has brought you this far. But the piano has 88 keys, and music wants to travel. Today you learn to move house with your hand without the music stopping.'},
 body:H=>[
  H.sec({el:'Καινούργιο σπίτι: η θέση του {G}',en:'A new home: {G} position'}),
  H.p({el:'Μια <b>θέση πέντε δακτύλων</b> είναι πέντε διαδοχικά λευκά πλήκτρα κάτω από τα πέντε δάχτυλα. Ξέρεις ήδη τη θέση του {C}. Αν μετακινήσεις το χέρι τέσσερα λευκά πλήκτρα δεξιά, ο αντίχειρας του δεξιού πέφτει στο {G}4: αυτή είναι η <b>θέση του {G}</b>, {G}–{A}–{B}–{C}–{D}.',
       en:'A <b>five-finger position</b> is five neighbouring white keys under the five fingers. You already know {C} position. Move the hand four white keys to the right and the right thumb lands on {G}4: this is <b>{G} position</b>, {G}–{A}–{B}–{C}–{D}.'}),
  H.p({el:'Για το αριστερό, η θέση του {G} ξεκινά με τον μικρό στο {G}2: {G}2–{A}2–{B}2–{C}3–{D}3. Το σχήμα του χεριού δεν αλλάζει· αλλάζει μόνο η «διεύθυνση».',
       en:'For the left hand, {G} position starts with the little finger on {G}2: {G}2–{A}2–{B}2–{C}3–{D}3. The shape of the hand does not change; only the address does.'}),
  H.fig(H.kb({from:43,to:74,W:18,names:[43,48,55,60,67,72],marks:{43:{label:5,fill:'#16161a'},45:{label:4,fill:'#16161a'},47:{label:3,fill:'#16161a'},48:{label:2,fill:'#16161a'},50:{label:1,fill:'#16161a'},67:{label:1},69:{label:2},71:{label:3},72:{label:4},74:{label:5}},aria:'G position both hands'}),{el:'Θέση του {G}: αριστερό από το {G}2 (μαύροι κύκλοι), δεξί από το {G}4 (κόκκινοι).',en:'{G} position: left hand from {G}2 (black circles), right hand from {G}4 (red).'}),
  H.ex('seq',{id:'pos',title:{el:'Από σπίτι σε σπίτι',en:'From home to home'},seqs:[
    {notes:'C4 D4 E4 F4 G4',fingers:[1,2,3,4,5],hand:'R',label:{el:'Δεξί, θέση {C}',en:'Right hand, {C} position'}},
    {notes:'G4 A4 B4 C5 D5',fingers:[1,2,3,4,5],hand:'R',label:{el:'Δεξί, θέση {G}',en:'Right hand, {G} position'}},
    {notes:'C3 D3 E3 F3 G3',fingers:[5,4,3,2,1],hand:'L',label:{el:'Αριστερό, θέση {C}',en:'Left hand, {C} position'}},
    {notes:'G2 A2 B2 C3 D3',fingers:[5,4,3,2,1],hand:'L',label:{el:'Αριστερό, θέση {G}',en:'Left hand, {G} position'}}],
   text:{el:'Κάθε γραμμή σε άλλη θέση. Ανάμεσα στις γραμμές, σήκωσε το χέρι, ταξίδεψε από πάνω, και προσγειώσου απαλά με όλα τα δάχτυλα μαζί στο καινούργιο σπίτι.',en:'Each line is in a different position. Between lines, lift the hand, travel above the keys and land gently, all fingers together, in the new home.'}}),
  H.sec({el:'Πότε μετακομίζω',en:'When to move'}),
  H.p({el:'Το χέρι δεν μπορεί να μετακινηθεί στο κενό· χρειάζεται μια στιγμή που δεν παίζει. Οι συνθέτες σού τη δίνουν σχεδόν πάντα. Υπάρχουν τρεις συνηθισμένοι τρόποι:',
       en:'The hand cannot move out of nowhere; it needs a moment when it is not playing. Composers nearly always give you one. There are three usual ways:'}),
  H.ol([{el:'<b>Σε μια παύση.</b> Η πιο εύκολη περίπτωση: όσο μετράς τη σιωπή, το χέρι ταξιδεύει.',en:'<b>During a rest.</b> The easiest case: while you count the silence, the hand travels.'},
   {el:'<b>Στο τέλος μιας φράσης.</b> Η «ανάσα» του προηγούμενου μαθήματος είναι και η στιγμή της μετακόμισης.',en:'<b>At the end of a phrase.</b> The “breath” of the last lesson is also the moment to move.'},
   {el:'<b>Με άνοιγμα.</b> Για ένα μόνο πλήκτρο έξω από τη θέση, το χέρι δεν μετακομίζει· το δάχτυλο απλώνει λίγο και μετά επιστρέφει, όπως στο {C}–{E}–{G}–{A}.',en:'<b>By stretching.</b> For a single key outside the position, the hand does not move house; a finger reaches out a little and comes back, as in {C}–{E}–{G}–{A}.'}]),
  H.p({el:'Και ο χρυσός κανόνας: <b>πρώτα τα μάτια, μετά το χέρι</b>. Λίγο πριν από την αλλαγή, κοίτα το πλήκτρο όπου θα πέσει ο αντίχειρας (ή ο μικρός). Όταν το χέρι φτάσει, τα μάτια βρίσκονται ήδη εκεί.',
       en:'And the golden rule: <b>eyes first, then the hand</b>. Just before the change, look at the key where the thumb (or little finger) will land. When the hand arrives, the eyes are already there.'}),
  H.ex('read',{id:'jump',title:{el:'Μετακόμιση στην παύση',en:'Moving during the rest'},names:true,abc:`M:4/4
   L:1/4
   K:C
   !1!C D E F | !5!G2 z2 | !1!G A B c | !5!d2 z2 | !5!d c B A | !1!G2 z2 | !5!G F E D | !1!C4 |]`,
   text:{el:'Δεξί χέρι. Στις παύσεις, μετακίνησε το χέρι: θέση {C}, μετά {G}, και πάλι πίσω. Πρόσεξε ότι το {G}4 παίζεται μία φορά με το 5 και μία με το 1.',en:'Right hand. During the rests, move the hand: {C} position, then {G}, then back again. Notice that {G}4 is played once with finger 5 and once with finger 1.'}}),
  H.sec({el:'Δύο δωμάτια',en:'Two rooms'}),
  H.p({el:'Στο παρακάτω κομμάτι το δεξί πηγαίνει από τη θέση του {C} στη θέση του {G} και επιστρέφει. Το αριστερό μένει ακίνητο και κρατά τις ολόκληρες, δίνοντας στο δεξί την ησυχία που χρειάζεται για να μετακομίσει.',
       en:'In the piece below the right hand goes from {C} position to {G} position and comes back. The left hand stays still, holding whole notes, giving the right hand the calm it needs to move.'}),
  H.ex('piece',{id:'rooms',title:{el:'Δύο δωμάτια',en:'Two rooms'},sub:{el:'άσκηση για αλλαγή θέσης',en:'study in changing position'},
   abc:`X:1
   M:4/4
   L:1/4
   Q:1/4=88
   K:C
   V:1 clef=treble
   !1!C D E F | !5!G2 z2 | !1!G A B c | !5!d4 | d c B A | !1!G2 z2 | !5!G F E D | !1!C4 |]
   V:2 clef=bass
   !5!C,4 | C,4 | !1!G,4 | G,4 | G,4 | G,4 | G,4 | !5!C,4 |]`,
   text:{el:'Χρησιμοποίησε τις παύσεις των μέτρων 2 και 6 για να μετακινηθείς. Στο μέτρο 4 το {D}5 κρατά τέσσερις χτύπους: το χέρι μένει εκεί, γιατί η επόμενη φράση ξεκινά από το ίδιο πλήκτρο.',en:'Use the rests in bars 2 and 6 to move. In bar 4 the {D}5 lasts four beats: the hand stays there, because the next phrase starts on the same key.'}})],
 culture:{el:'Τα δάχτυλα δεν δούλευαν πάντα όπως σήμερα. Πριν από τον Μπαχ, οι παίκτες πληκτροφόρων χρησιμοποιούσαν σπάνια τον αντίχειρα και περνούσαν συχνά ένα δάχτυλο πάνω ή κάτω από ένα άλλο. Ο γιος του Μπαχ, Καρλ Φίλιπ Εμάνουελ, έγραψε ότι ο πατέρας του έκανε πολύ μεγαλύτερη χρήση του αντίχειρα· ερευνητές τον 20ό αιώνα αμφισβήτησαν πόσο ριζική ήταν η αλλαγή, γιατί τα σωζόμενα δακτυλισμένα έργα του κύκλου του χρησιμοποιούν ακόμη την παλιά τεχνική. Το 1716 ο Γάλλος Φρανσουά Κουπρέν εξέδωσε το <i>L’art de toucher le clavecin</i> («Η τέχνη να παίζεις τσέμπαλο»), με ασκήσεις και δακτυλισμούς για τα κομμάτια του. Ο στόχος ενός καλού δακτυλισμού είναι ίδιος από τότε: άνετη κίνηση, χωρίς να αλλάζει το χέρι θέση πιο συχνά απ’ όσο χρειάζεται.',
          en:'Fingers did not always work as they do today. Before Bach, keyboard players rarely used the thumb and often passed one finger over or under another. Bach’s son Carl Philipp Emanuel wrote that his father made much greater use of the thumb; 20th-century scholars questioned how radical the change was, since surviving fingerings from Bach’s circle still use the older technique. In 1716 the Frenchman François Couperin published <i>L’art de toucher le clavecin</i> (“The art of playing the harpsichord”), with exercises and fingerings for his pieces. The aim of good fingering has stayed the same ever since: comfortable movement, without changing hand position more often than necessary.'},
 terms:{l33_pos:{match:{el:['θέση πέντε δακτύλων'],en:['five-finger position']},def:{el:'Πέντε διαδοχικά πλήκτρα κάτω από τα πέντε δάχτυλα, π.χ. {C}–{G} ή {G}–{D}.',en:'Five neighbouring keys under the five fingers, e.g. {C}–{G} or {G}–{D}.'}}},
 takeaways:{el:['Θέση του {G}: δεξί από το {G}4 ως το {D}5, αριστερό από το {G}2 ως το {D}3.','Το χέρι μετακομίζει σε παύσεις, σε μακριές νότες ή στο τέλος φράσεων.','Για ένα μόνο πλήκτρο έξω από τη θέση αρκεί ένα μικρό άνοιγμα.','Πρώτα τα μάτια, μετά το χέρι.'],
            en:['{G} position: right hand from {G}4 to {D}5, left hand from {G}2 to {D}3.','The hand moves during rests, long notes or at the ends of phrases.','For a single key outside the position, a small stretch is enough.','Eyes first, then the hand.']},
 secrets:{el:['<b>Ταξίδεψε από πάνω.</b> Μη σέρνεις το χέρι πάνω στα πλήκτρα· σήκωσέ το λίγο, σαν αεροπλανάκι, και προσγειώσου με όλα τα δάχτυλα έτοιμα.','<b>Ο αντίχειρας οδηγεί.</b> Όταν πηγαίνεις δεξιά με το δεξί, κοίτα πού θα πέσει ο αντίχειρας· όταν πηγαίνεις αριστερά, ο μικρός. Τα άλλα δάχτυλα ακολουθούν.','<b>Μελέτησε μόνο τη μετακόμιση.</b> Παίξε την τελευταία νότα πριν και την πρώτη μετά, ξανά και ξανά, ώσπου η κίνηση να γίνει αυτόματη.'],
          en:['<b>Travel above.</b> Do not drag the hand across the keys; lift it slightly, like a little plane, and land with all fingers ready.','<b>The thumb leads.</b> When the right hand moves right, look where the thumb will land; when it moves left, the little finger. The other fingers follow.','<b>Practise only the move.</b> Play the last note before and the first note after, again and again, until the movement is automatic.']},
 practice:{el:['Βάλε το δεξί στη θέση του {C}, μετά στη θέση του {G}, πάνω-κάτω δέκα φορές χωρίς να παίξεις, μόνο ακουμπώντας τα πλήκτρα.','Κάνε το ίδιο με το αριστερό: {C}3 και {G}2.','Παίξε τη «Μετακόμιση στην παύση» με μετρονόμο στα 60. Η πρώτη νότα μετά την παύση πρέπει να έρθει ακριβώς στον χτύπο.','Παίξε τα «Δύο δωμάτια» με τα δύο χέρια. Το αριστερό μένει ήσυχο όσο ταξιδεύει το δεξί;'],
           en:['Place the right hand in {C} position, then {G} position, back and forth ten times without playing, just touching the keys.','Do the same with the left hand: {C}3 and {G}2.','Play “Moving during the rest” with a metronome at 60. The first note after the rest must land exactly on the beat.','Play “Two rooms” hands together. Does the left hand stay calm while the right travels?']},
 quiz:{el:[['Ποιες νότες είναι στη θέση του {G} του δεξιού;',['{G} {A} {B} {C} {D}','{G} {F} {E} {D} {C}','{G} {A} {B} {C#} {D}'],0,'Πέντε διαδοχικά λευκά πλήκτρα από το {G}: {G}, {A}, {B}, {C}, {D}.'],
   ['Ποια είναι η καλύτερη στιγμή για να αλλάξεις θέση;',['Στη μέση μιας γρήγορης φράσης','Σε μια παύση ή μια μακριά νότα','Ποτέ, πρέπει να τεντώσεις τα δάχτυλα'],1,'Όταν το χέρι δεν παίζει, σε παύση, μακριά νότα ή τέλος φράσης, μπορεί να ταξιδέψει χωρίς να χαθεί ο χρόνος.'],
   ['Τι κάνουν πρώτα τα μάτια σε μια αλλαγή θέσης;',['Κοιτάζουν το χέρι που φεύγει','Κοιτάζουν το πλήκτρο όπου θα προσγειωθεί το χέρι','Κλείνουν'],1,'Πρώτα τα μάτια βρίσκουν τον στόχο, μετά πηγαίνει το χέρι. Έτσι η προσγείωση είναι σίγουρη.']],
  en:[['Which notes are in right-hand {G} position?',['{G} {A} {B} {C} {D}','{G} {F} {E} {D} {C}','{G} {A} {B} {C#} {D}'],0,'Five neighbouring white keys from {G}: {G}, {A}, {B}, {C}, {D}.'],
   ['What is the best moment to change position?',['In the middle of a fast phrase','During a rest or a long note','Never; you must stretch the fingers'],1,'When the hand is not playing, during a rest, a long note or the end of a phrase, it can travel without losing time.'],
   ['What do the eyes do first in a position change?',['Watch the hand that is leaving','Look at the key where the hand will land','Close'],1,'First the eyes find the target, then the hand goes. That makes the landing safe.']]},
 teacher:[
  {el:'Το μάθημα έχει εύρος πιάνου {C}2–{C}6, για να χωρά η θέση του {G}2 του αριστερού.',en:'The lesson uses a {C}2–{C}6 keyboard so the left hand’s {G}2 position fits.'},
  {el:'Το πέρασμα του αντίχειρα (ο τέταρτος τρόπος αλλαγής θέσης) μένει σκόπιμα για το μάθημα 40.',en:'Thumb-under (the fourth way of changing position) is deliberately left for lesson 40.'},
  {el:'Για την ιστορία του αντίχειρα ακολουθώ τη Wikipedia («Fingering (music)»), που αναφέρει και την αμφισβήτηση (Lindley, Boxall).',en:'For the history of the thumb I follow Wikipedia (“Fingering (music)”), which also reports the doubts (Lindley, Boxall).'}]},

34:{
 ex:['cnt','run','brook'],
 goals:{el:['Να αναγνωρίζεις το δέκατο έκτο στην παρτιτούρα','Να μετράς «1-ε-και-α» και να χωρίζεις τον χτύπο σε τέσσερα ίσα κομμάτια','Να παίζεις τέσσερις ομοιόμορφες νότες σε έναν χτύπο','Να συνδυάζεις δέκατα έκτα στο δεξί με ήρεμο αριστερό'],
        en:['Recognise sixteenth notes in the score','Count “1-e-and-a” and split the beat into four equal parts','Play four even notes in one beat','Combine sixteenths in the right hand with a calm left hand']},
 lede:{el:'Το τέταρτο είναι ένα βήμα, το όγδοο δύο βήματα στον ίδιο χρόνο. Το δέκατο έκτο είναι τέσσερα: το μικρό τρέξιμο της μουσικής. Δεν χρειάζεται βιασύνη· χρειάζεται ίσα βήματα.',
       en:'A quarter note is one step; eighth notes are two steps in the same time. Sixteenths are four: the little run of music. They need no hurry; they need even steps.'},
 body:H=>[
  H.sec({el:'Τέσσερα σε έναν χτύπο',en:'Four in one beat'}),
  H.p({el:'Κάθε φορά που διαιρείς τον χτύπο, οι νότες μοιάζουν περισσότερο με σκαλοπάτια μιας ίδιας σκάλας. Ένα <b>τέταρτο</b> πιάνει έναν χτύπο. Δύο όγδοα μοιράζονται τον χτύπο στα δύο. Τέσσερα <b>δέκατα έκτα</b> τον μοιράζουν στα τέσσερα.',
       en:'Each time you divide the beat, the notes look more like steps of the same staircase. A <b>quarter note</b> takes one beat. Two eighths split the beat in two. Four <b>sixteenth notes</b> split it in four.'}),
  H.p({el:'Το δέκατο έκτο έχει γεμάτο κεφάλι και ουρά με <b>δύο σημαιάκια</b>. Όταν έρχονται σε ομάδες, τα σημαιάκια γίνονται <b>δύο οριζόντιες γραμμές</b> που ενώνουν τις ουρές· το όγδοο έχει μία. Έτσι το μάτι βλέπει αμέσως πόσο γρήγορα κινείται κάθε ομάδα.',
       en:'A sixteenth note has a filled head and a stem with <b>two flags</b>. When they come in groups, the flags become <b>two horizontal beams</b> joining the stems; an eighth note has one. So the eye sees at once how fast each group moves.'}),
  H.notation(`M:4/4
   L:1/16
   K:C
   C4 C4 C4 C4 | C2C2 C2C2 C2C2 C2C2 | CCCC CCCC CCCC CCCC | C16 |]`,{el:'Ο ίδιος χτύπος διαιρεμένος: τέταρτα, όγδοα, δέκατα έκτα, και ένα ολόκληρο για ανάσα.',en:'The same beat divided: quarters, eighths, sixteenths, and a whole note to breathe.'}),
  H.sec({el:'Μετράμε «1-ε-και-α»',en:'Counting “1-e-and-a”'}),
  H.p({el:'Για τα όγδοα λέγαμε «1-και-2-και». Για τα δέκατα έκτα προσθέτουμε δύο συλλαβές ακόμη: <b>«1-ε-και-α, 2-ε-και-α…»</b>. Ο αριθμός πέφτει πάνω στον χτύπο, το «και» στη μέση, και το «ε» και το «α» ανάμεσα. Οι τέσσερις συλλαβές πρέπει να είναι εντελώς ίσες, σαν ένα μικρό τικ-τακ.',
       en:'For eighths we said “1-and-2-and”. For sixteenths we add two more syllables: <b>“1-e-and-a, 2-e-and-a…”</b>. The number falls on the beat, the “and” in the middle, and “e” and “a” in between. The four syllables must be perfectly even, like a little tick-tock.'}),
  H.p({el:'Ένας εύκολος τρόπος να το νιώσεις: πες μια λέξη τεσσάρων συλλαβών με ίσα βήματα σε κάθε χτύπο, για παράδειγμα «κα-λο-και-ρι» ή «wa-ter-me-lon». Το πόδι χτυπά μόνο στην πρώτη συλλαβή.',
       en:'An easy way to feel it: say a four-syllable word with even steps on each beat, for example “wa-ter-me-lon”. Your foot taps only on the first syllable.'}),
  H.ex('compare',{id:'cnt',title:{el:'Άκου και παίξε: τέσσερα στον χτύπο',en:'Listen and play: four to a beat'},show:true,rhythm:true,tempo:60,phrases:['L:1/16\nK:C\nCDEF G4 GFED C4|','L:1/16\nK:C\nC2D2 EFGF E2D2 C4|','L:1/16\nK:C\nEDCD E4 EDCD C4|'],
   text:{el:'Η εφαρμογή συγκρίνει και τις νότες και τον ρυθμό. Μέτρα «1-ε-και-α» από μέσα σου πριν παίξεις.',en:'The app compares both the notes and the rhythm. Count “1-e-and-a” silently before you play.'}}),
  H.ex('read',{id:'run',title:{el:'Μικρό τρέξιμο',en:'A little run'},names:true,abc:`M:2/4
   L:1/16
   K:C
   !1!CDEF !5!G4 | GFED !1!C4 | !3!EFGF E2D2 | !1!C8 |]`,
   text:{el:'Δεξί χέρι στη θέση του {C}. Τα δέκατα έκτα δεν είναι «γρήγορα», είναι «πυκνά»: παίξ’ τα αργά, με το ίδιο βάρος σε κάθε δάχτυλο.',en:'Right hand in {C} position. Sixteenths are not “fast”, they are “close together”: play them slowly, with the same weight in every finger.'}}),
  H.sec({el:'Ομοιόμορφα, όχι γρήγορα',en:'Even, not fast'}),
  H.p({el:'Το πιο συνηθισμένο λάθος με τα δέκατα έκτα είναι να «κυλούν» προς τα μπρος: το πρώτο έρχεται στην ώρα του και τα άλλα τρία τρέχουν να το προλάβουν. Ένα άλλο είναι ένα δάχτυλο, συνήθως το 4 ή το 5, να ακούγεται πιο αδύνατο. Και τα δύο διορθώνονται με τον ίδιο τρόπο: <b>αργό τέμπο</b>, και αυτί που ακούει κάθε νότα.',
       en:'The most common mistake with sixteenths is to let them tumble forward: the first arrives on time and the other three rush to catch up. Another is one finger, usually 4 or 5, sounding weaker. Both are fixed the same way: <b>a slow tempo</b>, and an ear that listens to every note.'}),
  H.p({el:'Στο παρακάτω κομμάτι το δεξί κυλά σαν ρυάκι και το αριστερό κρατά μισά, σαν τις πέτρες της όχθης. Ξεκίνα με τον μετρονόμο αργά· η ταχύτητα θα έρθει μόνη της.',
       en:'In the piece below the right hand flows like a brook and the left holds half notes, like the stones on the bank. Start slowly with the metronome; speed will come by itself.'}),
  H.ex('piece',{id:'brook',title:{el:'Το ρυάκι',en:'The brook'},sub:{el:'άσκηση σε δέκατα έκτα',en:'study in sixteenth notes'},metronome:true,
   abc:`X:1
   M:2/4
   L:1/16
   Q:1/4=60
   K:C
   V:1 clef=treble
   !1!CDEF !5!G2E2 | !4!FEDC !2!D4 | !3!EFGF E2C2 | !2!DEDC D4 | !1!CDEF !5!G2E2 | !4!FEDC D2E2 | FEDC DEFD | !1!C8 |]
   V:2 clef=bass
   !5!C,8 | !1!G,8 | !5!C,8 | !1!G,8 | !5!C,8 | !1!G,8 | G,8 | !5!C,8 |]`,
   text:{el:'Ο μετρονόμος είναι ήδη αναμμένος. Το αριστερό πατά μόνο στην αρχή κάθε μέτρου, μαζί με το πρώτο δέκατο έκτο του δεξιού.',en:'The metronome is already on. The left hand presses only at the start of each bar, together with the right hand’s first sixteenth.'}})],
 culture:{el:'Τα ονόματα των αξιών αλλάζουν από γλώσσα σε γλώσσα. Στα αμερικανικά αγγλικά, όπως και στα ελληνικά, τα ονόματα είναι κλάσματα: «sixteenth note», δέκατο έκτο. Στα βρετανικά αγγλικά οι νότες έχουν παλιά ονόματα που θυμίζουν την ιστορία τους, και το δέκατο έκτο λέγεται «semiquaver». Η νότα αυτή είναι η απόγονος της <i>semifusa</i> της «μετρικής» σημειογραφίας του Μεσαίωνα και της Αναγέννησης, που εμφανίζεται για πρώτη φορά σε χειρόγραφα του 15ου αιώνα. Τότε οι νότες γράφονταν με κεφάλια σε σχήμα ρόμβου, και οι πολύ γρήγορες αξίες ήταν ακόμα σπάνιες.',
          en:'The names of note values change from language to language. In American English, as in Greek, the names are fractions: “sixteenth note”. In British English the notes keep old names that recall their history, and the sixteenth is called a “semiquaver”. The note descends from the <i>semifusa</i> of the mensural notation of the Middle Ages and Renaissance, first found in 15th-century manuscripts. Notes were then written with diamond-shaped heads, and very fast values were still rare.'},
 terms:{l34_16:{match:{el:['δέκατα έκτα','δέκατο έκτο'],en:['sixteenth notes','sixteenth note']},def:{el:'Νότα με δύο σημαιάκια ή δύο γραμμές ένωσης· τέσσερα δέκατα έκτα χωρούν σε ένα τέταρτο.',en:'A note with two flags or two beams; four sixteenths fit into one quarter note.'}}},
 takeaways:{el:['Τέσσερα δέκατα έκτα = ένα τέταρτο = ένας χτύπος (στο 2/4, 3/4, 4/4).','Δύο σημαιάκια ή δύο γραμμές ένωσης: δέκατο έκτο. Μία: όγδοο.','Μετράμε «1-ε-και-α», με τέσσερις εντελώς ίσες συλλαβές.','Τα δέκατα έκτα θέλουν ομοιομορφία, όχι ταχύτητα.'],
            en:['Four sixteenths = one quarter = one beat (in 2/4, 3/4, 4/4).','Two flags or two beams: a sixteenth. One: an eighth.','We count “1-e-and-a”, with four perfectly even syllables.','Sixteenths need evenness, not speed.']},
 secrets:{el:['<b>Παίξε με ρυθμούς.</b> Μελέτησε μια ομάδα δέκατων έκτων «μακρύ-κοντό» και μετά «κοντό-μακρύ». Όταν ξαναγυρίσεις στα ίσα, θα βγαίνουν πιο ομοιόμορφα.','<b>Σκέψου την ομάδα, όχι τη νότα.</b> Τα τέσσερα δέκατα έκτα είναι μία κίνηση με αρχή και προορισμό: από τον χτύπο προς τον επόμενο χτύπο.','<b>Μικρά δάχτυλα κοντά στα πλήκτρα.</b> Όσο πιο κοντά μένουν τα δάχτυλα, τόσο πιο εύκολα παίζουν ίσα. Δεν χρειάζεται να σηκώνονται ψηλά.'],
          en:['<b>Practise in rhythms.</b> Play a group of sixteenths “long-short”, then “short-long”. When you go back to even, they come out more even.','<b>Think of the group, not the note.</b> Four sixteenths are one gesture with a start and a destination: from one beat towards the next.','<b>Small fingers close to the keys.</b> The closer the fingers stay, the more evenly they play. They do not need to lift high.']},
 practice:{el:['Χτύπα στο τραπέζι τέσσερα ίσα χτυπήματα σε κάθε κλικ του μετρονόμου στα 60, λέγοντας «1-ε-και-α». Δύο λεπτά.','Παίξε {C}-{D}-{E}-{F} {G} με το δεξί: τέσσερα δέκατα έκτα και ένα τέταρτο. Μετά {G}-{F}-{E}-{D} {C}. Και με το αριστερό.','Παίξε το «Μικρό τρέξιμο» με μετρονόμο στα 50· ανέβασε στα 60 όταν είναι εντελώς ίσο.','Παίξε «Το ρυάκι» πρώτα με το δεξί, μετά και με τα δύο χέρια, στο αργό τέμπο.'],
           en:['Tap four even taps on a table for every metronome click at 60, saying “1-e-and-a”. Two minutes.','Play {C}-{D}-{E}-{F} {G} with the right hand: four sixteenths and a quarter. Then {G}-{F}-{E}-{D} {C}. And with the left.','Play “A little run” with the metronome at 50; go up to 60 when it is completely even.','Play “The brook” first with the right hand, then hands together, at the slow tempo.']},
 quiz:{el:[['Πόσα δέκατα έκτα χωρούν σε ένα τέταρτο;',['Δύο','Τέσσερα','Οκτώ'],1,'Ένα τέταρτο = δύο όγδοα = τέσσερα δέκατα έκτα.'],
   ['Πώς μετράμε τα δέκατα έκτα σε έναν χτύπο;',['«1-και»','«1-ε-και-α»','«1-2-3-4»'],1,'Ο αριθμός στον χτύπο, το «και» στη μέση, το «ε» και το «α» ανάμεσα: τέσσερις ίσες συλλαβές.'],
   ['Τι δείχνουν δύο οριζόντιες γραμμές που ενώνουν τις ουρές των νοτών;',['Όγδοα','Δέκατα έκτα','Ότι οι νότες παίζονται legato'],1,'Μία γραμμή ένωσης σημαίνει όγδοα, δύο γραμμές δέκατα έκτα. Το legato σημειώνεται με λιγκάρισμα, όχι με γραμμή ένωσης.']],
  en:[['How many sixteenths fit into a quarter note?',['Two','Four','Eight'],1,'One quarter = two eighths = four sixteenths.'],
   ['How do we count sixteenths in one beat?',['“1-and”','“1-e-and-a”','“1-2-3-4”'],1,'The number on the beat, “and” in the middle, “e” and “a” in between: four even syllables.'],
   ['What do two horizontal beams joining the stems show?',['Eighth notes','Sixteenth notes','That the notes are legato'],1,'One beam means eighths, two beams sixteenths. Legato is shown by a slur, not by a beam.']]},
 teacher:[
  {el:'Όλα τα κομμάτια σε ♩ = 60 με επιλογή «αργά» από το ρυθμιστικό· το «Ρυάκι» έχει τον μετρονόμο ήδη αναμμένο.',en:'All pieces at ♩ = 60, with slower tempi on the slider; “The brook” starts with the metronome on.'},
  {el:'Δεν χρησιμοποίησα την άσκηση «rhythm» για δέκατα έκτα: με κλασματικό μοτίβο οι ετικέτες μέτρησης δείχνουν δεκαδικούς. Αν η μηχανή αποκτήσει ετικέτες «1 ε & α», αξίζει μία άσκηση ΤΑΠ εδώ.',en:'I did not use the “rhythm” exercise for sixteenths: with a fractional pattern the count labels show decimals. If the engine gains “1 e & a” labels, a TAP exercise would fit here.'},
  {el:'Το «κα-λο-και-ρι» είναι η ελληνική εκδοχή της εικόνας «wa-ter-me-lon».',en:'«κα-λο-και-ρι» is the Greek version of the “wa-ter-me-lon” image.'}]},

35:{
 ex:['auld','syn','offbeat'],
 goals:{el:['Να ξεκινάς ένα κομμάτι με ανάκρουση, πριν από τον πρώτο χτύπο','Να μετράς σωστά το ελλιπές πρώτο και τελευταίο μέτρο','Να νιώθεις τη συγκοπή: τον τόνο που πέφτει ανάμεσα στους χτύπους','Να κρατάς σταθερό τον χτύπο ενώ η μελωδία «σκοντάφτει» επίτηδες'],
        en:['Start a piece with an upbeat, before beat one','Count the incomplete first and last bars correctly','Feel syncopation: the accent that falls between the beats','Keep a steady beat while the melody “stumbles” on purpose']},
 lede:{el:'Δεν ξεκινούν όλα τα τραγούδια στο «ένα». Πολλά παίρνουν φόρα με μια-δυο νότες πριν, όπως παίρνεις ανάσα πριν μιλήσεις. Και κάποια παίζουν κρυφτό με τον χτύπο, τονίζοντας εκεί που δεν το περιμένεις.',
       en:'Not every song starts on “one”. Many take a run-up of a note or two before it, the way you take a breath before speaking. And some play hide-and-seek with the beat, accenting where you least expect it.'},
 body:H=>[
  H.sec({el:'Η ανάκρουση',en:'The upbeat'}),
  H.p({el:'Μια νότα (ή λίγες νότες) πριν από τον πρώτο δυνατό χτύπο λέγεται <b>ανάκρουση</b>. Στην παρτιτούρα το πρώτο μέτρο φαίνεται «ελλιπές»: σε ένα κομμάτι σε 4/4 μπορεί να έχει μόνο έναν χτύπο. Αυτός ο χτύπος είναι ο <b>τέταρτος</b> του μέτρου· μετράς «1-2-3» από μέσα σου και παίζεις στο «4».',
       en:'A note (or a few notes) before the first strong beat is called an <b>upbeat</b>. In the score the first bar looks incomplete: in a piece in 4/4 it may have only one beat. That beat is the <b>fourth</b> of the bar; you count “1-2-3” silently and play on “4”.'}),
  H.p({el:'Συνήθως το τελευταίο μέτρο είναι επίσης ελλιπές, και μαζί με την ανάκρουση κάνει ένα ολόκληρο μέτρο. Έτσι, αν το κομμάτι επαναληφθεί, ο λογαριασμός βγαίνει σωστός. Το ίδιο κάνει και η γλώσσα: στο «ευ-χα-ρι-<b>στώ</b>» οι πρώτες συλλαβές τρέχουν προς τον τόνο.',
       en:'Usually the last bar is incomplete too, and together with the upbeat it makes one whole bar. So if the piece repeats, the count comes out right. Language does the same: in “a-<b>gain</b>” or “to-<b>day</b>” the first syllable runs towards the stress.'}),
  H.ex('piece',{id:'auld',title:'Auld Lang Syne',sub:{el:'σκωτσέζικη παραδοσιακή μελωδία · διασκευή για αρχάριους',en:'Scottish traditional melody · arranged for beginners'},
   abc:`X:1
   M:4/4
   L:1/4
   Q:1/4=72
   K:C
   V:1 clef=treble
   z | !1!C3/2 C/ C !3!E | !2!D3/2 C/ D E | C3/2 C/ E !4!G | !5!A3 A | !4!G3/2 !3!E/ E !1!C | !2!D3/2 C/ D E | !1!C3/2 z/ z2 | C3 |]
   V:2 clef=bass
   !2!G, | z4 | z4 | z4 | z4 | z4 | z4 | z3/2 !1!A,/ A, !2!G, | !5!C,3 |]`,
   text:{el:'Το αριστερό παίζει την ανάκρουση {G}3 στο «4», και αργότερα τις χαμηλές νότες του μέτρου 7. Το δεξί, με τα δάχτυλα 1-2-3-4-5 στα {C}-{D}-{E}-{G}-{A}, παίζει τα υπόλοιπα. Το τελευταίο μέτρο έχει μόνο τρεις χτύπους.',en:'The left hand plays the upbeat {G}3 on “4”, and later the low notes of bar 7. The right hand, with fingers 1-2-3-4-5 on {C}-{D}-{E}-{G}-{A}, plays the rest. The last bar has only three beats.'}}),
  H.sec({el:'Η συγκοπή',en:'Syncopation'}),
  H.p({el:'Στο 4/4 οι χτύποι 1 και 3 είναι δυνατοί, οι 2 και 4 ασθενείς. Το αυτί περιμένει τις σημαντικές νότες στους δυνατούς χτύπους. <b>Συγκοπή</b> λέμε όταν μια νότα ξεκινά σε ασθενές σημείο και κρατά πάνω από το δυνατό, ώστε ο τόνος να «μετακινείται» εκεί που δεν τον περιμένεις.',
       en:'In 4/4, beats 1 and 3 are strong, 2 and 4 weak. The ear expects important notes on the strong beats. <b>Syncopation</b> is when a note starts on a weak point and lasts across the strong one, so the accent shifts to where you do not expect it.'}),
  H.p({el:'Το πιο απλό σχήμα συγκοπής είναι <b>κοντό – μακρύ – κοντό</b>: ένα τέταρτο, ένα μισό, ένα τέταρτο. Το μισό ξεκινά στο 2 και καλύπτει το 3, που μένει «σιωπηλό». Για να το παίξεις σωστά πρέπει να νιώθεις το 3 μέσα σου, ακόμη κι αν δεν το ακούς.',
       en:'The simplest syncopated pattern is <b>short – long – short</b>: a quarter, a half, a quarter. The half note starts on 2 and covers 3, which stays silent. To play it right you must feel beat 3 inside you, even though you do not hear it.'}),
  H.notation(`M:4/4
   L:1/4
   K:C
   C D E F | C D2 E | C2 E2 | C E2 E |]`,{el:'Μέτρα 1 και 3: οι νότες πάνω στους χτύπους. Μέτρα 2 και 4: η μεσαία νότα ξεκινά σε ασθενή χτύπο και κρατά πάνω από τον δυνατό.',en:'Bars 1 and 3: notes on the beats. Bars 2 and 4: the middle note starts on a weak beat and lasts across a strong one.'}),
  H.ex('rhythm',{id:'syn',title:{el:'Κοντό – μακρύ – κοντό',en:'Short – long – short'},meter:[4,4],pattern:[1,2,1,1,2,1],bpm:76,
   text:{el:'Πάτα ΤΑΠ στις αρχές των νοτών. Στα μισά, άσε το κλικ του δυνατού χτύπου να περάσει χωρίς να πατήσεις· μέτρα το μέσα σου.',en:'Press TAP at the start of each note. On the half notes, let the strong-beat click go by without tapping; count it inside.'}}),
  H.ex('piece',{id:'offbeat',title:{el:'Ανάμεσα στους χτύπους',en:'Between the beats'},sub:{el:'άσκηση σε συγκοπή',en:'study in syncopation'},
   abc:`X:1
   M:4/4
   L:1/8
   Q:1/4=76
   K:C
   V:1 clef=treble
   !1!C !3!E2 E !5!G2 G2 | !4!F !2!D2 D !4!F2 F2 | !3!E !5!G2 G !3!E2 !1!C2 | !2!D8 | !1!C !3!E2 E !5!G2 G2 | !4!F !2!D2 D !4!F2 !2!D2 | !3!E D2 D !1!C2 !2!D2 | !1!C8 |]
   V:2 clef=bass
   !5!C,2 !3!E,2 !1!G,2 E,2 | !4!D,2 !2!F,2 !1!G,2 F,2 | !5!C,2 E,2 G,2 E,2 | !4!D,2 F,2 G,2 F,2 | !5!C,2 E,2 G,2 E,2 | !4!D,2 F,2 G,2 F,2 | D,2 F,2 G,2 F,2 | !5!C,8 |]`,
   text:{el:'Το αριστερό παίζει σταθερά τέταρτα: είναι ο χτύπος. Το δεξί πατά ανάμεσά τους, στο «και». Μάθε πρώτα το αριστερό μόνο του, ώσπου να κυλά χωρίς σκέψη.',en:'The left hand plays steady quarter notes: it is the beat. The right hand presses between them, on the “and”. Learn the left hand alone first, until it runs without thought.'}})],
 culture:{el:['Η λέξη <b>ανάκρουση</b> είναι ελληνική: η <i>anacrusis</i> των αγγλικών βγαίνει από το αρχαίο «ἀνάκρουσις», που σημαίνει «σπρώξιμο προς τα πάνω». Ο όρος ήρθε στη μουσική από την ποίηση, όπου περιγράφει τις άτονες συλλαβές πριν από τον πρώτο τόνο του στίχου. Οι Γερμανοί τη λένε <i>Auftakt</i>. Το πιο γνωστό παράδειγμα στον κόσμο είναι το «Happy Birthday»: το «Hap-py» είναι η ανάκρουση και ο τόνος πέφτει στο «<b>Birth</b>-day».','Η συγκοπή δεν είναι εφεύρεση της τζαζ. Υπάρχει στην ευρωπαϊκή μουσική τουλάχιστον από τον Μεσαίωνα: τη βρίσκουμε σε ιταλικά και γαλλικά έργα του 14ου αιώνα. Ο Μπαχ τη χρησιμοποιούσε συνεχώς, και ο Μπετόβεν στο πρώτο μέρος της Συμφωνίας «Ηρωική» σπάει με συγκοπές τον τρίσημο χτύπο. Τον 20ό αιώνα το ράγκταϊμ και η τζαζ την έκαναν σήμα κατατεθέν τους· θα τη συναντήσεις ξανά στο Επίπεδο 6.'],
          en:['The word <b>anacrusis</b> comes from the ancient Greek <i>anákrousis</i>, meaning “pushing up”. The term came into music from poetry, where it describes the unstressed syllables before the first stress of a line. Germans call it <i>Auftakt</i>. The best-known example in the world is “Happy Birthday”: “Hap-py” is the upbeat and the stress falls on “<b>Birth</b>-day”.','Syncopation was not invented by jazz. It has been part of European music at least since the Middle Ages: we find it in Italian and French works of the 14th century. Bach used it constantly, and Beethoven breaks up the three-beat pulse with syncopations in the first movement of his “Eroica” Symphony. In the 20th century ragtime and jazz made it their trademark; you will meet it again in Level 6.']},
 terms:{l35_up:{match:{el:['ανάκρουση'],en:['upbeat','anacrusis']},def:{el:'Νότα ή νότες πριν από τον πρώτο δυνατό χτύπο ενός κομματιού ή μιας φράσης.',en:'A note or notes before the first strong beat of a piece or a phrase.'}},
   l35_syn:{match:{el:['συγκοπή'],en:['syncopation']},def:{el:'Τόνος σε ασθενές σημείο του μέτρου, συνήθως με νότα που κρατά πάνω από τον επόμενο δυνατό χτύπο.',en:'An accent on a weak point of the bar, usually a note lasting across the next strong beat.'}}},
 takeaways:{el:['Ανάκρουση: νότες πριν από τον πρώτο δυνατό χτύπο. Μέτρα τους χτύπους που λείπουν από μέσα σου.','Η ανάκρουση και το τελευταίο μέτρο μαζί κάνουν συνήθως ένα ολόκληρο μέτρο.','Συγκοπή: η νότα ξεκινά σε ασθενές σημείο και κρατά πάνω από το δυνατό.','Στη συγκοπή ο χτύπος δεν σταματά· απλώς δεν ακούγεται. Νιώσ’ τον μέσα σου.'],
            en:['Upbeat: notes before the first strong beat. Count the missing beats silently.','The upbeat and the last bar usually add up to one whole bar.','Syncopation: the note starts on a weak point and lasts across the strong one.','In syncopation the beat does not stop; it just is not heard. Feel it inside.']},
 secrets:{el:['<b>Μέτρα ένα ολόκληρο μέτρο πριν.</b> Πριν από μια ανάκρουση, μέτρα «1-2-3-4, 1-2-3» και μπες στο «4». Έτσι η πρώτη νότα έχει ήδη τον σωστό χρόνο.','<b>Η ανάκρουση είναι ελαφριά.</b> Οδηγεί προς τον πρώτο χτύπο, δεν είναι ο πρώτος χτύπος. Παίξ’ την λίγο πιο απαλά από τη νότα που ακολουθεί.','<b>Πόδι για τον χτύπο, χέρια για τη συγκοπή.</b> Χτύπα απαλά το πόδι στους χτύπους όσο μελετάς. Αν το πόδι ακολουθήσει τα χέρια, ο χτύπος χάθηκε.'],
          en:['<b>Count a whole bar before.</b> Before an upbeat, count “1-2-3-4, 1-2-3” and come in on “4”. That way the first note already has the right timing.','<b>The upbeat is light.</b> It leads to beat one; it is not beat one. Play it a little softer than the note that follows.','<b>Foot for the beat, hands for the syncopation.</b> Tap your foot gently on the beats as you practise. If the foot follows the hands, the beat is lost.']},
 practice:{el:['Τραγούδησε το «Auld Lang Syne» χτυπώντας παλαμάκια στους χτύπους. Σε ποια συλλαβή πέφτει το πρώτο παλαμάκι;','Παίξε το «Auld Lang Syne» αργά, με το αριστερό στην ανάκρουση. Μέτρα φωναχτά «1-2-3» πριν μπεις.','Κάνε την άσκηση «Κοντό – μακρύ – κοντό» χτυπώντας παλαμάκια, μετά στο ΤΑΠ.','Μάθε το «Ανάμεσα στους χτύπους» με τη σειρά: αριστερό μόνο, δεξί μόνο, μετά μαζί στο πιο αργό τέμπο.'],
           en:['Sing “Auld Lang Syne” clapping on the beats. On which syllable does the first clap fall?','Play “Auld Lang Syne” slowly, with the left hand on the upbeat. Count “1-2-3” aloud before you come in.','Do “Short – long – short” clapping first, then on TAP.','Learn “Between the beats” in order: left hand alone, right hand alone, then together at the slowest tempo.']},
 quiz:{el:[['Ένα κομμάτι σε 4/4 ξεκινά με ανάκρουση ενός χτύπου. Ποιος χτύπος του μέτρου είναι;',['Ο πρώτος','Ο τέταρτος','Ο δεύτερος'],1,'Η ανάκρουση είναι το τέλος ενός «φανταστικού» μέτρου: μετράς 1-2-3 από μέσα σου και παίζεις στο 4.'],
   ['Τέταρτο, μισό, τέταρτο στο 4/4. Πού ξεκινά το μισό;',['Στο 1','Στο 2','Στο 3'],1,'Το πρώτο τέταρτο πιάνει το 1, το μισό ξεκινά στο 2 και καλύπτει το 3. Αυτό είναι συγκοπή.'],
   ['Από ποια τέχνη ήρθε ο όρος «ανάκρουση»;',['Από την ποίηση','Από τη ζωγραφική','Από τον χορό'],0,'Στην ποίηση περιγράφει τις άτονες συλλαβές πριν από τον πρώτο τόνο του στίχου· από εκεί πέρασε στη μουσική.']],
  en:[['A piece in 4/4 starts with a one-beat upbeat. Which beat of the bar is it?',['The first','The fourth','The second'],1,'The upbeat is the end of an imaginary bar: you count 1-2-3 silently and play on 4.'],
   ['Quarter, half, quarter in 4/4. Where does the half note start?',['On 1','On 2','On 3'],1,'The first quarter takes beat 1; the half starts on 2 and covers 3. That is syncopation.'],
   ['From which art did the term “anacrusis” come?',['Poetry','Painting','Dance'],0,'In poetry it describes the unstressed syllables before the first stress of a line; from there it passed into music.']]},
 teacher:[
  {el:'«Auld Lang Syne»: πεντατονική σκωτσέζικη παραδοσιακή μελωδία, τυπωμένη με αυτούς τους στίχους το 1799 (Thomson)· οι στίχοι του Burns (1788) δεν χρησιμοποιούνται. Ελεύθερη. Μεταφορά σε {C}: το δεξί παίζει {C}–{D}–{E}–{G}–{A} (1-2-3-4-5), και το αριστερό τα {G}3/{A}3 (ανάκρουση και μέτρο 7). Έλεγξε τη μελωδία.',en:'“Auld Lang Syne”: pentatonic Scottish traditional tune, printed with these words in 1799 (Thomson); Burns’s words (1788) are not used. Public domain. Transposed to {C}: the right hand plays {C}–{D}–{E}–{G}–{A} (1-2-3-4-5), the left hand the {G}3/{A}3 (upbeat and bar 7). Please check the tune.'},
  {el:'Σκέφτηκα το «Oh! Susanna» (Foster, 1848) για την ανάκρουση, αλλά οι αρχικοί του στίχοι είναι ρατσιστικοί· το απέφυγα για ένα παγκόσμιο μάθημα.',en:'I considered “Oh! Susanna” (Foster, 1848) for the upbeat, but its original words are racist; I avoided it for a worldwide course.'},
  {el:'Το «Happy Birthday» αναφέρεται μόνο ως παράδειγμα (Wikipedia «Anacrusis»), δεν παίζεται. Το «Ανάμεσα στους χτύπους» είναι πρωτότυπη άσκηση· ίσως είναι δύσκολη για τα χέρια μαζί, γι’ αυτό το τέμπο είναι 76 με ρυθμιστικό ως ~30.',en:'“Happy Birthday” is only mentioned as an example (Wikipedia “Anacrusis”), not played. “Between the beats” is an original study; it may be hard hands together, hence tempo 76 with the slider down to ~30.'}]},

36:{
 ex:['thA','thB','theme'],
 goals:{el:['Να παίξεις με τα δύο χέρια το θέμα των Παραλλαγών K. 265 του Μότσαρτ, σε απλή διασκευή','Να αναγνωρίζεις τη μορφή Α–Β–Α ενός θέματος','Να συνδυάζεις όσα έμαθες: χέρια μαζί, άνοιγμα του χεριού, φράσεις, επαναλήψεις','Να μάθεις την ιστορία μιας μελωδίας που ταξίδεψε σε όλο τον κόσμο'],
        en:['Play the theme of Mozart’s Variations K. 265 hands together, in a simple arrangement','Recognise the A–B–A form of a theme','Combine what you have learnt: hands together, stretching, phrases, repeats','Learn the story of a tune that travelled around the world']},
 lede:{el:'Αυτή τη μελωδία την ξέρεις, ίσως με άλλα λόγια, ίσως σε άλλη γλώσσα. Γύρω στα είκοσι πέντε του, ο Μότσαρτ τη διάλεξε για να γράψει δώδεκα παραλλαγές. Σήμερα παίζεις το θέμα του, με τα δύο χέρια.',
       en:'You know this tune, perhaps with other words, perhaps in another language. At about twenty-five, Mozart chose it to write twelve variations. Today you play his theme, with both hands.'},
 body:H=>[
  H.sec({el:'Μία μελωδία, πολλά ονόματα',en:'One tune, many names'}),
  H.p({el:'Η μελωδία τυπώθηκε για πρώτη φορά στη Γαλλία το 1761, ως τραγούδι με τίτλο <i>Ah ! vous dirai-je, maman</i> («Α, να σου πω, μαμά»). Το 1806, στο Λονδίνο, οι αδελφές Τζέιν και Αν Τέιλορ τύπωσαν σε μια συλλογή παιδικών ποιημάτων το «The Star», που με τον καιρό τραγουδήθηκε πάνω της ως «Twinkle, Twinkle, Little Star». Με την ίδια μελωδία τα αγγλόφωνα παιδιά μαθαίνουν και την αλφάβητο, και σε πολλές χώρες τη ντύνουν με δικά τους λόγια.',
       en:'The tune was first printed in France in 1761, as a song called <i>Ah ! vous dirai-je, maman</i> (“Oh, shall I tell you, mother”). In 1806, in London, the sisters Jane and Ann Taylor printed “The Star” in a collection of nursery poems; in time it was sung to this tune as “Twinkle, Twinkle, Little Star”. English-speaking children also learn the alphabet to the same tune, and many countries have given it words of their own.'}),
  H.p({el:'Ο Μότσαρτ έγραψε τις <i>Δώδεκα παραλλαγές</i> πάνω της πιθανότατα το 1781 ή το 1782, στη Βιέννη, και τυπώθηκαν εκεί το 1785. Στον κατάλογο των έργων του έχουν τον αριθμό <b>K. 265</b>. Το «K.» είναι από το όνομα του Λούντβιχ φον Κέχελ, που κατέγραψε τα έργα του Μότσαρτ τον 19ο αιώνα.',
       en:'Mozart wrote his <i>Twelve Variations</i> on it most probably in 1781 or 1782, in Vienna, and they were printed there in 1785. In the catalogue of his works they have the number <b>K. 265</b>. The “K.” stands for Ludwig von Köchel, who catalogued Mozart’s works in the 19th century.'}),
  H.sec({el:'Το θέμα: Α–Β–Α',en:'The theme: A–B–A'}),
  H.p({el:'Το θέμα έχει τρία μέρη των οκτώ μέτρων, σε 2/4. Το <b>Α</b> ανεβαίνει και κατεβαίνει σαν τόξο και τελειώνει στο {C}. Το <b>Β</b> είναι μια μικρή φράση που ακούγεται δύο φορές και σταματά στο {D}, σαν ερώτηση. Μετά επιστρέφει το Α. Αυτή η μορφή, Α–Β–Α, λέγεται <b>τριμερής</b>, και θα τη βρεις σε αμέτρητα κομμάτια. Στην παρτιτούρα, τα σημάδια επανάληψης δείχνουν ότι το Α παίζεται δύο φορές, και το Β μαζί με το δεύτερο Α επίσης δύο.',
       en:'The theme has three parts of eight bars each, in 2/4. <b>A</b> rises and falls like an arch and ends on {C}. <b>B</b> is a short phrase heard twice that stops on {D}, like a question. Then A returns. This form, A–B–A, is called <b>ternary form</b>, and you will find it in countless pieces. In the score, the repeat signs show that A is played twice, and B with the returning A twice as well.'}),
  H.p({el:'Μια λεπτομέρεια για το δεξί: η μελωδία φτάνει στο {A}4, ένα πλήκτρο έξω από τη θέση του {C}. Δεν χρειάζεται μετακόμιση· όπως στο μάθημα 33, το χέρι ανοίγει: 1 στο {C}, 4 στο {G}, 5 στο {A}. Στο επόμενο μέτρο κλείνει πάλι, και το {F} παίζεται με το 4.',
       en:'A detail for the right hand: the melody reaches {A}4, one key outside {C} position. There is no need to move house; as in lesson 33, the hand stretches: 1 on {C}, 4 on {G}, 5 on {A}. In the next bar it closes again, and {F} is played with 4.'}),
  H.fig(H.kb({from:48,to:71,W:24,names:[48,60,69],marks:{48:{label:5,fill:'#16161a'},50:{label:4,fill:'#16161a'},52:{label:3,fill:'#16161a'},53:{label:2,fill:'#16161a'},55:{label:1,fill:'#16161a'},60:{label:1},67:{label:4},69:{label:5}},aria:'stretch to A'}),{el:'Το ανοιχτό δεξί χέρι του μέτρου 3: 1 στο {C}, 4 στο {G}, 5 στο {A}. Το αριστερό μένει στη θέση του {C}.',en:'The open right hand of bar 3: 1 on {C}, 4 on {G}, 5 on {A}. The left hand stays in {C} position.'}),
  H.ex('read',{id:'thA',title:{el:'Το μέρος Α',en:'Part A'},abc:`M:2/4
   L:1/4
   K:C
   V:1 clef=treble
   !1!C C | !4!G G | !5!A A | !4!G2 | !4!F F | !3!E E | !2!D D | !1!C2 |]
   V:2 clef=bass
   !5!C,2 | !3!E,2 | !2!F,2 | !3!E,2 | !4!D,2 | !5!C,2 | !1!G,2 | !5!C,2 |]`,
   text:{el:'Το αριστερό παίζει ένα μισό σε κάθε μέτρο, μαζί με την πρώτη νότα του δεξιού. Πρόσεξε το άνοιγμα στο μέτρο 3 και το κλείσιμο στο μέτρο 5.',en:'The left hand plays one half note per bar, together with the right hand’s first note. Watch the stretch in bar 3 and the closing in bar 5.'}}),
  H.ex('read',{id:'thB',title:{el:'Το μέρος Β',en:'Part B'},abc:`M:2/4
   L:1/4
   K:C
   V:1 clef=treble
   !5!G G | !4!F F | !3!E E | !2!D2 | !5!G G | !4!F F | !3!E E | !2!D2 |]
   V:2 clef=bass
   !3!E,2 | !4!D,2 | !5!C,2 | !1!G,2 | !3!E,2 | !4!D,2 | !5!C,2 | !1!G,2 |]`,
   text:{el:'Εδώ το δεξί είναι στη θέση του {C}, με το 5 στο {G}. Οι δύο φράσεις είναι ίδιες: η δεύτερη μπορεί να ακουστεί λίγο πιο απαλά, σαν ηχώ.',en:'Here the right hand is in {C} position, with 5 on {G}. The two phrases are identical: the second can sound a little softer, like an echo.'}}),
  H.sec({el:'Όλο το θέμα',en:'The whole theme'}),
  H.p({el:'Τώρα ένωσε τα μέρη. Μην ξεχνάς τις επαναλήψεις: Α, Α, μετά Β–Α, Β–Α. Παίξε κάθε φράση ως μία ανάσα, και κάνε το τέλος του Α «κλειστό» και το τέλος του Β «ανοιχτό».',
       en:'Now join the parts. Remember the repeats: A, A, then B–A, B–A. Play each phrase as one breath, and make the end of A “closed” and the end of B “open”.'}),
  H.ex('piece',{id:'theme',title:'Ah, vous dirai-je, maman',sub:{el:'W. A. Mozart, θέμα των Παραλλαγών K. 265 · διασκευή για αρχάριους',en:'W. A. Mozart, theme of the Variations K. 265 · arranged for beginners'},
   abc:`X:1
   M:2/4
   L:1/4
   Q:1/4=92
   K:C
   V:1 clef=treble
   |: !1!C C | !4!G G | !5!A A | !4!G2 | !4!F F | !3!E E | !2!D D | !1!C2 :|
   |: !5!G G | !4!F F | !3!E E | !2!D2 | !5!G G | F F | E E | D2 | !1!C C | !4!G G | !5!A A | !4!G2 | !4!F F | E E | D D | C2 :|
   V:2 clef=bass
   |: !5!C,2 | !3!E,2 | !2!F,2 | !3!E,2 | !4!D,2 | !5!C,2 | !1!G,2 | !5!C,2 :|
   |: !3!E,2 | !4!D,2 | !5!C,2 | !1!G,2 | !3!E,2 | D,2 | C,2 | G,2 | !5!C,2 | !3!E,2 | !2!F,2 | !3!E,2 | !4!D,2 | C,2 | G,2 | C,2 :|`,
   text:{el:'Μάθε το με τη σειρά της μελέτης: κάθε χέρι χωριστά, μετά μαζί και αργά. Με το «Επανάληψη μέτρων» μπορείς να δουλέψεις μόνο ένα κομμάτι, π.χ. τα μέτρα 9–16.',en:'Learn it in the order of practice: each hand alone, then together and slowly. With “Loop bars” you can work on one section only, e.g. bars 9–16.'}}),
  H.note({el:'Το όργανο της εποχής',en:'The instrument of the time'},{el:'Ο Μότσαρτ δεν έγραφε για το σημερινό πιάνο αλλά για το <b>φορτεπιάνο</b> της Βιέννης: ελαφρύτερο, με σφυριά ντυμένα με δέρμα και λεπτές χορδές, σαν του τσέμπαλου, και με έκταση περίπου πέντε οκτάβων. Το δικό του όργανο ήταν ένα φορτεπιάνο του κατασκευαστή Άντον Βάλτερ, και θαύμαζε πολύ και τα όργανα του Στάιν. Ο ήχος τους είναι πιο καθαρός και σβήνει πιο γρήγορα· γι’ αυτό η μουσική του Μότσαρτ θέλει στο σύγχρονο πιάνο ελαφρύ, διάφανο άγγιγμα.',en:'Mozart did not write for today’s piano but for the Viennese <b>fortepiano</b>: lighter, with leather-covered hammers and thin, harpsichord-like strings, and a range of about five octaves. His own instrument was a fortepiano by the maker Anton Walter, and he greatly admired Stein’s instruments too. Their sound is clearer and dies away faster; that is why Mozart’s music asks for a light, transparent touch on the modern piano.'}),
  H.ex('instruments',{id:'inst36',title:{el:'Το θέμα σε τρία όργανα',en:'The theme on three instruments'},abc:'L:1/4\nQ:1/4=96\nK:C\nC C G G | A A G2 | F F E E | D D C2|',instruments:['harpsichord','fortepiano','piano'],rounds:0,
   text:{el:'Άκουσε το μέρος Α στο τσέμπαλο, στο φορτεπιάνο της εποχής του Μότσαρτ και στο σύγχρονο πιάνο. Οι ήχοι είναι προσεγγίσεις, φτιαγμένες από τον υπολογιστή.',en:'Hear part A on the harpsichord, on the fortepiano of Mozart’s day and on the modern piano. The sounds are computer-made approximations.'}})],
 culture:{el:'Μια <b>παραλλαγή</b> κρατά τον σκελετό ενός θέματος, την αρμονία και τη μορφή του, και αλλάζει όλα τα άλλα: ρυθμό, μελωδικά στολίδια, συνοδεία, ακόμη και τον χαρακτήρα. Στις δώδεκα παραλλαγές του K. 265 ο Μότσαρτ βάζει το δεξί να τρέχει σε δέκατα έκτα, μετά δίνει το τρέξιμο στο αριστερό, και φτάνει ως μια παραλλαγή σε {C} ελάσσονα (η αρ. 8) και μια τελευταία σε 3/4. Η ίδια μελωδία ενέπνευσε και άλλους: ο Σεν-Σανς την έβαλε στα «Απολιθώματα» του <i>Καρναβαλιού των ζώων</i>, και ο Ντοχνάνι έγραψε πάνω της τις <i>Παραλλαγές σε ένα παιδικό τραγούδι</i>.',
          en:'A <b>variation</b> keeps the skeleton of a theme, its harmony and form, and changes everything else: rhythm, ornaments, accompaniment, even character. In the twelve variations of K. 265 Mozart sets the right hand running in sixteenths, then hands the running to the left, and goes as far as a variation in {C} minor (No. 8) and a last one in 3/4. The same tune inspired others too: Saint-Saëns used it in “Fossils” in <i>The Carnival of the Animals</i>, and Dohnányi wrote his <i>Variations on a Nursery Tune</i> on it.'},
 terms:{l36_tern:{match:{el:['τριμερής'],en:['ternary form']},def:{el:'Μορφή Α–Β–Α: ένα μέρος, ένα διαφορετικό μέρος, και επιστροφή του πρώτου.',en:'A–B–A form: one section, a contrasting section, and the return of the first.'}},
   l36_var:{match:{el:['παραλλαγή'],en:['variation']},def:{el:'Νέα εκδοχή ενός θέματος που κρατά την αρμονία και τη μορφή του και αλλάζει ρυθμό, στολίδια ή χαρακτήρα.',en:'A new version of a theme that keeps its harmony and form and changes rhythm, ornaments or character.'}},
   l36_fp:{match:{el:['φορτεπιάνο'],en:['fortepiano']},def:{el:'Το πιάνο του 18ου και των αρχών του 19ου αιώνα: ελαφρύτερο, με δερμάτινα σφυριά και πιο καθαρό ήχο.',en:'The piano of the 18th and early 19th centuries: lighter, with leather hammers and a clearer sound.'}}},
 takeaways:{el:['Η μελωδία τυπώθηκε στη Γαλλία το 1761· ο Μότσαρτ έγραψε πάνω της 12 παραλλαγές, K. 265.','Το θέμα έχει μορφή Α–Β–Α, οκτώ μέτρα κάθε μέρος.','Το {A}4 παίζεται με άνοιγμα του χεριού (4 στο {G}, 5 στο {A}), χωρίς μετακόμιση.','Ο Μότσαρτ έγραφε για το φορτεπιάνο: ελαφρύ, διάφανο άγγιγμα.'],
            en:['The tune was printed in France in 1761; Mozart wrote 12 variations on it, K. 265.','The theme is in A–B–A form, eight bars per part.','{A}4 is played by stretching the hand (4 on {G}, 5 on {A}), without moving position.','Mozart wrote for the fortepiano: a light, transparent touch.']},
 secrets:{el:['<b>Γνωστό δεν σημαίνει εύκολο.</b> Επειδή ξέρεις τη μελωδία, τα δάχτυλα βιάζονται. Μέτρα φωναχτά και κράτα τα μισά ολόκληρα.','<b>Οι επαναλαμβανόμενες νότες τραγουδούν.</b> Στο {C}–{C} ή {G}–{G}, η δεύτερη νότα μπορεί να είναι λίγο πιο απαλή. Έτσι η μελωδία δεν «σφυροκοπά».','<b>Άκου το αριστερό.</b> Το μπάσο του Μότσαρτ κινείται: {C}, {E}, {F}, {E}… Είναι μια δεύτερη, ήσυχη μελωδία. Παίξ’ την μόνη της μία φορά για να την ακούσεις.'],
          en:['<b>Familiar does not mean easy.</b> Because you know the tune, the fingers rush. Count aloud and hold the half notes to their full length.','<b>Repeated notes sing.</b> On {C}–{C} or {G}–{G}, the second note can be slightly softer. That way the melody does not hammer.','<b>Listen to the left hand.</b> Mozart’s bass moves: {C}, {E}, {F}, {E}… It is a second, quiet melody. Play it alone once to hear it.']},
 practice:{el:['Παίξε το μέρος Α με το δεξί, τρεις φορές, προσέχοντας το άνοιγμα στο {A}.','Παίξε το αριστερό όλου του θέματος μόνο του, λέγοντας τα ονόματα των νοτών.','Ένωσε τα χέρια στο μέρος Α, μετά στο Β, στο πιο αργό τέμπο. Μετά όλο το θέμα με τις επαναλήψεις.','Ψάξε στο ίντερνετ μια ηχογράφηση των Παραλλαγών K. 265 και άκου τουλάχιστον τις τρεις πρώτες. Πού κρύβεται η μελωδία σε κάθε παραλλαγή;'],
           en:['Play part A with the right hand three times, watching the stretch to {A}.','Play the left hand of the whole theme alone, saying the note names.','Put hands together in part A, then in B, at the slowest tempo. Then the whole theme with repeats.','Find a recording of the Variations K. 265 online and listen to at least the first three. Where does the tune hide in each variation?']},
 quiz:{el:[['Τι σημαίνει το «K.» στο «K. 265»;',['Klavier (πιάνο)','Το όνομα του Κέχελ, που κατέγραψε τα έργα του Μότσαρτ','Κομμάτι'],1,'Ο Λούντβιχ φον Κέχελ κατέγραψε τα έργα του Μότσαρτ τον 19ο αιώνα· γι’ αυτό κάθε έργο έχει έναν αριθμό «K.» (ή KV).'],
   ['Ποια μορφή έχει το θέμα;',['Α–Β–Α','Α–Α–Α','Α–Β–Γ'],0,'Ένα μέρος Α, ένα διαφορετικό Β, και επιστροφή του Α: τριμερής μορφή.'],
   ['Πώς παίζεις το {A}4 στο μέρος Α, με το δεξί στη θέση του {C};',['Μετακομίζεις όλο το χέρι','Ανοίγεις το χέρι: 4 στο {G}, 5 στο {A}','Το παίζεις με το αριστερό'],1,'Για ένα μόνο πλήκτρο έξω από τη θέση αρκεί ένα άνοιγμα. Στο επόμενο μέτρο το χέρι κλείνει πάλι.']],
  en:[['What does the “K.” in “K. 265” stand for?',['Klavier (piano)','Köchel, who catalogued Mozart’s works','Key'],1,'Ludwig von Köchel catalogued Mozart’s works in the 19th century; that is why every work has a “K.” (or KV) number.'],
   ['What form does the theme have?',['A–B–A','A–A–A','A–B–C'],0,'A section A, a contrasting B, and the return of A: ternary form.'],
   ['How do you play {A}4 in part A, with the right hand in {C} position?',['Move the whole hand','Stretch the hand: 4 on {G}, 5 on {A}','Play it with the left hand'],1,'For a single key outside the position a stretch is enough. In the next bar the hand closes again.']]},
 teacher:[
  {el:'Μότσαρτ (1756–1791), K. 265/300e, τυπώθηκε στη Βιέννη το 1785 (Torricella): ελεύθερο. Η μελωδία ακολουθεί τη γνωστή μορφή του θέματος· το αριστερό είναι δική μας απλοποίηση σε μισά ({C}3–{G}3), όχι το μπάσο του Μότσαρτ. Έλεγξε την αρμονία των μέτρων 5 ({D}3 κάτω από {F}–{F}) και 10/14 ({D}3 κάτω από {F}–{F}).',en:'Mozart (1756–1791), K. 265/300e, printed in Vienna in 1785 (Torricella): public domain. The melody follows the familiar form of the theme; the left hand is our own simplification in half notes ({C}3–{G}3), not Mozart’s bass. Please check the harmony of bars 5 ({D}3 under {F}–{F}) and 10/14 ({D}3 under {F}–{F}).'},
  {el:'Δακτυλισμός δεξιού στο Α: 1 1 4 4 5 5 4 | 4 4 3 3 2 2 1 (άνοιγμα και κλείσιμο). Εναλλακτικά 1 1 5 5 με μετακίνηση· διάλεξα το άνοιγμα γιατί συνδέεται με το μάθημα 33.',en:'Right-hand fingering in A: 1 1 4 4 5 5 4 | 4 4 3 3 2 2 1 (stretch and close). An alternative is 1 1 5 5 with a shift; I chose the stretch because it links to lesson 33.'},
  {el:'Το «Όργανο της εποχής» βασίζεται στη Wikipedia «Fortepiano» (Walter, Stein, δερμάτινα σφυριά, περίπου πέντε οκτάβες).',en:'“The instrument of the time” is based on Wikipedia “Fortepiano” (Walter, Stein, leather hammers, about five octaves).'}]},

37:{
 ex:['round','partB','proj'],
 goals:{el:['Να μάθεις μόνος σου ένα κομμάτι με δύο χέρια, από την παρτιτούρα ως την εκτέλεση','Να παίζεις με άρθρωση: legato, staccato, λιγκαρίσματα','Να παίζεις με δυναμική: piano, forte, crescendo','Να ηχογραφήσεις και να ακούσεις τον εαυτό σου σαν ακροατής'],
        en:['Learn a two-hand piece on your own, from score to performance','Play with articulation: legato, staccato, slurs','Play with dynamics: piano, forte, crescendo','Record yourself and listen like an audience']},
 lede:{el:'Το Επίπεδο 3 τελειώνει όπως τελειώνει κάθε καλό ταξίδι: με κάτι δικό σου να δείξεις. Ένα κομμάτι με δύο χέρια, με φράσεις, με κοφτές και δεμένες νότες, με σιγανά και δυνατά. Όλα όσα έμαθες, σε δύο σελίδες.',
       en:'Level 3 ends the way every good journey ends: with something of your own to show. A piece for two hands, with phrases, detached and joined notes, soft and loud. Everything you have learnt, on two pages.'},
 body:H=>[
  H.sec({el:'Σιγανά και δυνατά',en:'Soft and loud'}),
  H.p({el:'Μια τελευταία γνώση πριν από το project. Η <b>δυναμική</b> είναι η ένταση της μουσικής, και γράφεται με ιταλικές λέξεις ή τα αρχικά τους κάτω από το πεντάγραμμο. Τα βασικά είναι δύο: <b>p</b> (<i>piano</i>, σιγανά) και <b>f</b> (<i>forte</i>, δυνατά). Ανάμεσά τους, <b>mp</b> και <b>mf</b> (<i>mezzo</i>, «μισό»).',
       en:'One last piece of knowledge before the project. <b>Dynamics</b> are the loudness of music, written as Italian words or their initials below the staff. The two basic ones are <b>p</b> (<i>piano</i>, soft) and <b>f</b> (<i>forte</i>, loud). In between come <b>mp</b> and <b>mf</b> (<i>mezzo</i>, “half”).'}),
  H.p({el:'Για να αλλάξει η ένταση σιγά σιγά, ο συνθέτης γράφει <b>crescendo</b> (δυναμώνοντας) ή <b>diminuendo</b> (χαμηλώνοντας), συχνά ως ένα ανοιχτό ή κλειστό «ψαλίδι» κάτω από τις νότες. Στο πιάνο την ένταση τη φτιάχνει η ταχύτητα με την οποία κατεβαίνει το πλήκτρο, όχι η δύναμη των μυών: για forte, βάρος από το χέρι· για piano, δάχτυλα κοντά στα πλήκτρα.',
       en:'To change loudness gradually, the composer writes <b>crescendo</b> (getting louder) or <b>diminuendo</b> (getting softer), often as an opening or closing “hairpin” under the notes. On the piano loudness comes from how fast the key goes down, not from muscle strength: for forte, weight from the arm; for piano, fingers close to the keys.'}),
  H.notation(`M:4/4
   L:1/4
   K:C
   !p!C D E F | !<(!G A B c!<)! | !f!c4 |]`,{el:'Piano, crescendo, forte.',en:'Piano, crescendo, forte.'}),
  H.sec({el:'Ζέσταμα: ένας κανόνας για δύο χέρια',en:'Warm-up: a round for two hands'}),
  H.p({el:'Θυμάσαι το <i>Frère Jacques</i> του μαθήματος 26; Είναι <b>κανόνας</b>: η ίδια μελωδία ξεκινά σε δύο φωνές σε διαφορετική στιγμή. Εδώ το δεξί ξεκινά και, δύο μέτρα αργότερα, μπαίνει το αριστερό με την ίδια μελωδία μια οκτάβα πιο χαμηλά. Τα χέρια, που στο μάθημα 26 έπαιζαν εναλλάξ, τώρα παίζουν μαζί.',
       en:'Remember <i>Frère Jacques</i> from lesson 26? It is a <b>round</b>: the same tune starts in two voices at different moments. Here the right hand begins and, two bars later, the left hand comes in with the same tune an octave lower. The hands, which took turns in lesson 26, now play together.'}),
  H.ex('piece',{id:'round',title:{el:'Frère Jacques, κανόνας',en:'Frère Jacques, a round'},sub:{el:'γαλλικό παραδοσιακό · διασκευή για αρχάριους',en:'French traditional · arranged for beginners'},
   abc:`X:1
   M:4/4
   L:1/4
   Q:1/4=88
   K:C
   V:1 clef=treble
   !1!C D E C | C D E C | !3!E F !5!G2 | E F G2 | !1!C D E C | C D E C |]
   V:2 clef=bass
   z4 | z4 | !5!C, D, E, C, | C, D, E, C, | !3!E, F, !1!G,2 | E, F, G,2 |]`,
   text:{el:'Στα μέτρα 3–6 τα χέρια παίζουν διαφορετικές νότες της ίδιας μελωδίας. Τραγούδησε το δεξί όσο παίζεις.',en:'In bars 3–6 the hands play different notes of the same tune. Sing the right hand as you play.'}}),
  H.sec({el:'Το project: «Μικρός περίπατος»',en:'The project: “A little promenade”'}),
  H.p({el:'Το κομμάτι έχει τρία μέρη, όπως το θέμα του Μότσαρτ: Α–Β–Α. Το <b>Α</b> είναι ήσυχο, legato, piano, στη θέση του {C}. Το <b>Β</b> είναι χαρούμενο και κοφτό, forte, στη θέση του {G}, με ένα {F#} στο αριστερό. Το Α επιστρέφει με ένα crescendo προς το τέλος. Πριν παίξεις, διάβασε την παρτιτούρα σαν χάρτη:',
       en:'The piece has three parts, like Mozart’s theme: A–B–A. <b>A</b> is calm, legato, piano, in {C} position. <b>B</b> is cheerful and detached, forte, in {G} position, with an {F#} in the left hand. A returns with a crescendo towards the end. Before you play, read the score like a map:'}),
  H.ol([{el:'Βρες τα μέρη και σημάδεψε με μολύβι πού αλλάζει θέση το δεξί (μέτρα 4–5 και 8–9).',en:'Find the parts and pencil in where the right hand changes position (bars 4–5 and 8–9).'},
   {el:'Βρες κάθε δυναμικό σημάδι και κάθε λιγκάρισμα· πες φωναχτά «piano, legato» ή «forte, staccato».',en:'Find every dynamic mark and every slur; say aloud “piano, legato” or “forte, staccato”.'},
   {el:'Βρες το σημείο αλλοίωσης. Ισχύει ως πού;',en:'Find the accidental. How far does it last?'},
   {el:'Μάθε κάθε χέρι χωριστά, μετά τα χέρια μαζί, μέρος-μέρος, αργά.',en:'Learn each hand alone, then hands together, part by part, slowly.'}]),
  H.ex('read',{id:'partB',title:{el:'Το μέρος Β με τα δύο χέρια',en:'Part B, hands together'},abc:`M:4/4
   L:1/8
   K:C
   V:1 clef=treble
   !1!.G2 !3!.B2 !5!.d2 !3!.B2 | !4!.c2 !2!.A2 !3!.B2 !1!.G2 | !2!.A2 !3!.B2 !4!.c2 !2!.A2 | !1!G4 z4 |]
   V:2 clef=bass
   !1!G,8 | !5!C,4 !1!G,4 | !4!D,4 !2!^F,4 | !1!G,4 z4 |]`,
   text:{el:'Το δεξί στη θέση του {G}, κοφτά. Το αριστερό κρατά μισά και ολόκληρα, δεμένα. Στο μέτρο 3 το αριστερό παίζει {F#} με το 2.',en:'The right hand in {G} position, detached. The left holds halves and wholes, joined. In bar 3 the left hand plays {F#} with finger 2.'}}),
  H.ex('piece',{id:'proj',title:{el:'Μικρός περίπατος',en:'A little promenade'},sub:{el:'κομμάτι του Επιπέδου 3',en:'Level 3 piece'},
   abc:`X:1
   M:4/4
   L:1/8
   Q:1/4=84
   K:C
   V:1 clef=treble
   !p!(!1!C2 D2 E2 F2 | !5!G4 E4) | (!4!F2 E2 D2 E2 | !1!C4) z4 |
   !f!!1!.G2 !3!.B2 !5!.d2 !3!.B2 | !4!.c2 !2!.A2 !3!.B2 !1!.G2 | !2!.A2 !3!.B2 !4!.c2 !2!.A2 | !1!G4 z4 |
   !p!(!1!C2 D2 E2 F2 | !<(!!3!E2 F2 !5!G2 G2!<)! | !f!G2 F2 E2 D2 | !1!C8) |]
   V:2 clef=bass
   !5!C,4 !1!G,4 | !5!C,8 | !4!D,4 !1!G,4 | !5!C,4 z4 |
   !1!G,8 | !5!C,4 !1!G,4 | !4!D,4 !2!^F,4 | !1!G,4 z4 |
   !5!C,4 !1!G,4 | !5!C,4 !3!E,4 | !1!G,8 | !5!C,8 |]`,
   text:{el:'Η εφαρμογή ελέγχει νότες και χρόνο· τη δυναμική και την άρθρωση τις κρίνει το δικό σου αυτί. Όταν βγαίνει καθαρό, ηχογράφησε τον εαυτό σου και άκουσε με τη λίστα ελέγχου παρακάτω.',en:'The app checks notes and timing; dynamics and articulation are for your own ear to judge. When it is clean, record yourself and listen with the checklist below.'}}),
  H.note({el:'Λίστα ελέγχου για την ηχογράφηση',en:'Recording checklist'},{el:'1. Ο χτύπος έμεινε σταθερός, και στις αλλαγές θέσης; 2. Ακούγεται η διαφορά piano και forte; 3. Το Α τραγουδά δεμένα και το Β αναπηδά; 4. Στα λιγκαρίσματα, το χέρι ανέπνευσε στο τέλος της φράσης; 5. Το τελευταίο {C} κράτησε ως το τέλος; Ό,τι δεν πέτυχε, μελέτησέ το μόνο του, και ηχογράφησε ξανά σε μία εβδομάδα.',en:'1. Did the beat stay steady, even at the position changes? 2. Can you hear the difference between piano and forte? 3. Does A sing joined and B bounce? 4. At the slurs, did the hand breathe at the end of the phrase? 5. Did the last {C} last to the end? Whatever did not work, practise on its own, and record again in a week.'})],
 culture:{el:'Για αιώνες οι συνθέτες δεν έγραφαν πόσο δυνατά ή σιγανά να παίζεται η μουσική τους· το άφηναν στους μουσικούς. Ένα από τα πρώτα τυπωμένα έργα που το σημειώνουν είναι η <i>Sonata pian’ e forte</i> του Βενετού Τζοβάνι Γκαμπριέλι, του 1597, γραμμένη πιθανότατα για τη Βασιλική του Αγίου Μάρκου ή για τη Scuola Grande di San Rocco στη Βενετία: δύο ομάδες οργάνων που απαντούν η μία στην άλλη, με τις λέξεις <i>pian</i> και <i>forte</i> στις φωνές. Λίγο πάνω από εκατό χρόνια αργότερα, ο Κριστοφόρι ονόμασε το νέο του όργανο «τσέμπαλο με σιγανό και δυνατό», από όπου βγήκε η λέξη πιάνο. Η δυναμική είναι γραμμένη στο ίδιο του το όνομα.',
          en:'For centuries composers did not write how loud or soft their music should be; they left it to the musicians. One of the earliest printed pieces to mark it is the <i>Sonata pian’ e forte</i> by the Venetian Giovanni Gabrieli, from 1597, most probably written for St Mark’s Basilica or the Scuola Grande di San Rocco in Venice: two groups of instruments answering each other, with the words <i>pian</i> and <i>forte</i> in the parts. A little over a hundred years later, Cristofori named his new instrument a “harpsichord with soft and loud”, which is where the word piano comes from. Dynamics are written into its very name.'},
 terms:{l37_dyn:{match:{el:['δυναμική'],en:['dynamics']},def:{el:'Η ένταση της μουσικής και τα σημάδια της: p, mp, mf, f, crescendo, diminuendo.',en:'The loudness of music and its marks: p, mp, mf, f, crescendo, diminuendo.'}},
   l37_cresc:{match:{el:['crescendo'],en:['crescendo']},def:{el:'Δυναμώνοντας σιγά σιγά· γράφεται cresc. ή με ανοιχτό «ψαλίδι».',en:'Getting gradually louder; written cresc. or as an opening hairpin.'}},
   l37_dim:{match:{el:['diminuendo'],en:['diminuendo']},def:{el:'Χαμηλώνοντας σιγά σιγά· γράφεται dim. ή με κλειστό «ψαλίδι».',en:'Getting gradually softer; written dim. or as a closing hairpin.'}},
   l37_round:{match:{el:['κανόνας'],en:['round']},def:{el:'Η ίδια μελωδία σε δύο ή περισσότερες φωνές που μπαίνουν η μία μετά την άλλη.',en:'The same tune in two or more voices that enter one after another.'}}},
 takeaways:{el:['p = σιγανά, f = δυνατά, mp/mf ανάμεσα· crescendo δυναμώνει, diminuendo χαμηλώνει.','Η ένταση στο πιάνο βγαίνει από την ταχύτητα του πλήκτρου, όχι από σφίξιμο.','Διάβασε την παρτιτούρα σαν χάρτη πριν παίξεις: μέρη, θέσεις, σημάδια.','Η ηχογράφηση είναι ο πιο ειλικρινής δάσκαλος.'],
            en:['p = soft, f = loud, mp/mf in between; crescendo gets louder, diminuendo softer.','Loudness on the piano comes from key speed, not from tension.','Read the score like a map before you play: parts, positions, marks.','A recording is the most honest teacher.']},
 secrets:{el:['<b>Το piano δεν είναι αδύναμο.</b> Ένα καλό piano ακούγεται ως την τελευταία σειρά της αίθουσας. Είναι ήσυχο, όχι διστακτικό.','<b>Δυναμική από την αρχή.</b> Μην τη «βάζεις» στο τέλος, όταν μάθεις τις νότες. Μάθε τις νότες μαζί με την ένταση και την άρθρωσή τους.','<b>Παίξε για κάποιον.</b> Όταν το κομμάτι είναι έτοιμο, παίξ’ το σε έναν φίλο ή στην οικογένεια. Η πρώτη εκτέλεση μπροστά σε άλλους είναι μάθημα από μόνη της.'],
          en:['<b>Piano is not weak.</b> A good piano carries to the back row of the hall. It is quiet, not hesitant.','<b>Dynamics from the start.</b> Do not add them at the end, once you know the notes. Learn the notes together with their loudness and articulation.','<b>Play for someone.</b> When the piece is ready, play it to a friend or your family. The first performance in front of others is a lesson in itself.']},
 practice:{el:['Παίξε τον κανόνα <i>Frère Jacques</i> τρεις φορές, μία με το δεξί πιο δυνατά, μία με το αριστερό πιο δυνατά, μία ίσα.','Μάθε τον «Μικρό περίπατο» μέρος-μέρος: Α, Β, Α. Κάθε χέρι χωριστά, μετά μαζί, στο αργό τέμπο.','Όταν βγαίνει χωρίς λάθη, πρόσθεσε τη δυναμική και την άρθρωση. Υπερβάλλε στην αρχή: πολύ piano, πολύ forte.','Ηχογράφησε το κομμάτι, άκουσέ το με τη λίστα ελέγχου, και ξαναηχογράφησε σε μία εβδομάδα. Σύγκρινε.'],
           en:['Play the <i>Frère Jacques</i> round three times: once with the right hand louder, once with the left louder, once even.','Learn “A little promenade” part by part: A, B, A. Each hand alone, then together, at the slow tempo.','When it is free of mistakes, add the dynamics and articulation. Exaggerate at first: very piano, very forte.','Record the piece, listen with the checklist, and record again in a week. Compare.']},
 quiz:{el:[['Τι σημαίνει το σημάδι f;',['Γρήγορα','Δυνατά','Ελεύθερα'],1,'Το f είναι το αρχικό του ιταλικού <i>forte</i>, δυνατά. Το αντίθετο είναι το p, <i>piano</i>, σιγανά.'],
   ['Πώς βγάζει το πιάνο πιο δυνατό ήχο;',['Όσο πιο σφιχτά πατάς το πλήκτρο κάτω','Όσο πιο γρήγορα κατεβαίνει το πλήκτρο','Όσο περισσότερο κρατάς το πλήκτρο'],1,'Το σφυρί χτυπά τη χορδή πιο δυνατά όταν το πλήκτρο κατεβαίνει πιο γρήγορα. Το σφίξιμο μετά το χτύπημα δεν αλλάζει τίποτα στον ήχο.'],
   ['Ένα από τα πρώτα τυπωμένα έργα με σημάδια σιγανού και δυνατού είναι:',['Η <i>Sonata pian’ e forte</i> του Γκαμπριέλι (1597)','Οι Παραλλαγές K. 265 του Μότσαρτ','Οι <i>Inventions</i> του Μπαχ'],0,'Η σονάτα του Γκαμπριέλι, τυπωμένη το 1597, είναι από τα πρώτα γνωστά έργα που γράφουν στο χαρτί πού παίζεται σιγανά και πού δυνατά.']],
  en:[['What does the mark f mean?',['Fast','Loud','Freely'],1,'f is the initial of the Italian <i>forte</i>, loud. Its opposite is p, <i>piano</i>, soft.'],
   ['How does the piano make a louder sound?',['The harder you squeeze the key down','The faster the key goes down','The longer you hold the key'],1,'The hammer strikes the string harder when the key goes down faster. Squeezing after the strike changes nothing in the sound.'],
   ['One of the earliest printed pieces with soft and loud marks is:',['Gabrieli’s <i>Sonata pian’ e forte</i> (1597)','Mozart’s Variations K. 265','Bach’s <i>Inventions</i>'],0,'Gabrieli’s sonata, printed in 1597, is one of the earliest known pieces to mark in print where to play soft and where loud.']]},
 teacher:[
  {el:'Η δυναμική (p, f, mp, mf, crescendo) εισάγεται εδώ για πρώτη φορά, επειδή το outline ζητά «άρθρωση και δυναμική» στο project· αναλυτικά θα επανέλθει στο Επίπεδο 5. Αν προτιμάς, μετέφερέ την σε δικό της μάθημα.',en:'Dynamics (p, f, mp, mf, crescendo) are introduced here for the first time, because the outline asks for “articulation and dynamics” in the project; they return in detail in Level 5. Move them to a lesson of their own if you prefer.'},
  {el:'ΑΙΤΗΜΑ ΓΙΑ ΤΗ ΜΗΧΑΝΗ: η αναπαραγωγή αγνοεί δυναμική, staccato και λιγκαρίσματα, και η χωρίς σύνδεση χάραξη δεν τα σχεδιάζει (η online χάραξη abcjs τα δείχνει). Η δυναμική στην αναπαραγωγή (ένταση ανά !p!/!f!, γραμμική για !<(!…!<)!) θα έκανε το project να ακούγεται όπως γράφεται.',en:'ENGINE REQUEST: playback ignores dynamics, staccato and slurs, and the offline engraver does not draw them (the online abcjs engraving does). Dynamics in playback (volume per !p!/!f!, a ramp for !<(!…!<)!) would make the project sound as written.'},
  {el:'«Μικρός περίπατος» και η άσκηση του μέρους Β: πρωτότυπα. Ο κανόνας <i>Frère Jacques</i> κρατά μόνο τις δύο πρώτες φράσεις (θέση του {C}). Για την ετυμολογία του «πιάνο» βλ. μάθημα 4 (gravicembalo col piano e forte).',en:'“A little promenade” and the part B exercise: original. The <i>Frère Jacques</i> round keeps only the first two phrases ({C} position). For the origin of the word “piano” see lesson 4 (gravicembalo col piano e forte).'}]},

/* ↓ next lesson goes here ↓ */
});
