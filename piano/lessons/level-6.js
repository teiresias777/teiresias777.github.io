/* Piano 0→100 · Level 6 · Χοροί και ρυθμοί του κόσμου / Dances and rhythms of the world · lessons 63–72 · © Lambros Kazan
   Writers: edit ONLY this file (and src/resources/level-6.js). Guide: WRITERS.md.
   Each lesson is a key at the start of a line:  63:{ ... },
   Note names as tokens {C} {D} … {C#} {Db}. Exercises: H.ex(kind, def). */
window.PIANO_LESSONS=window.PIANO_LESSONS||{};
Object.assign(window.PIANO_LESSONS,{

63:{
 ex:['gavR','gav','bour','up'],
 goals:{el:['Να γνωρίσεις τη σουίτα του μπαρόκ, ένα «βιβλίο» από χορούς','Να νιώσεις τα δίσημα μέτρα της γκαβότας και της μπουρέ','Να ξεκινάς μια φράση από την άνακρουση στο μισό μέτρο','Να παίζεις μια μικρή γκαβότα και μια μικρή μπουρέ με τα δύο χέρια'],
        en:['Meet the baroque suite, a “book” of dances','Feel the duple meters of the gavotte and the bourrée','Start a phrase from a half-bar upbeat','Play a short gavotte and a short bourrée with both hands']},
 lede:{el:'Πριν από τριακόσια χρόνια, η μουσική για πλήκτρα χόρευε. Οι συνθέτες του μπαρόκ έγραφαν χορούς της αυλής για το τσέμπαλο και τους μάζευαν σε σουίτες. Σήμερα μαθαίνεις δύο από αυτούς, και ένα μυστικό: πολλοί χοροί δεν αρχίζουν στον πρώτο χτύπο.',
       en:'Three hundred years ago keyboard music danced. Baroque composers wrote court dances for the harpsichord and gathered them into suites. Today you learn two of them, and a secret: many dances do not begin on beat one.'},
 body:H=>[
  H.sec({el:'Η σουίτα: ένα βιβλίο με χορούς',en:'The suite: a book of dances'}),
  H.p({el:'Στην αυλή του Λουδοβίκου ΙΔ΄ της Γαλλίας ο χορός ήταν υπόθεση του κράτους. Ο βασιλιάς χόρευε ο ίδιος, και το 1661 ίδρυσε τη <b>Βασιλική Ακαδημία Χορού</b>. Ο αυλικός του συνθέτης, ο Ζαν-Μπατίστ Λιλί (Jean-Baptiste Lully), έγραφε τη μουσική για τους χορούς της αυλής.',
       en:'At the court of Louis XIV of France, dance was a matter of state. The king danced himself, and in 1661 he founded the <b>Royal Academy of Dance</b>. His court composer, Jean-Baptiste Lully, wrote the music for the court’s dances.'}),
  H.p({el:'Οι χοροί αυτοί ταξίδεψαν σε όλη την Ευρώπη. Οι συνθέτες τούς έπαιρναν από την πίστα του χορού και τους έγραφαν για να ακούγονται, όχι για να χορεύονται. Πολλούς μαζί, στην ίδια τονικότητα, τους έλεγαν <b>σουίτα</b>: αλεμάντα, κουράντα, σαραμπάντα, ζίγκα, και ανάμεσα μικρότεροι χοροί όπως η γκαβότα, η μπουρέ και το μενουέτο.',
       en:'These dances travelled all over Europe. Composers took them off the dance floor and wrote them to be listened to, not danced. Several of them together, in the same key, were called a <b>suite</b>: allemande, courante, sarabande, gigue, and in between smaller dances such as the gavotte, the bourrée and the minuet.'}),
  H.timeline([{y:'1661',t:{el:'Ακαδημία Χορού',en:'Academy of Dance'},d:{el:'Ο Λουδοβίκος ΙΔ΄ ιδρύει τη Βασιλική Ακαδημία Χορού στο Παρίσι.',en:'Louis XIV founds the Royal Academy of Dance in Paris.'}},
   {y:'1700',t:{el:'Ο χορός στο χαρτί',en:'Dance on paper'},d:{el:'Ο Feuillet δημοσιεύει τη <i>Chorégraphie</i>, ένα σύστημα που γράφει τα βήματα του χορού με σύμβολα.',en:'Feuillet publishes <i>Chorégraphie</i>, a system that writes dance steps down in symbols.'}},
   {y:{el:'1722–1725',en:'1722–1725'},t:{el:'Γαλλικές Σουίτες',en:'French Suites'},d:{el:'Ο J. S. Bach γράφει έξι σουίτες για πλήκτρα, γεμάτες γκαβότες, μπουρέ και μενουέτα.',en:'J. S. Bach writes six keyboard suites full of gavottes, bourrées and minuets.'}}],
   {el:'Από την αίθουσα χορού στο τσέμπαλο.',en:'From the ballroom to the harpsichord.'}),
  H.sec({el:'Η γκαβότα: αρχίζει από τη μέση',en:'The gavotte: it starts in the middle'}),
  H.p({el:'Η <b>γκαβότα</b> πήρε το όνομά της από έναν λαϊκό χορό των Gavots, των κατοίκων της περιοχής του Gap στις γαλλικές Άλπεις. Έγινε αγαπημένη στην αυλή του Λουδοβίκου ΙΔ΄. Γράφεται σε 4/4 ή σε 2/2 και έχει μέτριο τέμπο, ούτε αργό ούτε βιαστικό.',
       en:'The <b>gavotte</b> takes its name from a folk dance of the Gavots, the people of the Gap region in the French Alps. It became a favourite at the court of Louis XIV. It is written in 4/4 or 2/2, at a moderate tempo, neither slow nor hurried.'}),
  H.p({el:'Το χαρακτηριστικό της: οι φράσεις της <b>αρχίζουν στη μέση του μέτρου</b>. Πριν από τον πρώτο δυνατό χτύπο ακούγονται δύο τέταρτα, σαν μια ανάσα πριν από το βήμα. Αυτές οι νότες πριν από το πρώτο ολόκληρο μέτρο λέγονται <b>άνακρουση</b>. Και επειδή η φράση ξεκίνησε στη μέση, τελειώνει κι αυτή στη μέση ενός μέτρου.',
       en:'Its hallmark: its phrases <b>begin in the middle of the bar</b>. Before the first strong beat you hear two quarter notes, like a breath before a step. Notes that come before the first full bar are called an <b>upbeat</b>. And because the phrase started in the middle, it also ends in the middle of a bar.'}),
  H.notation(`M:4/4
   L:1/4
   K:G
   B c | d B G A | B2 A B | c A F G | A2`,{el:'Η άνακρουση της γκαβότας: δύο τέταρτα πριν από τον πρώτο χτύπο. Κάθε φράση ξεκινά και σταματά στη μέση του μέτρου.',en:'The gavotte upbeat: two quarter notes before beat one. Each phrase starts and stops in the middle of the bar.'}),
  H.p({el:'Μέτρα έτσι: «(3, 4) | <b>1</b>, 2, 3, 4 |». Η άνακρουση πατά στο 3 και στο 4 του προηγούμενου, «φανταστικού» μέτρου, και σε σπρώχνει προς το 1.',
       en:'Count like this: “(3, 4) | <b>1</b>, 2, 3, 4 |”. The upbeat falls on 3 and 4 of an imaginary bar before, and pushes you towards beat 1.'}),
  H.ex('rhythm',{id:'gavR',title:{el:'Ο ρυθμός της γκαβότας',en:'The gavotte rhythm'},meter:[4,4],groups:[2,2],pattern:[1,1,2,1,1,2],bpm:84,
   text:{el:'Χτύπα τον ρυθμό, δύο φορές: τέταρτο, τέταρτο, μισό. Νιώσε τα δύο μεγάλα «βήματα» σε κάθε μέτρο, στο 1 και στο 3.',en:'Tap the rhythm twice: quarter, quarter, half. Feel the two big “steps” in each bar, on 1 and on 3.'}}),
  H.ex('piece',{id:'gav',title:{el:'Γκαβότα σε {G}',en:'Gavotte in {G}'},sub:{el:'μελέτη σε ύφος μπαρόκ, για αρχάριους',en:'study in baroque style, for beginners'},
   abc:`X:1
   M:4/4
   L:1/4
   Q:1/4=92
   K:G
   V:1
   B c | d B G A | B2 A B | c A F G | A2 B c | d B G A | B c d e | d c B A | G2 |]
   V:2 clef=bass
   z2 | G,2 D,2 | G,2 D,2 | A,2 D,2 | D,2 D,2 | G,2 D,2 | G,2 C,2 | D,2 D,2 | G,2 |]`,
   text:{el:'Άκου πρώτα και μέτρα «3, 4» πριν μπει η μελωδία. Το αριστερό χέρι περιμένει την άνακρουση και μπαίνει στον πρώτο χτύπο. Παίξε τα τέταρτα ελαφριά και λίγο ξεκολλητά, σαν βήματα.',en:'Listen first and count “3, 4” before the melody comes in. The left hand waits through the upbeat and enters on beat one. Play the quarter notes light and slightly detached, like steps.'}}),
  H.note({el:'Μουζέτα: η γκάιντα της αυλής',en:'Musette: the bagpipe at court'},{el:'Συχνά, μετά από μια γκαβότα, ακολουθούσε ένα δεύτερο κομμάτι, η <b>μουζέτα</b>. Στο μπάσο της ακούγεται μια νότα που κρατάει συνέχεια, ένα <i>ισοκράτημα</i>, για να μιμηθεί τη γαλλική γκάιντα. Δοκίμασε: κράτα στο αριστερό {G}2 και {D}3 μαζί, και παίξε από πάνω τη μελωδία της γκαβότας.',
       en:'Often a gavotte was followed by a second piece, the <b>musette</b>. In its bass one note keeps sounding, a <i>drone</i>, to imitate the French bagpipe. Try it: hold {G}2 and {D}3 together in the left hand and play the gavotte melody above them.'}),
  H.sec({el:'Η μπουρέ: πιο γρήγορη, με μικρή άνακρουση',en:'The bourrée: quicker, with a short upbeat'}),
  H.p({el:'Η <b>μπουρέ</b> γεννήθηκε στην Ωβέρνη, στην κεντρική Γαλλία. Μοιάζει με τη γκαβότα, γιατί είναι κι αυτή σε δίσημο μέτρο, αλλά είναι πιο γρήγορη και πιο εύθυμη. Και η άνακρουσή της είναι μικρότερη: μόνο <b>ένα τέταρτο του μέτρου</b>, ένα πηδηματάκι πριν από το 1.',
       en:'The <b>bourrée</b> was born in the Auvergne, in central France. It resembles the gavotte, since it too is in duple time, but it is quicker and merrier. And its upbeat is shorter: only <b>a quarter of the bar</b>, one little hop before beat 1.'}),
  H.p({el:'Η μπουρέ γράφεται συχνά σε <b>2/2</b> (το σύμβολο <b>₵</b>, «μισό {C}»): δύο μεγάλοι χτύποι σε κάθε μέτρο, ο καθένας ένα μισό. Έτσι η μουσική «τρέχει» με λιγότερους, μεγαλύτερους παλμούς. Ο Bach έγραψε πολλές· η πιο γνωστή είναι η <i>Μπουρέ σε {E} ελάσσονα</i> από τη Σουίτα για λαούτο BWV 996.',
       en:'The bourrée is often written in <b>2/2</b> (the sign <b>₵</b>, “cut time”): two big beats in each bar, each one a half note. The music runs on fewer, longer pulses. Bach wrote many; the best known is the <i>Bourrée in {E} minor</i> from the Lute Suite BWV 996.'}),
  H.ex('piece',{id:'bour',title:{el:'Μπουρέ σε {A} ελάσσονα',en:'Bourrée in {A} minor'},sub:{el:'μελέτη σε ύφος μπαρόκ, για αρχάριους',en:'study in baroque style, for beginners'},
   abc:`X:1
   M:C|
   L:1/4
   Q:1/2=56
   K:Am
   V:1
   E | A B c d | e2 A2 | d c B A | ^G3 E | A B c d | e d c B | A ^G A B | A3 |]
   V:2 clef=bass
   z | A,2 A,2 | A,2 E,2 | D,2 D,2 | E,2 E,2 | A,2 A,2 | A,2 E,2 | E,2 E,2 | A,3 |]`,
   text:{el:'Η άνακρουση εδώ είναι ένα μόνο τέταρτο, το {E}. Μέτρα σε δύο: «1 – και – 2 – και», με το {E} στο τελευταίο «και». Ξεκίνα αργά· η μπουρέ θέλει ζωντάνια, όχι βιασύνη.',en:'Here the upbeat is a single quarter note, the {E}. Count in two: “1 – and – 2 – and”, with the {E} on the last “and”. Start slowly; a bourrée wants liveliness, not haste.'}}),
  H.ex('compare',{id:'up',title:{el:'Άνακρουση ή πρώτος χτύπος;',en:'Upbeat or downbeat?'},show:true,rhythm:true,tempo:84,
   phrases:['M:4/4\nL:1/4\nK:G\nB c | d2 B2 | G4 |','M:C|\nL:1/4\nK:Am\nE | A2 c2 | B2 A2 |'],
   text:{el:'Άκου και παίξε τις δύο αρχές. Η πρώτη έχει την άνακρουση της γκαβότας (μισό μέτρο), η δεύτερη της μπουρέ (ένα τέταρτο). Κράτα τον χρόνο: η μακριά νότα πέφτει πάντα στο 1.',en:'Listen and play the two openings. The first has the gavotte upbeat (half a bar), the second the bourrée upbeat (a quarter). Keep time: the long note always falls on beat 1.'}})],
 culture:{el:'Πώς ξέρουμε σήμερα πώς χόρευαν πριν από τριακόσια χρόνια; Επειδή κάποιοι έγραψαν τον χορό στο χαρτί. Τη δεκαετία του 1680 ο χορογράφος Pierre Beauchamp επινόησε, με εντολή του Λουδοβίκου ΙΔ΄, ένα σύστημα συμβόλων για τα βήματα, και το 1700 ο Raoul-Auger Feuillet το δημοσίευσε στο βιβλίο <i>Chorégraphie</i>. Κάτω από τα σχέδια των βημάτων τυπωνόταν και η μουσική, μέτρο προς μέτρο. Χάρη σε αυτά τα βιβλία οι χορευτές σήμερα ξαναστήνουν τις γκαβότες και τα μενουέτα της εποχής, και οι πιανίστες καταλαβαίνουν γιατί η μουσική του Bach «περπατά» όπως περπατά.',
          en:'How do we know today how people danced three hundred years ago? Because someone wrote the dance down. In the 1680s the choreographer Pierre Beauchamp, commissioned by Louis XIV, devised a system of symbols for the steps, and in 1700 Raoul-Auger Feuillet published it in the book <i>Chorégraphie</i>. The music was printed above the drawings of the steps, bar by bar. Thanks to these books dancers today can rebuild the gavottes and minuets of the time, and pianists can understand why Bach’s music walks the way it does.'},
 terms:{l63_suite:{match:{el:['σουίτα'],en:['suite']},def:{el:'Σειρά από χορούς στην ίδια τονικότητα, γραμμένους για να ακούγονται (μπαρόκ, 17ος–18ος αιώνας).',en:'A set of dances in the same key, written to be listened to (baroque era, 17th–18th centuries).'}},
   l63_upbeat:{match:{el:['άνακρουση'],en:['upbeat']},def:{el:'Μία ή περισσότερες νότες πριν από τον πρώτο δυνατό χτύπο του πρώτου μέτρου.',en:'One or more notes before the first strong beat of the first full bar.'}},
   l63_gav:{match:{el:['γκαβότα'],en:['gavotte']},def:{el:'Γαλλικός χορός σε 4/4 ή 2/2, μέτριου τέμπο, που αρχίζει με άνακρουση μισού μέτρου.',en:'A French dance in 4/4 or 2/2, at a moderate tempo, starting with a half-bar upbeat.'}},
   l63_bour:{match:{el:['μπουρέ'],en:['bourrée']},def:{el:'Γαλλικός χορός από την Ωβέρνη, σε δίσημο μέτρο, πιο γρήγορος από τη γκαβότα, με άνακρουση ενός τετάρτου του μέτρου.',en:'A French dance from the Auvergne, in duple time, quicker than the gavotte, with a quarter-bar upbeat.'}}},
 takeaways:{el:['Η σουίτα του μπαρόκ είναι μια σειρά από χορούς στην ίδια τονικότητα.','Η γκαβότα είναι σε 4/4 ή 2/2 και αρχίζει με άνακρουση μισού μέτρου.','Η μπουρέ είναι πιο γρήγορη και αρχίζει με άνακρουση ενός τετάρτου του μέτρου.','Μια φράση που αρχίζει στη μέση του μέτρου τελειώνει κι αυτή στη μέση.'],
            en:['A baroque suite is a set of dances in the same key.','The gavotte is in 4/4 or 2/2 and starts with a half-bar upbeat.','The bourrée is quicker and starts with a quarter-bar upbeat.','A phrase that starts in the middle of a bar also ends in the middle.']},
 secrets:{el:['<b>Η άνακρουση είναι ελαφριά.</b> Μην τη χτυπάς σαν πρώτο χτύπο. Είναι η ανάσα πριν από το βήμα· το βάρος πέφτει στο 1.','<b>Οι χοροί του μπαρόκ θέλουν ξεκολλητά τέταρτα.</b> Στο τσέμπαλο κάθε νότα σβήνει γρήγορα· στο πιάνο, άφησε λίγο αέρα ανάμεσα στα τέταρτα και η μουσική θα αρχίσει να χορεύει.','<b>Μέτρα την άνακρουση πριν ξεκινήσεις.</b> Πες «1, 2, 3, 4, 1, 2» και μπες στο «3». Αλλιώς ο ρυθμός θα ξεκινήσει στραβά.'],
          en:['<b>The upbeat is light.</b> Do not strike it like a downbeat. It is the breath before the step; the weight falls on 1.','<b>Baroque dances like detached quarter notes.</b> On the harpsichord each note fades quickly; on the piano, leave a little air between the quarters and the music starts to dance.','<b>Count the upbeat in before you start.</b> Say “1, 2, 3, 4, 1, 2” and come in on “3”. Otherwise the rhythm starts off crooked.']},
 practice:{el:['Μέτρα φωναχτά «1, 2, 3, 4» και χτύπα παλαμάκια μόνο στο 3 και στο 4. Μετά πρόσθεσε ένα δυνατό βήμα στο 1: αυτή είναι η άνακρουση της γκαβότας.','Παίξε τη «Γκαβότα σε {G}» μόνο με το δεξί, με ξεκολλητά τέταρτα. Μετά πρόσθεσε το αριστερό.','Παίξε τη μελωδία της γκαβότας πάνω από ένα κρατημένο {G}2–{D}3 στο αριστερό: έφτιαξες μια μουζέτα.','Παίξε τη «Μπουρέ σε {A} ελάσσονα» αργά, μετρώντας σε δύο. Ανέβασε το τέμπο μόνο όταν η άνακρουση μπαίνει πάντα στη θέση της.'],
           en:['Count “1, 2, 3, 4” aloud and clap only on 3 and 4. Then add a firm step on 1: that is the gavotte upbeat.','Play the “Gavotte in {G}” with the right hand only, with detached quarter notes. Then add the left hand.','Play the gavotte melody over a held {G}2–{D}3 in the left hand: you have made a musette.','Play the “Bourrée in {A} minor” slowly, counting in two. Raise the tempo only when the upbeat always lands in its place.']},
 quiz:{el:[['Πού αρχίζουν οι φράσεις της γκαβότας;',['Στον πρώτο χτύπο του μέτρου','Στη μέση του μέτρου','Στο τελευταίο όγδοο του μέτρου'],1,'Η γκαβότα έχει άνακρουση μισού μέτρου: δύο τέταρτα πριν από το 1. Γι’ αυτό και οι φράσεις της τελειώνουν στη μέση του μέτρου.'],
   ['Τι διαφέρει η μπουρέ από τη γκαβότα;',['Είναι σε τρίσημο μέτρο','Είναι πιο αργή','Είναι πιο γρήγορη και έχει μικρότερη άνακρουση'],2,'Και οι δύο είναι δίσημες, αλλά η μπουρέ είναι πιο ζωηρή και η άνακρουσή της είναι μόνο ένα τέταρτο του μέτρου.'],
   ['Τι είναι η σουίτα του μπαρόκ;',['Ένα κομμάτι για ορχήστρα και χορωδία','Μια σειρά από χορούς στην ίδια τονικότητα','Ένα βιβλίο με ασκήσεις δακτύλων'],1,'Οι συνθέτες μάζευαν χορούς της αυλής, στην ίδια τονικότητα, σε σουίτες: αλεμάντα, κουράντα, σαραμπάντα, ζίγκα και μικρότερους χορούς ανάμεσα.']],
  en:[['Where do the gavotte’s phrases begin?',['On the first beat of the bar','In the middle of the bar','On the last eighth note of the bar'],1,'The gavotte has a half-bar upbeat: two quarter notes before beat 1. That is also why its phrases end in the middle of a bar.'],
   ['How does the bourrée differ from the gavotte?',['It is in triple time','It is slower','It is quicker and has a shorter upbeat'],2,'Both are in duple time, but the bourrée is livelier and its upbeat is only a quarter of the bar.'],
   ['What is a baroque suite?',['A piece for orchestra and choir','A set of dances in the same key','A book of finger exercises'],1,'Composers gathered court dances in the same key into suites: allemande, courante, sarabande, gigue, with smaller dances in between.']]},
 teacher:[
  {el:'Η «Γκαβότα σε {G}» και η «Μπουρέ σε {A} ελάσσονα» είναι δικές μου απλές μελέτες σε ύφος μπαρόκ (όχι έργα τρίτων), για να είναι σίγουρο το κείμενο νότα προς νότα. Για τα αυθεντικά, στο «Μάθε περισσότερα» υπάρχουν οι Γαλλικές Σουίτες του Bach (αρ. 5 και 6 έχουν γκαβότα και μπουρέ).',en:'The “Gavotte in {G}” and the “Bourrée in {A} minor” are my own simple studies in baroque style (no third-party works), so the text is certain note by note. For the real thing, “Learn more” lists Bach’s French Suites (Nos. 5 and 6 contain a gavotte and a bourrée).'},
  {el:'Η μπουρέ είναι γραμμένη σε 2/2 (₵) με Q:1/2=56 (τέταρτο ≈ 112). Τα αριστερά χέρια είναι απλά μισά, για να μένει η προσοχή στην άνακρουση.',en:'The bourrée is in 2/2 (₵) at Q:1/2=56 (quarter ≈ 112). The left hands are plain half notes, to keep the attention on the upbeat.'},
  {el:'Η άσκηση ρυθμού δεν μπορεί να ξεκινήσει με άνακρουση (τα ΤΑΠ αρχίζουν στο 1)· γι’ αυτό η άνακρουση διδάσκεται με τα κομμάτια και την άσκηση «Άνακρουση ή πρώτος χτύπος;». Θέμα για τον μηχανισμό: επιλογή pickup στο rhythm.',en:'The rhythm exercise cannot start with an upbeat (taps begin on 1); the upbeat is therefore taught through the pieces and the “Upbeat or downbeat?” exercise. Engine idea: a pickup option for rhythm.'}]},

64:{
 ex:['m3','minR','minuet','hemi'],
 goals:{el:['Να νιώθεις το 3/4 με ελαφρύ, κομψό πρώτο χτύπο','Να γνωρίσεις την ιστορία του μενουέτου, από την αυλή ως τη συμφωνία','Να παίζεις το Μενουέτο σε {G} με τα δύο χέρια','Να αναγνωρίζεις την ημιόλια στις καταλήξεις'],
        en:['Feel 3/4 with a light, elegant first beat','Learn the story of the minuet, from the court to the symphony','Play the Minuet in {G} with both hands','Recognise the hemiola at cadences']},
 lede:{el:'Το μενουέτο είναι ίσως ο πιο διάσημος χορός της αυλής. Τα βήματά του ήταν μικρά και ευγενικά, και η μουσική του έχει την ίδια ευγένεια: τρεις χτύποι σε κάθε μέτρο, και ο πρώτος σαν μια ελαφριά υπόκλιση.',
       en:'The minuet is perhaps the most famous court dance of all. Its steps were small and courteous, and its music has the same grace: three beats in every bar, and the first one like a light bow.'},
 body:H=>[
  H.sec({el:'Μικρά βήματα σε τρία',en:'Small steps in three'}),
  H.p({el:'Το όνομα ίσως προέρχεται από τα γαλλικά <i>pas menus</i>, «μικρά βήματα», με τα οποία χορευόταν. Ο Lully έβαλε στα θεατρικά του έργα τουλάχιστον 92 μενουέτα, και στα τέλη του 17ου αιώνα το μενουέτο μπήκε στη σουίτα, δίπλα στη γκαβότα και την μπουρέ που γνώρισες στο μάθημα 63.',
       en:'The name may come from the French <i>pas menus</i>, “small steps”, with which it was danced. Lully put no fewer than 92 minuets into his stage works, and in the late 17th century the minuet entered the suite, beside the gavotte and bourrée you met in lesson 63.'}),
  H.p({el:'Το <b>μενουέτο</b> είναι σε <b>3/4</b>: τρία τέταρτα σε κάθε μέτρο. Ο πρώτος χτύπος είναι ο πιο σημαντικός, αλλά όχι βαρύς. Σκέψου «<b>1</b>-2-3» σαν μια μικρή υπόκλιση και δύο ανάλαφρα βήματα. Ένα μενουέτο που χτυπάει το 1 σαν σφυρί δεν χορεύεται.',
       en:'The <b>minuet</b> is in <b>3/4</b>: three quarter notes in every bar. The first beat matters most, but it is not heavy. Think of “<b>1</b>-2-3” as a small bow and two light steps. A minuet that hammers beat 1 cannot be danced.'}),
  H.ex('rhythm',{id:'m3',title:{el:'Ένα, δύο, τρία',en:'One, two, three'},meter:[3,4],bars:2,bpm:100,
   text:{el:'Χτύπα σε κάθε χτύπο για δύο μέτρα. Το 1 τονίζεται στο κλικ· εσύ κράτα το ίδιο ελαφρύ χέρι σε όλους τους χτύπους.',en:'Tap on every beat for two bars. The click accents beat 1; keep the same light hand on every beat.'}}),
  H.sec({el:'Το Μενουέτο σε {G}',en:'The Minuet in {G}'}),
  H.p({el:'Αυτό το μενουέτο το ξέρουν σχεδόν όλοι οι πιανίστες του κόσμου. Βρίσκεται στο δεύτερο <i>Τετράδιο της Άννας Μαγδαλένας Bach</i>, που ξεκίνησε το 1725, και για δύο αιώνες το έλεγαν «Μενουέτο του Bach». Δεν το έγραψε όμως εκείνος. Το 1979 ο μουσικολόγος Hans-Joachim Schulze έδειξε ότι ανήκει σε μια σουίτα για τσέμπαλο του <b>Christian Petzold</b>, οργανίστα της Δρέσδης.',
       en:'Almost every pianist in the world knows this minuet. It is in the second <i>Notebook for Anna Magdalena Bach</i>, begun in 1725, and for two centuries it was called “Bach’s Minuet”. But Bach did not write it. In 1979 the musicologist Hans-Joachim Schulze showed that it belongs to a harpsichord suite by <b>Christian Petzold</b>, an organist in Dresden.'}),
  H.ex('read',{id:'minR',title:{el:'Διάβασε τα πρώτα τέσσερα μέτρα',en:'Read the first four bars'},names:true,abc:`M:3/4
   L:1/8
   K:G
   d2 GA Bc | d2 G2 G2 | e2 cd ef | g2 G2 G2 |]`,
   text:{el:'Δεξί χέρι μόνο. Πρόσεξε τον οπλισμό: το {F} είναι πάντα {F#}. Ξεκίνα με το 5 στο {D}5· στο τρίτο μέτρο το χέρι ανοίγει ως το {G}5.',en:'Right hand alone. Mind the key signature: every {F} is {F#}. Start with 5 on {D}5; in bar three the hand stretches up to {G}5.'}}),
  H.ex('piece',{id:'minuet',title:{el:'Μενουέτο σε {G}, BWV Anh. 114',en:'Minuet in {G}, BWV Anh. 114'},sub:{el:'Christian Petzold · διασκευή για αρχάριους',en:'Christian Petzold · arranged for beginners'},
   abc:`X:1
   M:3/4
   L:1/8
   Q:1/4=100
   K:G
   V:1
   d2 GA Bc | d2 G2 G2 | e2 cd ef | g2 G2 G2 | c2 dc BA | B2 cB AG | F2 GA BG | A6 |
   d2 GA Bc | d2 G2 G2 | e2 cd ef | g2 G2 G2 | c2 dc BA | B2 cB AG | A2 BA GF | G6 |]
   V:2 clef=bass
   G,6 | B,6 | C6 | B,6 | A,6 | G,6 | D,6 | D,6 |
   G,6 | B,6 | C6 | B,6 | A,6 | G,6 | D,6 | G,6 |]`,
   text:{el:'Η μελωδία είναι του Petzold· το αριστερό χέρι είναι απλοποιημένο σε μία νότα ανά μέτρο. Κράτα κάθε νότα του αριστερού και για τους τρεις χτύπους. Τα όγδοα του δεξιού πρέπει να κυλούν ίσια, σαν να γλιστρούν.',en:'The melody is Petzold’s; the left hand is simplified to one note per bar. Hold each left-hand note for all three beats. The right-hand eighth notes should run evenly, as if gliding.'}}),
  H.note({el:'Από την αίθουσα χορού στη συμφωνία',en:'From the ballroom to the symphony'},{el:'Τα μενουέτα είχαν συχνά ένα δεύτερο, μεσαίο μέρος, που ονομάστηκε <b>τρίο</b>· μετά το τρίο ξαναπαιζόταν το πρώτο μενουέτο. Το μενουέτο με το τρίο του έγινε το τρίτο μέρος της συμφωνίας τεσσάρων μερών. Μια πιο ζωηρή μορφή του εξελίχθηκε στο <i>σκέρτσο</i>· η ονομασία καθιερώθηκε από τον Beethoven και μετά, αν και η μορφή υπήρχε ήδη στον Haydn.',
       en:'Minuets often had a second, middle section, which came to be called the <b>trio</b>; after the trio the first minuet was played again. The minuet with its trio became the third movement of the four-movement symphony. A livelier form of it grew into the <i>scherzo</i>; the name took hold from Beethoven onwards, although the form can already be traced in Haydn.'}),
  H.sec({el:'Η ημιόλια: τρία μεγάλα βήματα σε δύο μέτρα',en:'The hemiola: three big steps across two bars'}),
  H.p({el:'Στο τέλος μιας φράσης, τα μενουέτα του μπαρόκ συχνά «αλλάζουν βηματισμό». Δύο μέτρα των τριών χτύπων (έξι τέταρτα) ακούγονται για λίγο σαν <b>τρία μισά</b>: 1-2, 3-1, 2-3. Αυτή η αλλαγή λέγεται <b>ημιόλια</b>, και κάνει την κατάληξη να ακούγεται σαν ένα αργό, επίσημο φρενάρισμα πριν από την υπόκλιση.',
       en:'At the end of a phrase, baroque minuets often “change step”. Two bars of three beats (six quarter notes) sound for a moment like <b>three half notes</b>: 1-2, 3-1, 2-3. This shift is called a <b>hemiola</b>, and it makes the cadence feel like a slow, formal braking before the bow.'}),
  H.notation(`M:3/4
   L:1/4
   K:G
   G B d | c2 B | A2 c | B2 A | G3 |]`,{el:'Στα μέτρα 2–3 οι νότες κρατούν δύο χτύπους η καθεμία: τρία «μισά» μέσα σε δύο μέτρα του 3/4.',en:'In bars 2–3 each note lasts two beats: three “halves” inside two bars of 3/4.'}),
  H.ex('rhythm',{id:'hemi',title:{el:'Ημιόλια',en:'Hemiola'},meter:[3,4],pattern:[1,1,1,2,2,2],bpm:100,
   text:{el:'Πρώτα ένα κανονικό μέτρο (τρία τέταρτα), μετά τρία μισά που «πατάνε» πάνω σε δύο μέτρα. Ο μετρονόμος μένει σε τρία· εσύ βαδίζεις σε δύο.',en:'First a normal bar (three quarters), then three halves stretched across two bars. The click stays in three; you step in two.'}})],
 culture:{el:'Ο Λουδοβίκος ΙΔ΄ χόρευε μενουέτο, και για έναν αιώνα όλες οι αυλές της Ευρώπης τον μιμήθηκαν. Όταν όμως οι συνθέτες της Βιέννης, ο Haydn και ο Mozart, έγραφαν συμφωνίες, κράτησαν το μενουέτο ως τρίτο μέρος: ένα διάλειμμα χορού ανάμεσα στο αργό μέρος και το φινάλε. Γι’ αυτό, όταν ακούς σήμερα μια συμφωνία του 18ου αιώνα σε μια αίθουσα συναυλιών, στο τρίτο μέρος ακούς έναν χορό της αυλής των Βερσαλλιών, χωρίς χορευτές.',
          en:'Louis XIV danced the minuet, and for a century every court in Europe imitated him. When the composers of Vienna, Haydn and Mozart, wrote symphonies, they kept the minuet as the third movement: a dance interlude between the slow movement and the finale. So when you hear an 18th-century symphony in a concert hall today, in the third movement you hear a dance from the court of Versailles, without the dancers.'},
 terms:{l64_minuet:{match:{el:['μενουέτο'],en:['minuet']},def:{el:'Κομψός χορός της αυλής σε 3/4, που έγινε αργότερα το τρίτο μέρος της κλασικής συμφωνίας.',en:'An elegant court dance in 3/4 that later became the third movement of the classical symphony.'}},
   l64_trio:{match:{el:['τρίο'],en:['trio']},def:{el:'Το μεσαίο μέρος ενός μενουέτου ή σκέρτσου, μετά το οποίο επαναλαμβάνεται το πρώτο μέρος.',en:'The middle section of a minuet or scherzo, after which the first section is repeated.'}},
   l64_hemiola:{match:{el:['ημιόλια'],en:['hemiola']},def:{el:'Τρεις ίσοι χτύποι στον χρόνο όπου κανονικά χωράνε δύο· π.χ. δύο μέτρα του 3/4 που ακούγονται σαν τρία μισά.',en:'Three equal beats in the time normally taken by two; for example two bars of 3/4 that sound like three half notes.'}}},
 takeaways:{el:['Το μενουέτο είναι σε 3/4, με κομψό, ελαφρύ πρώτο χτύπο.','Το Μενουέτο σε {G} του «Τετραδίου της Άννας Μαγδαλένας» είναι του Christian Petzold, όχι του Bach.','Το μενουέτο με το τρίο του έγινε το τρίτο μέρος της συμφωνίας.','Ημιόλια: δύο μέτρα του 3/4 που ακούγονται σαν τρία μισά, συνήθως στις καταλήξεις.'],
            en:['The minuet is in 3/4, with an elegant, light first beat.','The Minuet in {G} from the “Anna Magdalena Notebook” is by Christian Petzold, not Bach.','The minuet with its trio became the third movement of the symphony.','Hemiola: two bars of 3/4 that sound like three halves, usually at cadences.']},
 secrets:{el:['<b>Ένας τονισμός ανά μέτρο, όχι τρεις.</b> Σκέψου όλο το μέτρο σαν μία κίνηση του χεριού: μπαίνει στο 1 και αφήνεται στο 2 και στο 3.','<b>Τα όγδοα είναι διακόσμηση, όχι τρέξιμο.</b> Στο Μενουέτο σε {G}, παίξε τα όγδοα λίγο πιο σιγά από τα τέταρτα και η μελωδία θα «τραγουδήσει».','<b>Άκου το αριστερό.</b> Το μπάσο κινείται αργά από κάτω. Αν το ακούς, το δεξί αποκτά στήριγμα και δεν βιάζεται.'],
          en:['<b>One accent per bar, not three.</b> Think of the whole bar as one movement of the hand: it lands on 1 and lets go on 2 and 3.','<b>Eighth notes are ornament, not running.</b> In the Minuet in {G}, play the eighths a little softer than the quarters and the melody will sing.','<b>Listen to the left hand.</b> The bass moves slowly underneath. If you hear it, the right hand has support and stops hurrying.']},
 practice:{el:['Περπάτα στο δωμάτιο μετρώντας «1-2-3» με ένα μικρό λύγισμα του γονάτου στο 1. Αυτή είναι η αίσθηση του μενουέτου.','Παίξε τα μέτρα 1–8 του Μενουέτου σε {G} μόνο με το δεξί, αργά, μέχρι να βγαίνουν χωρίς σταματήματα.','Παίξε μόνο το αριστερό, λέγοντας «1-2-3» σε κάθε νότα. Μετά βάλε τα δύο χέρια μαζί, στο μισό τέμπο.','Παίξε το παράδειγμα της ημιόλιας και χτύπα με το πόδι στα μισά. Νιώθεις το φρενάρισμα πριν από την τελευταία νότα;'],
           en:['Walk around the room counting “1-2-3” with a small bend of the knee on 1. That is the feeling of the minuet.','Play bars 1–8 of the Minuet in {G} with the right hand alone, slowly, until they come out without stops.','Play the left hand alone, saying “1-2-3” on every note. Then put both hands together at half speed.','Play the hemiola example and tap your foot on the halves. Can you feel the braking before the last note?']},
 quiz:{el:[['Ποιος έγραψε το γνωστό Μενουέτο σε {G} από το «Τετράδιο της Άννας Μαγδαλένας Bach»;',['Ο Johann Sebastian Bach','Ο Christian Petzold','Ο Jean-Baptiste Lully'],1,'Για πολύ καιρό αποδιδόταν στον Bach, αλλά ανήκει σε σουίτα του Christian Petzold, οργανίστα της Δρέσδης.'],
   ['Ποιο μέρος της κλασικής συμφωνίας ήταν συνήθως μενουέτο;',['Το πρώτο','Το δεύτερο','Το τρίτο'],2,'Σε μια συμφωνία τεσσάρων μερών, το μενουέτο με το τρίο του ήταν συνήθως το τρίτο μέρος, πριν από το φινάλε.'],
   ['Τι είναι η ημιόλια;',['Δύο μέτρα του 3/4 που ακούγονται σαν τρία μισά','Ένα μενουέτο για τρία όργανα','Μια γρήγορη σκάλα στο τέλος του κομματιού'],0,'Οι έξι χτύποι δύο μέτρων ομαδοποιούνται ανά δύο: 1-2, 3-1, 2-3. Ακούγεται στις καταλήξεις και αλλάζει για λίγο τον βηματισμό.']],
  en:[['Who wrote the famous Minuet in {G} from the “Notebook for Anna Magdalena Bach”?',['Johann Sebastian Bach','Christian Petzold','Jean-Baptiste Lully'],1,'It was long credited to Bach, but it belongs to a suite by Christian Petzold, an organist in Dresden.'],
   ['Which movement of a classical symphony was usually a minuet?',['The first','The second','The third'],2,'In a four-movement symphony, the minuet and its trio was usually the third movement, before the finale.'],
   ['What is a hemiola?',['Two bars of 3/4 that sound like three halves','A minuet for three instruments','A quick scale at the end of a piece'],0,'The six beats of two bars are grouped in twos: 1-2, 3-1, 2-3. You hear it at cadences, briefly changing the step.']]},
 teacher:[
  {el:'Μενουέτο BWV Anh. 114: Christian Petzold (1677–1733), σουίτα για τσέμπαλο του 1720 (στοιχεία Wikipedia), αντιγραμμένο στο Τετράδιο της Άννας Μαγδαλένας του 1725: ελεύθερο παντού. Η μελωδία είναι η αυθεντική· το αριστερό απλοποιήθηκε σε μία νότα ανά μέτρο (δική μου διασκευή, όχι από σύγχρονη έκδοση). Το μέτρο 15 έχει {A}-{B}-{A}-{G}-{F#} όπως στο πρωτότυπο.',en:'Minuet BWV Anh. 114: Christian Petzold (1677–1733), a 1720 harpsichord suite (per Wikipedia), copied into the 1725 Anna Magdalena Notebook: public domain everywhere. The melody is original; the left hand is simplified to one note per bar (my own arrangement, not from a modern edition). Bar 15 has {A}-{B}-{A}-{G}-{F#} as in the original.'},
  {el:'Το μενουέτο αυτό ίσως εμφανίζεται και στο επίπεδο 7. Εδώ μπαίνει ως χορός· εκεί μπορεί να παιχτεί με το πλήρες αριστερό χέρι.',en:'This minuet may also appear in level 7. Here it is taught as a dance; there it can be played with the full left hand.'},
  {el:'Η έκφραση «το όνομα ίσως από τα <i>pas menus</i>» είναι επιφυλακτική, όπως στις πηγές. Η επιβεβαίωση του Petzold: άρθρο του Hans-Joachim Schulze στο Bach-Jahrbuch 1979 (κυκλοφόρησε 1980).',en:'The phrase “the name may come from <i>pas menus</i>” is cautious, as in the sources. Petzold’s identification: Hans-Joachim Schulze’s article in the Bach-Jahrbuch 1979 (issued 1980).'}]},

65:{
 ex:['oom','wL','waltz'],
 range:['C2','C6'],
 goals:{el:['Να μάθεις από πού ήρθε το βαλς και πώς κατέκτησε τη Βιέννη','Να παίζεις τη συνοδεία «μπάσο-συγχορδία-συγχορδία» με το αριστερό','Να βάζεις μια μελωδία από πάνω χωρίς να χάνεται το κούνημα του χορού','Να ακούς τη διαφορά ανάμεσα σε βαλς για χορό και βαλς για ακρόαση'],
        en:['Learn where the waltz came from and how it conquered Vienna','Play the “bass–chord–chord” accompaniment in the left hand','Put a melody on top without losing the swing of the dance','Hear the difference between a waltz for dancing and a waltz for listening']},
 lede:{el:'Ένα, δύο, τρία· ένα, δύο, τρία. Το βαλς είναι ίσως ο πιο αναγνωρίσιμος ρυθμός της μουσικής για πιάνο: ένα βαθύ μπάσο και δύο ελαφριές συγχορδίες, ξανά και ξανά, και από πάνω μια μελωδία που γυρίζει σαν ζευγάρι στην πίστα.',
       en:'One, two, three; one, two, three. The waltz is perhaps the most recognisable rhythm in piano music: a deep bass and two light chords, again and again, and above them a melody that turns like a couple on the dance floor.'},
 body:H=>[
  H.sec({el:'Από τα χωριά στη Βιέννη',en:'From the villages to Vienna'}),
  H.p({el:'Γύρω στο 1750, οι χωρικοί στη Βαυαρία, στο Τιρόλο και στη Στυρία χόρευαν έναν χορό για ζευγάρια που τον έλεγαν <i>Walzer</i>, από το γερμανικό ρήμα που σημαίνει «γυρίζω». Συγγενής του ήταν το <i>Ländler</i>, ένας αγροτικός χορός σε 3/4. Τη δεκαετία του 1780 το βαλς έγινε μόδα στη Βιέννη, και από εκεί απλώθηκε σε όλο τον κόσμο.',
       en:'Around 1750, country people in Bavaria, Tyrol and Styria danced a couples dance called the <i>Walzer</i>, from the German verb for “to turn”. Its relative was the <i>Ländler</i>, a country dance in 3/4. In the 1780s the waltz became fashionable in Vienna, and from there it spread across the world.'}),
  H.p({el:'Στον 19ο αιώνα η οικογένεια Strauss έκανε τη Βιέννη πρωτεύουσα του βαλς. Το πιο διάσημο, <i>Στον ωραίο γαλάζιο Δούναβη</i> του Johann Strauss υιού, πρωτοπαίχτηκε στις 15 Φεβρουαρίου 1867.',
       en:'In the 19th century the Strauss family made Vienna the capital of the waltz. The most famous of all, <i>The Blue Danube</i> by Johann Strauss II, was first performed on 15 February 1867.'}),
  H.note({el:'Ένα τραγούδι που έγινε ύμνος',en:'A song that became an anthem'},{el:'Ο <i>Γαλάζιος Δούναβης</i> γράφτηκε πρώτα ως τραγούδι για μια χορωδία του καρναβαλιού, με μάλλον σατιρικούς στίχους, και η πρώτη του εκτέλεση είχε μόνο μέτρια επιτυχία. Ο Strauss το διασκεύασε τότε για ορχήστρα μόνο, για την Παγκόσμια Έκθεση του Παρισιού το ίδιο έτος, και σε αυτή τη μορφή έγινε θρίαμβος.',
       en:'<i>The Blue Danube</i> was first written as a song for a carnival choir, with rather satirical words, and its first performance was only a mild success. Strauss then arranged it for orchestra alone, for the Paris World’s Fair of the same year, and in that form it became a triumph.'}),
  H.sec({el:'Μπάσο, συγχορδία, συγχορδία',en:'Bass, chord, chord'}),
  H.p({el:'Το μυστικό του βαλς βρίσκεται στο αριστερό χέρι. Στον <b>1ο χτύπο</b> παίζει μια χαμηλή νότα, το <b>μπάσο</b>, συνήθως τη ρίζα της συγχορδίας. Στον <b>2ο και στον 3ο</b> παίζει πιο ψηλά τις υπόλοιπες νότες της συγχορδίας, πιο σιγά. Οι μουσικοί το λένε, παίζοντας με τους ήχους, «ουμ-πα-πα».',
       en:'The secret of the waltz is in the left hand. On <b>beat 1</b> it plays a low note, the <b>bass</b>, usually the root of the chord. On <b>beats 2 and 3</b> it plays the other notes of the chord higher up, more softly. Musicians imitate the sound and call it “oom-pah-pah”.'}),
  H.notation(`M:3/4
   L:1/4
   K:C
   V:1 clef=bass
   C, [E,G,] [E,G,] | G,, [F,B,] [F,B,] | F,, [A,C] [A,C] | C, [E,G,] [E,G,] |]`,{el:'Η συνοδεία του βαλς σε τρεις συγχορδίες: {C}, {G}7 και {F}. Το μπάσο πηδάει χαμηλά, οι συγχορδίες μένουν σχεδόν στη θέση τους.',en:'The waltz accompaniment on three chords: {C}, {G}7 and {F}. The bass jumps low; the chords stay almost in place.'}),
  H.p({el:'Πρόσεξε την κίνηση: το χέρι «πέφτει» στο μπάσο και «αναπηδά» στις συγχορδίες. Στο {G}7 παίζουμε μόνο {F} και {B} πάνω από το μπάσο {G}: αυτές οι δύο νότες αρκούν για να ακουστεί η συγχορδία. Στο {F}, το μπάσο είναι το {F}2 και η συγχορδία {A}–{C}.',
       en:'Notice the movement: the hand “drops” into the bass and “bounces” onto the chords. On {G}7 we play only {F} and {B} above the bass {G}: those two notes are enough for the chord to be heard. On {F}, the bass is {F}2 and the chord {A}–{C}.'}),
  H.ex('chord',{id:'oom',title:{el:'Ουμ-πα-πα',en:'Oom-pah-pah'},window:350,
   chords:[{notes:'C3',name:'C · 1'},{notes:'E3 G3',name:'2'},{notes:'E3 G3',name:'3'},{notes:'G2',name:'G7 · 1'},{notes:'F3 B3',name:'2'},{notes:'F3 B3',name:'3'},{notes:'F2',name:'F · 1'},{notes:'A3 C4',name:'2'},{notes:'A3 C4',name:'3'},{notes:'C3',name:'C · 1'},{notes:'E3 G3',name:'2'},{notes:'E3 G3',name:'3'}],
   text:{el:'Αριστερό χέρι: μπάσο με το 5, συγχορδίες με το 3 και το 1 (για το {F}–{B}: 2 και 1). Πάτα τις δύο νότες κάθε συγχορδίας μαζί. Λέγε «ένα-δύο-τρία» φωναχτά.',en:'Left hand: bass with finger 5, chords with 3 and 1 (for {F}–{B}: 2 and 1). Press both notes of each chord together. Say “one-two-three” aloud.'}}),
  H.ex('read',{id:'wL',title:{el:'Διάβασε τη συνοδεία',en:'Read the accompaniment'},abc:`M:3/4
   L:1/4
   K:C
   V:1 clef=bass
   C, [E,G,] [E,G,] | C, [E,G,] [E,G,] | G,, [F,B,] [F,B,] | C, [E,G,] [E,G,] |]`,
   text:{el:'Τέσσερα μέτρα σε κλειδί του {F}. Οι δύο νότες κάθε συγχορδίας είναι γραμμένες η μία πάνω στην άλλη: πάτα τες μαζί.',en:'Four bars in bass clef. The two notes of each chord are stacked on top of each other: press them together.'}}),
  H.sec({el:'Η μελωδία από πάνω',en:'The melody on top'}),
  H.p({el:'Στο βαλς η μελωδία έχει συχνά μακριές νότες, που κρατούν όλο το μέτρο, ενώ το αριστερό συνεχίζει να «κουνάει» από κάτω. Έτσι ακούς δύο κόσμους μαζί: το τραγούδι και τον χορό.',
       en:'In a waltz the melody often has long notes that last the whole bar, while the left hand keeps swinging underneath. You hear two worlds at once: the song and the dance.'}),
  H.ex('piece',{id:'waltz',title:{el:'Μικρό βαλς σε {C}',en:'Little Waltz in {C}'},sub:{el:'μελέτη για αρχάριους',en:'study for beginners'},
   abc:`X:1
   M:3/4
   L:1/4
   Q:1/4=120
   K:C
   V:1
   e3 | g2 e | f3 | d3 | f2 a | g2 e | f2 d | c3 |
   e3 | g2 e | f2 d | d3 | a2 f | g2 e | d2 f | c3 |]
   V:2 clef=bass
   C, [E,G,] [E,G,] | C, [E,G,] [E,G,] | G,, [F,B,] [F,B,] | G,, [F,B,] [F,B,] | F,, [A,C] [A,C] | C, [E,G,] [E,G,] | G,, [F,B,] [F,B,] | C, [E,G,] [E,G,] |
   C, [E,G,] [E,G,] | C, [E,G,] [E,G,] | G,, [F,B,] [F,B,] | G,, [F,B,] [F,B,] | F,, [A,C] [A,C] | C, [E,G,] [E,G,] | G,, [F,B,] [F,B,] | C, [E,G,] z |]`,
   text:{el:'Μάθε πρώτα το αριστερό μόνο του, μέχρι να το παίζεις χωρίς να κοιτάς. Μετά βάλε τη μελωδία: κάθε νότα του δεξιού αρχίζει μαζί με το μπάσο. Κράτα τις μακριές νότες ως το τέλος του μέτρου.',en:'Learn the left hand alone first, until you can play it without looking. Then add the melody: each right-hand note starts together with the bass. Hold the long notes to the end of the bar.'}}),
  H.p({el:'Ο Chopin έγραψε βαλς για πιάνο που <b>δεν προορίζονταν για χορό</b>, σε αντίθεση με τα βιεννέζικα. Είναι ποιήματα σε ρυθμό βαλς: το μπάσο-συγχορδία-συγχορδία υπάρχει, αλλά το τέμπο αναπνέει, επιταχύνει και καθυστερεί. Το πιο γνωστό, το Op. 64 αρ. 1, το λένε «Βαλς του λεπτού»· ο ίδιος ο Chopin το τιτλοφόρησε <i>Valse du petit chien</i>, «Βαλς του σκυλάκου».',
       en:'Chopin wrote piano waltzes that were <b>not intended for dancing</b>, unlike the Viennese ones. They are poems in waltz time: the bass–chord–chord is there, but the tempo breathes, pushes ahead and holds back. The best known, Op. 64 No. 1, is popularly called the “Minute Waltz”; Chopin himself titled it <i>Valse du petit chien</i>, “Waltz of the little dog”.'})],
 culture:{el:'Σήμερα το βαλς μάς φαίνεται ο πιο ευγενικός χορός. Στην εποχή του όμως ήταν τολμηρό: το ζευγάρι χόρευε αγκαλιασμένο, σε «κλειστή» λαβή, και γύριζε μόνο του, όχι σε γραμμές και σε σχήματα όπως στο μενουέτο. Σε μερικά μέρη απαγορεύτηκε· στην Καλιφόρνια, για παράδειγμα, οι ιερείς των ιεραποστολών το απαγόρευαν ως το 1834, εξαιτίας αυτής της λαβής. Μέσα σε λίγες δεκαετίες όμως το βαλς είχε γίνει ο χορός των χορών, και το 3/4 του γέμισε τα σαλόνια, τις αίθουσες συναυλιών και τα βιβλία για πιάνο.',
          en:'Today the waltz looks like the politest of dances. In its time, though, it was daring: the couple danced in each other’s arms, in a “closed” hold, and turned on their own, not in lines and figures as in the minuet. In some places it was banned; in California, for example, mission priests forbade it until 1834 because of that hold. Within a few decades, however, the waltz had become the dance of dances, and its 3/4 filled ballrooms, concert halls and piano books.'},
 terms:{l65_waltz:{match:{el:['βαλς'],en:['waltz']},def:{el:'Χορός για ζευγάρια σε 3/4, που γεννήθηκε στις γερμανόφωνες χώρες και έγινε μόδα στη Βιέννη τη δεκαετία του 1780.',en:'A couples dance in 3/4, born in German-speaking lands, which became fashionable in Vienna in the 1780s.'}},
   l65_bass:{match:{el:['μπάσο'],en:['bass']},def:{el:'Η χαμηλότερη νότα της συνοδείας· στο βαλς πέφτει στον πρώτο χτύπο.',en:'The lowest note of the accompaniment; in a waltz it falls on the first beat.'}}},
 takeaways:{el:['Το βαλς γεννήθηκε σε χωριά της Βαυαρίας και της Αυστρίας και έγινε μόδα στη Βιέννη τη δεκαετία του 1780.','Η συνοδεία του είναι «μπάσο-συγχορδία-συγχορδία»: χαμηλά στο 1, πιο ψηλά και πιο σιγά στο 2 και στο 3.','Η μελωδία συχνά κρατάει μακριές νότες πάνω από το κούνημα του αριστερού.','Τα βαλς του Chopin γράφτηκαν για ακρόαση, όχι για χορό.'],
            en:['The waltz was born in the villages of Bavaria and Austria and became fashionable in Vienna in the 1780s.','Its accompaniment is “bass–chord–chord”: low on 1, higher and softer on 2 and 3.','The melody often holds long notes above the swing of the left hand.','Chopin’s waltzes were written for listening, not for dancing.']},
 secrets:{el:['<b>Οι συγχορδίες είναι ψίθυρος.</b> Το μπάσο λίγο πιο δυνατό, οι δύο συγχορδίες πιο σιγά. Αν όλα έχουν την ίδια ένταση, το βαλς ακούγεται σαν βάδισμα.','<b>Μην κοιτάς το αριστερό στο πήδημα.</b> Μάθε την απόσταση από το μπάσο ως τη συγχορδία με το χέρι, με κλειστά μάτια, ώσπου να πηγαίνει μόνο του.','<b>Το βιεννέζικο μυστικό.</b> Στα βαλς του Strauss ο δεύτερος χτύπος έρχεται συχνά ελάχιστα νωρίτερα. Μη το μιμηθείς ακόμη· πρώτα μάθε να είσαι απόλυτα σταθερός.'],
          en:['<b>The chords are a whisper.</b> Bass a little louder, the two chords softer. If everything is equally loud, the waltz sounds like a march.','<b>Do not look at the left hand when it jumps.</b> Learn the distance from bass to chord by feel, with your eyes closed, until it goes by itself.','<b>The Viennese secret.</b> In Strauss waltzes the second beat often comes a hair early. Do not imitate it yet; first learn to be perfectly steady.']},
 practice:{el:['Παίξε {C}3 και μετά {E}3–{G}3 δύο φορές, ξανά και ξανά, λέγοντας «ουμ-πα-πα». Μετά κάνε το ίδιο σε {G}7 και {F}.','Παίξε την πρόοδο {C}–{C}–{G}7–{G}7–{F}–{C}–{G}7–{C} μόνο με το αριστερό, χωρίς να κοιτάς τα πλήκτρα στα πηδήματα.','Παίξε το «Μικρό βαλς» με τα δύο χέρια στο μισό τέμπο. Ανέβασε σταδιακά ως τα 120.','Άκου μια ηχογράφηση του <i>Γαλάζιου Δούναβη</i> και ένα βαλς του Chopin. Σε ποιο από τα δύο θα μπορούσες να χορέψεις;'],
           en:['Play {C}3, then {E}3–{G}3 twice, over and over, saying “oom-pah-pah”. Then do the same on {G}7 and {F}.','Play the progression {C}–{C}–{G}7–{G}7–{F}–{C}–{G}7–{C} with the left hand alone, without looking at the keys on the jumps.','Play the “Little Waltz” hands together at half speed. Work up gradually to 120.','Listen to a recording of <i>The Blue Danube</i> and to a Chopin waltz. Which of the two could you dance to?']},
 quiz:{el:[['Τι παίζει το αριστερό χέρι στον πρώτο χτύπο ενός βαλς;',['Ολόκληρη τη συγχορδία, δυνατά','Μια χαμηλή νότα, το μπάσο','Τίποτα, είναι παύση'],1,'Στο 1 ακούγεται το μπάσο, συνήθως η ρίζα της συγχορδίας. Στο 2 και στο 3 έρχονται οι υπόλοιπες νότες της συγχορδίας, πιο ψηλά και πιο σιγά.'],
   ['Σε ποια πόλη έγινε μόδα το βαλς τη δεκαετία του 1780;',['Στη Βιέννη','Στο Παρίσι','Στη Βαρσοβία'],0,'Το βαλς ξεκίνησε από τα χωριά της Βαυαρίας, του Τιρόλου και της Στυρίας και έγινε μόδα στη Βιέννη, από όπου απλώθηκε παντού.'],
   ['Γιατί τα βαλς του Chopin διαφέρουν από τα βιεννέζικα;',['Είναι σε 4/4','Δεν προορίζονταν για χορό','Δεν έχουν συνοδεία'],1,'Ο Chopin κράτησε τον ρυθμό του βαλς, αλλά έγραψε κομμάτια για ακρόαση, με ελεύθερο, «αναπνέον» τέμπο.']],
  en:[['What does the left hand play on the first beat of a waltz?',['The whole chord, loudly','A low note, the bass','Nothing, it is a rest'],1,'Beat 1 brings the bass, usually the root of the chord. Beats 2 and 3 bring the other notes of the chord, higher and softer.'],
   ['In which city did the waltz become fashionable in the 1780s?',['Vienna','Paris','Warsaw'],0,'The waltz began in the villages of Bavaria, Tyrol and Styria and became fashionable in Vienna, from where it spread everywhere.'],
   ['How do Chopin’s waltzes differ from the Viennese ones?',['They are in 4/4','They were not intended for dancing','They have no accompaniment'],1,'Chopin kept the waltz rhythm but wrote pieces for listening, with a free, breathing tempo.']]},
 teacher:[
  {el:'Το «Μικρό βαλς σε {C}» είναι δική μου μελέτη (όχι έργο τρίτου). Αριστερό: {C}3 + {E}3{G}3, {G}2 + {F}3{B}3 ({G}7 χωρίς {G} και {D}), {F}2 + {A}3{C}4. Γι’ αυτό το πιάνο της οθόνης ξεκινά από το {C}2.',en:'The “Little Waltz in {C}” is my own study (no third-party work). Left hand: {C}3 + {E}3{G}3, {G}2 + {F}3{B}3 ({G}7 without {G} and {D}), {F}2 + {A}3{C}4. That is why the on-screen piano starts at {C}2.'},
  {el:'Η άσκηση «Ουμ-πα-πα» χρησιμοποιεί τον τύπο chord με μονές νότες για το μπάσο· δεν ελέγχει τον ρυθμό, μόνο τις σωστές νότες. Ο ρυθμός ασκείται στο κομμάτι.',en:'The “Oom-pah-pah” exercise uses the chord kind with single notes for the bass; it checks the notes, not the timing. Timing is practised in the piece.'},
  {el:'Στοιχεία (Wikipedia): Walzer γύρω στο 1750 σε Βαυαρία, Τιρόλο, Στυρία· μόδα στη Βιέννη τη δεκαετία του 1780· απαγόρευση στην Καλιφόρνια ως το 1834· <i>Γαλάζιος Δούναβης</i>, 15/2/1867, αρχικά για χορωδία, ορχηστρική εκδοχή για την Έκθεση του Παρισιού 1867· Chopin: τα βαλς του «not intended for dancing», <i>Valse du petit chien</i>.',en:'Facts (Wikipedia): Walzer around 1750 in Bavaria, Tyrol, Styria; fashionable in Vienna in the 1780s; California ban until 1834; <i>The Blue Danube</i>, 15 Feb 1867, first for choir, orchestral version for the 1867 Paris fair; Chopin: waltzes “not intended for dancing”, <i>Valse du petit chien</i>.'}]},

66:{
 ex:['polR','pol','mazR','maz'],
 range:['C2','C6'],
 goals:{el:['Να γνωρίσεις δύο εθνικούς χορούς της Πολωνίας, την πολωνέζα και τη μαζούρκα','Να χτυπάς τον χαρακτηριστικό ρυθμό της πολωνέζας','Να τονίζεις τον δεύτερο ή τον τρίτο χτύπο, όπως στη μαζούρκα','Να καταλάβεις γιατί ο Chopin έκανε αυτούς τους χορούς μεγάλη μουσική'],
        en:['Meet two national dances of Poland, the polonaise and the mazurka','Tap the characteristic polonaise rhythm','Accent the second or third beat, as in a mazurka','Understand why Chopin turned these dances into great music']},
 lede:{el:'Και οι δύο είναι σε 3/4, όπως το βαλς, και όμως δεν του μοιάζουν καθόλου. Η πολωνέζα βαδίζει περήφανα, σαν πομπή· η μαζούρκα πηδάει και χτυπάει τα τακούνια εκεί που δεν το περιμένεις. Και οι δύο ήρθαν από την Πολωνία, και ο Chopin τις έκανε γνωστές σε όλο τον κόσμο.',
       en:'Both are in 3/4, like the waltz, and yet they sound nothing like it. The polonaise walks proudly, like a procession; the mazurka leaps and stamps its heels where you least expect it. Both came from Poland, and Chopin made them known all over the world.'},
 body:H=>[
  H.sec({el:'Η πολωνέζα: ένας χορός που ανοίγει τη γιορτή',en:'The polonaise: a dance that opens the celebration'}),
  H.p({el:'Η <b>πολωνέζα</b> (στα πολωνικά <i>polonez</i>) είναι ένας από τους εθνικούς χορούς της Πολωνίας, σε 3/4. Ακόμη και σήμερα είναι ο χορός που ανοίγει τους μεγάλους χορούς: την Πρωτοχρονιά, στις εθνικές γιορτές, και πάντα στη γιορτή των μαθητών εκατό μέρες πριν από τις απολυτήριες εξετάσεις, τη <i>studniówka</i>.',
       en:'The <b>polonaise</b> (in Polish <i>polonez</i>) is one of Poland’s national dances, in 3/4. Even today it is the dance that opens grand balls: at New Year, on national holidays, and always at the school-leavers’ ball a hundred days before final exams, the <i>studniówka</i>.'}),
  H.p({el:'Την αναγνωρίζεις από τον ρυθμό του πρώτου χτύπου: ένα όγδοο και δύο δέκατα έκτα, «ταμ, τα-τα», και μετά βήματα. Είναι σαν μια περήφανη υπόκλιση πριν από την πομπή.',
       en:'You recognise it by the rhythm of its first beat: an eighth note and two sixteenths, “tam, ta-ta”, then steps. It is like a proud bow before the procession.'}),
  H.notation(`M:3/4
   L:1/16
   K:C
   c2cc e4 g4 | d4 B4 G4 |]`,{el:'Ο ρυθμός της πολωνέζας: όγδοο και δύο δέκατα έκτα στον πρώτο χτύπο, μετά τέταρτα.',en:'The polonaise rhythm: an eighth and two sixteenths on beat one, then quarter notes.'}),
  H.ex('rhythm',{id:'polR',title:{el:'Ο ρυθμός της πολωνέζας',en:'The polonaise rhythm'},meter:[3,4],groups:[1,1,1],pattern:[0.5,0.25,0.25,1,1],bpm:66,
   text:{el:'Ένα μέτρο: «ταμ, τα-τα, ταμ, ταμ». Τα δύο δέκατα έκτα είναι γρήγορα αλλά καθαρά· μην τα κολλήσεις στο επόμενο τέταρτο.',en:'One bar: “tam, ta-ta, tam, tam”. The two sixteenths are quick but clear; do not let them run into the next quarter note.'}}),
  H.ex('piece',{id:'pol',title:{el:'Μικρή πολωνέζα σε {C}',en:'Little Polonaise in {C}'},sub:{el:'μελέτη για αρχάριους',en:'study for beginners'},
   abc:`X:1
   M:3/4
   L:1/16
   Q:1/4=76
   K:C
   V:1
   c2cc e2g2 e2c2 | d4 B4 G4 | c2cc e2g2 c'2g2 | a4 f4 d4 |
   g2gg f2e2 d2c2 | B4 d4 g4 | d2dd f2e2 d2B2 | c8 z4 |]
   V:2 clef=bass
   C,4 [E,G,]4 [E,G,]4 | G,,4 [D,B,]4 [D,B,]4 | C,4 [E,G,]4 [E,G,]4 | D,4 [F,A,]4 [F,A,]4 |
   C,4 [E,G,]4 [E,G,]4 | G,,4 [D,B,]4 [D,B,]4 | G,,4 [F,B,]4 [F,B,]4 | C,4 [E,G,]4 z4 |]`,
   text:{el:'Παίξε με πλατύ, γεμάτο ήχο και όχι γρήγορα: η πολωνέζα είναι βάδισμα, όχι τρέξιμο. Ο ρυθμός «ταμ, τα-τα» ανοίγει τα μέτρα 1, 3, 5 και 7.',en:'Play with a broad, full sound and not fast: a polonaise walks, it does not run. The “tam, ta-ta” rhythm opens bars 1, 3, 5 and 7.'}}),
  H.note({el:'Η πρώτη πολωνέζα ενός επτάχρονου',en:'A seven-year-old’s first polonaise'},{el:'Ο Fryderyk Chopin έγραψε την πρώτη του πολωνέζα, σε {G} ελάσσονα, το 1817, όταν ήταν επτά χρονών. Στη ζωή του έγραψε τουλάχιστον 23 πολωνέζες για πιάνο. Δύο από αυτές έχουν παρατσούκλια: η «Στρατιωτική», Op. 40 αρ. 1, και η «Ηρωική», Op. 53.',
       en:'Fryderyk Chopin wrote his first polonaise, in {G} minor, in 1817, when he was seven. In his lifetime he wrote at least 23 polonaises for piano. Two of them have nicknames: the “Military”, Op. 40 No. 1, and the “Heroic”, Op. 53.'}),
  H.sec({el:'Η μαζούρκα: το τακούνι στο 2 ή στο 3',en:'The mazurka: the heel on 2 or 3'}),
  H.p({el:'Η <b>μαζούρκα</b> πήρε το όνομά της από τη Μαζοβία, την περιοχή γύρω από τη Βαρσοβία· «Μαζούρ» έλεγαν παλιά τον κάτοικό της. Έχει τις ρίζες της σε τρεις πολωνικούς λαϊκούς χορούς: τον <i>mazur</i>, με τους ακανόνιστους τονισμούς του, τον αργό και μελαγχολικό <i>kujawiak</i> και τον γρήγορο <i>oberek</i>.',
       en:'The <b>mazurka</b> takes its name from Mazovia, the region around Warsaw; a <i>Mazur</i> was once the word for someone who lived there. It has its roots in three Polish folk dances: the <i>mazur</i>, with its irregular accents, the slow and sorrowful <i>kujawiak</i>, and the fast <i>oberek</i>.'}),
  H.p({el:'Στο βαλς και στο μενουέτο το βάρος πέφτει στο 1. Στη μαζούρκα όχι πάντα: δυνατοί τονισμοί πέφτουν, χωρίς σταθερό κανόνα, στον <b>δεύτερο ή στον τρίτο χτύπο</b>, εκεί που ο χορευτής χτυπάει το τακούνι ή πηδάει. Στην παρτιτούρα ο τονισμός γράφεται με το σημάδι <b>&gt;</b> πάνω από τη νότα. Συχνά ο πρώτος χτύπος έχει και ένα «σκιρτημένο» σχήμα: παρεστιγμένο όγδοο και δέκατο έκτο.',
       en:'In the waltz and the minuet the weight falls on 1. In the mazurka, not always: strong accents fall, with no fixed rule, on the <b>second or third beat</b>, where the dancer stamps a heel or leaps. In the score an accent is written with the sign <b>&gt;</b> above the note. Beat one often has a skipping figure too: a dotted eighth and a sixteenth.'}),
  H.ex('rhythm',{id:'mazR',title:{el:'Ο ρυθμός της μαζούρκας',en:'The mazurka rhythm'},meter:[3,4],groups:[1,1,1],pattern:[0.75,0.25,1,1],bpm:72,
   text:{el:'Ένα μέτρο: «τάαα-τα, ταμ, ΤΑΜ». Χτύπα το τελευταίο ΤΑΠ λίγο πιο δυνατά, σαν τακούνι, στο πιάνο σου ή στο τραπέζι.',en:'One bar: “taaa-ta, tam, TAM”. Tap the last tap a little harder, like a heel, on your piano or on the table.'}}),
  H.ex('piece',{id:'maz',title:{el:'Μικρή μαζούρκα σε {A} ελάσσονα',en:'Little Mazurka in {A} minor'},sub:{el:'μελέτη για αρχάριους',en:'study for beginners'},
   abc:`X:1
   M:3/4
   L:1/8
   Q:1/4=104
   K:Am
   V:1
   A>B c2 !>!e2 | d>c B2 !>!^G2 | A>B c2 !>!e2 | f>e d2 !>!A2 |
   c>d e2 !>!a2 | ^g>e d2 !>!B2 | A>B !>!c2 B2 | A4 z2 |]
   V:2 clef=bass
   A,2 [CE]2 [CE]2 | E,2 [^G,B,]2 [^G,B,]2 | A,2 [CE]2 [CE]2 | D,2 [F,A,]2 [F,A,]2 |
   A,2 [CE]2 [CE]2 | E,2 [^G,D]2 [^G,D]2 | A,2 [CE]2 [^G,B,]2 | A,4 z2 |]`,
   text:{el:'Οι νότες με το σημάδι &gt; τονίζονται: σχεδόν πάντα στον τρίτο χτύπο, και στο μέτρο 7 στον δεύτερο. Το «σκιρτημένο» {A}–{B} στην αρχή είναι σαν μικρό πήδημα.',en:'The notes marked &gt; are accented: almost always on the third beat, and in bar 7 on the second. The skipping {A}–{B} at the start is like a small hop.'}})],
 culture:{el:'Ο εθνικός ύμνος της Πολωνίας είναι μαζούρκα: η μελωδία του, ζωηρή και ρυθμική, ονομάζεται στα πολωνικά <i>Mazurek Dąbrowskiego</i>, «Η μαζούρκα του Dąbrowski». Τους στίχους τους έγραψε ο Józef Wybicki τον Ιούλιο του 1797 στο Ρέτζιο Εμίλια της Ιταλίας, για να εμψυχώσει τις Πολωνικές Λεγεώνες του στρατηγού Jan Henryk Dąbrowski, σε μια εποχή που η Πολωνία είχε σβηστεί από τον χάρτη. Ένας λαϊκός χορός έγινε έτσι η φωνή ενός ολόκληρου έθνους, και λίγες δεκαετίες αργότερα ο Chopin, ζώντας στο Παρίσι, έγραφε μαζούρκες σαν γράμματα προς την πατρίδα του.',
          en:'Poland’s national anthem is a mazurka: its lively, rhythmic melody is known in Polish as <i>Mazurek Dąbrowskiego</i>, “Dąbrowski’s Mazurka”. Its words were written by Józef Wybicki in July 1797 in Reggio Emilia, in Italy, to raise the spirits of General Jan Henryk Dąbrowski’s Polish Legions, at a time when Poland had been wiped off the map. So a folk dance became the voice of a whole nation, and a few decades later Chopin, living in Paris, wrote mazurkas like letters home.'},
 terms:{l66_polonaise:{match:{el:['πολωνέζα'],en:['polonaise']},def:{el:'Επίσημος πολωνικός χορός σε 3/4, με χαρακτηριστικό ρυθμό στον πρώτο χτύπο· ανοίγει τους μεγάλους χορούς.',en:'A stately Polish dance in 3/4, with a characteristic rhythm on beat one; it opens grand balls.'}},
   l66_mazurka:{match:{el:['μαζούρκα'],en:['mazurka']},def:{el:'Πολωνικός χορός σε 3/4 από τη Μαζοβία, με δυνατούς τονισμούς στον δεύτερο ή τον τρίτο χτύπο.',en:'A Polish dance in 3/4 from Mazovia, with strong accents on the second or third beat.'}}},
 takeaways:{el:['Η πολωνέζα και η μαζούρκα είναι πολωνικοί χοροί σε 3/4.','Η πολωνέζα ξεκινά το μέτρο με «όγδοο και δύο δέκατα έκτα» και βαδίζει περήφανα.','Η μαζούρκα τονίζει, χωρίς σταθερό κανόνα, τον δεύτερο ή τον τρίτο χτύπο.','Ο Chopin έγραψε τουλάχιστον 23 πολωνέζες και 59 μαζούρκες για πιάνο.'],
            en:['The polonaise and the mazurka are Polish dances in 3/4.','The polonaise opens the bar with “an eighth and two sixteenths” and walks proudly.','The mazurka accents, with no fixed rule, the second or third beat.','Chopin wrote at least 23 polonaises and 59 mazurkas for piano.']},
 secrets:{el:['<b>Τα δέκατα έκτα της πολωνέζας είναι καθαρά, όχι βιαστικά.</b> Μέτρα τα σιωπηλά «1-ε-και-α» στον πρώτο χτύπο, ώσπου να μπουν μόνα τους στη θέση τους.','<b>Ο τονισμός της μαζούρκας δεν είναι χτύπημα.</b> Είναι βάρος: άφησε λίγο περισσότερο το χέρι να «πέσει» στη νότα, και κράτα τη λίγο περισσότερο.','<b>Οι μεγάλοι πιανίστες «τεντώνουν» το 3/4 της μαζούρκας.</b> Ο ελεύθερος χρόνος (rubato) θα έρθει αργότερα· πρώτα μάθε να βάζεις τον τονισμό στη σωστή θέση, με σταθερό χτύπο.'],
          en:['<b>The polonaise sixteenths are clear, not hurried.</b> Count a silent “1-e-and-a” on beat one until they fall into place by themselves.','<b>The mazurka accent is not a blow.</b> It is weight: let the hand drop into the note a little more, and hold it a little longer.','<b>Great pianists stretch the mazurka’s 3/4.</b> Free time (rubato) comes later; first learn to place the accent in the right spot, over a steady beat.']},
 practice:{el:['Χτύπα στο τραπέζι τον ρυθμό «ταμ, τα-τα, ταμ, ταμ» με το δεξί, ενώ το αριστερό χτυπά σταθερά «1, 2, 3».','Παίξε τη «Μικρή πολωνέζα» μόνο με το δεξί, πλατιά και περήφανα. Μετά πρόσθεσε το αριστερό.','Παίξε τη «Μικρή μαζούρκα» και πες φωναχτά τον χτύπο κάθε τονισμένης νότας: «τρία», «τρία»… «δύο».','Άκου μια πολωνέζα και μια μαζούρκα του Chopin. Μπορείς να βρεις πού πέφτουν οι τονισμοί της μαζούρκας;'],
           en:['Tap “tam, ta-ta, tam, tam” on a table with your right hand while the left taps a steady “1, 2, 3”.','Play the “Little Polonaise” with the right hand alone, broadly and proudly. Then add the left hand.','Play the “Little Mazurka” and say aloud the beat of every accented note: “three”, “three”… “two”.','Listen to a polonaise and a mazurka by Chopin. Can you find where the mazurka’s accents fall?']},
 quiz:{el:[['Πώς ξεκινά συνήθως το μέτρο σε μια πολωνέζα;',['Με παύση','Με ένα όγδοο και δύο δέκατα έκτα','Με ένα ολόκληρο'],1,'Το «ταμ, τα-τα» στον πρώτο χτύπο είναι η υπογραφή της πολωνέζας· μετά ακολουθούν πιο ήρεμα βήματα.'],
   ['Πού πέφτουν οι δυνατοί τονισμοί στη μαζούρκα;',['Πάντα στον πρώτο χτύπο','Συχνά στον δεύτερο ή στον τρίτο χτύπο','Μόνο στο τελευταίο μέτρο'],1,'Η μαζούρκα τονίζει, χωρίς σταθερό κανόνα, τον δεύτερο ή τον τρίτο χτύπο, εκεί που ο χορευτής χτυπάει το τακούνι.'],
   ['Από πού πήρε το όνομά της η μαζούρκα;',['Από τη Μαζοβία, την περιοχή γύρω από τη Βαρσοβία','Από έναν Ιταλό συνθέτη','Από ένα μουσικό όργανο'],0,'Η λέξη συνδέεται με τη Μαζοβία· «Μαζούρ» έλεγαν τον κάτοικό της.']],
  en:[['How does a bar of a polonaise usually begin?',['With a rest','With an eighth note and two sixteenths','With a whole note'],1,'The “tam, ta-ta” on beat one is the polonaise’s signature; calmer steps follow.'],
   ['Where do the strong accents fall in a mazurka?',['Always on beat one','Often on the second or third beat','Only in the last bar'],1,'The mazurka accents, with no fixed rule, the second or third beat, where the dancer stamps a heel.'],
   ['Where does the mazurka get its name?',['From Mazovia, the region around Warsaw','From an Italian composer','From a musical instrument'],0,'The word is tied to Mazovia; a <i>Mazur</i> was someone who lived there.']]},
 teacher:[
  {el:'Η «Μικρή πολωνέζα» και η «Μικρή μαζούρκα» είναι δικές μου μελέτες (όχι έργα τρίτων). Οι τονισμοί στη μαζούρκα γράφονται με !&gt;! (φαίνονται online στο abcjs· ο offline χαράκτης μπορεί να μην τους δείχνει).',en:'The “Little Polonaise” and “Little Mazurka” are my own studies (no third-party works). The mazurka accents are written as !&gt;! (abcjs shows them online; the offline engraver may not).'},
  {el:'Οι ασκήσεις ρυθμού χρησιμοποιούν κλασματικές διάρκειες (0.25 = δέκατο έκτο) με groups [1,1,1] για να φαίνονται οι αριθμοί των χτύπων. Η άσκηση δεν μπορεί να ζητήσει τονισμένο ΤΑΠ· ο τονισμός ασκείται στο κομμάτι.',en:'The rhythm exercises use fractional durations (0.25 = sixteenth) with groups [1,1,1] so the beat numbers show. The exercise cannot ask for an accented tap; the accent is practised in the piece.'},
  {el:'Στοιχεία (Wikipedia): πολωνέζα ως εναρκτήριος χορός και στη studniówka· Chopin: πρώτη πολωνέζα 1817 σε ηλικία 7, τουλάχιστον 23 πολωνέζες, 59 μαζούρκες· μαζούρκα: Μαζοβία, mazur/kujawiak/oberek, τονισμοί στον 2ο ή 3ο χτύπο· ύμνος: «lively and rhythmical mazurka», Wybicki, Reggio Emilia, 16–19 Ιουλίου 1797.',en:'Facts (Wikipedia): polonaise as opening dance, also at the studniówka; Chopin: first polonaise 1817 at 7, at least 23 polonaises, 59 mazurkas; mazurka: Mazovia, mazur/kujawiak/oberek, accents on 2nd or 3rd beat; anthem: “lively and rhythmical mazurka”, Wybicki, Reggio Emilia, 16–19 July 1797.'}]},

67:{
 ex:['sp12','anda','andal'],
 goals:{el:['Να ακούς και να χτυπάς την εναλλαγή 6/8 και 3/4','Να παίζεις την ανδαλουσιανή κατάληξη {A} ελάσσονα – {G} – {F} – {E}','Να αναγνωρίζεις τα «ισπανικά χρώματα» στη μουσική για πιάνο','Να γνωρίσεις τον Scarlatti, τον Albéniz και τον Granados'],
        en:['Hear and tap the alternation of 6/8 and 3/4','Play the Andalusian cadence {A} minor – {G} – {F} – {E}','Recognise the “Spanish colours” in piano music','Meet Scarlatti, Albéniz and Granados']},
 lede:{el:'Η Ισπανία έδωσε στη μουσική για πιάνο δύο δώρα: έναν ρυθμό που αλλάζει βηματισμό κάθε δύο μέτρα, και μια σειρά από τέσσερις συγχορδίες που κατεβαίνουν σαν σκάλα. Και τα δύο τα χρωστάει, σε μεγάλο βαθμό, στην κιθάρα.',
       en:'Spain gave piano music two gifts: a rhythm that changes its step every two bars, and a row of four chords that walk down like a staircase. It owes both, to a great extent, to the guitar.'},
 body:H=>[
  H.sec({el:'Έξι όγδοα, δύο τρόποι',en:'Six eighths, two ways'}),
  H.p({el:'Μέτρα έξι όγδοα. Μπορείς να τα ομαδοποιήσεις με δύο τρόπους: σε <b>δύο ομάδες των τριών</b> (1-2-3, 4-5-6), όπως στο <b>6/8</b>, ή σε <b>τρεις ομάδες των δύο</b> (1-2, 3-4, 5-6), όπως στο <b>3/4</b>. Ο ίδιος χρόνος, άλλο «βήμα».',
       en:'Count six eighth notes. You can group them in two ways: as <b>two groups of three</b> (1-2-3, 4-5-6), as in <b>6/8</b>, or as <b>three groups of two</b> (1-2, 3-4, 5-6), as in <b>3/4</b>. The same span of time, a different step.'}),
  H.p({el:'Σε πολλή ισπανική μουσική τα δύο αυτά «βήματα» εναλλάσσονται: ένα μέτρο σε δύο, ένα μέτρο σε τρία. Δώδεκα όγδοα με τονισμούς <b>3+3+2+2+2</b>. Είναι η <b>ημιόλια</b> που γνώρισες στο μενουέτο (μάθημα 64), μόνο που εδώ δεν φρενάρει: χορεύει συνεχώς. Το σχήμα 3:2 είναι ριζωμένο στην Ισπανία ήδη από τον 16ο αιώνα, και ακούγεται, για παράδειγμα, στη σολεά του φλαμένκο.',
       en:'In much Spanish music these two “steps” take turns: one bar in two, one bar in three. Twelve eighths accented <b>3+3+2+2+2</b>. It is the <b>hemiola</b> you met in the minuet (lesson 64), only here it does not brake: it dances all the time. The 3:2 figure has been at home in Spain since the 16th century, and you hear it, for example, in the flamenco soleá.'}),
  H.notation(`M:6/8
   L:1/8
   K:Am
   A2 c e2 c | d2 B2 G2 |]`,{el:'Δύο μέτρα 6/8: το πρώτο σε δύο ομάδες των τριών, το δεύτερο σε τρία τέταρτα, σαν 3/4.',en:'Two bars of 6/8: the first in two groups of three, the second in three quarter notes, like 3/4.'}),
  H.ex('rhythm',{id:'sp12',title:{el:'3+3+2+2+2',en:'3+3+2+2+2'},meter:[6,8],groups:[3,3],pattern:[3,3,2,2,2],bpm:200,
   text:{el:'Χτύπα στην αρχή κάθε ομάδας: δύο μεγάλα βήματα, μετά τρία μικρότερα. Μέτρα σιγά «ΕΝΑ-δυο-τρία ΕΝΑ-δυο-τρία ΕΝΑ-δυο ΕΝΑ-δυο ΕΝΑ-δυο».',en:'Tap at the start of each group: two long steps, then three shorter ones. Count softly “ONE-two-three ONE-two-three ONE-two ONE-two ONE-two”.'}}),
  H.sec({el:'Τέσσερις συγχορδίες που κατεβαίνουν',en:'Four chords walking down'}),
  H.p({el:'Στο φλαμένκο υπάρχει μια σειρά συγχορδιών τόσο χαρακτηριστική, που πήρε το όνομα της Ανδαλουσίας: η <b>ανδαλουσιανή κατάληξη</b>. Τέσσερις συγχορδίες κατεβαίνουν σκαλί σκαλί: <b>{A} ελάσσονα – {G} – {F} – {E}</b>. Το μπάσο κάνει απλώς {A}–{G}–{F}–{E}.',
       en:'Flamenco has a chord progression so characteristic that it was named after Andalusia: the <b>Andalusian cadence</b>. Four chords step down one stair at a time: <b>{A} minor – {G} – {F} – {E}</b>. The bass simply goes {A}–{G}–{F}–{E}.'}),
  H.p({el:'Το «ισπανικό» χρώμα βρίσκεται στο τέλος. Η τελευταία συγχορδία, το {E} μείζονα, έχει {G#}, ενώ η μελωδία συχνά πατά στο {F}, ένα ημιτόνιο πάνω από το {E}. Αυτό το ημιτόνιο {F}–{E} είναι η καρδιά του λεγόμενου φρύγιου τρόπου, και πολλοί μουσικοί, μεταξύ τους ο κιθαρίστας Manolo Sanlúcar, βλέπουν την κατάληξη ως χτισμένη πάνω του. Γι’ αυτό το {E} εδώ ακούγεται σαν τέλος και όχι σαν ερώτηση.',
       en:'The “Spanish” colour lies at the end. The last chord, {E} major, has a {G#}, while the melody often leans on {F}, a half step above {E}. That {F}–{E} half step is the heart of the so-called Phrygian mode, and many musicians, among them the guitarist Manolo Sanlúcar, see the cadence as built upon it. That is why the {E} here sounds like an ending, not a question.'}),
  H.fig(H.kb({from:52,to:72,W:22,names:[57,55,53,52],marks:{57:{label:'1'},55:{label:'2'},53:{label:'3'},52:{label:'4'},68:{fill:'#16161a',label:''}},aria:'Andalusian bass A G F E'}),{el:'Το μπάσο της ανδαλουσιανής κατάληξης στο αριστερό: {A}–{G}–{F}–{E} (δάχτυλα 1-2-3-4). Μαύρος κύκλος: το {G#} της τελευταίας συγχορδίας.',en:'The bass of the Andalusian cadence in the left hand: {A}–{G}–{F}–{E} (fingers 1-2-3-4). Black circle: the {G#} of the last chord.'}),
  H.ex('chord',{id:'anda',title:{el:'Η ανδαλουσιανή κατάληξη',en:'The Andalusian cadence'},
   chords:[{notes:'A3 C4 E4',name:'Am',fingers:[1,2,4]},{notes:'G3 B3 D4',name:'G',fingers:[1,2,4]},{notes:'F3 A3 C4',name:'F',fingers:[1,2,4]},{notes:'E3 G#3 B3',name:'E',fingers:[1,2,4]}],
   text:{el:'Δεξί χέρι, δάχτυλα 1-2-4 σε κάθε συγχορδία. Το χέρι κατεβαίνει ολόκληρο ένα σκαλί κάθε φορά. Στο {E}, πρόσεξε το μαύρο {G#}.',en:'Right hand, fingers 1-2-4 on every chord. The whole hand steps down one stair each time. On {E}, mind the black {G#}.'}}),
  H.sec({el:'Ένας μικρός ανδαλουσιανός χορός',en:'A little Andalusian dance'}),
  H.p({el:'Τώρα βάλε μαζί τον ρυθμό και τις συγχορδίες. Στα μονά μέτρα το αριστερό παίζει δύο μεγάλους χτύπους (6/8), στα ζυγά τρεις (3/4). Η αρμονία είναι η ανδαλουσιανή κατάληξη, δύο φορές.',
       en:'Now put the rhythm and the chords together. In the odd bars the left hand plays two big beats (6/8), in the even bars three (3/4). The harmony is the Andalusian cadence, twice.'}),
  H.ex('piece',{id:'andal',title:{el:'Ανδαλουσιανός χορός',en:'Andalusian dance'},sub:{el:'μελέτη για αρχάριους',en:'study for beginners'},
   abc:`X:1
   M:6/8
   L:1/8
   Q:3/8=72
   K:Am
   V:1
   A2 c e2 c | d2 B2 G2 | F2 A c2 A | B2 ^G2 E2 |
   A2 c e2 a | g2 d2 B2 | f3 e3 | e6 |]
   V:2 clef=bass
   A,3 [CE]3 | G,2 [B,D]2 [B,D]2 | F,3 [A,C]3 | E,2 [^G,B,]2 [^G,B,]2 |
   A,3 [CE]3 | G,2 [B,D]2 [B,D]2 | F,3 [A,C]3 | [E,^G,B,]6 |]`,
   text:{el:'Μέτρα σε όγδοα στην αρχή: «1-2-3 4-5-6 | 1-2 3-4 5-6». Το μέτρο 7 κάνει το ημιτόνιο {F}–{E}, πάνω από το {F} του μπάσου, και το κομμάτι τελειώνει στο {E}.',en:'Count in eighths at first: “1-2-3 4-5-6 | 1-2 3-4 5-6”. Bar 7 makes the {F}–{E} half step over the {F} bass, and the piece ends on {E}.'}}),
  H.note({el:'Ισπανία στο πιάνο',en:'Spain at the piano'},{el:'Δύο Καταλανοί πιανίστες-συνθέτες έφεραν τα ισπανικά χρώματα στις αίθουσες συναυλιών. Ο Enrique Granados (1867–1916) έγραψε τους <i>12 Ισπανικούς χορούς</i>. Ο Isaac Albéniz (1860–1909) έγραψε ανάμεσα στο 1905 και το 1909 την <i>Iberia</i>: δώδεκα κομμάτια σε τέσσερα βιβλία, από τα πιο δύσκολα και λαμπερά της φιλολογίας του πιάνου.',
       en:'Two Catalan pianist-composers brought the Spanish colours into the concert hall. Enrique Granados (1867–1916) wrote the <i>12 Spanish Dances</i>. Isaac Albéniz (1860–1909) wrote <i>Iberia</i> between 1905 and 1909: twelve pieces in four books, among the most difficult and brilliant in the piano repertoire.'})],
 culture:{el:'Η ισπανική μουσική για πλήκτρα έχει έναν απρόσμενο πρόγονο: έναν Ιταλό. Ο Domenico Scarlatti (1685–1757), γιος του Νεαπολιτάνου συνθέτη Alessandro Scarlatti, ήταν δάσκαλος μουσικής της Πορτογαλίδας πριγκίπισσας Μαρίας Βαρβάρας και την ακολούθησε στην Ισπανία, όταν παντρεύτηκε τον διάδοχο του ισπανικού θρόνου. Το 1733 πήγε μαζί της στη Μαδρίτη, όπου έμεινε ως τον θάνατό του. Έγραψε 555 σονάτες για τσέμπαλο, και σε πολλές ακούγεται η Ιβηρική χερσόνησος: λαϊκοί ρυθμοί, και νότες που επαναλαμβάνονται γρήγορα, όπως όταν ένας κιθαρίστας χτυπά ξανά και ξανά την ίδια χορδή.',
          en:'Spanish keyboard music has an unexpected ancestor: an Italian. Domenico Scarlatti (1685–1757), son of the Neapolitan composer Alessandro Scarlatti, was music master to the Portuguese princess Maria Barbara and followed her to Spain when she married the heir to the Spanish throne. In 1733 he went with her to Madrid, where he stayed until his death. He wrote 555 harpsichord sonatas, and in many of them you can hear the Iberian peninsula: folk rhythms, and notes repeated quickly, the way a guitarist strikes the same string again and again.'},
 terms:{l67_anda:{match:{el:['ανδαλουσιανή κατάληξη'],en:['Andalusian cadence']},def:{el:'Τέσσερις συγχορδίες που κατεβαίνουν σκαλί σκαλί, π.χ. {A} ελάσσονα – {G} – {F} – {E}· χαρακτηριστικές του φλαμένκο.',en:'Four chords stepping down, e.g. {A} minor – {G} – {F} – {E}; typical of flamenco.'}}},
 takeaways:{el:['Έξι όγδοα χωρίζονται σε 3+3 (6/8) ή σε 2+2+2 (3/4).','Η ισπανική μουσική συχνά εναλλάσσει τα δύο: 3+3+2+2+2.','Ανδαλουσιανή κατάληξη: {A} ελάσσονα – {G} – {F} – {E}, με το ημιτόνιο {F}–{E} στο τέλος.','Ο Scarlatti, ο Albéniz και ο Granados έφεραν την Ισπανία στα πλήκτρα.'],
            en:['Six eighths split into 3+3 (6/8) or 2+2+2 (3/4).','Spanish music often alternates the two: 3+3+2+2+2.','Andalusian cadence: {A} minor – {G} – {F} – {E}, with the {F}–{E} half step at the end.','Scarlatti, Albéniz and Granados brought Spain to the keyboard.']},
 secrets:{el:['<b>Μέτρα όγδοα, όχι χτύπους.</b> Όταν το μέτρο αλλάζει βηματισμό, το μόνο σταθερό είναι το όγδοο. Κράτα το ίσο και οι ομάδες θα μπουν μόνες τους.','<b>Σκέψου σαν κιθαρίστας.</b> Οι συγχορδίες της ανδαλουσιανής κατάληξης στην κιθάρα κρατούν το ίδιο σχήμα και κατεβαίνουν. Κράτα κι εσύ το σχήμα του χεριού και μετακίνησέ το ολόκληρο.','<b>Τόνισε το {F} πριν από το {E}.</b> Αυτό το ημιτόνιο είναι το «άρωμα»· αν περάσει απαρατήρητο, η μουσική χάνει το χρώμα της.'],
          en:['<b>Count eighths, not beats.</b> When the bar changes its step, only the eighth note stays the same. Keep it even and the groups fall into place.','<b>Think like a guitarist.</b> On the guitar the chords of the Andalusian cadence keep one shape and slide down. Keep your hand shape too and move it as a whole.','<b>Lean on the {F} before the {E}.</b> That half step is the perfume; if it passes unnoticed, the music loses its colour.']},
 practice:{el:['Χτύπα παλαμάκια 12 όγδοα στη σειρά, τονίζοντας 1, 4, 7, 9, 11. Επανάλαβε ώσπου να γίνει χορός.','Παίξε την ανδαλουσιανή κατάληξη με το δεξί, μετά πρόσθεσε το μπάσο {A}–{G}–{F}–{E} στο αριστερό.','Παίξε τον «Ανδαλουσιανό χορό» μόνο με το αριστερό, μετρώντας φωναχτά, ώσπου η εναλλαγή 6/8–3/4 να γίνει φυσική.','Άκου μια σονάτα του Scarlatti και έναν από τους «Ισπανικούς χορούς» του Granados. Βρες νότες που επαναλαμβάνονται σαν κιθάρα.'],
           en:['Clap 12 eighth notes in a row, accenting 1, 4, 7, 9, 11. Repeat until it becomes a dance.','Play the Andalusian cadence in the right hand, then add the bass {A}–{G}–{F}–{E} in the left.','Play the “Andalusian dance” left hand alone, counting aloud, until the 6/8–3/4 swap feels natural.','Listen to a Scarlatti sonata and one of Granados’s “Spanish Dances”. Find notes repeated like a guitar.']},
 quiz:{el:[['Ποιο σχήμα τονισμών περιγράφει την εναλλαγή 6/8 και 3/4 σε δώδεκα όγδοα;',['3+3+2+2+2','2+2+2+2+2+2','4+4+4'],0,'Ένα μέτρο σε δύο ομάδες των τριών (3+3) και ένα σε τρεις ομάδες των δύο (2+2+2).'],
   ['Ποια είναι η ανδαλουσιανή κατάληξη σε {A} ελάσσονα;',['{A} ελάσσονα – {D} ελάσσονα – {E} – {A} ελάσσονα','{A} ελάσσονα – {G} – {F} – {E}','{C} – {F} – {G} – {C}'],1,'Τέσσερις συγχορδίες κατεβαίνουν σκαλί σκαλί. Το μπάσο κάνει {A}–{G}–{F}–{E}.'],
   ['Ποιος Ιταλός συνθέτης έζησε στη Μαδρίτη και έγραψε 555 σονάτες για πλήκτρα;',['Domenico Scarlatti','Antonio Vivaldi','Gioachino Rossini'],0,'Ο Domenico Scarlatti πήγε στη Μαδρίτη το 1733 ως δάσκαλος της Μαρίας Βαρβάρας· στις σονάτες του ακούγονται ιβηρικοί λαϊκοί ρυθμοί και η κιθάρα.']],
  en:[['Which accent pattern describes the 6/8–3/4 alternation over twelve eighths?',['3+3+2+2+2','2+2+2+2+2+2','4+4+4'],0,'One bar in two groups of three (3+3) and one in three groups of two (2+2+2).'],
   ['What is the Andalusian cadence in {A} minor?',['{A} minor – {D} minor – {E} – {A} minor','{A} minor – {G} – {F} – {E}','{C} – {F} – {G} – {C}'],1,'Four chords step down one stair at a time. The bass goes {A}–{G}–{F}–{E}.'],
   ['Which Italian composer lived in Madrid and wrote 555 keyboard sonatas?',['Domenico Scarlatti','Antonio Vivaldi','Gioachino Rossini'],0,'Domenico Scarlatti went to Madrid in 1733 as Maria Barbara’s music master; his sonatas echo Iberian folk rhythms and the guitar.']]},
 teacher:[
  {el:'Ο «Ανδαλουσιανός χορός» είναι δική μου μελέτη. Είναι γραμμένος όλος σε 6/8, με τα ζυγά μέτρα σε τέταρτα (ακούγονται σαν 3/4), όπως γράφεται συνήθως αυτή η εναλλαγή· έτσι αποφεύγουμε αλλαγές μέτρου μέσα στη γραμμή.',en:'The “Andalusian dance” is my own study. It is written entirely in 6/8, with the even bars in quarter notes (heard as 3/4), as this alternation is usually notated; this avoids meter changes mid-line.'},
  {el:'Το ζευγάρι 6/8–3/4 στην Ισπανία το λένε και <i>sesquialtera</i>· στο μάθημα έμεινε η λέξη «ημιόλια», που ήδη διδάχτηκε στο μάθημα 64. Η σολεά αναφέρεται όπως στη Wikipedia («well established in Spain since the sixteenth century»).',en:'The 6/8–3/4 pair is also called <i>sesquialtera</i>; the lesson keeps the word “hemiola”, already taught in lesson 64. The soleá is mentioned as in Wikipedia (“well established in Spain since the sixteenth century”).'},
  {el:'Αν θέλεις, πρόσθεσε σε επόμενη έκδοση ένα απόσπασμα από σονάτα του Scarlatti με επαναλαμβανόμενες νότες (ελεύθερο κείμενο, π.χ. από την έκδοση Longo στο IMSLP).',en:'If you wish, a later version could add an excerpt of a Scarlatti sonata with repeated notes (public domain, e.g. from the Longo edition on IMSLP).'}]},

68:{
 ex:['tres','haba','habL','habP'],
 range:['C2','C6'],
 goals:{el:['Να γνωρίσεις την αμπανέρα, τον «χορό της Αβάνας»','Να χτυπάς το τρεσίγιο 3+3+2 και τον ρυθμό της αμπανέρας','Να παίζεις τον ρυθμό της αμπανέρας στο αριστερό χέρι','Να ακούς πώς ο ίδιος ρυθμός πέρασε στην «Κάρμεν» και στο τάνγκο'],
        en:['Meet the habanera, the “dance of Havana”','Tap the 3+3+2 tresillo and the habanera rhythm','Play the habanera rhythm in the left hand','Hear how the same rhythm travelled into <i>Carmen</i> and the tango']},
 lede:{el:'Ένας ρυθμός μπορεί να ταξιδέψει πιο μακριά από κάθε μελωδία. Αυτός εδώ ξεκίνησε από την Αφρική, ρίζωσε στην Κούβα, πέρασε στην Ισπανία και στη Γαλλία, και κατέληξε στα καφέ του Μπουένος Άιρες. Το αριστερό σου χέρι θα τον μάθει σήμερα.',
       en:'A rhythm can travel further than any melody. This one started in Africa, took root in Cuba, crossed to Spain and France, and ended up in the cafés of Buenos Aires. Your left hand learns it today.'},
 body:H=>[
  H.sec({el:'Τρία, τρία, δύο',en:'Three, three, two'}),
  H.p({el:'Μέτρα οκτώ μικρά, ίσα κομματάκια: 1-2-3-4-5-6-7-8. Τώρα χτύπα μόνο στο 1, στο 4 και στο 7. Οι αποστάσεις είναι <b>3+3+2</b>. Αυτό το σχήμα λέγεται <b>τρεσίγιο</b> (ισπανικά <i>tresillo</i>, «τρίηχο»). Είναι το πιο βασικό ρυθμικό κύτταρο της μουσικής της υποσαχάριας Αφρικής, και έφτασε στον Νέο Κόσμο με το δουλεμπόριο του Ατλαντικού.',
       en:'Count eight small, equal pieces: 1-2-3-4-5-6-7-8. Now clap only on 1, 4 and 7. The gaps are <b>3+3+2</b>. This figure is called the <b>tresillo</b> (Spanish for “triplet”). It is the most fundamental rhythmic cell in the music of Sub-Saharan Africa, and it reached the New World through the Atlantic slave trade.'}),
  H.p({el:'Σε ένα μέτρο 2/4, τα οκτώ κομματάκια είναι δέκατα έκτα. Το τρεσίγιο γίνεται: παρεστιγμένο όγδοο, παρεστιγμένο όγδοο, όγδοο. Πρόσεξε ότι η δεύτερη νότα πέφτει <b>λίγο πριν</b> από τον δεύτερο χτύπο: γι’ αυτό το σχήμα «σπρώχνει».',
       en:'In a bar of 2/4 the eight small pieces are sixteenth notes. The tresillo becomes: dotted eighth, dotted eighth, eighth. Notice that the second note falls <b>just before</b> beat two: that is why the figure pushes forward.'}),
  H.ex('rhythm',{id:'tres',title:{el:'Τρεσίγιο: 3+3+2',en:'Tresillo: 3+3+2'},meter:[2,4],groups:[1,1],pattern:[0.75,0.75,0.5,0.75,0.75,0.5],bpm:60,
   text:{el:'Δύο μέτρα τρεσίγιο. Η δεύτερη νότα κάθε μέτρου έρχεται πριν από το κλικ του δεύτερου χτύπου· μην την περιμένεις.',en:'Two bars of tresillo. The second note of each bar comes before the click of beat two; do not wait for it.'}}),
  H.sec({el:'Ο ρυθμός της αμπανέρας',en:'The habanera rhythm'}),
  H.p({el:'Στην Κούβα του 19ου αιώνα χόρευαν την <i>contradanza</i>. Έξω από την Κούβα έγινε γνωστή ως <b>αμπανέρα</b>, «ο χορός της Αβάνας». Ο ρυθμός της είναι το τρεσίγιο μαζί με τους κύριους χτύπους: παρεστιγμένο όγδοο, δέκατο έκτο, όγδοο, όγδοο. Η νότα στη μέση του μέτρου, ο δεύτερος χτύπος, δίνει στον ρυθμό τη δύναμή του.',
       en:'In 19th-century Cuba people danced the <i>contradanza</i>. Outside Cuba it became known as the <b>habanera</b>, “the dance of Havana”. Its rhythm is the tresillo combined with the main beats: dotted eighth, sixteenth, eighth, eighth. The accented note in the middle of the bar, on beat two, gives the rhythm its power.'}),
  H.notation(`M:2/4
   L:1/16
   K:C
   V:1 clef=bass
   D,3 D,3 D,2 | D,3 D, D,2 D,2 |]`,{el:'Μέτρο 1: τρεσίγιο (3+3+2). Μέτρο 2: ο ρυθμός της αμπανέρας (3+1+2+2).',en:'Bar 1: tresillo (3+3+2). Bar 2: the habanera rhythm (3+1+2+2).'}),
  H.ex('rhythm',{id:'haba',title:{el:'Ο ρυθμός της αμπανέρας',en:'The habanera rhythm'},meter:[2,4],groups:[1,1],pattern:[0.75,0.25,0.5,0.5],bpm:60,
   text:{el:'Ένα μέτρο: «ταάμ-τα ταμ ταμ». Το δέκατο έκτο είναι γρήγορο και ελαφρύ· ο δεύτερος χτύπος πέφτει ακριβώς στο κλικ.',en:'One bar: “taaam-ta tam tam”. The sixteenth is quick and light; beat two lands exactly on the click.'}}),
  H.p({el:'Στο πιάνο, την αμπανέρα την παίζει συνήθως το αριστερό χέρι: η ρίζα της συγχορδίας στο παρεστιγμένο όγδοο, η πέμπτη στο δέκατο έκτο, και μετά δύο νότες της συγχορδίας.',
       en:'On the piano the habanera is usually played by the left hand: the root of the chord on the dotted eighth, the fifth on the sixteenth, then two notes of the chord.'}),
  H.ex('read',{id:'habL',title:{el:'Αμπανέρα στο αριστερό',en:'Habanera in the left hand'},abc:`M:2/4
   L:1/16
   K:Dm
   V:1 clef=bass
   D,3 A, F,2 A,2 | A,,3 E, ^C,2 E,2 | D,3 A, F,2 A,2 | D,8 |]`,
   text:{el:'Αριστερό χέρι, σε {D} ελάσσονα και {A}7. Μάθε πρώτα τις νότες αργά, και μετά τον ρυθμό.',en:'Left hand, in {D} minor and {A}7. Learn the notes slowly first, then the rhythm.'}}),
  H.ex('piece',{id:'habP',title:{el:'Μικρή αμπανέρα σε {D} ελάσσονα',en:'Little Habanera in {D} minor'},sub:{el:'μελέτη για αρχάριους',en:'study for beginners'},
   abc:`X:1
   M:2/4
   L:1/16
   Q:1/4=66
   K:Dm
   V:1
   A4 d4 | c2 B2 A4 | G3 F E2 ^C2 | D8 |
   d4 B4 | A3 G F2 D2 | E3 F G2 E2 | D8 |]
   V:2 clef=bass
   D,3 A, F,2 A,2 | D,3 A, F,2 A,2 | A,,3 E, ^C,2 E,2 | D,3 A, F,2 A,2 |
   G,,3 D, B,,2 D,2 | D,3 A, F,2 A,2 | A,,3 E, ^C,2 E,2 | [D,A,]4 z4 |]`,
   text:{el:'Το αριστερό κρατά τον ρυθμό της αμπανέρας σε όλο το κομμάτι. Στα μέτρα 3, 6 και 7 και το δεξί χέρι παίζει τον ίδιο ρυθμό. Ήρεμα, λίγο νωχελικά, αλλά με σταθερό χτύπο.',en:'The left hand keeps the habanera rhythm throughout. In bars 3, 6 and 7 the right hand plays the same rhythm. Calm, a little languid, but with a steady beat.'}}),
  H.sec({el:'Από την Αβάνα στο Μπουένος Άιρες',en:'From Havana to Buenos Aires'}),
  H.p({el:'Ο Βάσκος συνθέτης Sebastián Iradier έγραψε αμπανέρες που έγιναν πασίγνωστες· η <i>La Paloma</i> («Το περιστέρι») ταξίδεψε σε όλη την Ισπανία και την Αμερική. Στην Αργεντινή και την Ουρουγουάη, γύρω από το Ρίο ντε λα Πλάτα, η αμπανέρα έδωσε τον ρυθμό της στη <b>μιλόνγκα</b> και στο πρώιμο <b>τάνγκο</b>, γραμμένο συνήθως ως παρεστιγμένο τέταρτο και τρία όγδοα. Και στη Βόρεια Αμερική, σύμφωνα με τον ιστορικό John Storm Roberts, η αμπανέρα έφτασε είκοσι χρόνια πριν τυπωθεί το πρώτο ράγκταϊμ, το θέμα του επόμενου μαθήματος.',
       en:'The Basque composer Sebastián Iradier wrote habaneras that became famous everywhere; <i>La Paloma</i> (“The Dove”) travelled all over Spain and the Americas. In Argentina and Uruguay, around the Río de la Plata, the habanera gave its rhythm to the <b>milonga</b> and the early <b>tango</b>, usually written as a dotted quarter and three eighths. And in North America, according to the historian John Storm Roberts, the habanera arrived twenty years before the first rag was published, the subject of the next lesson.'})],
 culture:{el:'Η πιο διάσημη αμπανέρα του κόσμου ακούγεται σε μια γαλλική όπερα. Στην <i>Κάρμεν</i> του Georges Bizet, η ηρωίδα παρουσιάζεται τραγουδώντας μια αμπανέρα, την «L’amour est un oiseau rebelle». Πρωτοτραγουδήθηκε από τη Célestine Galli-Marié στην Opéra-Comique του Παρισιού, στις 3 Μαρτίου 1875. Ο Bizet όμως δεν την επινόησε από την αρχή: τη διασκεύασε από την αμπανέρα <i>El Arreglito</i> του Iradier, πιστεύοντας ότι ήταν λαϊκό τραγούδι. Έτσι ένας ρυθμός της Αβάνας, μέσα από ένα ισπανικό τραγούδι, έγινε σύμβολο της Ισπανίας σε μια όπερα της Γαλλίας.',
          en:'The most famous habanera in the world is heard in a French opera. In Georges Bizet’s <i>Carmen</i>, the heroine makes her entrance singing a habanera, “L’amour est un oiseau rebelle”. It was first sung by Célestine Galli-Marié at the Opéra-Comique in Paris on 3 March 1875. But Bizet did not invent it from scratch: he adapted it from Iradier’s habanera <i>El Arreglito</i>, believing it to be a folk song. So a rhythm from Havana, through a Spanish song, became a symbol of Spain in an opera from France.'},
 terms:{l68_tresillo:{match:{el:['τρεσίγιο'],en:['tresillo']},def:{el:'Ρυθμικό σχήμα 3+3+2 μέσα σε οκτώ ίσα μέρη· ήρθε από την Αφρική στην Αμερική.',en:'A 3+3+2 rhythmic figure over eight equal pulses; it came from Africa to the Americas.'}},
   l68_habanera:{match:{el:['αμπανέρα'],en:['habanera']},def:{el:'Κουβανέζικος χορός σε 2/4 («ο χορός της Αβάνας»), με ρυθμό παρεστιγμένο όγδοο, δέκατο έκτο, όγδοο, όγδοο.',en:'A Cuban dance in 2/4 (“the dance of Havana”), with the rhythm dotted eighth, sixteenth, eighth, eighth.'}}},
 takeaways:{el:['Τρεσίγιο: 3+3+2 μέσα σε οκτώ ίσα μέρη· ρυθμικό κύτταρο της αφρικανικής μουσικής.','Αμπανέρα: το τρεσίγιο μαζί με τους κύριους χτύπους (3+1+2+2 σε δέκατα έκτα).','Στο πιάνο την αμπανέρα την παίζει συνήθως το αριστερό χέρι.','Ο ρυθμός της πέρασε στην «Κάρμεν», στη μιλόνγκα και στο τάνγκο.'],
            en:['Tresillo: 3+3+2 over eight equal pulses; a rhythmic cell of African music.','Habanera: the tresillo combined with the main beats (3+1+2+2 in sixteenths).','On the piano the habanera is usually played by the left hand.','Its rhythm passed into <i>Carmen</i>, the milonga and the tango.']},
 secrets:{el:['<b>Μέτρα σε δέκατα έκτα.</b> «1-ε-και-α 2-ε-και-α»: η αμπανέρα πατά στο 1, στο «α», στο 2 και στο «και». Όταν το μάθεις έτσι, δεν θα το ξεχάσεις.','<b>Το δέκατο έκτο είναι ελαφρύ.</b> Αν το χτυπήσεις δυνατά, ο ρυθμός σκοντάφτει. Σκέψου το σαν μικρή ανάσα πριν από τον δεύτερο χτύπο.','<b>Μην επιταχύνεις.</b> Η αμπανέρα έχει χάρη επειδή είναι ήρεμη. Ένας μετρονόμος στα 60 είναι ο καλύτερος δάσκαλος.'],
          en:['<b>Count in sixteenths.</b> “1-e-and-a 2-e-and-a”: the habanera lands on 1, on “a”, on 2 and on “and”. Learn it this way and you will never lose it.','<b>The sixteenth is light.</b> Strike it hard and the rhythm stumbles. Think of it as a small breath before beat two.','<b>Do not rush.</b> The habanera has grace because it is calm. A metronome at 60 is the best teacher.']},
 practice:{el:['Χτύπα το τρεσίγιο με τα χέρια στα πόδια σου, μετρώντας 1-2-3-4-5-6-7-8 και χτυπώντας στο 1, 4, 7.','Παίξε τον ρυθμό της αμπανέρας σε ένα μόνο πλήκτρο, το {D}3, ώσπου να κυλάει. Μετά πρόσθεσε τις νότες {D}–{A}–{F}–{A}.','Παίξε τη «Μικρή αμπανέρα» μόνο με το αριστερό για ένα λεπτό χωρίς διακοπή. Μετά βάλε και το δεξί.','Άκου την αμπανέρα της <i>Κάρμεν</i> και ένα παλιό τάνγκο. Χτύπα τον ρυθμό της αμπανέρας μαζί τους.'],
           en:['Tap the tresillo with your hands on your knees, counting 1-2-3-4-5-6-7-8 and tapping on 1, 4, 7.','Play the habanera rhythm on a single key, {D}3, until it flows. Then add the notes {D}–{A}–{F}–{A}.','Play the “Little Habanera” left hand alone for a minute without stopping. Then add the right hand.','Listen to the habanera from <i>Carmen</i> and an old tango. Tap the habanera rhythm along with them.']},
 quiz:{el:[['Τι σημαίνει 3+3+2 στο τρεσίγιο;',['Τρεις συγχορδίες και δύο μελωδίες','Οκτώ ίσα μέρη, με χτυπήματα στο 1, στο 4 και στο 7','Τρία μέτρα 3/4 και ένα 2/4'],1,'Οι αποστάσεις ανάμεσα στα τρία χτυπήματα είναι 3, 3 και 2 από τα οκτώ ίσα μέρη.'],
   ['Από πού πήρε το όνομά της η αμπανέρα;',['Από την Αβάνα της Κούβας','Από μια πόλη της Ισπανίας','Από έναν χορευτή του τάνγκο'],0,'Έξω από την Κούβα η κουβανέζικη contradanza έγινε γνωστή ως habanera, «ο χορός της Αβάνας».'],
   ['Από ποιο τραγούδι διασκεύασε ο Bizet την αμπανέρα της «Κάρμεν»;',['Από τη «La Paloma»','Από το «El Arreglito» του Iradier','Από ένα τάνγκο του Μπουένος Άιρες'],1,'Ο Bizet πίστευε ότι το «El Arreglito» ήταν λαϊκό τραγούδι· στην πραγματικότητα ήταν του Sebastián Iradier.']],
  en:[['What does 3+3+2 mean in the tresillo?',['Three chords and two melodies','Eight equal pulses, with strokes on 1, 4 and 7','Three bars of 3/4 and one of 2/4'],1,'The gaps between the three strokes are 3, 3 and 2 of the eight equal pulses.'],
   ['Where does the habanera get its name?',['From Havana, in Cuba','From a city in Spain','From a tango dancer'],0,'Outside Cuba the Cuban contradanza became known as the habanera, “the dance of Havana”.'],
   ['From which song did Bizet adapt the habanera in <i>Carmen</i>?',['“La Paloma”','Iradier’s “El Arreglito”','A tango from Buenos Aires'],1,'Bizet believed “El Arreglito” was a folk song; in fact it was by Sebastián Iradier.']]},
 teacher:[
  {el:'Η «Μικρή αμπανέρα» είναι δική μου μελέτη· δεν χρησιμοποιήθηκε η μελωδία της «Κάρμεν». (Ο Bizet πέθανε το 1875 και το έργο είναι ελεύθερο, αλλά προτίμησα ένα απλό, καθαρό κομμάτι για το αριστερό χέρι.)',en:'The “Little Habanera” is my own study; the <i>Carmen</i> melody was not used. (Bizet died in 1875 and the work is public domain, but I preferred a simple, clean piece for the left hand.)'},
  {el:'Το outline γράφει «ρυθμός της αμπανέρας (3+3+2)». Στο μάθημα το 3+3+2 παρουσιάζεται ως τρεσίγιο, και η αμπανέρα ως τρεσίγιο + κύριοι χτύποι (3+1+2+2), όπως στη Wikipedia («Tresillo», «Habanera»). Επιβεβαίωσε ότι σου αρέσει αυτή η διάκριση.',en:'The outline says “habanera rhythm (3+3+2)”. The lesson presents 3+3+2 as the tresillo and the habanera as tresillo + main beats (3+1+2+2), as in Wikipedia (“Tresillo”, “Habanera”). Please confirm you like this distinction.'},
  {el:'Στοιχεία (Wikipedia): Carmen Habanera: Galli-Marié, Opéra-Comique, 3/3/1875, από το «El Arreglito» του Iradier «which Bizet believed to be a folk song»· milonga/tango: «dotted quarter-note followed by three eighth-notes»· Roberts: η αμπανέρα έφτασε στις ΗΠΑ 20 χρόνια πριν από το πρώτο ράγκταϊμ. Iradier: «Spanish Basque composer», 1809–1865· όταν ο Bizet έμαθε την πηγή, πρόσθεσε σημείωση στην παρτιτούρα.',en:'Facts (Wikipedia): Carmen Habanera: Galli-Marié, Opéra-Comique, 3 Mar 1875, from Iradier’s “El Arreglito” “which Bizet believed to be a folk song”; milonga/tango: “dotted quarter-note followed by three eighth-notes”; Roberts: habanera reached the US 20 years before the first rag. Iradier: “a Spanish Basque composer”, 1809–1865; when Bizet learned the source he added a note to the vocal score.'}]},

69:{
 ex:['syn','stride','ent'],
 range:['C2','C6'],
 goals:{el:['Να γνωρίσεις το ράγκταϊμ και τον Scott Joplin, τον «βασιλιά του ράγκταϊμ»','Να χτυπάς συγκοπές πάνω από σταθερό χτύπο','Να παίζεις το αριστερό «μπάσο-συγχορδία» που βαδίζει σαν εμβατήριο','Να παίζεις την αρχή του <i>The Entertainer</i> με τα δύο χέρια'],
        en:['Meet ragtime and Scott Joplin, the “King of Ragtime”','Tap syncopations over a steady beat','Play the march-like “bass–chord” left hand','Play the opening of <i>The Entertainer</i> with both hands']},
 lede:{el:'Φαντάσου ένα αριστερό χέρι που βαδίζει σταθερά σαν μπάντα σε παρέλαση, και ένα δεξί που δεν πατάει ποτέ εκεί που το περιμένεις. Αυτή η διαφωνία, που ακούγεται σαν παιχνίδι, είναι το ράγκταϊμ.',
       en:'Imagine a left hand that marches as steadily as a parade band, and a right hand that never lands where you expect it. That disagreement, which sounds like a game, is ragtime.'},
 body:H=>[
  H.quote({el:'Μην παίζετε αυτό το κομμάτι γρήγορα. Δεν είναι ποτέ σωστό να παίζεται το ράγκταϊμ γρήγορα.',en:'Do not play this piece fast. It is never right to play Ragtime fast.'},{el:'Σημείωση τυπωμένη στην παρτιτούρα του <i>Wall Street Rag</i> του Scott Joplin',en:'Note printed on the score of Scott Joplin’s <i>Wall Street Rag</i>'}),
  H.sec({el:'Ένας «κουρελιασμένος» ρυθμός',en:'A “ragged” rhythm'}),
  H.p({el:'Το <b>ράγκταϊμ</b> γεννήθηκε στις αφροαμερικανικές κοινότητες των Ηνωμένων Πολιτειών στα τέλη του 19ου αιώνα, και έγινε τρομερά δημοφιλές από τη δεκαετία του 1890 ως τη δεκαετία του 1910. Το όνομά του ίσως προέρχεται από τον «κουρελιασμένο» (<i>ragged</i>) ρυθμό του δεξιού χεριού.',
       en:'<b>Ragtime</b> was born in African American communities in the United States in the late 19th century, and it became hugely popular from the 1890s to the 1910s. Its name may come from the “ragged” rhythm of the right hand.'}),
  H.p({el:'Αυτός ο ρυθμός λέγεται <b>συγκοπή</b>: μια νότα ξεκινά ανάμεσα στους χτύπους και κρατάει πάνω από τον επόμενο χτύπο, που έτσι «χάνεται». Το πιο συνηθισμένο σχήμα του ράγκταϊμ μέσα σε έναν χτύπο είναι: δέκατο έκτο, όγδοο, δέκατο έκτο. Η μεσαία, μακρύτερη νότα πέφτει «ανάμεσα».',
       en:'This rhythm is called <b>syncopation</b>: a note starts between the beats and holds over the next one, which is “swallowed”. The most common ragtime figure within one beat is: sixteenth, eighth, sixteenth. The middle, longer note falls “in between”.'}),
  H.notation(`M:2/4
   L:1/16
   K:C
   c2 c2 c2 c2 | c c2 c c2 c2 |]`,{el:'Μέτρο 1: ίσα όγδοα. Μέτρο 2: η συγκοπή του ράγκταϊμ (δέκατο έκτο, όγδοο, δέκατο έκτο) και μετά δύο όγδοα.',en:'Bar 1: even eighths. Bar 2: the ragtime syncopation (sixteenth, eighth, sixteenth), then two eighths.'}),
  H.ex('rhythm',{id:'syn',title:{el:'Συγκοπή',en:'Syncopation'},meter:[2,4],groups:[1,1],pattern:[0.25,0.5,0.25,0.5,0.5],bpm:60,
   text:{el:'Ένα μέτρο: «τα-τάαμ-τα, ταμ, ταμ». Η μακριά νότα έρχεται πριν από τη μέση του χτύπου. Κράτα τα δύο όγδοα στο τέλος απόλυτα ίσα.',en:'One bar: “ta-taaam-ta, tam, tam”. The long note comes before the middle of the beat. Keep the two eighths at the end perfectly even.'}}),
  H.sec({el:'Το αριστερό χέρι: μια μπάντα που βαδίζει',en:'The left hand: a marching band'}),
  H.p({el:'Τα ράγκταϊμ γράφονταν συνήθως με το αριστερό χέρι να παίζει <b>μπάσο στους δυνατούς χρόνους</b> και <b>συγχορδίες στους αδύναμους</b>. Σε ένα μέτρο 2/4 που μετράμε σε όγδοα: χαμηλό μπάσο, συγχορδία, χαμηλό μπάσο, συγχορδία. Το σχήμα ήρθε από τα εμβατήρια των μπάντων. Αργότερα, τις δεκαετίες του 1920 και του 1930, έγινε η βάση του πιο ελεύθερου <b>stride</b>, όπου το αριστερό «δρασκελίζει» ακόμη μεγαλύτερες αποστάσεις.',
       en:'Rags were usually written with the left hand playing <b>bass notes on the strong beats</b> and <b>chords on the weak beats</b>. In a bar of 2/4 counted in eighths: low bass, chord, low bass, chord. The pattern came from the marches of brass bands. Later, in the 1920s and 1930s, it became the root of the freer <b>stride</b> style, in which the left hand strides across even wider gaps.'}),
  H.fig(H.kb({from:43,to:60,W:24,names:[48,43],marks:{48:{label:'5'},43:{label:'5'},52:{label:'3'},55:{label:'2'},60:{label:'1'}},aria:'ragtime left hand'}),{el:'Αριστερό χέρι: μπάσο {C}3 ή {G}2 με το 5, και η συγχορδία {E}3–{G}3–{C}4 με 3-2-1.',en:'Left hand: bass {C}3 or {G}2 with finger 5, and the chord {E}3–{G}3–{C}4 with 3-2-1.'}),
  H.ex('chord',{id:'stride',title:{el:'Μπάσο, συγχορδία',en:'Bass, chord'},window:350,
   chords:[{notes:'C3',name:'1'},{notes:'E3 G3 C4',name:'C'},{notes:'G2',name:'2'},{notes:'E3 G3 C4',name:'C'},{notes:'C3',name:'1'},{notes:'E3 G3 C4',name:'C'},{notes:'G2',name:'2'},{notes:'F3 G3 B3',name:'G7'}],
   text:{el:'Αριστερό χέρι. Το μπάσο εναλλάσσεται: {C}3, μετά {G}2. Η συγχορδία μένει στη θέση της· το χέρι πηγαινοέρχεται. Στο τέλος, το {G}7 είναι {F}–{G}–{B}.',en:'Left hand. The bass alternates: {C}3, then {G}2. The chord stays in place; the hand travels to and fro. At the end, {G}7 is {F}–{G}–{B}.'}}),
  H.sec({el:'Scott Joplin και ο Entertainer',en:'Scott Joplin and The Entertainer'}),
  H.p({el:'Ο <b>Scott Joplin</b> γεννήθηκε στο Τέξας γύρω στο 1868 (η ακριβής ημερομηνία δεν είναι γνωστή) και πέθανε στη Νέα Υόρκη το 1917. Τον ονόμασαν «βασιλιά του ράγκταϊμ». Το 1899 υπέγραψε με τον εκδότη John Stark για το <i>Maple Leaf Rag</i>, και το 1902 κυκλοφόρησε, από τον ίδιο εκδοτικό οίκο του Σεντ Λούις, το <i>The Entertainer</i>, με υπότιτλο «A Rag Time Two Step».',
       en:'<b>Scott Joplin</b> was born in Texas around 1868 (the exact date is not known) and died in New York in 1917. He was called the “King of Ragtime”. In 1899 he signed with the publisher John Stark for the <i>Maple Leaf Rag</i>, and in 1902 the same St. Louis firm published <i>The Entertainer</i>, subtitled “A Rag Time Two Step”.'}),
  H.p({el:'Στο κομμάτι παρακάτω το δεξί παίζει τη γνωστή αρχή: {E} και {C} που αναπηδούν με συγκοπή. Πρόσεξε την <b>άνακρουση</b> {D}–{D#}, που τη γνώρισες στο μάθημα 63, και τη δεμένη νότα {C} που «πατάει» πάνω από το μέτρο.',
       en:'In the piece below the right hand plays the famous opening: {E} and {C} bouncing in syncopation. Note the <b>upbeat</b> {D}–{D#}, which you met in lesson 63, and the tied {C} that carries over the barline.'}),
  H.ex('piece',{id:'ent',title:'The Entertainer',sub:{el:'Scott Joplin, 1902 · διασκευή για αρχάριους',en:'Scott Joplin, 1902 · arranged for beginners'},
   abc:`X:1
   M:2/4
   L:1/16
   Q:1/4=66
   K:C
   V:1
   D^D | E c2 E c2 E c- | c4- c c d ^d | e c d e2 B d2 | c6 z2 |]
   V:2 clef=bass
   z2 | C,2 [E,G,C]2 G,,2 [E,G,C]2 | C,2 [E,G,C]2 G,,2 [E,G,C]2 | C,2 [E,G,C]2 G,,2 [F,G,B,]2 | C,2 [E,G,C]2 C,4 |]`,
   text:{el:'Αργά, όπως ζητούσε ο Joplin. Μάθε πρώτα το αριστερό μόνο του ώσπου να βαδίζει σταθερά. Μετά το δεξί, μετρώντας «1-ε-και-α». Η δεμένη {C} του μέτρου 1 κρατάει μέσα στο μέτρο 2.',en:'Slowly, as Joplin asked. Learn the left hand alone first until it marches steadily. Then the right hand, counting “1-e-and-a”. The tied {C} of bar 1 holds into bar 2.'}})],
 culture:{el:'Ο Joplin ήθελε το ράγκταϊμ να θεωρηθεί σοβαρή μουσική. Το 1908 εξέδωσε τη <i>School of Ragtime</i>, έξι ασκήσεις για να μάθει κανείς να το παίζει σωστά, και έγραψε ακόμη και μια όπερα, την <i>Treemonisha</i>, την οποία τύπωσε ο ίδιος το 1911. Για δεκαετίες μετά τον θάνατό του η μουσική του σπάνια παιζόταν. Μισό αιώνα αργότερα, ο δίσκος του Joshua Rifkin με ράγκταϊμ του Joplin (1970) πούλησε πάνω από ένα εκατομμύριο αντίτυπα, και το 1973 το <i>The Entertainer</i> έγινε το μουσικό θέμα της ταινίας <i>The Sting</i> («Το κεντρί»). Το 1976 του απονεμήθηκε, μετά θάνατον, ειδική τιμητική μνεία Πούλιτζερ για τη συμβολή του στην αμερικανική μουσική.',
          en:'Joplin wanted ragtime to be taken seriously. In 1908 he published the <i>School of Ragtime</i>, six exercises for learning to play it properly, and he even wrote an opera, <i>Treemonisha</i>, which he published himself in 1911. For decades after his death his music was rarely played. Half a century later, Joshua Rifkin’s 1970 album of Joplin rags sold over a million copies, and in 1973 <i>The Entertainer</i> became the theme music of the film <i>The Sting</i>. In 1976 he was given, posthumously, a special Pulitzer citation for his contributions to American music.'},
 terms:{l69_rag:{match:{el:['ράγκταϊμ'],en:['ragtime']},def:{el:'Αφροαμερικανικό στιλ για πιάνο (περ. 1890–1920): συγκοπές στο δεξί πάνω από σταθερό «μπάσο-συγχορδία» στο αριστερό.',en:'An African American piano style (c. 1890–1920): right-hand syncopation over a steady “bass–chord” left hand.'}},
   l69_sync:{match:{el:['συγκοπή'],en:['syncopation']},def:{el:'Τονισμός ανάμεσα στους χτύπους· μια νότα αρχίζει «εκτός χρόνου» και κρατάει πάνω από τον επόμενο χτύπο.',en:'An accent between the beats; a note starts “off” the beat and holds over the next one.'}},
   l69_stride:{match:{el:['stride'],en:['stride']},def:{el:'Στιλ πιάνου των δεκαετιών 1920–1930 που γεννήθηκε από το ράγκταϊμ: το αριστερό πηδάει από χαμηλά μπάσα σε συγχορδίες στη μέση.',en:'A piano style of the 1920s–30s grown from ragtime: the left hand leaps from low bass notes to chords in the middle.'}}},
 takeaways:{el:['Το ράγκταϊμ γεννήθηκε στις αφροαμερικανικές κοινότητες των ΗΠΑ στα τέλη του 19ου αιώνα.','Το δεξί παίζει συγκοπές· το αριστερό βαδίζει: μπάσο στους δυνατούς χρόνους, συγχορδίες στους αδύναμους.','Ο Scott Joplin, ο «βασιλιάς του ράγκταϊμ», έγραψε το <i>Maple Leaf Rag</i> (1899) και το <i>The Entertainer</i> (1902).','«Δεν είναι ποτέ σωστό να παίζεται το ράγκταϊμ γρήγορα.»'],
            en:['Ragtime was born in African American communities in the USA in the late 19th century.','The right hand syncopates; the left hand marches: bass on the strong beats, chords on the weak ones.','Scott Joplin, the “King of Ragtime”, wrote the <i>Maple Leaf Rag</i> (1899) and <i>The Entertainer</i> (1902).','“It is never right to play Ragtime fast.”']},
 secrets:{el:['<b>Το αριστερό είναι ο αρχηγός.</b> Αν το μπάσο-συγχορδία δεν είναι απόλυτα σταθερό, οι συγκοπές του δεξιού δεν ακούγονται σαν συγκοπές αλλά σαν λάθη.','<b>Μπάσο βαθύ, συγχορδία κοντή.</b> Άφησε το μπάσο να ηχήσει και παίξε τις συγχορδίες κοντά και ελαφριά, σαν τύμπανο.','<b>Τόνισε τη συγκοπή.</b> Η μακριά νότα στη μέση του σχήματος θέλει λίγο περισσότερο βάρος· αυτή κάνει τη μουσική να «χαμογελάει».'],
          en:['<b>The left hand is the boss.</b> If the bass–chord is not rock steady, the right-hand syncopations will sound like mistakes rather than syncopations.','<b>Deep bass, short chord.</b> Let the bass ring and play the chords short and light, like a drum.','<b>Lean on the syncopation.</b> The long note in the middle of the figure wants a little more weight; it is what makes the music smile.']},
 practice:{el:['Χτύπα το αριστερό πόδι σε κάθε χτύπο και με τα χέρια το σχήμα «τα-τάαμ-τα, ταμ, ταμ». Το πόδι δεν σταματά ποτέ.','Παίξε το αριστερό του <i>Entertainer</i> μόνο του, με μετρονόμο στα 60, ώσπου να μη χρειάζεται να κοιτάς στα πηδήματα.','Παίξε το δεξί μόνο του, μετρώντας δέκατα έκτα φωναχτά. Μετά βάλε τα δύο χέρια μαζί, πολύ αργά.','Άκου το <i>Maple Leaf Rag</i> και το <i>The Entertainer</i>. Ποιο σου ακούγεται πιο ήρεμο, ποιο πιο λαμπερό;'],
           en:['Tap your left foot on every beat and clap “ta-taaam-ta, tam, tam” with your hands. The foot never stops.','Play the left hand of <i>The Entertainer</i> alone with a metronome at 60, until you no longer need to look at the jumps.','Play the right hand alone, counting sixteenths aloud. Then put both hands together, very slowly.','Listen to the <i>Maple Leaf Rag</i> and <i>The Entertainer</i>. Which sounds calmer to you, which more brilliant?']},
 quiz:{el:[['Τι κάνει συνήθως το αριστερό χέρι στο ράγκταϊμ;',['Παίζει τη μελωδία','Μπάσο στους δυνατούς χρόνους και συγχορδίες στους αδύναμους','Κρατάει μία νότα σε όλο το κομμάτι'],1,'Το αριστερό βαδίζει σαν μπάντα: χαμηλό μπάσο, συγχορδία, χαμηλό μπάσο, συγχορδία.'],
   ['Τι είναι η συγκοπή;',['Μια νότα που αρχίζει ανάμεσα στους χτύπους και κρατάει πάνω από τον επόμενο','Μια παύση στην αρχή του κομματιού','Μια πολύ γρήγορη σκάλα'],0,'Στη συγκοπή ο τονισμός μεταφέρεται ανάμεσα στους χτύπους· ο επόμενος χτύπος «χάνεται» μέσα στη μακριά νότα.'],
   ['Τι έγραφε ο Joplin για το τέμπο του ράγκταϊμ;',['Να παίζεται όσο πιο γρήγορα γίνεται','Ότι δεν είναι ποτέ σωστό να παίζεται γρήγορα','Ότι το τέμπο δεν έχει σημασία'],1,'Πάνω στις παρτιτούρες του τυπωνόταν: «Μην παίζετε αυτό το κομμάτι γρήγορα. Δεν είναι ποτέ σωστό να παίζεται το ράγκταϊμ γρήγορα».']],
  en:[['What does the left hand usually do in ragtime?',['It plays the melody','Bass on the strong beats and chords on the weak beats','It holds one note through the whole piece'],1,'The left hand marches like a band: low bass, chord, low bass, chord.'],
   ['What is syncopation?',['A note that starts between the beats and holds over the next one','A rest at the start of the piece','A very fast scale'],0,'In syncopation the accent moves between the beats; the next beat is “swallowed” by the long note.'],
   ['What did Joplin write about ragtime tempo?',['Play it as fast as possible','That it is never right to play it fast','That tempo does not matter'],1,'His scores carried the note: “Do not play this piece fast. It is never right to play Ragtime fast.”']]},
 teacher:[
  {el:'<i>The Entertainer</i>: Scott Joplin (πέθανε 1917), έκδοση 1902 (John Stark & Son): ελεύθερο παντού. Διασκευή: μόνο η αρχή του θέματος Α, με το δεύτερο μισό (μέτρα 2–3) μία οκτάβα χαμηλότερα από το πρωτότυπο για να μένει το χέρι κοντά, και απλοποιημένο αριστερό. <b>Έλεγξε νότα προς νότα το μέτρο 3</b> ({E}–{C}–{D}–{E}–{B}–{D}) με την έκδοση του 1902 στο IMSLP· το κείμενο γράφτηκε από μνήμης και επιβεβαιώθηκε μόνο εν μέρει από ψηφιακή έκδοση.',en:'<i>The Entertainer</i>: Scott Joplin (d. 1917), 1902 edition (John Stark & Son): public domain everywhere. Arrangement: only the opening of the A strain, with the second half (bars 2–3) an octave lower than the original to keep the hand close, and a simplified left hand. <b>Please check bar 3 note by note</b> ({E}–{C}–{D}–{E}–{B}–{D}) against the 1902 edition on IMSLP; it was written from memory and only partly confirmed against a digital edition.'},
  {el:'Το απόφθεγμα είναι η τυπωμένη σημείωση «NOTE: Do not play this piece fast. It is never right to play Ragtime fast.» (επιβεβαιωμένη στην παρτιτούρα του <i>Wall Street Rag</i>, έκδοση Mutopia). Στοιχεία για Joplin, Rifkin, <i>The Sting</i>, Pulitzer 1976: Wikipedia.',en:'The quote is the printed note “NOTE: Do not play this piece fast. It is never right to play Ragtime fast.” (confirmed on the <i>Wall Street Rag</i> score, Mutopia edition). Facts on Joplin, Rifkin, <i>The Sting</i>, the 1976 Pulitzer: Wikipedia.'}]},

70:{
 ex:['three','alsR','als'],
 range:['C2','C6'],
 goals:{el:['Να καταλάβεις γιατί τα λαϊκά τραγούδια χρειάζονται λίγες συγχορδίες','Να παίζεις τις τρεις βασικές συγχορδίες {C}, {F} και {G} με ελάχιστη κίνηση του χεριού','Να διαλέγεις συγχορδία από τη νότα της μελωδίας στον δυνατό χρόνο','Να εναρμονίζεις το σκωτσέζικο «Auld Lang Syne»'],
        en:['Understand why folk songs need only a few chords','Play the three primary chords {C}, {F} and {G} with hardly any hand movement','Choose a chord from the melody note on the strong beat','Harmonise the Scottish song “Auld Lang Syne”']},
 lede:{el:'Τα λαϊκά τραγούδια γεννήθηκαν για να τα τραγουδάνε όλοι, γύρω από ένα τραπέζι ή μια φωτιά, συχνά με ένα μόνο όργανο να συνοδεύει. Γι’ αυτό τα περισσότερα χωράνε σε τρεις συγχορδίες. Σήμερα θα μάθεις ποιες είναι, και πώς να τις διαλέγεις μόνος σου.',
       en:'Folk songs were made for everyone to sing, around a table or a fire, often with a single instrument to accompany them. That is why most of them fit into three chords. Today you learn which three, and how to choose them yourself.'},
 body:H=>[
  H.sec({el:'Τρεις συγχορδίες για χιλιάδες τραγούδια',en:'Three chords for thousands of songs'}),
  H.p({el:'Σε κάθε μείζονα τονικότητα τρεις συγχορδίες κάνουν το μεγαλύτερο μέρος της δουλειάς. Σε {C} μείζονα είναι οι εξής:',
       en:'In every major key three chords do most of the work. In {C} major they are:'}),
  H.ul([{el:'<b>I – {C}</b> ({C}–{E}–{G}): το «σπίτι». Εκεί αρχίζει και τελειώνει το τραγούδι.',en:'<b>I – {C}</b> ({C}–{E}–{G}): “home”. The song starts and ends there.'},
   {el:'<b>IV – {F}</b> ({F}–{A}–{C}): ένα ήρεμο ταξίδι μακριά από το σπίτι.',en:'<b>IV – {F}</b> ({F}–{A}–{C}): a calm journey away from home.'},
   {el:'<b>V – {G}</b> ({G}–{B}–{D}): η ένταση που θέλει να γυρίσει στο σπίτι.',en:'<b>V – {G}</b> ({G}–{B}–{D}): the tension that wants to go home.'}]),
  H.p({el:'Μαζί, οι τρεις συγχορδίες περιέχουν <b>όλες τις νότες της κλίμακας</b>: {C} {E} {G} + {F} {A} {C} + {G} {B} {D}. Άρα για κάθε νότα της μελωδίας, μία τουλάχιστον από τις τρεις ταιριάζει. Αυτό είναι το μυστικό.',
       en:'Between them, the three chords contain <b>every note of the scale</b>: {C} {E} {G} + {F} {A} {C} + {G} {B} {D}. So for any melody note, at least one of the three fits. That is the secret.'}),
  H.p({el:'Στο αριστερό χέρι τις παίζουμε σε θέσεις που κρατούν το χέρι σχεδόν ακίνητο: {C} ως {C}–{E}–{G}, {F} ως {C}–{F}–{A} και {G} ως {B}–{D}–{G}. Το {C} μένει κοινό στις δύο πρώτες, και το χέρι κινείται μόνο ένα-δυο πλήκτρα.',
       en:'In the left hand we play them in positions that keep the hand almost still: {C} as {C}–{E}–{G}, {F} as {C}–{F}–{A} and {G} as {B}–{D}–{G}. The {C} is shared by the first two, and the hand moves only a key or two.'}),
  H.notation(`M:4/4
   L:1/4
   K:C
   V:1 clef=bass
   [C,E,G,]4 | [C,F,A,]4 | [B,,D,G,]4 | [C,E,G,]4 |]`,{el:'I – IV – V – I στο αριστερό, με ελάχιστη κίνηση: {C}, {F} με το {C} στο μπάσο, {G} με το {B} στο μπάσο.',en:'I – IV – V – I in the left hand, with minimal movement: {C}, {F} over a {C} bass, {G} over a {B} bass.'}),
  H.ex('chord',{id:'three',title:{el:'I – IV – V – I',en:'I – IV – V – I'},
   chords:[{notes:'C3 E3 G3',name:'C',fingers:[5,3,1]},{notes:'C3 F3 A3',name:'F',fingers:[5,2,1]},{notes:'B2 D3 G3',name:'G',fingers:[5,3,1]},{notes:'C3 E3 G3',name:'C',fingers:[5,3,1]}],
   text:{el:'Αριστερό χέρι. Μετακίνησε μόνο τα δάχτυλα που χρειάζεται: από {C} σε {F} το 5 μένει στο {C}· από {F} σε {G} το χέρι κατεβαίνει ένα πλήκτρο.',en:'Left hand. Move only the fingers you need: from {C} to {F} finger 5 stays on {C}; from {F} to {G} the hand drops by one key.'}}),
  H.sec({el:'Πώς διαλέγεις συγχορδία',en:'How to choose a chord'}),
  H.p({el:'Κοίτα τη νότα της μελωδίας στον <b>πρώτο χτύπο</b> κάθε μέτρου (και στον τρίτο, αν το μέτρο είναι μεγάλο). Ρώτα: σε ποια από τις τρεις συγχορδίες ανήκει;',
       en:'Look at the melody note on the <b>first beat</b> of each bar (and on the third, if the bar is long). Ask: which of the three chords does it belong to?'}),
  H.ul([{el:'{C}, {E} → {C}. {A} → {F}. {B}, {D} → {G}.',en:'{C}, {E} → {C}. {A} → {F}. {B}, {D} → {G}.'},
   {el:'{G} ανήκει και στο {C} και στο {G}· {C} ανήκει και στο {C} και στο {F}. Εκεί αποφασίζει το αυτί σου, και οι γειτονικές νότες του μέτρου.',en:'{G} belongs to both {C} and {G}; {C} to both {C} and {F}. There your ear decides, helped by the other notes in the bar.'},
   {el:'Το τραγούδι σχεδόν πάντα τελειώνει με V → I: {G} → {C}.',en:'The song almost always ends with V → I: {G} → {C}.'}]),
  H.sec({el:'Auld Lang Syne',en:'Auld Lang Syne'}),
  H.p({el:'Το «Auld Lang Syne» («Για τα παλιά, τα περασμένα») είναι σκωτσέζικο. Τους στίχους τους έγραψε ο ποιητής Robert Burns το 1788, και το 1799 ταίριαξαν με μια παραδοσιακή μελωδία, που από τότε έγινε η καθιερωμένη. Σήμερα τραγουδιέται σε όλο τον κόσμο τα μεσάνυχτα της Πρωτοχρονιάς.',
       en:'“Auld Lang Syne” (“for old times’ sake”) is Scottish. The poet Robert Burns wrote its words in 1788, and in 1799 they were set to a traditional tune that has been the standard one ever since. Today it is sung all over the world at midnight on New Year’s Eve.'}),
  H.p({el:'Η μελωδία είναι <b>πεντατονική</b>: χρησιμοποιεί μόνο πέντε νότες, {C} {D} {E} {G} {A}, χωρίς {F} και {B}. Πολλές παλιές λαϊκές μελωδίες, από τη Σκωτία ως την Κίνα, είναι πεντατονικές.',
       en:'The tune is <b>pentatonic</b>: it uses only five notes, {C} {D} {E} {G} {A}, with no {F} and no {B}. Many old folk tunes, from Scotland to China, are pentatonic.'}),
  H.ex('read',{id:'alsR',title:{el:'Η μελωδία',en:'The melody'},names:true,abc:`M:4/4
   L:1/4
   K:C
   G | c>c c e | d>c d e | c>c e g | a3 a | g>e e c | d>c d e | c>A A G | c3 |]`,
   text:{el:'Δεξί χέρι μόνο. Πρόσεξε το «σκιρτημένο» παρεστιγμένο τέταρτο και όγδοο στην αρχή των μέτρων, και την άνακρουση {G} πριν από το πρώτο μέτρο.',en:'Right hand alone. Notice the skipping dotted quarter and eighth at the start of the bars, and the {G} upbeat before the first bar.'}}),
  H.p({el:'Τώρα εναρμόνισέ την. Μέτρο 1: {C} → συγχορδία {C}. Μέτρο 2: {D} → {G}. Μέτρο 3: {C} → {C}. Μέτρο 4: {A} → {F}. Μέτρο 5: {G}, μετά {E} και {C} → {C}. Μέτρο 6: {D} → {G}. Μέτρο 7: {C} και {A} → {F}, μετά {A}–{G} → {G}. Μέτρο 8: {C}. Δες αν το αυτί σου συμφωνεί.',
       en:'Now harmonise it. Bar 1: {C} → chord {C}. Bar 2: {D} → {G}. Bar 3: {C} → {C}. Bar 4: {A} → {F}. Bar 5: {G}, then {E} and {C} → {C}. Bar 6: {D} → {G}. Bar 7: {C} and {A} → {F}, then {A}–{G} → {G}. Bar 8: {C}. See if your ear agrees.'}),
  H.ex('piece',{id:'als',title:'Auld Lang Syne',sub:{el:'σκωτσέζικο παραδοσιακό · διασκευή για αρχάριους',en:'Scottish traditional · arranged for beginners'},
   abc:`X:1
   M:4/4
   L:1/4
   Q:1/4=80
   K:C
   V:1
   G | c>c c e | d>c d e | c>c e g | a3 a | g>e e c | d>c d e | c>A A G | c3 |]
   V:2 clef=bass
   z | [C,E,G,]4 | [B,,D,G,]4 | [C,E,G,]4 | [C,F,A,]4 | [C,E,G,]4 | [B,,D,G,]4 | [C,F,A,]2 [B,,D,G,]2 | [C,E,G,]3 |]`,
   text:{el:'Το αριστερό παίζει μία συγχορδία ανά μέτρο (στο μέτρο 7, δύο). Πάτα τη συγχορδία μαζί με την πρώτη νότα του μέτρου και κράτα τη ως το τέλος.',en:'The left hand plays one chord per bar (two in bar 7). Press the chord together with the first note of the bar and hold it to the end.'}})],
 culture:{el:'Στις αρχές του 20ού αιώνα, ο Άγγλος μουσικός Cecil Sharp γύριζε τα χωριά της Αγγλίας και κατέγραφε με μολύβι και χαρτί τα τραγούδια που τραγουδούσαν οι ηλικιωμένοι, πριν χαθούν. Το 1907 έγραψε το βιβλίο <i>English Folk-Song: Some Conclusions</i>. Την ίδια εποχή, σε όλη την Ευρώπη, άλλοι μουσικοί έκαναν το ίδιο με τη χώρα τους. Χάρη σε αυτούς, τραγούδια που ζούσαν μόνο στη μνήμη των ανθρώπων βρίσκονται σήμερα σε βιβλία, και κάθε πιανίστας μπορεί να τα συνοδεύσει με τρεις συγχορδίες. Για τα «κουτσά» μέτρα των Βαλκανίων, δες το μάθημα 71.',
          en:'In the early 20th century the English musician Cecil Sharp travelled through English villages, writing down with pencil and paper the songs that old people sang, before they were lost. In 1907 he wrote the book <i>English Folk-Song: Some Conclusions</i>. In the same years, all over Europe, other musicians did the same for their own countries. Thanks to them, songs that lived only in people’s memories are in books today, and every pianist can accompany them with three chords. For the “limping” meters of the Balkans, see lesson 71.'},
 terms:{l70_penta:{match:{el:['πεντατονική'],en:['pentatonic']},def:{el:'Κλίμακα πέντε νοτών, π.χ. {C} {D} {E} {G} {A}· τα μαύρα πλήκτρα σχηματίζουν μια πεντατονική κλίμακα.',en:'A five-note scale, e.g. {C} {D} {E} {G} {A}; the black keys form a pentatonic scale.'}}},
 takeaways:{el:['Οι τρεις βασικές συγχορδίες μιας μείζονας κλίμακας είναι η I, η IV και η V: σε {C}, οι {C}, {F} και {G}.','Μαζί περιέχουν όλες τις νότες της κλίμακας, γι’ αυτό αρκούν για πολλά λαϊκά τραγούδια.','Διαλέγεις συγχορδία από τη νότα της μελωδίας στον δυνατό χρόνο.','Το «Auld Lang Syne» είναι σκωτσέζικο, με στίχους του Robert Burns (1788) και πεντατονική μελωδία.'],
            en:['The three primary chords of a major key are I, IV and V: in {C}, {C}, {F} and {G}.','Between them they contain every note of the scale, which is why they are enough for many folk songs.','You choose a chord from the melody note on the strong beat.','“Auld Lang Syne” is Scottish, with words by Robert Burns (1788) and a pentatonic tune.']},
 secrets:{el:['<b>Μην αλλάζεις συγχορδία σε κάθε νότα.</b> Οι νότες ανάμεσα στους δυνατούς χρόνους είναι συνήθως περαστικές. Μία συγχορδία ανά μέτρο είναι συνήθως αρκετή.','<b>Εμπιστέψου το αυτί.</b> Αν μια συγχορδία «τρίβεται» με τη μελωδία, δοκίμασε τις άλλες δύο. Μία από τις τρεις θα ακουστεί σωστή.','<b>Τα μαύρα πλήκτρα είναι πεντατονικά.</b> Παίξε το «Auld Lang Syne» αρχίζοντας από το {C#}4 μόνο σε μαύρα πλήκτρα: η μελωδία βγαίνει ολόκληρη, σε {F#} μείζονα.'],
          en:['<b>Do not change chord on every note.</b> Notes between the strong beats are usually passing notes. One chord per bar is usually enough.','<b>Trust your ear.</b> If a chord rubs against the melody, try the other two. One of the three will sound right.','<b>The black keys are pentatonic.</b> Play “Auld Lang Syne” starting on {C#}4 using only black keys: the whole tune comes out, in {F#} major.']},
 practice:{el:['Παίξε I–IV–V–I στο αριστερό ({C}, {F}, {G}, {C}) δέκα φορές, ώσπου το χέρι να βρίσκει τις θέσεις χωρίς να κοιτάς.','Παίξε τη μελωδία του «Auld Lang Syne» και πες για κάθε μέτρο ποια συγχορδία ταιριάζει, πριν τη δεις γραμμένη.','Εναρμόνισε με τον ίδιο τρόπο το <i>Au clair de la lune</i> του μαθήματος 5: χρειάζεσαι μόνο {C} και {G}.','Βρες ένα λαϊκό τραγούδι της δικής σου χώρας, παίξε τη μελωδία του σε {C} και δοκίμασε να το συνοδεύσεις με {C}, {F} και {G}.'],
           en:['Play I–IV–V–I in the left hand ({C}, {F}, {G}, {C}) ten times, until the hand finds the positions without looking.','Play the melody of “Auld Lang Syne” and say for each bar which chord fits, before you look at the written one.','Harmonise <i>Au clair de la lune</i> from lesson 5 the same way: you need only {C} and {G}.','Find a folk song from your own country, play its melody in {C} and try to accompany it with {C}, {F} and {G}.']},
 quiz:{el:[['Ποιες είναι οι τρεις βασικές συγχορδίες στην {C} μείζονα;',['{C}, {D}, {E}','{C}, {F}, {G}','{C}, {E}, {A}'],1,'Οι συγχορδίες της 1ης, 4ης και 5ης βαθμίδας: I = {C}, IV = {F}, V = {G}.'],
   ['Η μελωδία έχει {A} στον πρώτο χτύπο. Ποια συγχορδία ταιριάζει, από τις τρεις;',['{C}','{F}','{G}'],1,'Το {A} ανήκει μόνο στη συγχορδία {F} ({F}–{A}–{C}).'],
   ['Γιατί λέμε ότι η μελωδία του «Auld Lang Syne» είναι πεντατονική;',['Γιατί έχει πέντε μέτρα','Γιατί χρησιμοποιεί μόνο πέντε διαφορετικές νότες','Γιατί παίζεται με πέντε δάχτυλα'],1,'Χρησιμοποιεί μόνο τις {C} {D} {E} {G} {A}, χωρίς {F} και {B}.']],
  en:[['What are the three primary chords in {C} major?',['{C}, {D}, {E}','{C}, {F}, {G}','{C}, {E}, {A}'],1,'The chords on the 1st, 4th and 5th degrees: I = {C}, IV = {F}, V = {G}.'],
   ['The melody has {A} on beat one. Which of the three chords fits?',['{C}','{F}','{G}'],1,'{A} belongs only to the {F} chord ({F}–{A}–{C}).'],
   ['Why do we call the “Auld Lang Syne” tune pentatonic?',['Because it has five bars','Because it uses only five different notes','Because it is played with five fingers'],1,'It uses only {C} {D} {E} {G} {A}, with no {F} and no {B}.']]},
 teacher:[
  {el:'«Auld Lang Syne»: παραδοσιακή σκωτσέζικη μελωδία (πρώτη τεκμηριωμένη μορφή στο <i>Select Songs of Scotland</i> του George Thomson, 1799), στίχοι Burns 1788: ελεύθερο. Η μελωδία μεταφέρθηκε από τη συνήθη {F} μείζονα σε {C}· η εναρμόνιση είναι δική μου, με μόνο I, IV, V. Δεν μπήκαν στίχοι.',en:'“Auld Lang Syne”: traditional Scottish tune (first documented form in George Thomson’s <i>Select Songs of Scotland</i>, 1799), words by Burns 1788: public domain. The tune was moved from its usual {F} major to {C}; the harmonisation is mine, using only I, IV, V. No lyrics are printed.'},
  {el:'Θέσεις αριστερού: {C} = {C}3{E}3{G}3, {F} = {C}3{F}3{A}3 (2η αναστροφή), {G} = {B}2{D}3{G}3 (1η αναστροφή). Οι αναστροφές διδάσκονται στο επίπεδο 4· εδώ παρουσιάζονται απλώς ως «θέσεις που κρατούν το χέρι ακίνητο».',en:'Left-hand positions: {C} = {C}3{E}3{G}3, {F} = {C}3{F}3{A}3 (2nd inversion), {G} = {B}2{D}3{G}3 (1st inversion). Inversions are taught in level 4; here they are simply “positions that keep the hand still”.'},
  {el:'Πρόταση για εξάσκηση: το «Auld Lang Syne» μόνο σε μαύρα πλήκτρα (από το {C#}4, σε {F#} μείζονα) δείχνει στην πράξη τι σημαίνει πεντατονική.',en:'Practice idea: “Auld Lang Syne” on black keys only (from {C#}4, in {F#} major) shows in practice what pentatonic means.'}]},

71:{
 ex:['r322','r223','r9','kal','k9'],
 range:['C2','C6'],
 goals:{el:['Να καταλάβεις τι είναι ένα «κουτσό» (άνισο) μέτρο','Να μετράς και να χτυπάς 7/8 ως 3+2+2 και ως 2+2+3','Να μετράς και να χτυπάς 9/8 ως 2+2+2+3','Να παίζεις έναν σύντομο χορό σε 7/8 και έναν σε 9/8'],
        en:['Understand what a “limping” (uneven) meter is','Count and tap 7/8 as 3+2+2 and as 2+2+3','Count and tap 9/8 as 2+2+2+3','Play a short dance in 7/8 and one in 9/8']},
 lede:{el:'Ως τώρα όλοι οι χτύποι ήταν ίσοι: ένα, δύο, τρία, τέσσερα. Στα Βαλκάνια και στην Ανατολία όμως οι άνθρωποι χορεύουν εδώ και αιώνες σε μέτρα όπου ένας χτύπος είναι πιο μακρύς από τους άλλους. Ακούγονται σαν να «κουτσαίνουν», και γι’ αυτό, όταν τα μάθεις, δεν θα θέλεις να σταματήσεις να τα χορεύεις.',
       en:'Until now every beat has been equal: one, two, three, four. In the Balkans and Anatolia, though, people have danced for centuries in meters where one beat is longer than the others. They seem to limp, and that is exactly why, once you learn them, you will not want to stop dancing to them.'},
 body:H=>[
  H.sec({el:'Μακριοί και κοντοί χτύποι',en:'Long beats and short beats'}),
  H.p({el:'Πάρε επτά όγδοα. Δεν τα χωρίζουμε σε ίσους χτύπους, γιατί το 7 δεν διαιρείται. Τα χωρίζουμε σε ομάδες των <b>δύο</b> (κοντός χτύπος) και των <b>τριών</b> (μακρύς χτύπος): 3+2+2, ή 2+2+3, ή 2+3+2. Το ίδιο με τα εννιά όγδοα: 2+2+2+3. Ο μακρύς χτύπος κρατάει μισή φορά περισσότερο από τον κοντό.',
       en:'Take seven eighth notes. We cannot split them into equal beats, because 7 does not divide. We split them into groups of <b>two</b> (a short beat) and <b>three</b> (a long beat): 3+2+2, or 2+2+3, or 2+3+2. The same with nine eighths: 2+2+2+3. The long beat lasts half as long again as the short one.'}),
  H.p({el:'Στα τουρκικά αυτά τα μέτρα λέγονται <i>aksak</i>, λέξη που σημαίνει «κουτσός». Οι Έλληνες μουσικοί τα λένε επίσης «κουτσά». Οι εθνομουσικολόγοι της Δύσης υιοθέτησαν τη λέξη για όλα τα άνισα, προσθετικά μέτρα.',
       en:'In Turkish these meters are called <i>aksak</i>, a word meaning “limping”. Greek musicians, too, call them <i>koutsá</i>, “limping”. Western ethnomusicologists borrowed the word for all such uneven, additive meters.'}),
  H.p({el:'Ο πιο εύκολος τρόπος να τα μετρήσεις είναι με συλλαβές: «<b>τα</b>-κι-τα» για την ομάδα των τριών και «<b>τα</b>-κα» για την ομάδα των δύο. Το 3+2+2 γίνεται «<b>τα</b>-κι-τα <b>τα</b>-κα <b>τα</b>-κα».',
       en:'The easiest way to count them is with syllables: “<b>ta</b>-ki-ta” for a group of three and “<b>ta</b>-ka” for a group of two. 3+2+2 becomes “<b>ta</b>-ki-ta <b>ta</b>-ka <b>ta</b>-ka”.'}),
  H.sec({el:'7/8: ο καλαματιανός και η ράτσενιτσα',en:'7/8: the kalamatianos and the rachenitsa'}),
  H.p({el:'Ο <b>καλαματιανός</b> είναι λαϊκός χορός αγαπητός σε όλη την Ελλάδα, την Κύπρο και τις ελληνικές κοινότητες του κόσμου. Πιστεύεται ότι πήρε το όνομά του από την πόλη της Καλαμάτας. Το μέτρο του είναι <b>7/8 = 3+2+2</b>, με τρία βήματα σε κάθε μέτρο: ένα μακρύ και δύο κοντά. Χορεύεται σε αλυσίδα, με τα χέρια πιασμένα, και ο χορός γυρίζει αντίθετα από τους δείκτες του ρολογιού· ο πρώτος χορευτής συχνά κρατά τον δεύτερο με ένα μαντίλι.',
       en:'The <b>kalamatianos</b> is a folk dance loved throughout Greece, Cyprus and Greek communities around the world. It is believed to take its name from the town of Kalamata. Its meter is <b>7/8 = 3+2+2</b>, with three steps per bar: one long and two short. It is danced in a chain, hands joined, turning anticlockwise; the leader often holds the second dancer by a handkerchief.'}),
  H.notation(`M:7/8
   L:1/8
   K:Dm
   A2 d f2 e2 | e2 d c2 d2 |]`,{el:'7/8 = 3+2+2: μία μακριά ομάδα και δύο κοντές σε κάθε μέτρο.',en:'7/8 = 3+2+2: one long group and two short ones in every bar.'}),
  H.ex('rhythm',{id:'r322',title:{el:'7/8 = 3+2+2',en:'7/8 = 3+2+2'},meter:[7,8],groups:[3,2,2],bars:2,bpm:240,tempi:[240,200,280],
   text:{el:'Χτύπα στην αρχή κάθε ομάδας: μακρύ, κοντό, κοντό. Πες «<b>τα</b>-κι-τα <b>τα</b>-κα <b>τα</b>-κα» μαζί με τα κλικ.',en:'Tap at the start of each group: long, short, short. Say “<b>ta</b>-ki-ta <b>ta</b>-ka <b>ta</b>-ka” with the clicks.'}}),
  H.p({el:'Αν γυρίσεις ανάποδα τις ομάδες, παίρνεις <b>7/8 = 2+2+3</b>: κοντό, κοντό, μακρύ. Σε αυτό το μέτρο χορεύεται η βουλγάρικη <b>ράτσενιτσα</b> (<i>račenica</i>), γρήγορη και πεταχτή. Το ίδιο 7/8, εντελώς άλλο χορευτικό βήμα.',
       en:'Turn the groups around and you get <b>7/8 = 2+2+3</b>: short, short, long. This is the meter of the Bulgarian <b>rachenitsa</b> (<i>račenica</i>), quick and springy. The same 7/8, an entirely different step.'}),
  H.ex('rhythm',{id:'r223',title:{el:'7/8 = 2+2+3',en:'7/8 = 2+2+3'},meter:[7,8],groups:[2,2,3],bars:2,bpm:240,tempi:[240,200,280],
   text:{el:'Τώρα ο μακρύς χτύπος είναι ο τελευταίος: «<b>τα</b>-κα <b>τα</b>-κα <b>τα</b>-κι-τα». Νιώσε πώς το μέτρο «σκοντάφτει» στο τέλος και ξαναρχίζει.',en:'Now the long beat comes last: “<b>ta</b>-ka <b>ta</b>-ka <b>ta</b>-ki-ta”. Feel how the bar stumbles at the end and starts again.'}}),
  H.ex('piece',{id:'kal',title:{el:'Χορός σε 7/8 (3+2+2)',en:'Dance in 7/8 (3+2+2)'},sub:{el:'μελέτη σε ύφος καλαματιανού',en:'study in the style of a kalamatianos'},
   abc:`X:1
   M:7/8
   L:1/8
   Q:1/8=200
   K:Dm
   V:1
   A2 d f2 e2 | e2 d c2 d2 | B2 G B2 d2 | ^c2 e A4 |
   A2 d f2 a2 | g2 e c2 e2 | e2 f e2 ^c2 | d3 z4 |]
   V:2 clef=bass
   D,3 [F,A,]2 [F,A,]2 | C,3 [E,G,]2 [E,G,]2 | G,,3 [B,,D,]2 [B,,D,]2 | A,,3 [^C,G,]2 [^C,G,]2 |
   D,3 [F,A,]2 [F,A,]2 | C,3 [E,G,]2 [E,G,]2 | A,,3 [^C,G,]2 [^C,G,]2 | [D,A,]3 z4 |]`,
   text:{el:'Το αριστερό δείχνει τις ομάδες: μπάσο στη μακριά ομάδα, συγχορδία σε κάθε κοντή. Μάθε το πρώτα μόνο του, λέγοντας «<b>τα</b>-κι-τα <b>τα</b>-κα <b>τα</b>-κα».',en:'The left hand shows the groups: bass on the long group, a chord on each short one. Learn it alone first, saying “<b>ta</b>-ki-ta <b>ta</b>-ka <b>ta</b>-ka”.'}}),
  H.sec({el:'9/8: 2+2+2+3',en:'9/8: 2+2+2+3'}),
  H.p({el:'Το 9/8 της κλασικής μουσικής χωρίζεται σε τρεις ίσες ομάδες: 3+3+3. Στα Βαλκάνια και στην Τουρκία όμως ακούγεται πολύ συχνά ως <b>2+2+2+3</b>: τρία κοντά βήματα και ένα μακρύ. Στην τουρκική θεωρία της μουσικής, η λέξη <i>aksak</i> σημαίνει, με την αυστηρή έννοια, ακριβώς αυτό το σχήμα.',
       en:'The 9/8 of classical music divides into three equal groups: 3+3+3. In the Balkans and Turkey, though, it very often sounds as <b>2+2+2+3</b>: three short steps and one long one. In Turkish music theory the word <i>aksak</i>, strictly speaking, means exactly this grouping.'}),
  H.p({el:'Σε αυτό το μέτρο χορεύεται ο <b>καρσιλαμάς</b> (τουρκικά <i>karşılama</i>, «υποδοχή, χαιρετισμός»), διαδεδομένος στη βορειοδυτική Τουρκία και σε πολλές περιοχές της Ελλάδας, και ο βουλγάρικος <i>daychovo</i>.',
       en:'This is the meter of the <b>karsilamas</b> (Turkish <i>karşılama</i>, “welcoming, greeting”), common in north-western Turkey and in many parts of Greece, and of the Bulgarian <i>daychovo</i>.'}),
  H.ex('rhythm',{id:'r9',title:{el:'9/8 = 2+2+2+3',en:'9/8 = 2+2+2+3'},meter:[9,8],groups:[2,2,2,3],bars:1,bpm:240,tempi:[240,200,280],
   text:{el:'«<b>τα</b>-κα <b>τα</b>-κα <b>τα</b>-κα <b>τα</b>-κι-τα». Τα τρία κοντά βήματα είναι ίσα· μόνο το τελευταίο κρατάει περισσότερο.',en:'“<b>ta</b>-ka <b>ta</b>-ka <b>ta</b>-ka <b>ta</b>-ki-ta”. The three short steps are equal; only the last one lasts longer.'}}),
  H.ex('piece',{id:'k9',title:{el:'Χορός σε 9/8 (2+2+2+3)',en:'Dance in 9/8 (2+2+2+3)'},sub:{el:'μελέτη για αρχάριους',en:'study for beginners'},
   abc:`X:1
   M:9/8
   L:1/8
   Q:1/8=200
   K:Am
   V:1
   A2 c2 e2 d2 c | B2 d2 c2 B3 | A2 c2 e2 a3 | ^g2 e2 B2 A3 |]
   V:2 clef=bass
   A,2 [CE]2 A,2 [CE]3 | E,2 [^G,B,]2 E,2 [^G,B,]3 | A,2 [CE]2 A,2 [CE]3 | E,2 [^G,B,]2 E,2 A,3 |]`,
   text:{el:'Τέσσερα μέτρα. Το αριστερό εναλλάσσει μπάσο και συγχορδία σε κάθε ομάδα· η τελευταία, μακριά ομάδα κάθε μέτρου κρατάει τρία όγδοα.',en:'Four bars. The left hand alternates bass and chord on every group; the last, long group of each bar lasts three eighths.'}})],
 culture:{el:['Τα «κουτσά» μέτρα γοήτευσαν και μουσικούς μακριά από τα Βαλκάνια. Ο Ούγγρος Béla Bartók κλείνει το <i>Mikrokosmos</i>, τη μεγάλη του σειρά κομματιών για πιάνο (γραμμένη από το 1926 ως το 1939), με τους <i>Έξι χορούς σε βουλγάρικο ρυθμό</i>. Το 1959 ο Αμερικανός πιανίστας της τζαζ Dave Brubeck ηχογράφησε το <i>Blue Rondo à la Turk</i>, σε 9/8 ομαδοποιημένο ως 2+2+2+3, εμπνευσμένο από πλανόδιους μουσικούς που άκουσε στην Τουρκία.','Αυτό είναι το μοναδικό μάθημα του βιβλίου αφιερωμένο σε μουσική της Ελλάδας και των γειτόνων της, μια ευχαριστία προς τον τόπο όπου γράφτηκε. Οι ρυθμοί του όμως ανήκουν σε μια ολόκληρη περιοχή, από την Ανατολία ως την Αδριατική.'],
          en:['The limping meters have fascinated musicians far from the Balkans. The Hungarian Béla Bartók ends <i>Mikrokosmos</i>, his great series of piano pieces (written from 1926 to 1939), with the <i>Six Dances in Bulgarian Rhythm</i>. In 1959 the American jazz pianist Dave Brubeck recorded <i>Blue Rondo à la Turk</i>, in 9/8 grouped as 2+2+2+3, inspired by street musicians he had heard in Turkey.','This is the only lesson in the book devoted to the music of Greece and its neighbours, a small thank-you to the place where it was written. Its rhythms, though, belong to a whole region, from Anatolia to the Adriatic.']},
 terms:{l71_aksak:{match:{el:['κουτσά','aksak'],en:['limping','aksak']},def:{el:'Άνισο μέτρο από ομάδες των δύο και των τριών χρόνων, όπως 7/8 = 3+2+2 ή 9/8 = 2+2+2+3· από το τουρκικό aksak, «κουτσός».',en:'An uneven meter made of groups of two and three units, such as 7/8 = 3+2+2 or 9/8 = 2+2+2+3; from Turkish aksak, “limping”.'}},
   l71_kal:{match:{el:['καλαματιανός'],en:['kalamatianos']},def:{el:'Ελληνικός λαϊκός χορός σε 7/8 (3+2+2), που χορεύεται σε αλυσίδα.',en:'A Greek folk dance in 7/8 (3+2+2), danced in a chain.'}}},
 takeaways:{el:['Τα «κουτσά» μέτρα φτιάχνονται από ομάδες των δύο (κοντός χτύπος) και των τριών (μακρύς χτύπος).','Ο καλαματιανός είναι σε 7/8 = 3+2+2· η βουλγάρικη ράτσενιτσα σε 7/8 = 2+2+3.','Το βαλκανικό και τουρκικό 9/8 είναι συχνά 2+2+2+3, όπως στον καρσιλαμά.','Μέτρα με συλλαβές: «τα-κι-τα» για το τρία, «τα-κα» για το δύο.'],
            en:['Limping meters are built from groups of two (a short beat) and three (a long beat).','The kalamatianos is in 7/8 = 3+2+2; the Bulgarian rachenitsa in 7/8 = 2+2+3.','The Balkan and Turkish 9/8 is often 2+2+2+3, as in the karsilamas.','Count with syllables: “ta-ki-ta” for three, “ta-ka” for two.']},
 secrets:{el:['<b>Μη μετράς ως το 7.</b> Κανένας μουσικός της Βαλκανικής δεν μετράει «1-2-3-4-5-6-7». Νιώθει τρία βήματα, ένα μακρύ και δύο κοντά. Μέτρα βήματα, όχι όγδοα.','<b>Περπάτα το.</b> Βάλε έναν μετρονόμο στα όγδοα και περπάτα στο δωμάτιο: ένα μεγάλο βήμα, δύο μικρά. Το σώμα μαθαίνει το 7/8 πιο γρήγορα από το μυαλό.','<b>Η μακριά ομάδα δεν είναι αργή.</b> Όλα τα όγδοα είναι ίσα. Ο μακρύς χτύπος είναι απλώς ένα όγδοο μεγαλύτερος, όχι πιο νωχελικός.'],
          en:['<b>Do not count to 7.</b> No Balkan musician counts “1-2-3-4-5-6-7”. They feel three steps, one long and two short. Count steps, not eighths.','<b>Walk it.</b> Set a metronome to eighth notes and walk around the room: one big step, two small. The body learns 7/8 faster than the mind.','<b>The long group is not slow.</b> All the eighths are equal. The long beat is simply one eighth longer, not lazier.']},
 practice:{el:['Χτύπα παλαμάκια 3+2+2 λέγοντας «<b>τα</b>-κι-τα <b>τα</b>-κα <b>τα</b>-κα» για ένα λεπτό χωρίς διακοπή. Μετά το ίδιο σε 2+2+3.','Παίξε το αριστερό του «Χορού σε 7/8» μόνο του, ώσπου να νιώθεις τα τρία βήματα χωρίς να μετράς.','Παίξε τον «Χορό σε 9/8» μετρώντας «<b>τα</b>-κα <b>τα</b>-κα <b>τα</b>-κα <b>τα</b>-κι-τα».','Άκου έναν καλαματιανό, μια ράτσενιτσα και το <i>Blue Rondo à la Turk</i>. Χτύπα τις ομάδες μαζί τους.'],
           en:['Clap 3+2+2 saying “<b>ta</b>-ki-ta <b>ta</b>-ka <b>ta</b>-ka” for a minute without stopping. Then the same in 2+2+3.','Play the left hand of the “Dance in 7/8” alone until you feel the three steps without counting.','Play the “Dance in 9/8” counting “<b>ta</b>-ka <b>ta</b>-ka <b>ta</b>-ka <b>ta</b>-ki-ta”.','Listen to a kalamatianos, a rachenitsa and <i>Blue Rondo à la Turk</i>. Tap the groups along with them.']},
 quiz:{el:[['Πώς ομαδοποιούνται τα όγδοα στον καλαματιανό;',['2+2+3','3+2+2','4+3'],1,'Ο καλαματιανός είναι 7/8 = 3+2+2: ένα μακρύ βήμα και δύο κοντά σε κάθε μέτρο.'],
   ['Τι σημαίνει η τουρκική λέξη «aksak»;',['Γρήγορος','Κουτσός','Κυκλικός'],1,'Aksak σημαίνει «κουτσός»: ο μακρύς χτύπος κάνει το μέτρο να ακούγεται σαν να κουτσαίνει.'],
   ['Ποιο σχήμα έχει το βαλκανικό 9/8 του καρσιλαμά;',['3+3+3','2+2+2+3','4+5'],1,'Τρία κοντά βήματα των δύο ογδόων και ένα μακρύ των τριών: 2+2+2+3.']],
  en:[['How are the eighths grouped in the kalamatianos?',['2+2+3','3+2+2','4+3'],1,'The kalamatianos is in 7/8 = 3+2+2: one long step and two short ones in every bar.'],
   ['What does the Turkish word “aksak” mean?',['Fast','Limping','Circular'],1,'Aksak means “limping”: the long beat makes the meter seem to limp.'],
   ['What is the grouping of the Balkan 9/8 of the karsilamas?',['3+3+3','2+2+2+3','4+5'],1,'Three short steps of two eighths and one long step of three: 2+2+2+3.']]},
 teacher:[
  {el:'Το μοναδικό μάθημα με ελληνικό περιεχόμενο (κανόνας του οδηγού). Ο καλαματιανός παρουσιάζεται ως ένα παράδειγμα δίπλα στη ράτσενιτσα, τον καρσιλαμά και το daychovo. Τα κομμάτια είναι δικές μου μελέτες σε ύφος χορού (όχι παραδοσιακές μελωδίες), για να μην υπάρχει αμφιβολία για το κείμενο. Αν θέλεις, βάλε στη θέση τους μια παραδοσιακή μελωδία καλαματιανού που ξέρεις καλά.',en:'The only lesson with Greek content (guide rule). The kalamatianos is one example beside the rachenitsa, the karsilamas and the daychovo. The pieces are my own studies in dance style (not traditional tunes), so the text is certain. If you wish, replace them with a traditional kalamatianos tune you know well.'},
  {el:'Τέμπο ασκήσεων ρυθμού: όγδοο = 240 (επιλογές 200/280), δηλαδή περίπου ένα μέτρο 7/8 ανά 1,75″. Τα κομμάτια στα 200. Στον αληθινό χορό ο καλαματιανός παίζεται συχνά γρηγορότερα.',en:'Rhythm exercise tempo: eighth = 240 (200/280 selectable), about one bar of 7/8 every 1.75 s. The pieces at 200. In real dancing the kalamatianos is often faster.'},
  {el:'Στοιχεία (Wikipedia): aksak = «limping», 2+2+3 = Bulg. Račenica, 2+2+2+3 = Aksak (Bulg. Daychovo)· καλαματιανός 7/8 = 3+2+2, 3 βήματα, μαντίλι, αλυσίδα αντίθετα από το ρολόι, όνομα από την Καλαμάτα («believed»)· karşılama = «encounter, welcoming, greeting», ΒΔ Τουρκία και πολλές περιοχές της Ελλάδας· Bartók: Mikrokosmos 1926–1939, Vol. VI· Brubeck: Time Out, 1959, «street musicians in Turkey». Η φράση «οι Έλληνες μουσικοί τα λένε κουτσά» είναι γνωστή προφορική χρήση· επιβεβαίωσέ την.',en:'Facts (Wikipedia): aksak = “limping”, 2+2+3 = Bulg. Račenica, 2+2+2+3 = Aksak (Bulg. Daychovo); kalamatianos 7/8 = 3+2+2, 3 steps, handkerchief, chain turning anticlockwise, name from Kalamata (“believed”); karşılama = “encounter, welcoming, greeting”, NW Turkey and many parts of Greece; Bartók: Mikrokosmos 1926–1939, Vol. VI; Brubeck: Time Out, 1959, “street musicians in Turkey”. The phrase “Greek musicians call them koutsá” reflects common spoken usage; please confirm.'}]},

72:{
 ex:['projC','projM','projW'],
 range:['C2','C6'],
 goals:{el:['Να δεις πώς η ίδια μελωδία γίνεται άλλος χορός με άλλη συνοδεία','Να βρίσκεις μόνος σου τις συγχορδίες μιας μελωδίας','Να διαλέγεις το σχήμα συνοδείας που ταιριάζει σε κάθε χορό','Να γράψεις και να παίξεις τη δική σου συνοδεία σε έναν χορό'],
        en:['See how the same melody becomes a different dance with a different accompaniment','Find the chords of a melody by yourself','Choose the accompaniment pattern that suits each dance','Write and play your own accompaniment to a dance']},
 lede:{el:'Σε αυτό το επίπεδο ταξίδεψες από τις αυλές της Γαλλίας ως τη Βιέννη, τη Βαρσοβία, την Ανδαλουσία, την Αβάνα, το Σεντ Λούις και τα Βαλκάνια. Τώρα είναι η σειρά σου: παίρνεις μια μελωδία, διαλέγεις χορό και της ράβεις τα ρούχα του.',
       en:'In this level you have travelled from the courts of France to Vienna, Warsaw, Andalusia, Havana, St. Louis and the Balkans. Now it is your turn: you take a melody, choose a dance and tailor its clothes.'},
 body:H=>[
  H.sec({el:'Μία μελωδία, πολλοί χοροί',en:'One melody, many dances'}),
  H.p({el:'Ο χορός δεν βρίσκεται μόνο στη μελωδία. Βρίσκεται κυρίως στη <b>συνοδεία</b>: στο πού πέφτει το μπάσο, πόσο κρατάνε οι συγχορδίες, ποιος χτύπος τονίζεται. Άκου την ίδια οκτάμετρη μελωδία σε 3/4 με τρεις διαφορετικές συνοδείες.',
       en:'The dance does not live only in the melody. It lives mostly in the <b>accompaniment</b>: where the bass falls, how long the chords last, which beat is stressed. Listen to the same eight-bar melody in 3/4 with three different accompaniments.'}),
  H.ex('piece',{id:'vMin',title:{el:'Ως μενουέτο',en:'As a minuet'},sub:{el:'άκουσε',en:'listen'},follow:false,
   abc:`X:1
   M:3/4
   L:1/4
   Q:1/4=100
   K:C
   V:1
   e2 g | f2 d | e c d | g3 | a2 f | g2 e | d B d | c3 |]
   V:2 clef=bass
   C,2 [E,G,] | G,,2 [F,B,] | C,2 [E,G,] | G,,2 [D,B,] | F,,2 [A,C] | C,2 [E,G,] | G,,2 [F,B,] | C,3 |]`,
   text:{el:'Μπάσο που κρατάει δύο χτύπους και μία συγχορδία στον τρίτο: ήρεμο, κομψό, σαν υπόκλιση.',en:'A bass held for two beats and one chord on the third: calm and elegant, like a bow.'}}),
  H.ex('piece',{id:'vPol',title:{el:'Ως πολωνέζα',en:'As a polonaise'},sub:{el:'άκουσε',en:'listen'},follow:false,
   abc:`X:1
   M:3/4
   L:1/16
   Q:1/4=76
   K:C
   V:1
   e8 g4 | f8 d4 | e4 c4 d4 | g12 | a8 f4 | g8 e4 | d4 B4 d4 | c12 |]
   V:2 clef=bass
   C,2C,C, [E,G,]2 [E,G,]2 [E,G,]2 [E,G,]2 | G,,2G,,G,, [F,B,]2 [F,B,]2 [F,B,]2 [F,B,]2 | C,2C,C, [E,G,]2 [E,G,]2 [E,G,]2 [E,G,]2 | G,,2G,,G,, [D,B,]2 [D,B,]2 [D,B,]2 [D,B,]2 |
   F,,2F,,F,, [A,C]2 [A,C]2 [A,C]2 [A,C]2 | C,2C,C, [E,G,]2 [E,G,]2 [E,G,]2 [E,G,]2 | G,,2G,,G,, [F,B,]2 [F,B,]2 [F,B,]2 [F,B,]2 | C,12 |]`,
   text:{el:'Το αριστερό παίζει τον ρυθμό της πολωνέζας (μάθημα 66): «ταμ, τα-τα» και μετά όγδοα. Η ίδια μελωδία ξαφνικά βαδίζει περήφανα.',en:'The left hand plays the polonaise rhythm (lesson 66): “tam, ta-ta”, then eighths. The same melody suddenly walks proudly.'}}),
  H.p({el:'Στο τρίτο παράδειγμα, το βαλς, θα παίξεις εσύ. Πρώτα όμως πρέπει να ξέρεις τις συγχορδίες.',
       en:'The third example, the waltz, you will play yourself. But first you need to know the chords.'}),
  H.sec({el:'Βήμα 1: βρες τις συγχορδίες',en:'Step 1: find the chords'}),
  H.ex('read',{id:'projM',title:{el:'Η μελωδία',en:'The melody'},names:true,abc:`M:3/4
   L:1/4
   K:C
   e2 g | f2 d | e c d | g3 | a2 f | g2 e | d B d | c3 |]`,
   text:{el:'Παίξε τη μελωδία. Μετά κοίτα τη νότα του πρώτου χτύπου σε κάθε μέτρο και βρες, με τον κανόνα του μαθήματος 70, σε ποια συγχορδία ανήκει.',en:'Play the melody. Then look at the note on beat one of each bar and use the rule from lesson 70 to find which chord it belongs to.'}}),
  H.p({el:'Η λύση: μέτρο 1 {E} → {C}. Μέτρο 2 {F} και {D} → {G}7 (η συγχορδία {G}–{B}–{D}–{F}). Μέτρο 3 {E} → {C}. Μέτρο 4 {G} → {G}. Μέτρο 5 {A} → {F}. Μέτρο 6 {G} και {E} → {C}. Μέτρο 7 {D} και {B} → {G}7. Μέτρο 8 → {C}.',
       en:'The answer: bar 1 {E} → {C}. Bar 2 {F} and {D} → {G}7 (the chord {G}–{B}–{D}–{F}). Bar 3 {E} → {C}. Bar 4 {G} → {G}. Bar 5 {A} → {F}. Bar 6 {G} and {E} → {C}. Bar 7 {D} and {B} → {G}7. Bar 8 → {C}.'}),
  H.ex('chord',{id:'projC',title:{el:'Οι συγχορδίες της μελωδίας',en:'The chords of the melody'},
   chords:[{notes:'C3 E3 G3',name:'C'},{notes:'B2 F3 G3',name:'G7'},{notes:'C3 E3 G3',name:'C'},{notes:'B2 D3 G3',name:'G'},{notes:'C3 F3 A3',name:'F'},{notes:'C3 E3 G3',name:'C'},{notes:'B2 F3 G3',name:'G7'},{notes:'C3 E3 G3',name:'C'}],
   text:{el:'Αριστερό χέρι, στις θέσεις που κρατούν το χέρι σχεδόν ακίνητο (μάθημα 70). Μία συγχορδία για κάθε μέτρο της μελωδίας.',en:'Left hand, in the positions that keep the hand almost still (lesson 70). One chord for each bar of the melody.'}}),
  H.sec({el:'Βήμα 2: διάλεξε χορό και σχήμα',en:'Step 2: choose a dance and a pattern'}),
  H.p({el:'Κάθε χορός αυτού του επιπέδου έχει το δικό του σχήμα συνοδείας. Διάλεξε ένα που ταιριάζει στο μέτρο της μελωδίας σου:',
       en:'Every dance in this level has its own accompaniment pattern. Choose one that fits the meter of your melody:'}),
  H.ul([{el:'<b>Μενουέτο</b> (3/4): μπάσο δύο χτύπων και συγχορδία στο 3, ή μία νότα ανά μέτρο. Ελαφρύ 1.',en:'<b>Minuet</b> (3/4): a two-beat bass and a chord on 3, or one note per bar. A light beat 1.'},
   {el:'<b>Βαλς</b> (3/4): μπάσο-συγχορδία-συγχορδία. Οι συγχορδίες πιο σιγά.',en:'<b>Waltz</b> (3/4): bass–chord–chord. The chords softer.'},
   {el:'<b>Πολωνέζα</b> (3/4): «ταμ, τα-τα» στο 1 και όγδοα. <b>Μαζούρκα</b> (3/4): τονισμός στο 2 ή στο 3.',en:'<b>Polonaise</b> (3/4): “tam, ta-ta” on 1, then eighths. <b>Mazurka</b> (3/4): an accent on 2 or 3.'},
   {el:'<b>Γκαβότα, μπουρέ</b> (4/4, 2/2): μισά στο μπάσο, άνακρουση. <b>Αμπανέρα</b> (2/4): παρεστιγμένο όγδοο, δέκατο έκτο, δύο όγδοα. <b>Ράγκταϊμ</b> (2/4): μπάσο-συγχορδία σε όγδοα.',en:'<b>Gavotte, bourrée</b> (4/4, 2/2): half notes in the bass, an upbeat. <b>Habanera</b> (2/4): dotted eighth, sixteenth, two eighths. <b>Ragtime</b> (2/4): bass–chord in eighths.'},
   {el:'<b>Ισπανικός</b> (6/8): εναλλαγή 3+3 και 2+2+2. <b>Βαλκανικός</b> (7/8, 9/8): μπάσο στη μακριά ομάδα, συγχορδίες στις κοντές.',en:'<b>Spanish</b> (6/8): alternate 3+3 and 2+2+2. <b>Balkan</b> (7/8, 9/8): bass on the long group, chords on the short ones.'}]),
  H.ex('piece',{id:'projW',title:{el:'Ως βαλς',en:'As a waltz'},sub:{el:'μελέτη για αρχάριους',en:'study for beginners'},
   abc:`X:1
   M:3/4
   L:1/4
   Q:1/4=120
   K:C
   V:1
   e2 g | f2 d | e c d | g3 | a2 f | g2 e | d B d | c3 |]
   V:2 clef=bass
   C, [E,G,] [E,G,] | G,, [F,B,] [F,B,] | C, [E,G,] [E,G,] | G,, [D,B,] [D,B,] | F,, [A,C] [A,C] | C, [E,G,] [E,G,] | G,, [F,B,] [F,B,] | C, [E,G,] z |]`,
   text:{el:'Η ίδια μελωδία με τις ίδιες συγχορδίες, ντυμένη βαλς. Παίξε τη με τα δύο χέρια. Μετά κλείσε την οθόνη και δοκίμασε μόνος σου έναν άλλο χορό από τη λίστα.',en:'The same melody with the same chords, dressed as a waltz. Play it with both hands. Then close the screen and try another dance from the list on your own.'}}),
  H.sec({el:'Βήμα 3: γράψ’ το και ηχογράφησέ το',en:'Step 3: write it down and record it'}),
  H.ol([{el:'Γράψε τη μελωδία και από κάτω τα ονόματα των συγχορδιών, ένα ανά μέτρο.',en:'Write the melody and, underneath, the chord names, one per bar.'},
   {el:'Γράψε το σχήμα της συνοδείας για το πρώτο μέτρο. Μετά επανάλαβέ το σε κάθε μέτρο, αλλάζοντας μόνο τις νότες της συγχορδίας.',en:'Write the accompaniment pattern for the first bar. Then repeat it in every bar, changing only the notes of the chord.'},
   {el:'Παίξε πρώτα το αριστερό μόνο του, αργά, ώσπου να κυλάει. Μετά βάλε τη μελωδία.',en:'Play the left hand alone first, slowly, until it flows. Then add the melody.'},
   {el:'Ηχογράφησε τον εαυτό σου με το κινητό και άκουσε: ακούγεται ο χορός που διάλεξες; Αν όχι, ποιος χτύπος λείπει ή περισσεύει;',en:'Record yourself on your phone and listen: can you hear the dance you chose? If not, which beat is missing or too strong?'}])],
 culture:{el:'Οι χοροί πάντα ταξίδευαν πιο γρήγορα από τους ανθρώπους. Στην έκτη από τις <i>Γαλλικές Σουίτες</i> του, ο Γερμανός Johann Sebastian Bach, που δεν βγήκε ποτέ από τη Γερμανία, έβαλε μια πολωνέζα, έναν πολωνικό χορό, ανάμεσα σε μια γαλλική γκαβότα και μια μπουρέ. Έναν αιώνα αργότερα, ο Πολωνός Chopin έγραφε βαλς στο Παρίσι, και ο Γάλλος Bizet έβαζε μια κουβανέζικη αμπανέρα σε μια όπερα που διαδραματίζεται στην Ισπανία. Όταν γράφεις τη δική σου συνοδεία σε έναν χορό από μακρινό τόπο, συνεχίζεις μια πολύ παλιά συνήθεια της μουσικής.',
          en:'Dances have always travelled faster than people. In the sixth of his <i>French Suites</i>, the German Johann Sebastian Bach, who never left Germany, placed a polonaise, a Polish dance, between a French gavotte and a bourrée. A century later the Pole Chopin was writing waltzes in Paris, and the Frenchman Bizet put a Cuban habanera into an opera set in Spain. When you write your own accompaniment to a dance from a faraway place, you carry on a very old habit of music.'},
 terms:{l72_acc:{match:{el:['συνοδεία'],en:['accompaniment']},def:{el:'Ό,τι στηρίζει τη μελωδία: μπάσο, συγχορδίες και ρυθμός, συνήθως στο αριστερό χέρι.',en:'Everything that supports the melody: bass, chords and rhythm, usually in the left hand.'}}},
 takeaways:{el:['Ο χαρακτήρας ενός χορού βρίσκεται κυρίως στη συνοδεία.','Πρώτα βρίσκεις τις συγχορδίες από τη νότα του δυνατού χρόνου, μετά διαλέγεις σχήμα.','Το σχήμα μένει ίδιο σε κάθε μέτρο· αλλάζουν μόνο οι νότες της συγχορδίας.','Ηχογράφησε και άκου: το αυτί είναι ο καλύτερος κριτής.'],
            en:['The character of a dance lies mostly in its accompaniment.','First find the chords from the strong-beat note, then choose a pattern.','The pattern stays the same in every bar; only the chord notes change.','Record and listen: the ear is the best judge.']},
 secrets:{el:['<b>Λιγότερο είναι περισσότερο.</b> Μια απλή συνοδεία, παιγμένη σταθερά, χορεύει καλύτερα από μια πλούσια που σκοντάφτει.','<b>Άλλαξε μόνο ό,τι χρειάζεται.</b> Από συγχορδία σε συγχορδία, κράτα τις κοινές νότες και κίνησε τις υπόλοιπες στο πιο κοντινό πλήκτρο.','<b>Κλέψε από τους μεγάλους.</b> Άνοιξε μια παρτιτούρα του Chopin ή του Joplin, κοίτα μόνο το αριστερό χέρι και αντέγραψε το σχήμα του στη δική σου μελωδία.'],
          en:['<b>Less is more.</b> A simple accompaniment, played steadily, dances better than a rich one that stumbles.','<b>Change only what you must.</b> From chord to chord, keep the common notes and move the others to the nearest key.','<b>Steal from the masters.</b> Open a score by Chopin or Joplin, look only at the left hand, and copy its pattern onto your own melody.']},
 practice:{el:['Παίξε τη μελωδία του μαθήματος με συνοδεία μενουέτου, βαλς και πολωνέζας, τη μία μετά την άλλη.','Διάλεξε ένα από τα κομμάτια του επιπέδου (π.χ. το «Auld Lang Syne») και γράψε του συνοδεία από άλλον χορό, π.χ. αμπανέρα.','Γράψε τη δική σου οκτάμετρη μελωδία σε {C}, βρες τις συγχορδίες και ντύσε τη με έναν χορό της επιλογής σου.','Ηχογράφησε το αποτέλεσμα και παίξ’ το σε κάποιον χωρίς να του πεις τον χορό. Μπορεί να τον μαντέψει;'],
           en:['Play the lesson’s melody with a minuet, a waltz and a polonaise accompaniment, one after another.','Pick a piece from this level (for example “Auld Lang Syne”) and write it an accompaniment from another dance, for example a habanera.','Write your own eight-bar melody in {C}, find its chords and dress it as a dance of your choice.','Record the result and play it to someone without telling them the dance. Can they guess it?']},
 quiz:{el:[['Πού βρίσκεται κυρίως ο χαρακτήρας ενός χορού;',['Στον τίτλο του κομματιού','Στη συνοδεία: μπάσο, συγχορδίες, τονισμοί','Μόνο στο τέμπο'],1,'Η ίδια μελωδία γίνεται μενουέτο, βαλς ή πολωνέζα ανάλογα με το σχήμα του αριστερού χεριού.'],
   ['Η νότα του πρώτου χτύπου είναι {A}. Ποια από τις συγχορδίες {C}, {F}, {G}7 ταιριάζει;',['{C}','{F}','{G}7'],1,'Το {A} ανήκει στη συγχορδία {F} ({F}–{A}–{C}).'],
   ['Ποιο σχήμα συνοδείας ταιριάζει σε βαλς;',['Μπάσο-συγχορδία-συγχορδία σε 3/4','Μπάσο-συγχορδία σε όγδοα σε 2/4','Παρεστιγμένο όγδοο, δέκατο έκτο και δύο όγδοα'],0,'Το «ουμ-πα-πα» σε 3/4 είναι το βαλς. Το δεύτερο σχήμα είναι ράγκταϊμ, το τρίτο αμπανέρα.']],
  en:[['Where does the character of a dance mostly lie?',['In the title of the piece','In the accompaniment: bass, chords, accents','Only in the tempo'],1,'The same melody becomes a minuet, a waltz or a polonaise depending on the left-hand pattern.'],
   ['The note on beat one is {A}. Which of {C}, {F}, {G}7 fits?',['{C}','{F}','{G}7'],1,'{A} belongs to the {F} chord ({F}–{A}–{C}).'],
   ['Which accompaniment pattern suits a waltz?',['Bass–chord–chord in 3/4','Bass–chord in eighths in 2/4','Dotted eighth, sixteenth and two eighths'],0,'“Oom-pah-pah” in 3/4 is the waltz. The second pattern is ragtime, the third the habanera.']]},
 teacher:[
  {el:'Η μελωδία του project είναι δική μου, οκτώ μέτρα σε 3/4, ώστε να ντύνεται εύκολα ως μενουέτο, βαλς, πολωνέζα ή μαζούρκα. Οι δύο πρώτες εκδοχές είναι μόνο για ακρόαση (follow:false)· το βαλς παίζεται με αστέρια.',en:'The project melody is my own, eight bars in 3/4, so it can easily be dressed as a minuet, waltz, polonaise or mazurka. The first two versions are listen-only (follow:false); the waltz is played for stars.'},
  {el:'Ιδέα για τον μηχανισμό: ένα εργαλείο «διάλεξε σχήμα συνοδείας» που παράγει αυτόματα το αριστερό χέρι από τις συγχορδίες (μενουέτο/βαλς/πολωνέζα/αμπανέρα) θα έκανε το project διαδραστικό. Σήμερα το project γίνεται στο πιάνο του μαθητή, με τα βήματα του κειμένου.',en:'Engine idea: a “choose an accompaniment pattern” tool that generates the left hand from the chords (minuet/waltz/polonaise/habanera) would make the project interactive. For now the project is done at the student’s own piano, following the steps in the text.'},
  {el:'Το γεγονός «ο Bach δεν βγήκε ποτέ από τη Γερμανία» είναι ευρέως γνωστό· η πολωνέζα στη Γαλλική Σουίτα αρ. 6 (μαζί με γκαβότα και μπουρέ) από τη Wikipedia.',en:'The fact “Bach never left Germany” is widely known; the polonaise in French Suite No. 6 (along with a gavotte and a bourrée) is from Wikipedia.'}]},
});
