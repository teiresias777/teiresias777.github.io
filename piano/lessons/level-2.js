/* Piano 0→100 · Level 2 · Ανάγνωση και ρυθμός / Reading and rhythm · lessons 13–25 · © Lambros Kazan
   Writers: edit ONLY this file (and src/resources/level-2.js). Guide: WRITERS.md.
   Each lesson is a key at the start of a line:  13:{ ... },
   Note names as tokens {C} {D} … {C#} {Db}. Exercises: H.ex(kind, def). */
window.PIANO_LESSONS=window.PIANO_LESSONS||{};
Object.assign(window.PIANO_LESSONS,{

13:{
 ex:['lines','spaces','mix','gline'],
 goals:{el:['Να ξέρεις τις πέντε γραμμές και τα τέσσερα διαστήματα του πενταγράμμου','Να καταλάβεις τι δείχνει το κλειδί του Σολ','Να βρίσκεις στο πιάνο τις νότες που κάθονται στις γραμμές και στα διαστήματα','Να διαβάζεις νότες με βοηθητικές γραμμές, όπως το μεσαίο {C}'],
        en:['Know the five lines and four spaces of the staff','Understand what the treble clef shows','Find on the piano the notes that sit on the lines and in the spaces','Read notes on ledger lines, such as middle {C}']},
 lede:{el:'Μέχρι τώρα έπαιζες με τα αυτιά και τα δάχτυλα. Από σήμερα μαθαίνεις να διαβάζεις τη γλώσσα στην οποία γράφεται η μουσική εδώ και αιώνες: πέντε γραμμές, ένα σημάδι στην αρχή τους, και στρογγυλές νότες που ανεβοκατεβαίνουν σαν πουλιά στα σύρματα.',
       en:'Until now you have played with your ears and your fingers. From today you learn to read the language music has been written in for centuries: five lines, a sign at their start, and round notes that sit on them like birds on telephone wires.'},
 body:H=>[
  H.sec({el:'Πέντε γραμμές, τέσσερα διαστήματα',en:'Five lines, four spaces'}),
  H.p({el:'Το <b>πεντάγραμμο</b> είναι πέντε παράλληλες οριζόντιες γραμμές. Τις μετράμε πάντα <b>από κάτω προς τα πάνω</b>: η χαμηλότερη είναι η 1η γραμμή, η ψηλότερη η 5η. Ανάμεσά τους μένουν <b>τέσσερα διαστήματα</b>, που επίσης μετριούνται από κάτω: 1ο, 2ο, 3ο, 4ο.',
       en:'The <b>staff</b> is five parallel horizontal lines. We always count them <b>from the bottom up</b>: the lowest is line 1, the highest line 5. Between them are <b>four spaces</b>, also counted from the bottom: space 1, 2, 3, 4.'}),
  H.p({el:'Μια νότα μπορεί να κάθεται με δύο τρόπους. Είτε <b>πάνω σε γραμμή</b>, οπότε η γραμμή περνά από τη μέση του κεφαλιού της, είτε <b>σε διάστημα</b>, οπότε χωράει ανάμεσα σε δύο γραμμές και τις ακουμπά απαλά από πάνω και από κάτω.',
       en:'A note can sit in one of two ways. Either <b>on a line</b>, with the line running through the middle of its head, or <b>in a space</b>, fitting between two lines and just touching them above and below.'}),
  H.p({el:'Ο κανόνας είναι απλός και δεν έχει εξαιρέσεις: κάθε θέση, γραμμή ή διάστημα, είναι <b>ένα λευκό πλήκτρο</b>. Γραμμή, διάστημα, γραμμή, διάστημα… αντιστοιχεί σε λευκό, το επόμενο λευκό, το επόμενο… Όσο ψηλότερα στο χαρτί, τόσο πιο δεξιά στο πιάνο.',
       en:'The rule is simple and has no exceptions: each position, line or space, is <b>one white key</b>. Line, space, line, space… matches one white key, the next white key, the next… The higher on the paper, the further right on the piano.'}),
  H.notation(`L:1/4
   K:C
   E F G A | B c d e | f4 |]`,{el:'Από την 1η γραμμή ως την 5η: γραμμή, διάστημα, γραμμή… κάθε θέση είναι το επόμενο λευκό πλήκτρο.',en:'From line 1 to line 5: line, space, line… each position is the next white key.'},{names:true}),
  H.sec({el:'Το κλειδί του Σολ',en:'The treble clef'}),
  H.p({el:'Οι γραμμές μόνες τους δεν λένε ποιες νότες είναι. Χρειάζονται ένα κλειδί, όπως ένας χάρτης χρειάζεται ένα σημάδι «είσαι εδώ». Το σύμβολο στην αρχή του πενταγράμμου είναι το <b>κλειδί του Σολ</b>. Είναι ένα πολύ στολισμένο γράμμα G, και η σπείρα του τυλίγεται γύρω από τη <b>2η γραμμή</b>.',
       en:'The lines alone do not say which notes they are. They need a key, the way a map needs a “you are here” mark. The sign at the start of the staff is the <b>treble clef</b>, also called the <b>G clef</b>. It is a very decorated letter G, and its curl wraps around <b>line 2</b>.'}),
  H.p({el:'Αυτό είναι όλο το μυστικό: η γραμμή που αγκαλιάζει η σπείρα είναι το <b>{G}4</b>, το {G} ακριβώς πάνω από το μεσαίο {C}. Από εκεί βρίσκεις όλες τις άλλες: μία θέση πιο πάνω είναι το {A}4, μία πιο κάτω το {F}4.',
       en:'That is the whole secret: the line the curl hugs is <b>{G}4</b>, the {G} just above middle {C}. From there you find every other note: one position up is {A}4, one position down is {F}4.'}),
  H.notation(`L:1/1
   K:C
   G |]`,{el:'Η σπείρα του κλειδιού τυλίγεται γύρω από τη 2η γραμμή: εκεί μένει το {G}4.',en:'The clef’s curl wraps around line 2: that is where {G}4 lives.'},{names:true}),
  H.note({el:'Ένα γράμμα που έγινε σύμβολο',en:'A letter that became a sign'},{el:'Πριν υπάρξουν τα κλειδιά, οι γραφείς της μεσαιωνικής εκκλησιαστικής μουσικής έγραφαν μπροστά σε μία γραμμή το γράμμα της νότας της, συνήθως F ή C, πιο σπάνια G. Με τους αιώνες τα γράμματα στολίστηκαν και πήραν τα σχήματα που βλέπουμε σήμερα. Το κλειδί του Σολ είναι λοιπόν ένα G που μεγάλωσε, και το κλειδί του Φα, που θα μάθεις στο μάθημα 19, ένα F.',
       en:'Before clefs existed, the scribes of medieval church music wrote the letter of a note in front of one line, usually F or C, sometimes G. Over the centuries the letters grew more decorated and took the shapes we see today. So the treble clef is a G that grew up, and the bass clef, which you will meet in lesson 19, is an F.'}),
  H.sec({el:'Οι νότες των γραμμών και των διαστημάτων',en:'Line notes and space notes'}),
  H.p({el:'Με το κλειδί του Σολ, οι <b>γραμμές</b> από κάτω προς τα πάνω είναι <b>{E}4, {G}4, {B}4, {D}5, {F}5</b>. Τα <b>διαστήματα</b> είναι <b>{F}4, {A}4, {C}5, {E}5</b>. Πρόσεξε: οι νότες των γραμμών πηδούν μία νότα κάθε φορά, όπως και οι νότες των διαστημάτων.',
       en:'In the treble clef the <b>lines</b>, from the bottom up, are <b>{E}4, {G}4, {B}4, {D}5, {F}5</b>. The <b>spaces</b> are <b>{F}4, {A}4, {C}5, {E}5</b>. Notice that line notes skip one note each time, and so do space notes.'}),
  H.notation(`L:1/2
   K:C
   E G | B d | f2 |]`,{el:'Οι πέντε νότες των γραμμών.',en:'The five line notes.'},{names:true}),
  H.notation(`L:1/2
   K:C
   F A | c e |]`,{el:'Οι τέσσερις νότες των διαστημάτων.',en:'The four space notes.'},{names:true}),
  H.note({el:'Ένα κόλπο των αγγλόφωνων',en:'A trick from English-speaking classrooms'},{el:'Στις χώρες όπου οι νότες λέγονται με γράμματα, οι μαθητές θυμούνται τις γραμμές με τη φράση <i>Every Good Boy Does Fine</i>, όπου τα αρχικά είναι τα ονόματα των νοτών. Τα διαστήματα σχηματίζουν μόνα τους την αγγλική λέξη <i>FACE</i>, «πρόσωπο». Αν χρησιμοποιείς τα ονόματα Ντο-Ρε-Μι, φτιάξε τη δική σου φράση: αυτό που φτιάχνεις μόνος σου το θυμάσαι καλύτερα.',
       en:'In countries where notes are named with letters, pupils remember the lines with the sentence <i>Every Good Boy Does Fine</i>, whose initials are the note names. The spaces spell the word <i>FACE</i> all by themselves. If you use Do-Re-Mi names, invent your own sentence: what you make yourself, you remember best.'}),
  H.ex('names',{id:'lines',mode:'staff2key',notes:'E4 G4 B4 D5 F5',rounds:8,title:{el:'Νότες στις γραμμές',en:'Notes on the lines'},text:{el:'Θα δεις μία νότα πάνω σε γραμμή. Πάτα ακριβώς αυτό το πλήκτρο στο πιάνο. Θυμήσου: η 2η γραμμή είναι το {G}4.',en:'You will see one note on a line. Press exactly that key on the piano. Remember: line 2 is {G}4.'}}),
  H.ex('names',{id:'spaces',mode:'staff2key',notes:'F4 A4 C5 E5',rounds:8,title:{el:'Νότες στα διαστήματα',en:'Notes in the spaces'},text:{el:'Τώρα οι νότες κάθονται στα διαστήματα. Βρες τη γραμμή του {G} και μέτρα από εκεί.',en:'Now the notes sit in the spaces. Find the {G} line and count from there.'}}),
  H.sec({el:'Πάνω και κάτω από το πεντάγραμμο',en:'Above and below the staff'}),
  H.p({el:'Τι γίνεται με τις νότες που δεν χωρούν στις πέντε γραμμές; Τους δίνουμε μικρές, κοντές γραμμές μόνο για εκείνες: τις <b>βοηθητικές γραμμές</b>. Είναι σαν να συνεχίζεις το πεντάγραμμο προς τα κάτω ή προς τα πάνω, αλλά μόνο εκεί που χρειάζεται.',
       en:'What about notes that do not fit on the five lines? We give them small, short lines of their own: <b>ledger lines</b>. It is like extending the staff downwards or upwards, but only where it is needed.'}),
  H.p({el:'Ο πιο σημαντικός σου γείτονας εδώ είναι το <b>μεσαίο {C}</b>: κάθεται πάνω σε <b>μία βοηθητική γραμμή κάτω από το πεντάγραμμο</b>. Ακριβώς από πάνω του, κρεμασμένο κάτω από την 1η γραμμή, είναι το {D}4. Πάνω από την 5η γραμμή κάθεται το {G}5, και μετά αρχίζουν οι βοηθητικές γραμμές από πάνω.',
       en:'Your most important neighbour here is <b>middle {C}</b>: it sits on <b>one ledger line below the staff</b>. Just above it, hanging under line 1, is {D}4. Above line 5 sits {G}5, and after that the ledger lines above begin.'}),
  H.notation(`L:1/4
   K:C
   C D E F | G A B c | d e f g | a4 |]`,{el:'Από το μεσαίο {C} (βοηθητική γραμμή) ως το {A}5 (βοηθητική γραμμή από πάνω).',en:'From middle {C} (a ledger line) up to {A}5 (a ledger line above).'},{names:true}),
  H.ex('names',{id:'mix',mode:'staff2key',range:['C4','G5'],rounds:10,title:{el:'Όλο το πεντάγραμμο',en:'The whole staff'},text:{el:'Γραμμές, διαστήματα και το μεσαίο {C}, όλα ανακατεμένα. Πάρε τον χρόνο σου: η ακρίβεια έρχεται πριν από την ταχύτητα.',en:'Lines, spaces and middle {C}, all mixed up. Take your time: accuracy comes before speed.'}}),
  H.ex('read',{id:'gline',title:{el:'Γύρω από τη γραμμή του {G}',en:'Around the {G} line'},names:true,abc:`M:4/4
   L:1/4
   K:C
   !5!G G !3!E E | !4!F F !2!D2 | !3!E !5!G !4!F !2!D | !1!C4 |]`,text:{el:'Δεξί χέρι στη θέση του {C}. Διάβασε κάθε νότα και παίξε τη. Το πρόγραμμα περιμένει τη σωστή νότα πριν προχωρήσει, οπότε μη βιάζεσαι.',en:'Right hand in {C} position. Read each note and play it. The app waits for the right note before moving on, so there is no hurry.'}})],
 culture:{el:'Η ιδέα να γράφονται οι νότες πάνω σε γραμμές αποδίδεται στον μοναχό Γκουίντο από το Αρέτσο, γύρω στο 1000 μ.Χ., τον ίδιο που έδωσε στις νότες τις συλλαβές τους (μάθημα 5). Το δικό του πεντάγραμμο είχε <b>τέσσερις</b> γραμμές, και τέτοιο χρησιμοποιείται ακόμη στα βιβλία του γρηγοριανού μέλους. Το πεντάγραμμο με πέντε γραμμές εμφανίστηκε στην Ιταλία τον 13ο αιώνα, όμως ως το 1600 περίπου κυκλοφορούσαν ακόμη πεντάγραμμα με τέσσερις, πέντε ή και έξι γραμμές.',
          en:'The idea of writing notes on lines is credited to the monk Guido of Arezzo, around the year 1000, the same man who gave the notes their syllables (lesson 5). His staff had <b>four</b> lines, and such staves are still used in books of Gregorian chant. Five-line staves appeared in Italy in the 13th century, yet until about 1600 staves of four, five and even six lines were still in use.'},
 terms:{l13_ledger:{match:{el:['βοηθητικές γραμμές','βοηθητική γραμμή','μία βοηθητική γραμμή κάτω από το πεντάγραμμο'],en:['ledger lines','ledger line','one ledger line below the staff']},def:{el:'Μικρές γραμμές πάνω ή κάτω από το πεντάγραμμο για τις νότες που δεν χωρούν στις πέντε γραμμές.',en:'Short lines added above or below the staff for notes that do not fit on its five lines.'}},
   l13_treble:{match:{el:['κλειδί του Σολ'],en:['treble clef','G clef']},def:{el:'Το σύμβολο στην αρχή του πενταγράμμου που ορίζει ότι η 2η γραμμή είναι το {G}4. Το χρησιμοποιεί κυρίως το δεξί χέρι.',en:'The sign at the start of the staff that makes line 2 the {G}4. The right hand mostly reads it.'}}},
 takeaways:{el:['Το πεντάγραμμο έχει πέντε γραμμές και τέσσερα διαστήματα, και τα μετράμε από κάτω.','Κάθε θέση, γραμμή ή διάστημα, είναι ένα λευκό πλήκτρο· πιο ψηλά στο χαρτί, πιο δεξιά στο πιάνο.','Το κλειδί του Σολ τυλίγεται γύρω από τη 2η γραμμή: εκεί είναι το {G}4.','Γραμμές: {E} {G} {B} {D} {F}· διαστήματα: {F} {A} {C} {E}.','Το μεσαίο {C} κάθεται σε μία βοηθητική γραμμή κάτω από το πεντάγραμμο.'],
            en:['The staff has five lines and four spaces, counted from the bottom.','Each position, line or space, is one white key; higher on the paper, further right on the piano.','The treble clef curls around line 2: that is {G}4.','Lines: {E} {G} {B} {D} {F}; spaces: {F} {A} {C} {E}.','Middle {C} sits on one ledger line below the staff.']},
 secrets:{el:['<b>Τρεις φάροι αρκούν.</b> Οι έμπειροι αναγνώστες δεν ονομάζουν κάθε νότα από την αρχή. Ξέρουν απέξω τρία σημεία, το μεσαίο {C}, το {G}4 της 2ης γραμμής και το {F}5 της 5ης, και διαβάζουν τα υπόλοιπα σε σχέση με αυτά.','<b>Γραμμή ή διάστημα; Κοίτα το κεφάλι.</b> Αν η γραμμή κόβει το κεφάλι της νότας στη μέση, είναι νότα γραμμής. Αν το κεφάλι κάθεται ανάμεσα σε δύο γραμμές, είναι νότα διαστήματος. Μη μπερδεύεσαι από την ουρά.','<b>Λίγο και κάθε μέρα.</b> Δύο λεπτά ανάγνωσης κάθε μέρα αξίζουν περισσότερο από μία ώρα μία φορά την εβδομάδα. Το μάτι μαθαίνει με την επανάληψη.'],
          en:['<b>Three landmarks are enough.</b> Experienced readers do not name every note from scratch. They know three spots by heart, middle {C}, the {G}4 of line 2 and the {F}5 of line 5, and read everything else from those.','<b>Line or space? Look at the head.</b> If the line cuts the note head in half, it is a line note. If the head sits between two lines, it is a space note. Do not let the stem confuse you.','<b>A little every day.</b> Two minutes of reading every day are worth more than an hour once a week. The eye learns by repetition.']},
 practice:{el:['Ζωγράφισε ένα πεντάγραμμο σε χαρτί (πέντε γραμμές με χάρακα) και ένα κλειδί του Σολ. Γράψε τις νότες των γραμμών και ονόμασέ τες.','Στο πιάνο σου, παίξε τις νότες των γραμμών, {E}4 {G}4 {B}4 {D}5 {F}5, λέγοντας «γραμμή» σε καθεμία. Μετά τις νότες των διαστημάτων, λέγοντας «διάστημα».','Άνοιξε οποιαδήποτε παρτιτούρα πιάνου και βρες στο πάνω πεντάγραμμο πέντε {G}4 και τρία μεσαία {C}.','Παίξε την άσκηση «Γύρω από τη γραμμή του {G}» στο πιάνο σου, πρώτα με τα ονόματα και μετά καλύπτοντάς τα με ένα χαρτί.'],
           en:['Draw a staff on paper (five lines with a ruler) and a treble clef. Write the line notes and name them.','On your piano, play the line notes, {E}4 {G}4 {B}4 {D}5 {F}5, saying “line” for each. Then the space notes, saying “space”.','Open any piano score and find five {G}4s and three middle {C}s in the upper staff.','Play “Around the {G} line” on your piano, first with the names, then with them covered by a piece of paper.']},
 quiz:{el:[['Γύρω από ποια γραμμή τυλίγεται το κλειδί του Σολ;',['Την 1η','Τη 2η','Την 3η'],1,'Η σπείρα αγκαλιάζει τη 2η γραμμή από κάτω, και η νότα εκεί είναι το {G}4. Γι’ αυτό λέγεται κλειδί του Σολ.'],
   ['Πού γράφεται το μεσαίο {C} στο κλειδί του Σολ;',['Στην 1η γραμμή','Στο 1ο διάστημα','Σε μία βοηθητική γραμμή κάτω από το πεντάγραμμο'],2,'Το μεσαίο {C} είναι ένα σκαλοπάτι κάτω από το {D}4, που κρέμεται κάτω από την 1η γραμμή· γι’ αυτό χρειάζεται τη δική του μικρή γραμμή.'],
   ['Μια νότα είναι μία θέση πιο ψηλά από την προηγούμενη. Τι πλήκτρο παίζεις;',['Το επόμενο λευκό προς τα δεξιά','Το επόμενο μαύρο','Το ίδιο πλήκτρο μία οκτάβα πιο πάνω'],0,'Κάθε θέση του πενταγράμμου, γραμμή ή διάστημα, αντιστοιχεί σε ένα λευκό πλήκτρο. Μία θέση πιο πάνω είναι το διπλανό λευκό προς τα δεξιά.']],
  en:[['Which line does the treble clef curl around?',['Line 1','Line 2','Line 3'],1,'The curl hugs line 2, and the note there is {G}4. That is why it is also called the G clef.'],
   ['Where is middle {C} written in the treble clef?',['On line 1','In space 1','On one ledger line below the staff'],2,'Middle {C} is one step below {D}4, which hangs under line 1, so it needs a little line of its own.'],
   ['A note is one position higher than the one before. Which key do you play?',['The next white key to the right','The next black key','The same key one octave up'],0,'Each position on the staff, line or space, matches one white key. One position up is the neighbouring white key to the right.']]},
 teacher:[
  {el:'Το κλειδί του Σολ ονομάζεται σε όλο το ελληνικό κείμενο «κλειδί του Σολ» (καθιερωμένος όρος), όχι με token, ώστε να μην αλλάζει όταν ο αναγνώστης επιλέγει γράμματα. Το ίδιο θα γίνει με το «κλειδί του Φα» στο μάθημα 19.',en:'In Greek the clef is always called «κλειδί του Σολ» (the standard term), not written with a token, so it does not change when the reader picks letter names. The same applies to «κλειδί του Φα» in lesson 19.'},
  {el:'Το μνημονικό Every Good Boy Does Fine / FACE μπήκε ως πληροφορία για τους αγγλόφωνους, όχι ως μέθοδος, επειδή δεν δουλεύει με το Ντο-Ρε-Μι. Θέλεις να προτείνουμε μια ελληνική φράση για τις συλλαβές;',en:'The Every Good Boy Does Fine / FACE mnemonic is given as information about English-speaking classrooms, not as the method, because it does not work with Do-Re-Mi. Should we suggest a phrase for solfège readers?'},
  {el:'Ασκήσεις: γραμμές (8 γύροι), διαστήματα (8), όλο το πεντάγραμμο {C}4–{G}5 (10), και μια μικρή δική μας μελωδία ανάγνωσης στη θέση του {C} με ονόματα κάτω από τις νότες.',en:'Exercises: lines (8 rounds), spaces (8), whole staff {C}4–{G}5 (10), and a short original reading tune in {C} position with names under the notes.'}]},

14:{
 ex:['five','r1','r2','frere'],
 goals:{el:['Να αναγνωρίζεις με μια ματιά τα {C}4, {D}4, {E}4, {F}4 και {G}4 στο πεντάγραμμο','Να διαβάζεις χωρίς ονόματα κάτω από τις νότες','Να συνδέεις τη θέση στο χαρτί με το δάχτυλο στη θέση του {C}','Να παίζεις μια πρώτη μελωδία μόνο από την παρτιτούρα'],
        en:['Recognise {C}4, {D}4, {E}4, {F}4 and {G}4 on the staff at a glance','Read without names under the notes','Connect a position on the paper with a finger in {C} position','Play a first melody from the score alone']},
 lede:{el:'Πέντε νότες, πέντε δάχτυλα, πέντε θέσεις στο χαρτί. Όταν αυτά τα τρία γίνουν ένα, το μάτι βλέπει μια νότα και το δάχτυλο κινείται μόνο του, χωρίς να περάσει από τη σκέψη «πώς λέγεται αυτή;». Αυτό είναι ανάγνωση.',
       en:'Five notes, five fingers, five places on the paper. When these three become one, the eye sees a note and the finger moves by itself, without stopping at the thought “what is this called?”. That is reading.'},
 body:H=>[
  H.sec({el:'Η θέση του {C} στο χαρτί',en:'{C} position on paper'}),
  H.p({el:'Στο μάθημα 3 έβαλες το δεξί χέρι στη <b>θέση του {C}</b>: 1 στο μεσαίο {C}, 2 στο {D}, 3 στο {E}, 4 στο {F}, 5 στο {G}. Τώρα δες πού γράφονται αυτές οι πέντε νότες. Ξεκινούν από τη βοηθητική γραμμή κάτω από το πεντάγραμμο και ανεβαίνουν ως τη 2η γραμμή, τη γραμμή του κλειδιού.',
       en:'In lesson 3 you put your right hand in <b>{C} position</b>: 1 on middle {C}, 2 on {D}, 3 on {E}, 4 on {F}, 5 on {G}. Now see where these five notes are written. They start on the ledger line below the staff and climb to line 2, the clef’s line.'}),
  H.ul([{el:'<b>{C}4</b>: πάνω στη βοηθητική γραμμή, κάτω από το πεντάγραμμο. Δάχτυλο 1.',en:'<b>{C}4</b>: on the ledger line below the staff. Finger 1.'},
   {el:'<b>{D}4</b>: κρέμεται ακριβώς κάτω από την 1η γραμμή. Δάχτυλο 2.',en:'<b>{D}4</b>: hangs just below line 1. Finger 2.'},
   {el:'<b>{E}4</b>: πάνω στην 1η γραμμή. Δάχτυλο 3.',en:'<b>{E}4</b>: on line 1. Finger 3.'},
   {el:'<b>{F}4</b>: στο 1ο διάστημα. Δάχτυλο 4.',en:'<b>{F}4</b>: in space 1. Finger 4.'},
   {el:'<b>{G}4</b>: πάνω στη 2η γραμμή, εκεί που τυλίγεται το κλειδί. Δάχτυλο 5.',en:'<b>{G}4</b>: on line 2, where the clef curls. Finger 5.'}]),
  H.notation(`L:1/4
   K:C
   !1!C !2!D !3!E !4!F | !5!G4 |]`,{el:'Οι πέντε νότες της θέσης του {C}, με τα δάχτυλα από πάνω.',en:'The five notes of {C} position, with fingers above.'},{names:true}),
  H.p({el:'Πρόσεξε πόσο λογικό είναι: <b>κάθε δάχτυλο είναι μία θέση πιο πάνω στο χαρτί</b>. Αν η νότα ανεβαίνει μία θέση, το επόμενο δάχτυλο παίζει. Αν ανεβαίνει δύο θέσεις, ένα δάχτυλο μένει πάνω από το πλήκτρο του χωρίς να παίξει.',
       en:'See how logical it is: <b>each finger is one position higher on the paper</b>. If the note goes up one position, the next finger plays. If it goes up two positions, one finger stays over its key without playing.'}),
  H.ex('names',{id:'five',mode:'staff2key',notes:'C4 D4 E4 F4 G4',rounds:10,title:{el:'Πέντε νότες, πέντε δάχτυλα',en:'Five notes, five fingers'},text:{el:'Μια νότα εμφανίζεται στο πεντάγραμμο. Πάτα το πλήκτρο της. Στο αληθινό πιάνο κράτα το χέρι στη θέση του {C} και άφησε το σωστό δάχτυλο να παίξει.',en:'A note appears on the staff. Press its key. On a real piano keep your hand in {C} position and let the right finger play.'}}),
  H.sec({el:'Διάβασε, μην ονομάζεις',en:'Read, don’t name'}),
  H.p({el:'Στην αρχή θα λες μέσα σου το όνομα κάθε νότας. Είναι φυσικό, όπως όταν μαθαίνεις να διαβάζεις συλλαβίζεις. Σιγά σιγά όμως το όνομα θα γίνει περιττό: θα βλέπεις τη θέση και θα κινείται το δάχτυλο. Αυτό λέγεται <b>ανάγνωση κατά θέση</b>.',
       en:'At first you will say each note’s name in your head. That is natural, just as you spelled out syllables when you learned to read. Little by little the name will become unnecessary: you will see the position and the finger will move. This is called <b>reading by position</b>.'}),
  H.p({el:'Ένα δεύτερο εργαλείο είναι να βλέπεις <b>την κατεύθυνση</b>. Ανεβαίνει η μελωδία ή κατεβαίνει; Μένει στην ίδια νότα; Όπως διαβάζεις λέξεις ολόκληρες και όχι γράμμα γράμμα, έτσι και στη μουσική διαβάζεις σχήματα: μια σκάλα, ένα πήδημα, μια επανάληψη.',
       en:'A second tool is to see <b>direction</b>. Does the melody go up or down? Does it stay on the same note? Just as you read whole words, not letter by letter, in music you read shapes: a staircase, a jump, a repeat.'}),
  H.ex('read',{id:'r1',title:{el:'Ανάγνωση 1: σκάλες',en:'Reading 1: stairs'},abc:`M:4/4
   L:1/4
   K:C
   C D E F | G F E D | E F G F | E D C2 |]`,text:{el:'Χωρίς ονόματα αυτή τη φορά. Δες πρώτα την κατεύθυνση: ανεβαίνει, κατεβαίνει, ξανανεβαίνει. Μετά παίξε νότα-νότα.',en:'No names this time. First look at the direction: up, down, up again. Then play note by note.'}}),
  H.ex('read',{id:'r2',title:{el:'Ανάγνωση 2: πηδήματα',en:'Reading 2: little jumps'},abc:`M:4/4
   L:1/4
   K:C
   C E D F | E G F D | E C D E | C4 |]`,text:{el:'Εδώ οι νότες πηδούν πάνω από μια θέση. Όταν μια νότα πηγαίνει από γραμμή σε γραμμή, ένα δάχτυλο «ξεκουράζεται» στη μέση.',en:'Here the notes jump over one position. When a note goes from line to line, one finger “rests” in between.'}}),
  H.sec({el:'Το πρώτο σου κομμάτι από το χαρτί',en:'Your first piece from paper'}),
  H.p({el:'Το <i>Frère Jacques</i> το ξέρουν παιδιά σε όλο τον κόσμο. Η παλαιότερη γνωστή εκδοχή της μελωδίας βρίσκεται σε ένα γαλλικό χειρόγραφο του 1780 περίπου. Τραγουδιέται ως <b>κανόνας</b>: οι φωνές μπαίνουν η μία μετά την άλλη με την ίδια μελωδία, και όλες μαζί ταιριάζουν.',
       en:'Children all over the world know <i>Frère Jacques</i>. The oldest known version of the tune is in a French manuscript from about 1780. It is sung as a <b>round</b>: voices enter one after another with the same tune, and together they fit.'}),
  H.ex('piece',{id:'frere',title:'Frère Jacques',sub:{el:'γαλλικό παραδοσιακό, περ. 1780 · το πρώτο μισό, διασκευή για αρχάριους',en:'French traditional, c. 1780 · first half, arranged for beginners'},
   abc:`X:1
   M:4/4
   L:1/4
   Q:1/4=88
   K:C
   !1!C !2!D !3!E C | C D E C | !3!E !4!F !5!G2 | E F G2 |]`,
   text:{el:'Δεξί χέρι στη θέση του {C}. Κοίτα: τα δύο πρώτα μέτρα είναι ίδια, και τα δύο τελευταία επίσης. Τέσσερα μέτρα στο χαρτί, μόνο δύο ιδέες στο κεφάλι. Άκου, μετά «Παίξε εσύ».',en:'Right hand in {C} position. Look: the first two bars are the same, and so are the last two. Four bars on paper, only two ideas in your head. Listen, then “You play”.'}}),
  H.note({el:'Ο ίδιος σκοπός, σε ελάσσονα',en:'The same tune, in minor'},{el:'Ο Αυστριακός συνθέτης Γκούσταβ Μάλερ χρησιμοποίησε αυτή τη μελωδία στο τρίτο μέρος της Πρώτης Συμφωνίας του, γραμμένη όμως σε ελάσσονα, ώστε να ακούγεται σαν πένθιμο εμβατήριο. Η ίδια μελωδία που τραγουδούν τα παιδιά γίνεται σκοτεινή, απλώς επειδή άλλαξαν λίγες νότες. Θα μάθεις τι είναι το ελάσσονα στο Επίπεδο 4.',
       en:'The Austrian composer Gustav Mahler used this tune in the third movement of his First Symphony, but in a minor key, so that it sounds like a funeral march. The tune children sing becomes dark just because a few notes changed. You will learn what minor means in Level 4.'})],
 culture:{el:'Για αιώνες η μουσική αντιγραφόταν με το χέρι, νότα νότα, από μοναχούς και επαγγελματίες αντιγραφείς. Το 1501 ο Οττάβιο Πετρούτσι, τυπογράφος στη Βενετία, εξέδωσε το <i>Harmonice Musices Odhecaton</i>, μια συλλογή από τραγούδια για πολλές φωνές. Είναι το παλαιότερο γνωστό τυπωμένο βιβλίο πολυφωνικής μουσικής. Από τότε οι παρτιτούρες μπορούσαν να φτάσουν σε χιλιάδες σπίτια, και η ανάγνωση της μουσικής έπαψε να είναι τέχνη λίγων.',
          en:'For centuries music was copied by hand, note by note, by monks and professional copyists. In 1501 Ottaviano Petrucci, a printer in Venice, published the <i>Harmonice Musices Odhecaton</i>, a collection of songs for several voices. It is the earliest known printed book of polyphonic music. From then on scores could reach thousands of homes, and reading music stopped being an art for the few.'},
 terms:{l14_pos:{match:{el:['ανάγνωση κατά θέση'],en:['reading by position']},def:{el:'Διαβάζεις τη θέση της νότας στο πεντάγραμμο και βρίσκεις το πλήκτρο χωρίς να περάσεις από το όνομα.',en:'You read a note’s place on the staff and find the key without going through its name.'}},
   l14_round:{match:{el:['κανόνας'],en:['round']},def:{el:'Τραγούδι όπου οι φωνές μπαίνουν η μία μετά την άλλη με την ίδια μελωδία και ταιριάζουν μεταξύ τους.',en:'A song in which voices enter one after another with the same tune and fit together.'}}},
 takeaways:{el:['{C}4 στη βοηθητική γραμμή, {D}4 κάτω από την 1η γραμμή, {E}4 στην 1η γραμμή, {F}4 στο 1ο διάστημα, {G}4 στη 2η γραμμή.','Στη θέση του {C} κάθε δάχτυλο είναι μία θέση πιο πάνω στο χαρτί.','Διάβαζε την κατεύθυνση και τα σχήματα, όχι μόνο τα ονόματα.','Ψάξε τις επαναλήψεις: λιγότερα να θυμάσαι, περισσότερη μουσική.'],
            en:['{C}4 on the ledger line, {D}4 under line 1, {E}4 on line 1, {F}4 in space 1, {G}4 on line 2.','In {C} position each finger is one position higher on the paper.','Read direction and shapes, not only names.','Look for repeats: less to remember, more music.']},
 secrets:{el:['<b>Μάτια στο χαρτί, όχι στα πλήκτρα.</b> Στη θέση του {C} το χέρι δεν μετακινείται, άρα δεν χρειάζεται να κοιτάς κάτω. Κάθε φορά που κοιτάς τα πλήκτρα, το μάτι χάνει τη θέση του στην παρτιτούρα.','<b>Δείξε πριν παίξεις.</b> Πριν από ένα καινούργιο κομμάτι, δείξε με το μολύβι κάθε νότα και πες το δάχτυλο: «1, 2, 3, 1…». Έτσι το μάτι και το χέρι κάνουν πρόβα μαζί.','<b>Διάβαζε ένα βήμα μπροστά.</b> Τη στιγμή που παίζεις μια νότα, το μάτι κοιτάζει ήδη την επόμενη. Είναι η πρώτη δεξιότητα του καλού αναγνώστη.'],
          en:['<b>Eyes on the paper, not the keys.</b> In {C} position the hand does not move, so there is no need to look down. Every time you look at the keys, your eye loses its place in the score.','<b>Point before you play.</b> Before a new piece, point at each note with a pencil and say the finger: “1, 2, 3, 1…”. That way the eye and the hand rehearse together.','<b>Read one step ahead.</b> While you play one note, your eye is already on the next. It is the first skill of a good reader.']},
 practice:{el:['Γράψε σε χαρτί πεντάγραμμου τις πέντε νότες {C}4 ως {G}4 και γράψε το δάχτυλο πάνω από καθεμία.','Παίξε τις δύο ασκήσεις ανάγνωσης στο πιάνο σου χωρίς να κοιτάς τα πλήκτρα. Αν χαθείς, βρες πάλι τα δύο μαύρα με την αφή.','Μάθε το <i>Frère Jacques</i> από το χαρτί και τραγούδησέ το ενώ παίζεις.','Αν έχεις κάποιον στο σπίτι, τραγουδήστε το ως κανόνα: εσύ παίζεις, εκείνος μπαίνει δύο μέτρα αργότερα.'],
           en:['On staff paper, write the five notes {C}4 to {G}4 and write the finger above each.','Play the two reading exercises on your piano without looking at the keys. If you get lost, find the two black keys again by touch.','Learn <i>Frère Jacques</i> from the paper and sing it while you play.','If someone is at home, perform it as a round: you play, they come in two bars later.']},
 quiz:{el:[['Πού γράφεται το {E}4 στο κλειδί του Σολ;',['Στην 1η γραμμή','Στο 1ο διάστημα','Στη 2η γραμμή'],0,'Το {E}4 κάθεται πάνω στην 1η γραμμή. Στο 1ο διάστημα είναι το {F}4 και στη 2η γραμμή το {G}4.'],
   ['Στη θέση του {C}, ποιο δάχτυλο παίζει τη νότα που κρέμεται κάτω από την 1η γραμμή;',['Το 1','Το 2','Το 3'],1,'Κάτω από την 1η γραμμή κρέμεται το {D}4, που στη θέση του {C} το παίζει το 2.'],
   ['Η μελωδία πάει από τη 1η γραμμή στη 2η γραμμή. Τι συμβαίνει;',['Το επόμενο δάχτυλο παίζει','Ένα δάχτυλο μένει ανάμεσα χωρίς να παίξει','Το χέρι μετακινείται'],1,'Από γραμμή σε γραμμή η νότα πηδά πάνω από ένα διάστημα, από {E}4 σε {G}4. Το 3 παίζει, μετά το 5· το 4 μένει από πάνω χωρίς να παίξει.']],
  en:[['Where is {E}4 written in the treble clef?',['On line 1','In space 1','On line 2'],0,'{E}4 sits on line 1. Space 1 is {F}4 and line 2 is {G}4.'],
   ['In {C} position, which finger plays the note hanging just below line 1?',['1','2','3'],1,'Below line 1 hangs {D}4, which finger 2 plays in {C} position.'],
   ['The melody goes from line 1 to line 2. What happens?',['The next finger plays','One finger stays in between without playing','The hand moves'],1,'From line to line the note skips over a space, from {E}4 to {G}4. Finger 3 plays, then 5; finger 4 stays over its key without playing.']]},
 teacher:[
  {el:'<i>Frère Jacques</i>: παλαιότερη γνωστή πηγή ένα γαλλικό χειρόγραφο περ. 1780 (BnF), άγνωστος ή αμφισβητούμενος δημιουργός (έχει προταθεί ο Rameau, π. 1764): ελεύθερο σε κάθε περίπτωση. Μπαίνει μόνο το πρώτο μισό, που μένει στη θέση του {C}· το δεύτερο μισό χρειάζεται {A}4.',en:'<i>Frère Jacques</i>: oldest known source a French manuscript c. 1780 (BnF), composer unknown or disputed (Rameau, d. 1764, has been proposed): public domain either way. Only the first half is used, which stays in {C} position; the second half needs {A}4.'},
  {el:'Οι δύο ασκήσεις ανάγνωσης είναι δικές μας και δεν έχουν ονόματα κάτω από τις νότες. Η απάντηση στην ερώτηση του μαθήματος 3 («να κρύβονται τα ονόματα;») είναι εδώ: από το 14 και μετά τα ονόματα εμφανίζονται μόνο σε σχήματα.',en:'The two reading exercises are original and have no names under the notes. This answers the question from lesson 3 (“hide the names?”): from lesson 14 on, names appear only in figures.'},
  {el:'Ο όρος «ανάγνωση κατά θέση» (reading by position) είναι περιγραφικός και όχι επίσημος. Αν προτιμάς άλλη διατύπωση, άλλαξέ τη και στους όρους του μαθήματος.',en:'The term “reading by position” is descriptive rather than official. If you prefer another wording, change it in the lesson terms too.'}]},

15:{
 ex:['rh15','buns','longs','echo15'],
 goals:{el:['Να ξεχωρίζεις με μια ματιά το τέταρτο, το μισό και το ολόκληρο','Να κρατάς κάθε νότα ακριβώς όσους χτύπους πρέπει','Να μετράς φωναχτά ενώ παίζεις','Να καταλάβεις γιατί η διάρκεια είναι μέρος της μελωδίας'],
        en:['Tell quarter, half and whole notes apart at a glance','Hold every note for exactly the right number of beats','Count aloud while you play','Understand why duration is part of the melody']},
 lede:{el:'Η θέση στο πεντάγραμμο λέει <i>ποια</i> νότα θα παίξεις. Το σχήμα της νότας λέει <i>για πόσο</i>. Μια μελωδία χωρίς σωστές διάρκειες μοιάζει με πρόταση όπου όλες οι λέξεις προφέρονται βιαστικά: τα γράμματα είναι σωστά, το νόημα χάνεται.',
       en:'A note’s place on the staff tells you <i>which</i> note to play. Its shape tells you <i>for how long</i>. A melody without the right durations is like a sentence where every word is rushed: the letters are right, the meaning is lost.'},
 body:H=>[
  H.sec({el:'Τρία σχήματα, τρεις διάρκειες',en:'Three shapes, three lengths'}),
  H.p({el:'Ως τώρα έπαιζες κυρίως <b>τέταρτα</b>: γεμάτο μαύρο κεφάλι με μια ουρά, και διάρκεια <b>έναν χτύπο</b>. Σήμερα προστίθενται δύο ακόμη σχήματα.',
       en:'So far you have mostly played <b>quarter notes</b>: a filled black head with a stem, lasting <b>one beat</b>. Today two more shapes join them.'}),
  H.ul([{el:'<b>Μισό</b>: άδειο, λευκό κεφάλι με ουρά. Κρατάει <b>δύο χτύπους</b>, όσο δύο τέταρτα.',en:'<b>Half note</b>: a hollow, white head with a stem. It lasts <b>two beats</b>, as long as two quarter notes.'},
   {el:'<b>Ολόκληρο</b>: άδειο κεφάλι χωρίς ουρά, λίγο πιο πλατύ. Κρατάει <b>τέσσερις χτύπους</b>, ένα ολόκληρο μέτρο του 4/4.',en:'<b>Whole note</b>: a hollow head with no stem, a little wider. It lasts <b>four beats</b>, a whole bar of 4/4.'}]),
  H.notation(`M:4/4
   L:1/4
   K:C
   G4 |
   G2 G2 |
   G G G G |]`,{el:'Ένα ολόκληρο = δύο μισά = τέσσερα τέταρτα. Κάθε γραμμή γεμίζει ακριβώς ένα μέτρο.',en:'One whole note = two half notes = four quarter notes. Each line fills exactly one bar.'}),
  H.p({el:'Δες τη λογική: κάθε φορά που <b>αδειάζει</b> το κεφάλι ή <b>χάνεται</b> η ουρά, η νότα κρατάει διπλάσια. Τέταρτο → μισό → ολόκληρο: ένα, δύο, τέσσερα. Τα ονόματα το λένε μόνα τους: δύο μισά κάνουν ένα ολόκληρο, τέσσερα τέταρτα επίσης.',
       en:'See the logic: each time the head becomes <b>hollow</b> or the stem <b>disappears</b>, the note lasts twice as long. Quarter → half → whole: one, two, four. The names say it themselves: two halves make a whole, and so do four quarters.'}),
  H.note({el:'Πάνω ή κάτω η ουρά;',en:'Stem up or stem down?'},{el:'Η ουρά δεν αλλάζει τη διάρκεια, μόνο την εμφάνιση. Οι νότες κάτω από τη μεσαία γραμμή του πενταγράμμου έχουν την ουρά <b>προς τα πάνω, δεξιά</b> από το κεφάλι· οι νότες πάνω από αυτήν, <b>προς τα κάτω, αριστερά</b>. Έτσι η μουσική μένει μέσα στο πεντάγραμμο και διαβάζεται πιο εύκολα.',
       en:'The stem does not change the length, only the look. Notes below the middle line of the staff have their stem <b>up, on the right</b> of the head; notes above it, <b>down, on the left</b>. That keeps the music inside the staff and easier to read.'}),
  H.sec({el:'Μετράμε, και κρατάμε',en:'Count, and hold'}),
  H.p({el:'Το πιο συνηθισμένο λάθος των αρχαρίων δεν είναι η λάθος νότα. Είναι η νότα που αφήνεται πολύ νωρίς. Για να κρατήσεις ένα μισό, πάτα το πλήκτρο στο «1» και μέτρα «1-2» με το πλήκτρο κάτω. Για ένα ολόκληρο, «1-2-3-4». Το δάχτυλο σηκώνεται ακριβώς τη στιγμή που έρχεται ο επόμενος χτύπος.',
       en:'The most common beginner mistake is not the wrong note. It is the note let go too early. To hold a half note, press the key on “1” and count “1-2” with the key down. For a whole note, “1-2-3-4”. The finger lifts exactly when the next beat arrives.'}),
  H.p({el:'Γι’ αυτό μετράμε <b>φωναχτά</b>. Το κεφάλι μπορεί να ξεγελαστεί· η φωνή που μετρά δεν ξεγελιέται. Πρώτα χτύπα τον ρυθμό με το χέρι, μετά παίξε τον.',
       en:'That is why we count <b>aloud</b>. Your mind can be fooled; a voice that counts cannot. Tap the rhythm first, then play it.'}),
  H.ex('rhythm',{id:'rh15',title:{el:'Χτύπα τις διάρκειες',en:'Tap the lengths'},meter:[4,4],pattern:[1,1,2, 2,2, 4],bpm:72,text:{el:'Τρία μέτρα: τέταρτο-τέταρτο-μισό, δύο μισά, ένα ολόκληρο. Πάτα ΤΑΠ μόνο εκεί που αρχίζει κάθε νότα· στα μισά και στο ολόκληρο περίμενε μετρώντας.',en:'Three bars: quarter-quarter-half, two halves, one whole. Press TAP only where each note begins; on the halves and the whole, wait and count.'}}),
  H.ex('piece',{id:'buns',title:'Hot Cross Buns',sub:{el:'αγγλικό παραδοσιακό, 18ος αι. · διασκευή για αρχάριους',en:'English traditional, 18th c. · arranged for beginners'},
   abc:`X:1
   M:4/4
   L:1/4
   Q:1/4=84
   K:C
   !3!E !2!D !1!C2 | E D C2 | C C D D | E D C2 |]`,
   text:{el:'Τρεις νότες μόνο, {E}-{D}-{C}, με δάχτυλα 3-2-1. Κράτα κάθε μισό για δύο χτύπους πριν πας στο επόμενο μέτρο.',en:'Only three notes, {E}-{D}-{C}, with fingers 3-2-1. Hold each half note for two beats before moving to the next bar.'}}),
  H.note({el:'Από τους δρόμους του Λονδίνου',en:'From the streets of London'},{el:'Το <i>Hot Cross Buns</i> ήταν κάποτε φωνή πλανόδιων πωλητών στο Λονδίνο, που διαλαλούσαν τα γλυκά ψωμάκια του Πάσχα. Αναφέρεται ήδη σε ένα αλμανάκ του 1733. Αργότερα έγινε παιδικό τραγούδι, και σήμερα είναι από τα πρώτα κομμάτια που μαθαίνουν τα παιδιά σε πολλά όργανα.',
       en:'<i>Hot Cross Buns</i> was once a street cry in London, sung by sellers of the sweet Easter buns. It is mentioned in an almanac as early as 1733. It later became a nursery song, and today it is one of the first pieces children learn on many instruments.'}),
  H.sec({el:'Μακριές νότες, μεγάλη μουσική',en:'Long notes, big music'}),
  H.p({el:'Οι μακριές νότες δεν είναι «κενά» στη μελωδία. Είναι οι στιγμές όπου η μουσική ανασαίνει και ο ήχος του πιάνου αιωρείται. Άκου τον ήχο ενώ σβήνει: αυτό είναι μέρος του κομματιού όσο και οι γρήγορες νότες.',
       en:'Long notes are not “gaps” in the melody. They are the moments when the music breathes and the piano’s sound hangs in the air. Listen to the sound as it fades: that is as much part of the piece as the quick notes.'}),
  H.ex('piece',{id:'longs',title:{el:'Μακριά και κοντά',en:'Long and short'},sub:{el:'μελωδία για αρχάριους',en:'a melody for beginners'},
   abc:`X:1
   M:4/4
   L:1/4
   Q:1/4=80
   K:C
   !1!C2 !3!E2 | !5!G4 | !4!F2 !2!D2 | !3!E4 |
   D E F D | E2 C2 | D2 G2 | C4 |]`,
   text:{el:'Τέταρτα, μισά και ολόκληρα μαζί. Μέτρα φωναχτά «1-2-3-4» σε όλο το κομμάτι, και πρόσεξε να μη σηκώνεις νωρίς τα ολόκληρα.',en:'Quarters, halves and wholes together. Count “1-2-3-4” aloud through the whole piece, and do not lift the whole notes early.'}}),
  H.ex('compare',{id:'echo15',title:{el:'Άκου και παίξε ίδια',en:'Listen and play it back'},phrases:['L:1/4\nK:C\nC C E2|G4|','L:1/4\nK:C\nE2 D2|C C C2|','L:1/4\nK:C\nG2 F E|D4|'],show:true,rhythm:true,tempo:80,text:{el:'Άκου μια μικρή φράση και παίξε τη με τις ίδιες διάρκειες. Το πρόγραμμα ελέγχει και τις νότες και τον ρυθμό.',en:'Listen to a short phrase and play it back with the same lengths. The app checks both the notes and the rhythm.'}})],
 culture:{el:'Τα ονόματα των αξιών έχουν μια αστεία ιστορία. Στα βρετανικά αγγλικά το ολόκληρο λέγεται <i>semibreve</i>, από το λατινικό <i>semibrevis</i>, «μισό του σύντομου», και το μισό λέγεται <i>minim</i>, από το λατινικό <i>minimus</i>, «ελάχιστο». Τον Μεσαίωνα αυτές ήταν από τις πιο σύντομες νότες· στη μουσική όμως οι νότες «μάκρυναν» με τους αιώνες, και σήμερα το «ελάχιστο» κρατάει δύο ολόκληρους χτύπους. Το σχήμα του ολόκληρου εμφανίζεται στο τέλος του 13ου αιώνα. Τα απλούστερα αμερικανικά ονόματα, <i>whole</i>, <i>half</i>, <i>quarter</i>, είναι μεταφράσεις των γερμανικών, όπως <i>ganze Note</i>, «ολόκληρη νότα», και τα ίδια λογικά ονόματα χρησιμοποιούμε και στα ελληνικά.',
          en:'The names of note values have a funny story. In British English the whole note is the <i>semibreve</i>, from Latin <i>semibrevis</i>, “half of a short one”, and the half note is the <i>minim</i>, from Latin <i>minimus</i>, “very small”. In the Middle Ages these were among the shorter notes; over the centuries notes “grew longer”, and today the “very small” one lasts two full beats. The whole-note shape first appears in the late 13th century. The simpler American names, <i>whole</i>, <i>half</i>, <i>quarter</i>, are translations of the German ones, such as <i>ganze Note</i>, “whole note”.'},
 terms:{l15_half:{match:{el:['μισό','μισά'],en:['half note','half notes']},def:{el:'Άδειο κεφάλι με ουρά· κρατάει δύο χτύπους στα 4/4, 3/4 και 2/4.',en:'A hollow head with a stem; it lasts two beats in 4/4, 3/4 and 2/4.'}},
   l15_whole:{match:{el:['ολόκληρο','ολόκληρα'],en:['whole note','whole notes']},def:{el:'Άδειο κεφάλι χωρίς ουρά· κρατάει τέσσερις χτύπους, ένα ολόκληρο μέτρο του 4/4.',en:'A hollow head with no stem; it lasts four beats, a whole bar of 4/4.'}}},
 takeaways:{el:['Τέταρτο: γεμάτο κεφάλι με ουρά, ένας χτύπος.','Μισό: άδειο κεφάλι με ουρά, δύο χτύποι.','Ολόκληρο: άδειο κεφάλι χωρίς ουρά, τέσσερις χτύποι.','Κράτα το πλήκτρο κάτω όσο μετράς· σήκωσέ το όταν έρθει ο επόμενος χτύπος.'],
            en:['Quarter note: filled head with a stem, one beat.','Half note: hollow head with a stem, two beats.','Whole note: hollow head, no stem, four beats.','Keep the key down while you count; lift it when the next beat arrives.']},
 secrets:{el:['<b>Μέτρα με λέξεις.</b> Για το τέταρτο πες «τα», για το μισό «μι-σό», για το ολόκληρο «ο-λό-κλη-ρο»: μία, δύο, τέσσερις συλλαβές. Οι συλλαβές κρατούν τον χρόνο για σένα.','<b>Άκου το τέλος της νότας.</b> Οι καλοί πιανίστες ακούν πότε τελειώνει η νότα όσο προσεκτικά ακούν πότε αρχίζει. Το τέλος είναι κι αυτό ρυθμός.','<b>Μη «πατάς» τις μακριές νότες.</b> Ένα μισό δεν παίζεται πιο δυνατά επειδή είναι μεγαλύτερο. Πάτα το όπως ένα τέταρτο και άφησε τον χρόνο να κάνει τη δουλειά.'],
          en:['<b>Count with words.</b> For a quarter note say “ta”, for a half note “half-note”, for a whole note “whole-note-hold-it”: one, two, four syllables. The syllables keep time for you.','<b>Listen to the end of the note.</b> Good pianists listen to when a note ends as carefully as to when it starts. The ending is rhythm too.','<b>Don’t lean on long notes.</b> A half note is not played louder because it is longer. Press it like a quarter and let time do the work.']},
 practice:{el:['Γράψε σε χαρτί ένα μέτρο με ένα ολόκληρο, ένα με δύο μισά και ένα με τέσσερα τέταρτα, και χτύπησέ τα με το χέρι μετρώντας φωναχτά.','Παίξε το <i>Hot Cross Buns</i> τρεις φορές: πρώτα μετρώντας, μετά τραγουδώντας τα ονόματα, μετά σιωπηλά.','Παίξε το «Μακριά και κοντά» με μετρονόμο στα 60. Κάθε ολόκληρο να ακουστεί μέχρι το «4».','Βρες σε μια παρτιτούρα που έχεις τρία μισά και ένα ολόκληρο. Πόσους χτύπους κρατούν όλα μαζί;'],
           en:['On paper, write one bar with a whole note, one with two half notes and one with four quarter notes, and tap them while counting aloud.','Play <i>Hot Cross Buns</i> three times: first counting, then singing the names, then silently.','Play “Long and short” with a metronome at 60. Let every whole note sound until “4”.','Find three half notes and one whole note in any score you have. How many beats do they last together?']},
 quiz:{el:[['Ποια νότα έχει άδειο κεφάλι και ουρά;',['Το τέταρτο','Το μισό','Το ολόκληρο'],1,'Άδειο κεφάλι με ουρά είναι το μισό (δύο χτύποι). Το ολόκληρο είναι άδειο χωρίς ουρά· το τέταρτο είναι γεμάτο.'],
   ['Πόσα τέταρτα χωρούν σε ένα ολόκληρο;',['Δύο','Τρία','Τέσσερα'],2,'Ένα ολόκληρο κρατάει τέσσερις χτύπους, όσο τέσσερα τέταρτα ή δύο μισά.'],
   ['Παίζεις ένα μισό στο «1». Πότε σηκώνεις το δάχτυλο;',['Στο «2»','Στο «3», όταν έρχεται η επόμενη νότα','Αμέσως μόλις ακουστεί'],1,'Το μισό κρατάει τους χτύπους 1 και 2. Το δάχτυλο σηκώνεται τη στιγμή που αρχίζει ο 3ος χτύπος.']],
  en:[['Which note has a hollow head and a stem?',['Quarter note','Half note','Whole note'],1,'A hollow head with a stem is a half note (two beats). A whole note is hollow with no stem; a quarter note is filled.'],
   ['How many quarter notes fit in one whole note?',['Two','Three','Four'],2,'A whole note lasts four beats, as long as four quarter notes or two half notes.'],
   ['You play a half note on “1”. When do you lift your finger?',['On “2”','On “3”, when the next note comes','As soon as it sounds'],1,'A half note holds beats 1 and 2. The finger lifts the moment beat 3 begins.']]},
 teacher:[
  {el:'<i>Hot Cross Buns</i>: αγγλική φωνή πλανόδιων, αναφορά στο <i>Poor Robin’s Almanack</i> του 1733, ελεύθερο. Στο 3ο μέτρο το πρωτότυπο έχει όγδοα («one a penny, two a penny»)· εδώ απλοποιήθηκε σε τέταρτα, γιατί τα όγδοα έρχονται στο μάθημα 21.',en:'<i>Hot Cross Buns</i>: English street cry, mentioned in <i>Poor Robin’s Almanack</i> for 1733, public domain. In bar 3 the original has eighth notes (“one a penny, two a penny”); simplified to quarters here because eighths come in lesson 21.'},
  {el:'Η άσκηση ρυθμού ελέγχει μόνο πότε αρχίζει κάθε νότα, όχι πόσο κρατιέται. Το κράτημα το ελέγχει το αυτί: γι’ αυτό το κείμενο επιμένει στο μέτρημα φωναχτά.',en:'The rhythm exercise only checks when each note starts, not how long it is held. Holding is checked by ear, which is why the text insists on counting aloud.'},
  {el:'Στα «μυστικά» οι συλλαβές για το μέτρημα είναι προτάσεις, όχι καθιερωμένο σύστημα. Αν διδάσκεις άλλο (π.χ. ta / ta-a / ta-a-a-a του Kodály), άλλαξέ το.',en:'The counting syllables in “secrets” are suggestions, not an established system. If you teach another one (e.g. Kodály ta / ta-a / ta-a-a-a), change it.'}]},

16:{
 ex:['m3','m2','m4','waltz','march'],
 goals:{el:['Να διαβάζεις τον ρυθμικό δείκτη στην αρχή του κομματιού','Να ξέρεις τι είναι μέτρο και διαστολή','Να νιώθεις τον δυνατό πρώτο χτύπο στα 4/4, 3/4 και 2/4','Να ακούς τη διαφορά ανάμεσα σε βάλς και εμβατήριο'],
        en:['Read the time signature at the start of a piece','Know what a bar and a bar line are','Feel the strong first beat in 4/4, 3/4 and 2/4','Hear the difference between a waltz and a march']},
 lede:{el:'Ο χτύπος της μουσικής δεν είναι μια ατελείωτη σειρά από ίδια κλικ. Οι χτύποι μαζεύονται σε ομάδες, και ο πρώτος κάθε ομάδας είναι πάντα λίγο πιο βαρύς, όπως το πρώτο βήμα ενός χορού. Αυτές οι ομάδες λέγονται μέτρα.',
       en:'The beat of music is not an endless row of identical clicks. Beats gather in groups, and the first of each group is always a little heavier, like the first step of a dance. These groups are called bars.'},
 body:H=>[
  H.sec({el:'Μέτρα και διαστολές',en:'Bars and bar lines'}),
  H.p({el:'Η παρτιτούρα χωρίζεται με κάθετες γραμμές, τις <b>διαστολές</b>. Το κομμάτι ανάμεσα σε δύο διαστολές είναι ένα <b>μέτρο</b>. Στο τέλος του κομματιού υπάρχει μια <b>διπλή διαστολή</b>, μια λεπτή και μια χοντρή γραμμή: «τέλος».',
       en:'The score is divided by vertical lines, the <b>bar lines</b>. The stretch between two bar lines is a <b>bar</b> (in American English also a <i>measure</i>). At the end of a piece there is a <b>final bar line</b>, one thin and one thick line: “the end”.'}),
  H.p({el:'Στην αρχή του κομματιού, δίπλα στο κλειδί, υπάρχουν δύο αριθμοί, ο ένας πάνω από τον άλλο: ο <b>ρυθμικός δείκτης</b>. Ο <b>πάνω αριθμός</b> λέει <b>πόσους χτύπους</b> έχει κάθε μέτρο. Ο <b>κάτω αριθμός</b> λέει <b>ποια νότα</b> παίρνει έναν χτύπο· το 4 σημαίνει το τέταρτο.',
       en:'At the start of the piece, next to the clef, there are two numbers, one above the other: the <b>time signature</b>. The <b>top number</b> tells you <b>how many beats</b> are in each bar. The <b>bottom number</b> tells you <b>which note</b> gets one beat; 4 means the quarter note.'}),
  H.ul([{el:'<b>4/4</b>: τέσσερα τέταρτα σε κάθε μέτρο. Το πιο συνηθισμένο μέτρο: ποπ, ύμνοι, πολλά κλασικά θέματα.',en:'<b>4/4</b>: four quarter notes in every bar. The most common time: pop songs, hymns, many classical themes.'},
   {el:'<b>3/4</b>: τρία τέταρτα. Το μέτρο του βαλς και του μενουέτου.',en:'<b>3/4</b>: three quarter notes. The time of the waltz and the minuet.'},
   {el:'<b>2/4</b>: δύο τέταρτα. Το μέτρο του εμβατηρίου και της πόλκας: αριστερό, δεξί.',en:'<b>2/4</b>: two quarter notes. The time of the march and the polka: left, right.'}]),
  H.notation(`M:3/4
   L:1/4
   K:C
   C E G | G2 E | F D F | E2 C |]`,{el:'Τέσσερα μέτρα σε 3/4: κάθε μέτρο έχει ακριβώς τρεις χτύπους, όποιες κι αν είναι οι νότες.',en:'Four bars in 3/4: every bar holds exactly three beats, whatever the notes.'}),
  H.sec({el:'Ο δυνατός χτύπος',en:'The strong beat'}),
  H.p({el:'Ο <b>πρώτος χτύπος</b> κάθε μέτρου είναι ο πιο βαρύς. Δεν τον παίζουμε απαραίτητα πιο δυνατά· τον <b>νιώθουμε</b> σαν το σημείο όπου «πατάει» η μουσική. Οι υπόλοιποι χτύποι είναι πιο ελαφριοί.',
       en:'The <b>first beat</b> of every bar is the heaviest. We do not necessarily play it louder; we <b>feel</b> it as the place where the music “lands”. The other beats are lighter.'}),
  H.ul([{el:'<b>4/4</b>: <b>ΔΥΝΑΤΟΣ</b> – αδύναμος – μέτριος – αδύναμος. Ο 3ος χτύπος είναι ένα δεύτερο, μικρότερο στήριγμα.',en:'<b>4/4</b>: <b>STRONG</b> – weak – medium – weak. Beat 3 is a second, smaller landing.'},
   {el:'<b>3/4</b>: <b>ΔΥΝΑΤΟΣ</b> – αδύναμος – αδύναμος. Ένα-δύο-τρία, ένα-δύο-τρία: κάθε μέτρο γυρίζει σαν ζευγάρι που χορεύει.',en:'<b>3/4</b>: <b>STRONG</b> – weak – weak. One-two-three, one-two-three: every bar turns like a couple dancing.'},
   {el:'<b>2/4</b>: <b>ΔΥΝΑΤΟΣ</b> – αδύναμος. Ένα βήμα, και το άλλο.',en:'<b>2/4</b>: <b>STRONG</b> – weak. One step, then the other.'}]),
  H.ex('rhythm',{id:'m3',title:{el:'Μέτρησε στα 3/4',en:'Count in 3/4'},meter:[3,4],pattern:'beats',bars:4,bpm:96,text:{el:'Πάτα ΤΑΠ σε κάθε χτύπο. Άκου πώς το κλικ στο «1» είναι πιο δυνατό· νιώσε το βάρος του μέτρου.',en:'Press TAP on every beat. Hear how the click on “1” is louder; feel the weight of the bar.'}}),
  H.ex('rhythm',{id:'m2',title:{el:'Μέτρησε στα 2/4',en:'Count in 2/4'},meter:[2,4],pattern:'beats',bars:6,bpm:100,text:{el:'Ένα-δύο, ένα-δύο: σαν βάδισμα. Ο πρώτος χτύπος είναι το βήμα που πατά.',en:'One-two, one-two: like walking. The first beat is the foot that lands.'}}),
  H.ex('rhythm',{id:'m4',title:{el:'Μέτρησε στα 4/4, με μισά',en:'Count in 4/4, with halves'},meter:[4,4],pattern:[2,1,1, 2,2, 4],bpm:80,text:{el:'Ταπ μόνο εκεί που αρχίζει νότα. Μέτρα όμως κάθε χτύπο μέσα σου, και κυρίως τον πρώτο.',en:'Tap only where a note starts. But count every beat inside, especially the first.'}}),
  H.sec({el:'Βαλς και εμβατήριο',en:'Waltz and march'}),
  H.p({el:'Το ίδιο πιάνο, οι ίδιες πέντε νότες, άλλο μέτρο: και αλλάζει όλος ο χαρακτήρας. Το 3/4 κάνει τη μουσική να γυρίζει· το 2/4 την κάνει να περπατά. Παίξε τα δύο κομματάκια και άκου.',
       en:'The same piano, the same five notes, a different time signature: and the whole character changes. 3/4 makes music turn; 2/4 makes it walk. Play the two little pieces and listen.'}),
  H.ex('piece',{id:'waltz',title:{el:'Μικρό βαλς',en:'Little waltz'},sub:{el:'μελωδία για αρχάριους · 3/4',en:'a melody for beginners · 3/4'},
   abc:`X:1
   M:3/4
   L:1/4
   Q:1/4=104
   K:C
   !1!C !3!E !5!G | G2 E | !4!F !2!D F | !3!E2 C |
   D F E | D2 G | E D D | C3 |]`,
   text:{el:'Κάθε μέτρο αρχίζει με βάρος και συνεχίζει ελαφριά: ΕΝΑ-δύο-τρία. Η τελευταία νότα κρατάει όλο το μέτρο, τρεις χτύπους· γιατί έχει τελεία, θα το δεις στο μάθημα 22.',en:'Every bar starts heavy and goes on lightly: ONE-two-three. The last note lasts the whole bar, three beats; why it has a dot, you will see in lesson 22.'}}),
  H.ex('piece',{id:'march',title:{el:'Μικρό εμβατήριο',en:'Little march'},sub:{el:'μελωδία για αρχάριους · 2/4',en:'a melody for beginners · 2/4'},
   abc:`X:1
   M:2/4
   L:1/4
   Q:1/4=108
   K:C
   !1!C !3!E | !5!G G | E C | !2!D2 |
   E G | !4!F D | E D | C2 |]`,
   text:{el:'Ένα-δύο, ένα-δύο. Φαντάσου ότι περπατάς: κάθε μέτρο είναι δύο βήματα.',en:'One-two, one-two. Imagine you are walking: every bar is two steps.'}})],
 culture:{el:'Οι διαστολές είναι νεότερες απ’ όσο νομίζεις. Οι πρώτες εμφανίστηκαν τον 15ο και 16ο αιώνα σε μουσική για πλήκτρα και για βιουέλα, το ισπανικό όργανο με χορδές της εποχής. Τότε όμως δεν μετρούσαν χτύπους: απλώς χώριζαν ενότητες, ή σε μερικές περιπτώσεις σημάδευαν κάθε χτύπο. Στη μουσική για πολλές φωνές μπήκαν στα τέλη του 16ου αιώνα, και μόνο στα μέσα του 17ου έγιναν όλα τα μέτρα ίσα, με τις διαστολές δεμένες στον ρυθμικό δείκτη, όπως τις διαβάζουμε σήμερα. Οι μουσικοί της Αναγέννησης έπαιζαν και τραγουδούσαν μαζί χωρίς αυτά τα «κάγκελα», με το μέτρημα στο μυαλό και στο χέρι του διευθυντή.',
          en:'Bar lines are younger than you might think. The first ones appeared in the 15th and 16th centuries in music for keyboard and for the vihuela, a Spanish string instrument of the time. But back then they did not count beats: they only marked off sections, or in some cases every beat. They entered ensemble music in the late 16th century, and only in the mid-17th century did every bar become the same length, with bar lines tied to the time signature, as we read them today. Renaissance musicians played and sang together without these “fences”, keeping count in their heads and in the hand of whoever led them.'},
 terms:{l16_ts:{match:{el:['ρυθμικός δείκτης','ρυθμικό δείκτη'],en:['time signature']},def:{el:'Οι δύο αριθμοί στην αρχή του κομματιού: ο πάνω λέει πόσοι χτύποι έχει κάθε μέτρο, ο κάτω ποια νότα παίρνει έναν χτύπο.',en:'The two numbers at the start of a piece: the top one says how many beats are in a bar, the bottom one which note gets one beat.'}},
   l16_barline:{match:{el:['διαστολές','διαστολή'],en:['bar lines','bar line']},def:{el:'Η κάθετη γραμμή που χωρίζει τα μέτρα.',en:'The vertical line that separates bars.'}}},
 takeaways:{el:['Οι διαστολές χωρίζουν τη μουσική σε μέτρα.','Ο πάνω αριθμός του ρυθμικού δείκτη: πόσοι χτύποι· ο κάτω: ποια νότα είναι ο χτύπος (4 = τέταρτο).','4/4: δυνατός-αδύναμος-μέτριος-αδύναμος· 3/4: δυνατός-αδύναμος-αδύναμος· 2/4: δυνατός-αδύναμος.','Το σύμβολο που μοιάζει με C σημαίνει 4/4· με κάθετη γραμμή σημαίνει 2/2.'],
            en:['Bar lines divide music into bars.','Top number of the time signature: how many beats; bottom: which note is the beat (4 = quarter note).','4/4: strong-weak-medium-weak; 3/4: strong-weak-weak; 2/4: strong-weak.','The C-like sign means 4/4; with a vertical line it means 2/2.']},
 secrets:{el:['<b>Βρες το «1» πρώτα.</b> Όταν χάνεσαι στον ρυθμό, μην προσπαθήσεις να διορθώσεις κάθε νότα. Περίμενε την αρχή του επόμενου μέτρου και μπες πάλι εκεί. Οι μουσικοί σε μια ορχήστρα κάνουν ακριβώς αυτό.','<b>Χόρεψέ το.</b> Περπάτα στο δωμάτιο στα 2/4 και κάνε ένα αργό στριφογύρισμα στα 3/4. Το σώμα καταλαβαίνει το μέτρο πριν από το μυαλό.','<b>Κοίτα τον δείκτη πριν από τις νότες.</b> Ένα κομμάτι σε 3/4 που το παίζεις σαν 4/4 θα ακούγεται «κουτσό». Ο ρυθμικός δείκτης είναι το πρώτο πράγμα που διαβάζεις.'],
          en:['<b>Find “1” first.</b> When you lose the rhythm, do not try to fix every note. Wait for the start of the next bar and come back in there. Orchestral players do exactly that.','<b>Dance it.</b> Walk around the room in 2/4 and do a slow turn in 3/4. The body understands metre before the mind does.','<b>Look at the time signature before the notes.</b> A piece in 3/4 played as if in 4/4 sounds “limping”. The time signature is the first thing you read.']},
 practice:{el:['Μέτρα φωναχτά τρία μέτρα 4/4, τρία 3/4 και τρία 2/4, χτυπώντας τα γόνατα στο «1» και τα χέρια στους άλλους χτύπους.','Παίξε το «Μικρό βαλς» και το «Μικρό εμβατήριο» το ένα μετά το άλλο. Περίγραψε με μία λέξη τον χαρακτήρα του καθενός.','Άκου ένα βαλς (π.χ. του Γιόχαν Στράους του νεότερου) και ένα εμβατήριο, και μέτρησε «1-2-3» ή «1-2» μαζί τους.','Πάρε το «Hot Cross Buns» από το μάθημα 15 και δες: σε ποιο μέτρο είναι γραμμένο; Πόσα μέτρα έχει;'],
           en:['Count aloud three bars of 4/4, three of 3/4 and three of 2/4, slapping your knees on “1” and clapping on the other beats.','Play “Little waltz” and “Little march” one after the other. Describe the character of each in one word.','Listen to a waltz (for example by Johann Strauss II) and a march, and count “1-2-3” or “1-2” along.','Take “Hot Cross Buns” from lesson 15 and check: what time signature is it in? How many bars does it have?']},
 quiz:{el:[['Τι λέει ο πάνω αριθμός στο 3/4;',['Ότι κάθε μέτρο έχει τρεις χτύπους','Ότι το κομμάτι έχει τρία μέτρα','Ότι παίζουμε με τρία δάχτυλα'],0,'Ο πάνω αριθμός μετρά τους χτύπους κάθε μέτρου· ο κάτω (4) λέει ότι κάθε χτύπος είναι ένα τέταρτο.'],
   ['Ποιος χτύπος είναι ο πιο βαρύς σε κάθε μέτρο;',['Ο τελευταίος','Ο πρώτος','Ο δεύτερος'],1,'Ο πρώτος χτύπος είναι το σημείο όπου «πατάει» η μουσική, σε όλα τα μέτρα.'],
   ['Πόσα μισά χωρούν σε ένα μέτρο 2/4;',['Ένα','Δύο','Τέσσερα'],0,'Στο 2/4 κάθε μέτρο έχει δύο χτύπους-τέταρτα, και ένα μισό κρατάει δύο χτύπους: γεμίζει μόνο του όλο το μέτρο.']],
  en:[['What does the top number in 3/4 tell you?',['Each bar has three beats','The piece has three bars','You play with three fingers'],0,'The top number counts the beats in each bar; the bottom one (4) says each beat is a quarter note.'],
   ['Which beat is the heaviest in every bar?',['The last','The first','The second'],1,'The first beat is where the music “lands”, in every time signature.'],
   ['How many half notes fit in a bar of 2/4?',['One','Two','Four'],0,'In 2/4 every bar has two quarter-note beats, and a half note lasts two beats: it fills the whole bar by itself.']]},
 teacher:[
  {el:'Το «Μικρό βαλς» τελειώνει με παρεστιγμένο μισό (3 χτύποι), που εξηγείται επίσημα στο μάθημα 22· το κείμενο της άσκησης το λέει. Αν προτιμάς, άλλαξε το τέλος σε «C2 z» αφού έρθουν οι παύσεις (μάθημα 17).',en:'“Little waltz” ends on a dotted half (3 beats), formally taught in lesson 22; the exercise text says so. If you prefer, change the ending to “C2 z” once rests are taught (lesson 17).'},
  {el:'Η ιεραρχία στα 4/4 (δυνατός-αδύναμος-μέτριος-αδύναμος) είναι η σχολική περιγραφή· στην πράξη εξαρτάται από τη μουσική. Δεν μπήκε ο όρος «ανάκρουση»· έρχεται στο μάθημα 35.',en:'The 4/4 hierarchy (strong-weak-medium-weak) is the textbook description; in practice it depends on the music. The upbeat (anacrusis) is not introduced here; it comes in lesson 35.'},
  {el:'Η ιστορία του συμβόλου C ειπώθηκε ήδη στο μάθημα 3, γι’ αυτό εδώ υπάρχει μόνο στα «Να θυμάσαι». Η «Μουσική παιδεία» μιλά για την ιστορία των διαστολών (πηγή: Wikipedia, Bar (music)).',en:'The story of the C sign is already told in lesson 3, so here it appears only in the takeaways. The culture sidebar covers the history of bar lines (source: Wikipedia, Bar (music)).'}]},

17:{
 ex:['rh17','echo17','qa'],
 goals:{el:['Να αναγνωρίζεις την παύση του τετάρτου, του μισού και του ολόκληρου','Να μετράς τη σιωπή με την ίδια ακρίβεια που μετράς τις νότες','Να σηκώνεις το χέρι από το πλήκτρο ακριβώς στον χτύπο της παύσης','Να ακούς πώς οι παύσεις δίνουν σχήμα στη φράση'],
        en:['Recognise quarter, half and whole rests','Count silence as precisely as notes','Lift your hand from the key exactly on the beat of a rest','Hear how rests give shape to a phrase']},
 lede:{el:'Η μουσική δεν είναι μόνο ήχος. Είναι ήχος και σιωπή, πλεγμένα μαζί όπως οι λέξεις και τα κενά ανάμεσά τους. Χωρίς κενά δεν θα μπορούσες να διαβάσεις αυτή την πρόταση· χωρίς παύσεις, η μουσική δεν θα είχε ανάσα.',
       en:'Music is not only sound. It is sound and silence woven together, like words and the spaces between them. Without spaces you could not read this sentence; without rests, music would have no breath.'},
 body:H=>[
  H.sec({el:'Η σιωπή έχει διάρκεια',en:'Silence has a length'}),
  H.p({el:'Μια <b>παύση</b> είναι ένα σύμβολο που λέει: «εδώ δεν παίζεις, αλλά ο χρόνος συνεχίζει». Κάθε αξία νότας έχει τη δική της παύση με την ίδια ακριβώς διάρκεια.',
       en:'A <b>rest</b> is a sign that says: “do not play here, but time goes on”. Every note value has its own rest with exactly the same length.'}),
  H.ul([{el:'<b>Παύση τετάρτου</b>: ένα ζιγκ-ζαγκ σαν μικρός κεραυνός. Έναν χτύπο σιωπή.',en:'<b>Quarter rest</b>: a zigzag like a little bolt of lightning. One beat of silence.'},
   {el:'<b>Παύση μισού</b>: ένα μικρό μαύρο ορθογώνιο που <b>κάθεται πάνω</b> στη μεσαία γραμμή, σαν καπέλο. Δύο χτύποι.',en:'<b>Half rest</b>: a small black block that <b>sits on</b> the middle line, like a hat. Two beats.'},
   {el:'<b>Παύση ολόκληρου</b>: το ίδιο ορθογώνιο, αλλά <b>κρέμεται κάτω</b> από την 4η γραμμή. Τέσσερις χτύποι, ή ένα ολόκληρο σιωπηλό μέτρο σε οποιοδήποτε μέτρο.',en:'<b>Whole rest</b>: the same block, but it <b>hangs below</b> line 4. Four beats, or a whole silent bar in any time signature.'}]),
  H.notation(`M:4/4
   L:1/4
   K:C
   G z G z | G2 z2 | z2 G2 | z4 |]`,{el:'Παύσεις τετάρτου, μισού και ολόκληρου ανάμεσα σε νότες. Μέτρα: 1-2-3-4 σε κάθε μέτρο, είτε ακούγεται νότα είτε όχι.',en:'Quarter, half and whole rests among notes. Count 1-2-3-4 in every bar, whether a note sounds or not.'}),
  H.note({el:'Το καπέλο και η τρύπα',en:'The hat and the hole'},{el:'Πώς θυμάσαι ποια είναι ποια; Η παύση του μισού κάθεται πάνω στη γραμμή σαν <b>καπέλο</b>. Η παύση του ολόκληρου κρέμεται από τη γραμμή σαν <b>τρύπα</b> στο ταβάνι. Το ολόκληρο είναι πιο «βαρύ», γι’ αυτό κρέμεται.',
       en:'How do you remember which is which? The half rest sits on the line like a <b>hat</b>. The whole rest hangs from the line like a <b>hole</b> in the ceiling. The whole rest is “heavier”, so it hangs.'}),
  H.sec({el:'Πώς παίζεται μια παύση',en:'How to play a rest'}),
  H.p({el:'Μια παύση <b>παίζεται</b>, δεν «περνιέται». Τη στιγμή που αρχίζει, το δάχτυλο σηκώνεται και ο ήχος σταματά. Το χέρι μένει ήσυχο, λίγο πάνω από τα πλήκτρα, έτοιμο για την επόμενη νότα. Και ο χτύπος συνεχίζει να μετρά μέσα σου, σαν ρολόι που δεν σταματά ποτέ.',
       en:'A rest is <b>played</b>, not “skipped”. The moment it begins, the finger lifts and the sound stops. The hand stays calm, just above the keys, ready for the next note. And the beat keeps counting inside you, like a clock that never stops.'}),
  H.p({el:'Δύο λάθη είναι πολύ συνηθισμένα. Το πρώτο: να κρατάς την προηγούμενη νότα μέσα στην παύση, οπότε η σιωπή χάνεται. Το δεύτερο: να μπαίνεις στην επόμενη νότα πολύ νωρίς, επειδή η σιωπή σε αγχώνει. Η λύση και στα δύο είναι η ίδια: <b>μέτρα φωναχτά και στις παύσεις</b>.',
       en:'Two mistakes are very common. The first: holding the previous note into the rest, so the silence is lost. The second: coming in too early on the next note, because silence makes you nervous. The cure for both is the same: <b>count aloud through the rests too</b>.'}),
  H.ex('rhythm',{id:'rh17',title:{el:'Χτύπα τις νότες, μέτρα τις παύσεις',en:'Tap the notes, count the rests'},meter:[4,4],pattern:[1,2,1, 2,2],bpm:76,text:{el:'Δύο μέτρα: «νότα, νότα, <i>παύση</i>, νότα» και «μισό, <i>παύση μισού</i>». Οι κύκλοι δείχνουν μόνο τις νότες. Στις παύσεις μην πατάς τίποτα· απλώς μέτρα.',en:'Two bars: “note, note, <i>rest</i>, note” and “half note, <i>half rest</i>”. The circles show only the notes. On the rests press nothing; just count.'}}),
  H.ex('compare',{id:'echo17',title:{el:'Άκου τη σιωπή',en:'Hear the silence'},phrases:['L:1/4\nK:C\nC E G z|C2 z2|','L:1/4\nK:C\nE z E z|D D C2|','L:1/4\nK:C\nG2 z F|E2 z2|'],show:true,rhythm:true,tempo:80,text:{el:'Άκου τη φράση και παίξε τη, κρατώντας τις παύσεις ακριβώς. Αν μπεις νωρίς, το πρόγραμμα θα το καταλάβει.',en:'Listen to the phrase and play it back, keeping the rests exact. If you come in early, the app will notice.'}}),
  H.sec({el:'Ερώτηση και απάντηση',en:'Question and answer'}),
  H.p({el:'Οι παύσεις χωρίζουν τη μουσική σε <b>φράσεις</b>, όπως τα κόμματα και οι τελείες χωρίζουν τον λόγο. Στο κομμάτι που ακολουθεί, κάθε μικρή φράση τελειώνει με μια παύση, σαν να ρωτά κάτι και να περιμένει απάντηση.',
       en:'Rests divide music into <b>phrases</b>, the way commas and full stops divide speech. In the next piece, each short phrase ends with a rest, as if asking a question and waiting for the answer.'}),
  H.ex('piece',{id:'qa',title:{el:'Ερώτηση και απάντηση',en:'Question and answer'},sub:{el:'μελωδία για αρχάριους, με παύσεις',en:'a melody for beginners, with rests'},
   abc:`X:1
   M:4/4
   L:1/4
   Q:1/4=84
   K:C
   !1!C !2!D !3!E z | E D C z | !3!E !4!F !5!G z | G F E z |
   !2!D z D z | !3!E z E z | D E D C | C2 z2 |]`,
   text:{el:'Σήκωσε το δάχτυλο στο «4» κάθε μέτρου, εκεί που είναι η παύση, και κράτα το χέρι πάνω από τα πλήκτρα. Η σιωπή είναι η «ανάσα» της φράσης.',en:'Lift your finger on “4” of each bar, where the rest is, and keep your hand over the keys. The silence is the phrase’s breath.'}})],
 culture:{el:['Ένα από τα πιο διάσημα θέματα της μουσικής, η αρχή της Πέμπτης Συμφωνίας του Μπετόβεν (πρώτη εκτέλεση στη Βιέννη, 22 Δεκεμβρίου 1808), δεν ξεκινά με νότα. Ξεκινά με μια <b>παύση</b> όγδοου, πριν από τις τρεις σύντομες νότες και τη μακριά: μια στιγμή σιωπής στον δυνατό χτύπο, πριν ξεσπάσει η ορχήστρα.','Το 1952 ο Αμερικανός συνθέτης Τζον Κέιτζ πήγε την ιδέα στο άκρο. Στο έργο του <i>4′33″</i> ο πιανίστας Ντέιβιντ Τιούντορ κάθισε στο πιάνο σε μια αίθουσα στο Γούντστοκ της Νέας Υόρκης, έκλεισε το καπάκι των πλήκτρων και δεν έπαιξε ούτε μία νότα για τέσσερα λεπτά και τριάντα τρία δευτερόλεπτα, σε τρία μέρη. Η «μουσική» ήταν οι ήχοι της αίθουσας και του κοινού. Ο Κέιτζ ήθελε να ακούσουμε ότι η σιωπή δεν είναι ποτέ εντελώς άδεια.'],
          en:['One of the most famous themes in music, the opening of Beethoven’s Fifth Symphony (first performed in Vienna on 22 December 1808), does not begin with a note. It begins with an eighth <b>rest</b>, before the three short notes and the long one: a moment of silence on the strong beat, before the orchestra bursts in.','In 1952 the American composer John Cage took the idea to its limit. In his <i>4′33″</i> the pianist David Tudor sat at the piano in a hall in Woodstock, New York, closed the keyboard lid and did not play a single note for four minutes and thirty-three seconds, in three movements. The “music” was the sound of the hall and the audience. Cage wanted us to hear that silence is never completely empty.']},
 terms:{l17_rest:{match:{el:['παύση','παύσεις'],en:['rest','rests']},def:{el:'Σύμβολο σιωπής με ακριβή διάρκεια: τετάρτου (1 χτύπος), μισού (2), ολόκληρου (4 ή ένα ολόκληρο μέτρο).',en:'A sign for silence with an exact length: quarter (1 beat), half (2), whole (4, or a whole bar).'}},
   l17_phrase:{match:{el:['φράσεις','φράση'],en:['phrases','phrase']},def:{el:'Ένα μουσικό «κομμάτι νοήματος», σαν πρόταση του λόγου, που συχνά τελειώνει με μια ανάσα.',en:'A musical unit of meaning, like a sentence in speech, often ending with a breath.'}}},
 takeaways:{el:['Κάθε αξία νότας έχει την παύση της, με την ίδια διάρκεια.','Παύση μισού: κάθεται πάνω στη μεσαία γραμμή. Παύση ολόκληρου: κρέμεται κάτω από την 4η.','Στην παύση το δάχτυλο σηκώνεται και το χέρι μένει έτοιμο πάνω από τα πλήκτρα.','Ο χτύπος δεν σταματά ποτέ: μέτρα και τις παύσεις.'],
            en:['Every note value has its rest, with the same length.','Half rest: sits on the middle line. Whole rest: hangs below line 4.','On a rest the finger lifts and the hand waits, ready, above the keys.','The beat never stops: count the rests too.']},
 secrets:{el:['<b>Ψιθύρισε τις παύσεις.</b> Μέτρα τις νότες κανονικά και τις παύσεις ψιθυριστά: «1, 2, <i>τρία</i>, 4». Έτσι ακούς τη σιωπή ως μέρος του ρυθμού.','<b>Η παύση προετοιμάζει.</b> Οι καλοί πιανίστες χρησιμοποιούν την παύση για να φέρουν το χέρι στη θέση της επόμενης νότας. Η σιωπή είναι χρόνος για σκέψη, όχι κενό.','<b>Μη σηκώνεις το χέρι ψηλά.</b> Ένα ψηλό σήκωμα μοιάζει θεατρικό αλλά σε καθυστερεί. Αρκεί να αφήσεις το πλήκτρο να ανέβει.'],
          en:['<b>Whisper the rests.</b> Count the notes normally and the rests in a whisper: “1, 2, <i>three</i>, 4”. That way you hear silence as part of the rhythm.','<b>A rest prepares.</b> Good pianists use a rest to bring the hand to the next note’s position. Silence is time to think, not a gap.','<b>Do not lift the hand high.</b> A big lift looks dramatic but makes you late. It is enough to let the key come up.']},
 practice:{el:['Ζωγράφισε τις τρεις παύσεις σε πεντάγραμμο, πέντε φορές την καθεμία. Πρόσεξε το καπέλο και την τρύπα.','Χτύπα με το χέρι την «Ερώτηση και απάντηση», ψιθυρίζοντας τους χτύπους των παύσεων.','Παίξε τη στο πιάνο σου με μετρονόμο στα 66. Άκου: σβήνει ο ήχος ακριβώς στο «4»;','Άκου την αρχή της Πέμπτης του Μπετόβεν και προσπάθησε να νιώσεις τη σιωπή πριν από την πρώτη νότα.'],
           en:['Draw the three rests on a staff, five times each. Mind the hat and the hole.','Tap “Question and answer” with your hand, whispering the beats of the rests.','Play it on your piano with a metronome at 66. Listen: does the sound stop exactly on “4”?','Listen to the opening of Beethoven’s Fifth and try to feel the silence before the first note.']},
 quiz:{el:[['Ποια παύση κάθεται πάνω στη μεσαία γραμμή σαν καπέλο;',['Η παύση του μισού','Η παύση του ολόκληρου','Η παύση του τετάρτου'],0,'Η παύση του μισού κάθεται πάνω στη γραμμή· του ολόκληρου κρέμεται από κάτω· του τετάρτου είναι ζιγκ-ζαγκ.'],
   ['Τι κάνεις σε μια παύση τετάρτου;',['Κρατάς την προηγούμενη νότα','Σηκώνεις το δάχτυλο και μετράς έναν χτύπο','Παίζεις την επόμενη νότα νωρίτερα'],1,'Η παύση είναι σιωπή με διάρκεια: ο ήχος σταματά, αλλά ο χτύπος συνεχίζει.'],
   ['Ένα μέτρο 3/4 έχει μόνο μια παύση ολόκληρου. Πόσο κρατάει;',['Τέσσερις χτύπους','Όλο το μέτρο, τρεις χτύπους','Έναν χτύπο'],1,'Η παύση του ολόκληρου μόνη της σε ένα μέτρο σημαίνει «όλο το μέτρο σιωπή», όποιο κι αν είναι το μέτρο.']],
  en:[['Which rest sits on the middle line like a hat?',['The half rest','The whole rest','The quarter rest'],0,'The half rest sits on the line; the whole rest hangs below it; the quarter rest is a zigzag.'],
   ['What do you do on a quarter rest?',['Hold the previous note','Lift your finger and count one beat','Play the next note early'],1,'A rest is silence with a length: the sound stops, but the beat goes on.'],
   ['A bar of 3/4 holds only a whole rest. How long does it last?',['Four beats','The whole bar, three beats','One beat'],1,'A whole rest alone in a bar means “a whole bar of silence”, whatever the time signature.']]},
 teacher:[
  {el:'Το «καπέλο και η τρύπα» είναι διαδεδομένο σχολικό μνημονικό. Η άσκηση ρυθμού δεν ζωγραφίζει τις παύσεις (κύκλοι μόνο για νότες): το κείμενο το εξηγεί.',en:'“The hat and the hole” is a common classroom mnemonic. The rhythm exercise does not draw the rests (circles only for notes); the text explains this.'},
  {el:'Πηγές «Μουσικής παιδείας»: για την παύση όγδοου στην αρχή της Πέμπτης, απόσπασμα του βιβλίου <i>The First Four Notes</i> (NPR, 2012)· για το <i>4′33″</i>, Wikipedia (29 Αυγούστου 1952, Maverick Concert Hall, Woodstock, David Tudor). Το έργο του Κέιτζ αναφέρεται μόνο ως γεγονός· δεν αναπαράγεται τίποτα από αυτό.',en:'Culture sources: for the eighth rest at the start of the Fifth, an excerpt from <i>The First Four Notes</i> (NPR, 2012); for <i>4′33″</i>, Wikipedia (29 August 1952, Maverick Concert Hall, Woodstock, David Tudor). Cage’s work is only mentioned as a fact; nothing of it is reproduced.'},
  {el:'Η παύση όγδοου αναφέρεται πριν διδαχτούν τα όγδοα (μάθημα 21)· στο κείμενο αρκεί η ιδέα «σιωπή πριν από την πρώτη νότα».',en:'The eighth rest is mentioned before eighth notes are taught (lesson 21); the text only needs the idea “silence before the first note”.'}]},

18:{
 ex:['steps','iv','read18','row'],
 goals:{el:['Να ξεχωρίζεις στο χαρτί το βήμα από το πήδημα','Να ακούς τη διαφορά ανάμεσα σε βήμα και πήδημα','Να διαβάζεις μια μελωδία από τα σχήματά της, όχι νότα νότα','Να ξέρεις γιατί λέμε «δεύτερη» και «τρίτη»'],
        en:['Tell a step from a skip on paper','Hear the difference between a step and a skip','Read a melody by its shapes, not note by note','Know why we say “second” and “third”']},
 lede:{el:'Ένας καλός αναγνώστης δεν ονομάζει κάθε νότα. Βλέπει πώς κινείται η μελωδία: ένα σκαλοπάτι πάνω, ένα πήδημα κάτω, μια επανάληψη. Σήμερα μαθαίνεις να διαβάζεις τις αποστάσεις ανάμεσα στις νότες, και να τις ακούς.',
       en:'A good reader does not name every note. They see how the melody moves: one stair up, a jump down, a repeat. Today you learn to read the distances between notes, and to hear them.'},
 body:H=>[
  H.sec({el:'Βήμα: στον διπλανό',en:'Step: to the next door'}),
  H.p({el:'<b>Βήμα</b> λέμε την κίνηση από μια νότα στην αμέσως διπλανή της: από {C} σε {D}, από {G} σε {F}. Στο πιάνο είναι το διπλανό λευκό πλήκτρο. Στο πεντάγραμμο η κίνηση πάει <b>από γραμμή σε διάστημα</b> ή <b>από διάστημα σε γραμμή</b>.',
       en:'A <b>step</b> is the move from one note to its immediate neighbour: from {C} to {D}, from {G} to {F}. On the piano it is the next white key. On the staff it goes <b>from a line to a space</b> or <b>from a space to a line</b>.'}),
  H.p({el:'Επειδή μετράμε και τις δύο νότες, η απόσταση του βήματος λέγεται <b>δεύτερη</b>: {C} είναι η πρώτη, {D} η δεύτερη.',
       en:'Because we count both notes, the distance of a step is called a <b>second</b>: {C} is one, {D} is two.'}),
  H.sec({el:'Πήδημα: πάνω από έναν γείτονα',en:'Skip: over one neighbour'}),
  H.p({el:'<b>Πήδημα</b> λέμε την κίνηση που προσπερνά μία νότα: από {C} σε {E}, από {G} σε {E}. Στο πιάνο αφήνεις ένα λευκό πλήκτρο ανάμεσα. Στο πεντάγραμμο η κίνηση πάει <b>από γραμμή σε γραμμή</b> ή <b>από διάστημα σε διάστημα</b>. Μετράμε: {C} ένα, {D} δύο, {E} τρία: είναι μια <b>τρίτη</b>.',
       en:'A <b>skip</b> is a move that jumps over one note: from {C} to {E}, from {G} to {E}. On the piano you leave one white key out. On the staff it goes <b>from a line to a line</b> or <b>from a space to a space</b>. Count: {C} one, {D} two, {E} three: that is a <b>third</b>.'}),
  H.notation(`M:4/4
   L:1/4
   K:C
   C D E F | G2 z2 | C E G E | C2 z2 |]`,{el:'Πρώτο μέτρο: βήματα (γραμμή-διάστημα-γραμμή). Τρίτο μέτρο: πηδήματα (γραμμή-γραμμή-γραμμή).',en:'Bar 1: steps (line-space-line). Bar 3: skips (line-line-line).'},{names:true}),
  H.p({el:'Ό,τι είναι μεγαλύτερο από τρίτη λέγεται <b>άλμα</b>: τέταρτη, πέμπτη, και ως την <b>οκτάβα</b>, που τη γνωρίζεις ήδη. Στη θέση του {C}, από το 1 στο 5, από {C} σε {G}, παίζεις μια πέμπτη: το μεγαλύτερο άλμα που χωρά στο χέρι χωρίς να κινηθεί.',
       en:'Anything larger than a third is called a <b>leap</b>: a fourth, a fifth, up to the <b>octave</b> you already know. In {C} position, from 1 to 5, {C} to {G}, you play a fifth: the largest leap that fits in the hand without moving.'}),
  H.ex('compare',{id:'steps',title:{el:'Βήμα ή πήδημα στο χαρτί',en:'Step or skip on paper'},phrases:['L:1/4\nK:C\nC D E D|C4|','L:1/4\nK:C\nC E G E|C4|','L:1/4\nK:C\nE F G E|D2 C2|','L:1/4\nK:C\nG E F D|E C D2|'],show:true,rhythm:false,tempo:84,text:{el:'Κοίτα το σχήμα: γραμμή-διάστημα (βήμα) ή γραμμή-γραμμή (πήδημα); Άκου τη φράση και παίξε τη.',en:'Look at the shape: line-space (step) or line-line (skip)? Listen to the phrase and play it back.'}}),
  H.sec({el:'Βήμα και πήδημα με το αυτί',en:'Steps and skips by ear'}),
  H.p({el:'Το βήμα ακούγεται σαν η φωνή να «γλιστράει» στον διπλανό τόνο. Το πήδημα ακούγεται πιο ανοιχτό, σαν να πατάς ένα σκαλοπάτι και να προσπερνάς το επόμενο. Τραγούδησε {C}-{D} και μετά {C}-{E}: η διαφορά φαίνεται και στο λαρύγγι σου.',
       en:'A step sounds as if the voice “slides” to the next tone. A skip sounds more open, as if you stepped on one stair and passed the next. Sing {C}-{D}, then {C}-{E}: you can feel the difference in your throat.'}),
  H.ex('ear',{id:'iv',mode:'interval',intervals:['M2','M3'],dir:'both',rounds:8,low:'C4',high:'C5',title:{el:'Βήμα ή πήδημα;',en:'Step or skip?'},text:{el:'Θα ακούσεις δύο νότες. Η μεγάλη δεύτερη είναι <b>βήμα</b>, η μεγάλη τρίτη <b>πήδημα</b>. Διάλεξε τι άκουσες.',en:'You will hear two notes. The major second is a <b>step</b>, the major third a <b>skip</b>. Choose what you heard.'}}),
  H.ex('read',{id:'read18',title:{el:'Διάβασε τα σχήματα',en:'Read the shapes'},abc:`M:4/4
   L:1/4
   K:C
   C E D F | E G F D | E C D E | C4 |]`,text:{el:'Πριν παίξεις, ψάξε με το μάτι: πού είναι βήμα και πού πήδημα; Μετά παίξε χωρίς να ονομάζεις τις νότες, μόνο ακολουθώντας τις αποστάσεις.',en:'Before playing, scan with your eye: where is a step, where a skip? Then play without naming the notes, just following the distances.'}}),
  H.sec({el:'Ένα τραγούδι από βήματα και πηδήματα',en:'A song of steps and skips'}),
  H.p({el:'Το <i>Hänschen klein</i> είναι γερμανικό παιδικό τραγούδι του 19ου αιώνα· στα αγγλικά τραγουδιέται ως <i>Lightly Row</i>. Δες πώς ξεκινά: ένα πήδημα κάτω ({G}-{E}), επανάληψη, ένα βήμα, ένα πήδημα κάτω ({F}-{D}). Μετά μια σκάλα που ανεβαίνει ({C}-{D}-{E}-{F}-{G}).',
       en:'<i>Hänschen klein</i> is a German children’s song of the 19th century; in English it is sung as <i>Lightly Row</i>. See how it starts: a skip down ({G}-{E}), a repeat, a step, a skip down ({F}-{D}). Then a staircase going up ({C}-{D}-{E}-{F}-{G}).'}),
  H.ex('piece',{id:'row',title:'Hänschen klein · Lightly Row',sub:{el:'γερμανικό παραδοσιακό, 19ος αι. · διασκευή για αρχάριους',en:'German traditional, 19th c. · arranged for beginners'},
   abc:`X:1
   M:4/4
   L:1/4
   Q:1/4=96
   K:C
   !5!G !3!E E2 | !4!F !2!D D2 | !1!C D E F | G G G2 |
   G E E2 | F D D2 | C E G G | C4 |
   !2!D D D D | D E F2 | !3!E E E E | E F G2 |
   G E E2 | F D D2 | C E G G | C4 |]`,
   text:{el:'Δεξί χέρι στη θέση του {C}. Πριν πατήσεις «Παίξε εσύ», βρες στο χαρτί όλα τα πηδήματα και όλες τις σκάλες. Πρόσεξε: οι γραμμές 1, 2 και 4 μοιάζουν πολύ.',en:'Right hand in {C} position. Before pressing “You play”, find all the skips and staircases on paper. Notice: lines 1, 2 and 4 are very alike.'}})],
 culture:{el:'Γιατί η απόσταση {C}–{D} λέγεται «δεύτερη» και όχι «πρώτη»; Επειδή οι μουσικοί μετρούν <b>συμπεριληπτικά</b>: η κάτω νότα μετρά ως ένα, όχι ως μηδέν. Έτσι η ίδια νότα δύο φορές λέγεται «πρώτη» (ή ταυτοφωνία) και το {C}–{C} της επόμενης οκτάβας «όγδοη», δηλαδή <i>οκτάβα</i>. Η συνήθεια έρχεται από τη Λατινική, που ήταν η επίσημη γλώσσα των μουσικών εγχειριδίων της Ευρώπης ως το τέλος του 18ου αιώνα. Τα παλιά λατινικά βιβλία είχαν και δικά τους ονόματα: <i>tonus</i> για τη μεγάλη δεύτερη, <i>ditonus</i> για τη μεγάλη τρίτη, <i>diapente</i> για την πέμπτη και <i>diapason</i> για την οκτάβα.',
          en:'Why is the distance {C}–{D} called a “second” and not a “first”? Because musicians count <b>inclusively</b>: the lower note counts as one, not zero. So the same note twice is called a “prime” (or unison), and {C} to the next {C} an “eighth”, that is an <i>octave</i>. The habit comes from Latin, the official language of Europe’s music textbooks until the end of the 18th century. Old Latin books had their own names too: <i>tonus</i> for the major second, <i>ditonus</i> for the major third, <i>diapente</i> for the fifth and <i>diapason</i> for the octave.'},
 terms:{l18_step:{match:{el:['βήμα'],en:['step']},def:{el:'Κίνηση στη διπλανή νότα (δεύτερη): στο πεντάγραμμο από γραμμή σε διάστημα ή αντίστροφα.',en:'A move to the next note (a second): on the staff, from a line to a space or the other way round.'}},
   l18_skip:{match:{el:['πήδημα'],en:['skip']},def:{el:'Κίνηση που προσπερνά μία νότα (τρίτη): στο πεντάγραμμο από γραμμή σε γραμμή ή από διάστημα σε διάστημα.',en:'A move that jumps over one note (a third): on the staff, from line to line or space to space.'}},
   l18_leap:{match:{el:['άλμα'],en:['leap']},def:{el:'Κάθε κίνηση μεγαλύτερη από τρίτη: τέταρτη, πέμπτη, έκτη, έβδομη, οκτάβα.',en:'Any move larger than a third: a fourth, fifth, sixth, seventh or octave.'}}},
 takeaways:{el:['Βήμα (δεύτερη): διπλανή νότα, από γραμμή σε διάστημα.','Πήδημα (τρίτη): προσπερνά μία νότα, από γραμμή σε γραμμή ή από διάστημα σε διάστημα.','Ό,τι είναι μεγαλύτερο από τρίτη είναι άλμα.','Οι αποστάσεις μετριούνται συμπεριληπτικά: η πρώτη νότα μετρά ως ένα.'],
            en:['Step (second): the next note, from a line to a space.','Skip (third): jumps over one note, line to line or space to space.','Anything larger than a third is a leap.','Distances are counted inclusively: the first note counts as one.']},
 secrets:{el:['<b>Διάβασε με τις αποστάσεις.</b> Αν ξέρεις την πρώτη νότα, όλες οι υπόλοιπες βγαίνουν από το «βήμα πάνω, πήδημα κάτω…». Οι έμπειροι αναγνώστες ονομάζουν μόνο λίγες νότες· τις άλλες τις διαβάζουν ως κινήσεις.','<b>Βήμα = διπλανό δάχτυλο, πήδημα = πηδάς ένα δάχτυλο.</b> Στη θέση του {C} η απόσταση στο χαρτί είναι ίδια με την απόσταση των δαχτύλων. Το χέρι διαβάζει μαζί με το μάτι.','<b>Τραγούδα πριν παίξεις.</b> Αν μπορείς να τραγουδήσεις μια φράση από το χαρτί, έστω και άτεχνα, την έχεις ήδη διαβάσει. Το πιάνο απλώς την επιβεβαιώνει.'],
          en:['<b>Read by distances.</b> If you know the first note, all the rest follow from “step up, skip down…”. Experienced readers name only a few notes; the rest they read as moves.','<b>Step = next finger, skip = skip a finger.</b> In {C} position the distance on paper matches the distance between fingers. The hand reads along with the eye.','<b>Sing before you play.</b> If you can sing a phrase from the paper, however roughly, you have already read it. The piano just confirms it.']},
 practice:{el:['Πάρε μια παρτιτούρα και σημείωσε με μολύβι «β» στα βήματα και «π» στα πηδήματα στα πρώτα τέσσερα μέτρα.','Παίξε στη θέση του {C} όλα τα πηδήματα: {C}-{E}, {D}-{F}, {E}-{G} και ανάποδα, λέγοντας «τρίτη».','Μάθε το <i>Lightly Row</i>. Παίξε το μία φορά διαβάζοντας και μία φορά τραγουδώντας τις κινήσεις: «πήδημα, ίδια, βήμα…».','Παίξε {C} και ζήτα από κάποιον να παίξει μια δεύτερη ή μια τρίτη πάνω από αυτό. Μάντεψε ποια ήταν.'],
           en:['Take a score and mark steps with “s” and skips with “k” in pencil in the first four bars.','In {C} position, play every skip: {C}-{E}, {D}-{F}, {E}-{G} and back, saying “third”.','Learn <i>Lightly Row</i>. Play it once reading, once singing the moves: “skip, same, step…”.','Play {C} and ask someone to play a second or a third above it. Guess which it was.']},
 quiz:{el:[['Μια νότα πάει από τη 1η γραμμή στη 2η γραμμή. Τι είναι;',['Βήμα','Πήδημα','Οκτάβα'],1,'Από γραμμή σε γραμμή προσπερνάς το διάστημα ανάμεσα: είναι πήδημα, μια τρίτη ({E}4–{G}4).'],
   ['Πώς λέγεται η απόσταση {C}–{D};',['Πρώτη','Δεύτερη','Τρίτη'],1,'Μετράμε και τις δύο νότες: {C} ένα, {D} δύο. Είναι δεύτερη, δηλαδή βήμα.'],
   ['Στη θέση του {C}, από ποιο δάχτυλο σε ποιο παίζεις ένα πήδημα;',['Από το 1 στο 2','Από το 2 στο 4','Από το 1 στο 5'],1,'Το πήδημα προσπερνά μία νότα, άρα και ένα δάχτυλο: 2 ({D}) → 4 ({F}). Το 1 → 5 είναι πέμπτη, άλμα.']],
  en:[['A note moves from line 1 to line 2. What is it?',['A step','A skip','An octave'],1,'From line to line you pass over the space between: a skip, a third ({E}4–{G}4).'],
   ['What is the distance {C}–{D} called?',['A first','A second','A third'],1,'We count both notes: {C} one, {D} two. It is a second, that is, a step.'],
   ['In {C} position, from which finger to which do you play a skip?',['From 1 to 2','From 2 to 4','From 1 to 5'],1,'A skip jumps over one note, so over one finger too: 2 ({D}) → 4 ({F}). 1 → 5 is a fifth, a leap.']]},
 teacher:[
  {el:'<i>Hänschen klein</i>: γερμανικό τραγούδι της εποχής Biedermeier (1815–1848), στίχοι Franz Wiedemann (1821–1882), μελωδία λαϊκή· ελεύθερο. Στα αγγλικά <i>Lightly Row</i>. Οι στίχοι δεν μπαίνουν.',en:'<i>Hänschen klein</i>: German song from the Biedermeier period (1815–1848), words by Franz Wiedemann (1821–1882), folk melody; public domain. In English <i>Lightly Row</i>. No lyrics are used.'},
  {el:'Στην άσκηση αυτιού το «πήδημα» είναι μόνο η μεγάλη τρίτη. Οι μικρές τρίτες και η ποιότητα των διαστημάτων (μεγάλη/μικρή) διδάσκονται στο μάθημα 43· εδώ τα ονόματα «2η μεγάλη / 3η μεγάλη» εμφανίζονται στα κουμπιά γιατί έτσι τα δείχνει το εργαλείο.',en:'In the ear exercise the “skip” is only the major third. Minor thirds and interval quality (major/minor) come in lesson 43; the buttons show “major 2nd / major 3rd” because that is how the tool labels them.'},
  {el:'Τα λατινικά ονόματα (tonus, ditonus, diapente, diapason) και ο κανόνας της συμπεριληπτικής μέτρησης: Wikipedia, Interval (music).',en:'The Latin names (tonus, ditonus, diapente, diapason) and the inclusive-count rule: Wikipedia, Interval (music).'}]},

19:{
 range:['C2','C5'],
 ex:['lh5','blines','bread','lhbuns'],
 goals:{el:['Να καταλάβεις γιατί το αριστερό χέρι χρειάζεται δικό του κλειδί','Να ξέρεις πού βρίσκεται το {F}3 στο κλειδί του Φα','Να διαβάζεις τις νότες {C}3 ως {G}3 της θέσης του {C} για το αριστερό χέρι','Να παίζεις μια μελωδία με το αριστερό χέρι από την παρτιτούρα'],
        en:['Understand why the left hand needs a clef of its own','Know where {F}3 sits in the bass clef','Read the notes {C}3 to {G}3 of left-hand {C} position','Play a left-hand melody from the score']},
 lede:{el:'Το κλειδί του Σολ είναι το σπίτι του δεξιού χεριού. Το αριστερό χέρι όμως ζει πιο χαμηλά, στην περιοχή των βαθιών ήχων. Για να γράψουμε εκείνες τις νότες χωρίς να γεμίσει η σελίδα βοηθητικές γραμμές, χρειαζόμαστε ένα δεύτερο κλειδί.',
       en:'The treble clef is home to the right hand. But the left hand lives lower, in the region of deep sounds. To write those notes without filling the page with ledger lines, we need a second clef.'},
 body:H=>[
  H.sec({el:'Γιατί δεύτερο κλειδί;',en:'Why a second clef?'}),
  H.p({el:'Δοκίμασε να γράψεις το {C}3, το {C} κάτω από το μεσαίο {C}, στο κλειδί του Σολ: χρειάζεται τέσσερις βοηθητικές γραμμές από κάτω. Για ένα ολόκληρο κομμάτι του αριστερού χεριού, το μάτι θα έπρεπε να μετρά γραμμούλες συνέχεια. Η λύση είναι απλή: ένα άλλο πεντάγραμμο, με άλλο κλειδί, που ξεκινά από πιο χαμηλά.',
       en:'Try writing {C}3, the {C} below middle {C}, in the treble clef: it needs four ledger lines below. For a whole left-hand part, your eye would be counting little lines all the time. The solution is simple: another staff, with another clef, that starts lower down.'}),
  H.notation(`L:1/2
   K:C
   C, C |]`,{el:'Το {C}3 και το μεσαίο {C} στο κλειδί του Σολ: πολλές βοηθητικές γραμμές για τόσο λίγες νότες.',en:'{C}3 and middle {C} in the treble clef: many ledger lines for so few notes.'}),
  H.sec({el:'Το κλειδί του Φα',en:'The bass clef'}),
  H.p({el:'Το <b>κλειδί του Φα</b> είναι ένα στολισμένο γράμμα F. Έχει μια καμπύλη και <b>δύο τελείες</b>. Οι τελείες κάθονται η μία πάνω και η άλλη κάτω από την <b>4η γραμμή</b>, και τη «δείχνουν»: εκεί μένει το <b>{F}3</b>, το {F} κάτω από το μεσαίο {C}.',
       en:'The <b>bass clef</b>, also called the <b>F clef</b>, is a decorated letter F. It has a curve and <b>two dots</b>. The dots sit one above and one below <b>line 4</b>, and point to it: that is where <b>{F}3</b> lives, the {F} below middle {C}.'}),
  H.notation(`K:C clef=bass
   L:1/1
   F, |]`,{el:'Οι δύο τελείες του κλειδιού αγκαλιάζουν την 4η γραμμή: εκεί είναι το {F}3.',en:'The clef’s two dots hug line 4: that is {F}3.'},{names:true}),
  H.p({el:'Από εκεί βρίσκεις όλες τις άλλες νότες, όπως έκανες με το {G}4 στο κλειδί του Σολ. Οι <b>γραμμές</b> από κάτω προς τα πάνω είναι <b>{G}2, {B}2, {D}3, {F}3, {A}3</b>. Τα <b>διαστήματα</b> είναι <b>{A}2, {C}3, {E}3, {G}3</b>.',
       en:'From there you find every other note, as you did with {G}4 in the treble clef. The <b>lines</b>, bottom to top, are <b>{G}2, {B}2, {D}3, {F}3, {A}3</b>. The <b>spaces</b> are <b>{A}2, {C}3, {E}3, {G}3</b>.'}),
  H.notation(`K:C clef=bass
   L:1/2
   G,, B,, | D, F, | A,2 |]`,{el:'Οι νότες των γραμμών στο κλειδί του Φα.',en:'The line notes in the bass clef.'},{names:true}),
  H.notation(`K:C clef=bass
   L:1/2
   A,, C, | E, G, |]`,{el:'Οι νότες των διαστημάτων.',en:'The space notes.'},{names:true}),
  H.note({el:'Προσοχή στην παγίδα',en:'Watch out for the trap'},{el:'Οι ίδιες θέσεις έχουν <b>άλλα ονόματα</b> στα δύο κλειδιά. Η 1η γραμμή είναι {E} στο κλειδί του Σολ αλλά {G} στο κλειδί του Φα. Πριν διαβάσεις, κοίτα πάντα <b>ποιο κλειδί</b> έχει το πεντάγραμμο. Στις αγγλόφωνες χώρες οι μαθητές θυμούνται τις γραμμές με τη φράση <i>Good Boys Do Fine Always</i> και τα διαστήματα με το <i>All Cows Eat Grass</i>.',
       en:'The same positions have <b>different names</b> in the two clefs. Line 1 is {E} in the treble clef but {G} in the bass clef. Before you read, always check <b>which clef</b> the staff has. English-speaking pupils remember the lines with <i>Good Boys Do Fine Always</i> and the spaces with <i>All Cows Eat Grass</i>.'}),
  H.sec({el:'Το αριστερό χέρι στο χαρτί',en:'The left hand on paper'}),
  H.p({el:'Στο μάθημα 8 έβαλες το αριστερό χέρι στη θέση του {C}: 5 στο {C}3, 4 στο {D}3, 3 στο {E}3, 2 στο {F}3, 1 στο {G}3. Στο κλειδί του Φα αυτές οι νότες βρίσκονται στο <b>πάνω μισό</b> του πενταγράμμου:',
       en:'In lesson 8 you put your left hand in {C} position: 5 on {C}3, 4 on {D}3, 3 on {E}3, 2 on {F}3, 1 on {G}3. In the bass clef these notes sit in the <b>upper half</b> of the staff:'}),
  H.ul([{el:'<b>{C}3</b>: 2ο διάστημα · δάχτυλο 5',en:'<b>{C}3</b>: space 2 · finger 5'},{el:'<b>{D}3</b>: μεσαία (3η) γραμμή · δάχτυλο 4',en:'<b>{D}3</b>: middle line (line 3) · finger 4'},{el:'<b>{E}3</b>: 3ο διάστημα · δάχτυλο 3',en:'<b>{E}3</b>: space 3 · finger 3'},{el:'<b>{F}3</b>: 4η γραμμή, ανάμεσα στις τελείες · δάχτυλο 2',en:'<b>{F}3</b>: line 4, between the dots · finger 2'},{el:'<b>{G}3</b>: 4ο διάστημα · δάχτυλο 1',en:'<b>{G}3</b>: space 4 · finger 1'}]),
  H.notation(`K:C clef=bass
   L:1/4
   !5!C, !4!D, !3!E, !2!F, | !1!G,4 |]`,{el:'Η θέση του {C} για το αριστερό χέρι, στο κλειδί του Φα.',en:'Left-hand {C} position in the bass clef.'},{names:true}),
  H.p({el:'Και το μεσαίο {C}; Στο κλειδί του Φα γράφεται σε <b>μία βοηθητική γραμμή πάνω</b> από το πεντάγραμμο. Είναι το ίδιο πλήκτρο που στο κλειδί του Σολ γράφεται μία γραμμή από κάτω. Θα το δεις καθαρά στο επόμενο μάθημα.',
       en:'And middle {C}? In the bass clef it is written on <b>one ledger line above</b> the staff. It is the same key that the treble clef writes one line below. You will see this clearly in the next lesson.'}),
  H.ex('names',{id:'lh5',mode:'staff2key',notes:'C3 D3 E3 F3 G3',rounds:10,title:{el:'Οι πέντε νότες του αριστερού',en:'The left hand’s five notes'},text:{el:'Μια νότα στο κλειδί του Φα. Πάτα ακριβώς αυτό το πλήκτρο. Βοήθεια: η γραμμή ανάμεσα στις τελείες είναι το {F}3.',en:'A note in the bass clef. Press exactly that key. Hint: the line between the dots is {F}3.'}}),
  H.ex('names',{id:'blines',mode:'staff2key',range:['G2','A3'],rounds:10,title:{el:'Όλο το κλειδί του Φα',en:'The whole bass staff'},text:{el:'Γραμμές και διαστήματα από το {G}2 ως το {A}3. Βρες πρώτα το {F}3 και μέτρα από εκεί.',en:'Lines and spaces from {G}2 to {A}3. Find {F}3 first and count from there.'}}),
  H.ex('read',{id:'bread',title:{el:'Διάβασε με το αριστερό',en:'Read with the left hand'},abc:`M:4/4
   L:1/4
   K:C clef=bass
   !5!C, D, E, F, | G, F, E, D, | E, G, F, D, | C,4 |]`,text:{el:'Αριστερό χέρι στη θέση του {C}: 5 στο {C}3. Το χέρι δεν κινείται· διάβασε βήματα και πηδήματα όπως με το δεξί.',en:'Left hand in {C} position: 5 on {C}3. The hand does not move; read steps and skips as you did with the right hand.'}}),
  H.ex('piece',{id:'lhbuns',title:{el:'Hot Cross Buns, με το αριστερό',en:'Hot Cross Buns, left hand'},sub:{el:'αγγλικό παραδοσιακό, 18ος αι. · διασκευή για αρχάριους',en:'English traditional, 18th c. · arranged for beginners'},
   abc:`X:1
   M:4/4
   L:1/4
   Q:1/4=84
   K:C clef=bass
   !3!E, !4!D, !5!C,2 | E, D, C,2 | C, C, D, D, | E, D, C,2 |]`,
   text:{el:'Το ίδιο τραγούδι με το μάθημα 15, μία οκτάβα πιο χαμηλά, με δάχτυλα 3-4-5. Δες πώς αλλάζει η θέση στο χαρτί, ενώ η μελωδία μένει ίδια.',en:'The same song as lesson 15, one octave lower, with fingers 3-4-5. See how its place on paper changes while the tune stays the same.'}})],
 culture:{el:'Υπάρχει και τρίτο κλειδί: το <b>κλειδί του Ντο</b>, ένα στολισμένο C, που δείχνει πού βρίσκεται το μεσαίο {C}. Σήμερα το συναντάς κυρίως ως κλειδί της άλτο, με το μεσαίο {C} στην 3η γραμμή, που είναι το κλειδί της βιόλας, και ως κλειδί του τενόρου, με το μεσαίο {C} στην 4η γραμμή, για τις ψηλές νότες του τσέλου, του φαγκότου και του τρομπονιού. Στη θεωρία κάθε κλειδί μπορεί να μπει σε οποιαδήποτε γραμμή, και στην ιστορία της μουσικής σχεδόν όλοι οι συνδυασμοί έχουν χρησιμοποιηθεί. Οι πιανίστες είναι τυχεροί: τους αρκούν δύο.',
          en:'There is a third clef too: the <b>C clef</b>, a decorated C that shows where middle {C} is. Today you meet it mostly as the alto clef, with middle {C} on line 3, which is the viola’s clef, and as the tenor clef, with middle {C} on line 4, for the high notes of the cello, bassoon and trombone. In theory any clef can be placed on any line, and in the history of music nearly every combination has been used. Pianists are lucky: two are enough.'},
 terms:{l19_bass:{match:{el:['κλειδί του Φα'],en:['bass clef','F clef']},def:{el:'Το κλειδί του αριστερού χεριού: οι δύο τελείες του αγκαλιάζουν την 4η γραμμή, το {F}3.',en:'The left hand’s clef: its two dots hug line 4, which is {F}3.'}}},
 takeaways:{el:['Το κλειδί του Φα είναι ένα στολισμένο F· οι τελείες του δείχνουν την 4η γραμμή, το {F}3.','Γραμμές: {G} {B} {D} {F} {A}· διαστήματα: {A} {C} {E} {G}.','Αριστερό χέρι στη θέση του {C}: {C}3 στο 2ο διάστημα ως {G}3 στο 4ο διάστημα.','Το μεσαίο {C} γράφεται μία βοηθητική γραμμή πάνω από το κλειδί του Φα.','Κοίτα πάντα το κλειδί πριν διαβάσεις.'],
            en:['The bass clef is a decorated F; its dots point to line 4, {F}3.','Lines: {G} {B} {D} {F} {A}; spaces: {A} {C} {E} {G}.','Left-hand {C} position: {C}3 in space 2 up to {G}3 in space 4.','Middle {C} is written one ledger line above the bass staff.','Always check the clef before you read.']},
 secrets:{el:['<b>Το {F} δείχνει τον δρόμο.</b> Όπως στο κλειδί του Σολ ξεκινάς από τη γραμμή του {G}, στο κλειδί του Φα ξεκίνα από τη γραμμή ανάμεσα στις τελείες. Δύο φάροι, ένας σε κάθε κλειδί.','<b>Δύο ονόματα πιο πάνω.</b> Στην ίδια θέση, το κλειδί του Φα δίνει όνομα δύο νότες πιο πάνω στην αλφάβητο από το κλειδί του Σολ: η 1η γραμμή είναι {E} στο ένα και {G} στο άλλο. Μερικοί μαθητές βρίσκουν βολική αυτή τη σύγκριση· άλλοι προτιμούν να διαβάζουν κάθε κλειδί ξεχωριστά, από τους φάρους του.','<b>Μην παραμελείς το αριστερό.</b> Οι περισσότεροι διαβάζουν το κλειδί του Σολ καλύτερα, απλώς επειδή το εξασκούν περισσότερο. Δώσε στο κλειδί του Φα τον ίδιο χρόνο.'],
          en:['<b>{F} shows the way.</b> Just as in the treble clef you start from the {G} line, in the bass clef start from the line between the dots. Two landmarks, one in each clef.','<b>Two names up.</b> In the same position, the bass clef gives a name two notes further up the alphabet than the treble clef: line 1 is {E} in one and {G} in the other. Some pupils find this comparison handy; others prefer to read each clef on its own, from its landmarks.','<b>Do not neglect the left hand.</b> Most people read the treble clef better simply because they practise it more. Give the bass clef the same time.']},
 practice:{el:['Ζωγράφισε ένα κλειδί του Φα πέντε φορές: πρώτα την καμπύλη από την 4η γραμμή, μετά τις δύο τελείες.','Γράψε τις νότες των γραμμών και των διαστημάτων του κλειδιού του Φα και ονόμασέ τες.','Παίξε τη «Διάβασε με το αριστερό» στο πιάνο σου χωρίς να κοιτάς τα πλήκτρα.','Παίξε το <i>Hot Cross Buns</i> πρώτα με το δεξί (μάθημα 15) και μετά με το αριστερό, και σύγκρινε πώς γράφονται.'],
           en:['Draw a bass clef five times: first the curve from line 4, then the two dots.','Write the line and space notes of the bass clef and name them.','Play “Read with the left hand” on your piano without looking at the keys.','Play <i>Hot Cross Buns</i> first with the right hand (lesson 15), then with the left, and compare how they are written.']},
 quiz:{el:[['Ποια γραμμή δείχνουν οι δύο τελείες του κλειδιού του Φα;',['Τη 2η','Την 3η','Την 4η'],2,'Οι τελείες αγκαλιάζουν την 4η γραμμή, όπου είναι το {F}3.'],
   ['Πώς λέγεται η 1η γραμμή στο κλειδί του Φα;',['{E}','{G}','{F}'],1,'Στο κλειδί του Φα η 1η γραμμή είναι το {G}2. Το {E} είναι η 1η γραμμή στο κλειδί του Σολ.'],
   ['Στη θέση του {C} του αριστερού, ποιο δάχτυλο παίζει τη νότα της μεσαίας γραμμής;',['Το 4','Το 2','Το 1'],0,'Η μεσαία γραμμή στο κλειδί του Φα είναι το {D}3, που το παίζει το 4.']],
  en:[['Which line do the two dots of the bass clef point to?',['Line 2','Line 3','Line 4'],2,'The dots hug line 4, where {F}3 is.'],
   ['What is line 1 in the bass clef?',['{E}','{G}','{F}'],1,'In the bass clef line 1 is {G}2. {E} is line 1 in the treble clef.'],
   ['In left-hand {C} position, which finger plays the note on the middle line?',['4','2','1'],0,'The middle line in the bass clef is {D}3, played by finger 4.']]},
 teacher:[
  {el:'Το πιάνο της οθόνης σε αυτό το μάθημα είναι {C}2–{C}5, ώστε να χωρούν οι νότες {G}2–{A}3 του κλειδιού του Φα. Το μάθημα 8 (αριστερό χέρι) γράφεται από άλλον συγγραφέα· η αντιστοίχιση 5-4-3-2-1 = {C}3-{G}3 είναι ίδια με το μάθημα 2.',en:'The on-screen piano spans {C}2–{C}5 in this lesson, so the bass notes {G}2–{A}3 fit. Lesson 8 (left hand) is written by another writer; the 5-4-3-2-1 = {C}3–{G}3 mapping matches lesson 2.'},
  {el:'Τα αγγλικά μνημονικά (Good Boys Do Fine Always / All Cows Eat Grass) μπαίνουν ως πληροφορία, όπως στο μάθημα 13.',en:'The English mnemonics (Good Boys Do Fine Always / All Cows Eat Grass) are given as information, as in lesson 13.'},
  {el:'Το «Hot Cross Buns» με το αριστερό: ίδια διασκευή με το μάθημα 15, μία οκτάβα πιο χαμηλά ({E}3-{D}3-{C}3).',en:'“Hot Cross Buns” left hand: the same arrangement as lesson 15, one octave lower ({E}3-{D}3-{C}3).'}]},

20:{
 ex:['tr','bs','turns','callresp'],
 goals:{el:['Να αναγνωρίζεις το μεγάλο πεντάγραμμο και το άγκιστρο','Να βλέπεις ότι το μεσαίο {C} γράφεται και στα δύο κλειδιά','Να διαβάζεις τις νότες γύρω από το μεσαίο {C} και στα δύο πεντάγραμμα','Να παίζεις μια μελωδία που περνά από το ένα χέρι στο άλλο'],
        en:['Recognise the grand staff and its brace','See that middle {C} can be written in both clefs','Read the notes around middle {C} on both staves','Play a melody that passes from one hand to the other']},
 lede:{el:'Ο πιανίστας διαβάζει δύο πεντάγραμμα ταυτόχρονα, ένα για κάθε χέρι, ενωμένα σε ένα μεγάλο σύστημα. Στη μέση τους, σαν γέφυρα, κάθεται μια νότα που τη γνωρίζεις καλά: το μεσαίο {C}.',
       en:'A pianist reads two staves at once, one for each hand, joined into one big system. In the middle, like a bridge, sits a note you know well: middle {C}.'},
 body:H=>[
  H.sec({el:'Δύο πεντάγραμμα, ένα όργανο',en:'Two staves, one instrument'}),
  H.p({el:'Η μουσική για πιάνο γράφεται στο <b>μεγάλο πεντάγραμμο</b>: ένα πεντάγραμμο με κλειδί του Σολ από πάνω και ένα με κλειδί του Φα από κάτω, ενωμένα στα αριστερά με μια κάθετη γραμμή και ένα καμπυλωτό <b>άγκιστρο</b>. Το άγκιστρο λέει: «αυτά τα δύο πεντάγραμμα είναι ένα όργανο και διαβάζονται μαζί».',
       en:'Piano music is written on the <b>grand staff</b>: a staff with a treble clef on top and one with a bass clef below, joined on the left by a vertical line and a curly <b>brace</b>. The brace says: “these two staves are one instrument and are read together”.'}),
  H.p({el:'Συνήθως το πάνω πεντάγραμμο είναι του <b>δεξιού χεριού</b> και το κάτω του <b>αριστερού</b>. Όμως αυτό δεν είναι νόμος: η μουσική γράφεται εκεί που διαβάζεται πιο εύκολα, και μερικές φορές το αριστερό χέρι παίζει νότες του πάνω πενταγράμμου ή το ανάποδο.',
       en:'Usually the upper staff is for the <b>right hand</b> and the lower one for the <b>left</b>. But this is not a law: music is written where it is easiest to read, and sometimes the left hand plays notes from the upper staff, or the other way round.'}),
  H.p({el:'Ό,τι βρίσκεται στην <b>ίδια κάθετη θέση</b> και στα δύο πεντάγραμμα παίζεται <b>την ίδια στιγμή</b>. Διαβάζουμε λοιπόν από αριστερά προς τα δεξιά, όπως πάντα, αλλά με το μάτι να κοιτά και τα δύο πεντάγραμμα μαζί.',
       en:'Anything in the <b>same vertical position</b> on both staves is played <b>at the same moment</b>. So we read left to right as always, but with the eye taking in both staves together.'}),
  H.sec({el:'Το μεσαίο {C}: η γέφυρα',en:'Middle {C}: the bridge'}),
  H.p({el:'Το μεσαίο {C} κάθεται ακριβώς ανάμεσα στα δύο πεντάγραμμα. Μπορεί να γραφτεί με <b>δύο τρόπους</b>: σε μία βοηθητική γραμμή <b>κάτω</b> από το κλειδί του Σολ, ή σε μία βοηθητική γραμμή <b>πάνω</b> από το κλειδί του Φα. Είναι το ίδιο ακριβώς πλήκτρο. Ο συνθέτης διαλέγει το πεντάγραμμο του χεριού που το παίζει.',
       en:'Middle {C} sits exactly between the two staves. It can be written in <b>two ways</b>: on one ledger line <b>below</b> the treble staff, or on one ledger line <b>above</b> the bass staff. It is exactly the same key. The composer chooses the staff of the hand that plays it.'}),
  H.notation(`M:4/4
   L:1/4
   K:C
   V:1
   C4 | z4 |]
   V:2 clef=bass
   z4 | C4 |]`,{el:'Το ίδιο μεσαίο {C}: πρώτα στο πάνω πεντάγραμμο (δεξί χέρι), μετά στο κάτω (αριστερό χέρι).',en:'The same middle {C}: first on the upper staff (right hand), then on the lower one (left hand).'}),
  H.p({el:'Γύρω από τη γέφυρα οι νότες συνεχίζουν σαν σκάλα που περνά από το ένα πεντάγραμμο στο άλλο: {G}3, {A}3, {B}3 ανεβαίνουν στο κλειδί του Φα, το {C}4 είναι η γέφυρα, και {D}4, {E}4, {F}4 συνεχίζουν στο κλειδί του Σολ. Αν φανταστείς τα δύο πεντάγραμμα με μια αόρατη γραμμή ανάμεσά τους, βλέπεις ότι είναι μία ενιαία σκάλα.',
       en:'Around the bridge the notes carry on like a staircase passing from one staff to the other: {G}3, {A}3, {B}3 climb in the bass clef, {C}4 is the bridge, and {D}4, {E}4, {F}4 continue in the treble clef. If you imagine the two staves with one invisible line between them, you see that they form one continuous staircase.'}),
  H.notation(`M:4/4
   L:1/4
   K:C
   V:1
   z4 | C D E F | G4 |]
   V:2 clef=bass
   G, A, B, C | z4 | z4 |]`,{el:'Μία σκάλα που ξεκινά στο κλειδί του Φα και συνεχίζει στο κλειδί του Σολ.',en:'One staircase that starts in the bass clef and continues in the treble clef.'}),
  H.ex('names',{id:'tr',mode:'staff2key',notes:'C4 D4 E4 F4 G4 A4 B4',rounds:8,title:{el:'Πάνω από τη γέφυρα',en:'Above the bridge'},text:{el:'Νότες στο κλειδί του Σολ, από το μεσαίο {C} και πάνω. Πάτα το σωστό πλήκτρο.',en:'Notes in the treble clef, from middle {C} upwards. Press the right key.'}}),
  H.ex('names',{id:'bs',mode:'staff2key',notes:'C3 D3 E3 F3 G3 A3 B3',rounds:8,title:{el:'Κάτω από τη γέφυρα',en:'Below the bridge'},text:{el:'Νότες στο κλειδί του Φα, κάτω από το μεσαίο {C}. Πρόσεξε το κλειδί: οι θέσεις έχουν άλλα ονόματα.',en:'Notes in the bass clef, below middle {C}. Mind the clef: the positions have different names.'}}),
  H.sec({el:'Τα χέρια εναλλάξ',en:'Hands taking turns'}),
  H.p({el:'Πριν παίξουν τα δύο χέρια μαζί (Επίπεδο 3), μαθαίνουμε να διαβάζουμε το μεγάλο πεντάγραμμο με τα χέρια <b>εναλλάξ</b>: όταν παίζει το ένα, το άλλο έχει παύση. Το μάτι πηγαίνει από το πάνω πεντάγραμμο στο κάτω και πίσω, χωρίς να χάνει τον χτύπο.',
       en:'Before both hands play together (Level 3), we learn to read the grand staff with the hands <b>taking turns</b>: while one plays, the other has a rest. The eye moves from the upper staff to the lower and back, without losing the beat.'}),
  H.ex('read',{id:'turns',title:{el:'Διάβασε και τα δύο πεντάγραμμα',en:'Read both staves'},abc:`M:4/4
   L:1/4
   K:C
   V:1 clef=treble
   !1!C D E F | G4 | z4 | z4 | E D C2 |]
   V:2 clef=bass
   z4 | z4 | !1!G, F, E, D, | !5!C,4 | z4 |]`,text:{el:'Δεξί χέρι στη θέση του {C} (1 στο μεσαίο {C}), αριστερό στη θέση του {C} (5 στο {C}3). Παίξε κάθε νότα στο πεντάγραμμο όπου είναι γραμμένη.',en:'Right hand in {C} position (1 on middle {C}), left hand in {C} position (5 on {C}3). Play each note on the staff where it is written.'}}),
  H.ex('piece',{id:'callresp',title:{el:'Κάλεσμα και απάντηση',en:'Call and response'},sub:{el:'μελωδία για αρχάριους, χέρια εναλλάξ',en:'a melody for beginners, hands taking turns'},
   abc:`X:1
   M:4/4
   L:1/4
   Q:1/4=88
   K:C
   V:1
   !1!C E !5!G E | C2 z2 | z4 | z4 |
   !3!E F G E | D2 C2 | z4 | z4 |]
   V:2 clef=bass
   z4 | z4 | !5!C, E, !1!G, E, | C,2 z2 |
   z4 | z4 | !3!E, D, C, D, | C,4 |]`,
   text:{el:'Το δεξί χέρι «καλεί», το αριστερό «απαντά» μία οκτάβα πιο χαμηλά. Στις παύσεις του ενός χεριού μέτρα, και ετοίμασε το άλλο.',en:'The right hand “calls”, the left hand “answers” one octave lower. During one hand’s rests, count, and get the other ready.'}})],
 culture:{el:'Το ίδιο σχήμα έχει δύο ονόματα στα αγγλικά: <i>grand staff</i> στις ΗΠΑ και <i>great stave</i> στη Βρετανία. Το <b>άγκιστρο</b> που ενώνει τα δύο πεντάγραμμα δεν είναι μόνο του πιάνου: το βρίσκεις σε κάθε όργανο που ένας μουσικός παίζει σε πολλά πεντάγραμμα, όπως το εκκλησιαστικό όργανο, η άρπα και η μαρίμπα. Στις παρτιτούρες της ορχήστρας υπάρχει και ένα δεύτερο σημάδι, η ευθεία <i>αγκύλη</i>, που δεν ενώνει τα χέρια ενός μουσικού αλλά ομάδες οργάνων, για παράδειγμα όλα τα έγχορδα. Ο διευθυντής της ορχήστρας διαβάζει έτσι δεκάδες πεντάγραμμα μαζί.',
          en:'The same thing has two names in English: <i>grand staff</i> in the United States and <i>great stave</i> in Britain. The <b>brace</b> that joins the two staves is not only the piano’s: you find it for every instrument one musician plays from several staves, such as the organ, the harp and the marimba. Orchestral scores also have a second sign, the straight <i>bracket</i>, which does not join one player’s hands but groups of instruments, for example all the strings. That is how a conductor reads dozens of staves at once.'},
 terms:{l20_grand:{match:{el:['μεγάλο πεντάγραμμο'],en:['grand staff']},def:{el:'Δύο πεντάγραμμα, κλειδί του Σολ από πάνω και κλειδί του Φα από κάτω, ενωμένα με άγκιστρο· η γραφή του πιάνου.',en:'Two staves, treble clef above and bass clef below, joined by a brace; the way piano music is written.'}},
   l20_brace:{match:{el:['άγκιστρο'],en:['brace']},def:{el:'Η καμπυλωτή γραμμή στα αριστερά που ενώνει τα πεντάγραμμα ενός οργάνου.',en:'The curly line on the left that joins the staves of one instrument.'}}},
 takeaways:{el:['Το μεγάλο πεντάγραμμο: κλειδί του Σολ από πάνω, κλειδί του Φα από κάτω, ενωμένα με άγκιστρο.','Ό,τι είναι στην ίδια κάθετη θέση παίζεται την ίδια στιγμή.','Το μεσαίο {C} γράφεται κάτω από το πάνω πεντάγραμμο ή πάνω από το κάτω: είναι το ίδιο πλήκτρο.','Τα δύο πεντάγραμμα σχηματίζουν μία ενιαία σκάλα γύρω από το μεσαίο {C}.'],
            en:['The grand staff: treble clef above, bass clef below, joined by a brace.','Whatever is in the same vertical position is played at the same moment.','Middle {C} is written below the upper staff or above the lower one: it is the same key.','The two staves form one continuous staircase around middle {C}.']},
 secrets:{el:['<b>Πρώτα το κλειδί, μετά η νότα.</b> Στο μεγάλο πεντάγραμμο το πιο συνηθισμένο λάθος είναι να διαβάσεις μια νότα του κάτω πενταγράμμου με το κλειδί του πάνω. Κάθε φορά που το μάτι αλλάζει πεντάγραμμο, πες μέσα σου «Σολ» ή «Φα».','<b>Το μάτι κάνει ζιγκ-ζαγκ.</b> Οι πιανίστες δεν διαβάζουν πρώτα όλο το πάνω πεντάγραμμο και μετά το κάτω. Διαβάζουν κάθετα, χτύπο-χτύπο, όπως διαβάζεις μια συγχορδία.','<b>Βάλε το δάχτυλο στη γέφυρα.</b> Όταν χάνεσαι, βρες το μεσαίο {C} και στα δύο πεντάγραμμα και μέτρα από εκεί.'],
          en:['<b>Clef first, then note.</b> The most common grand-staff mistake is reading a lower-staff note with the upper staff’s clef. Every time your eye changes staff, think “treble” or “bass”.','<b>The eye zigzags.</b> Pianists do not read the whole upper staff and then the lower one. They read vertically, beat by beat, as you would read a chord.','<b>Put your finger on the bridge.</b> When you get lost, find middle {C} on both staves and count from there.']},
 practice:{el:['Σε χαρτί πενταγράμμου, ζωγράφισε ένα μεγάλο πεντάγραμμο με άγκιστρο, και γράψε το μεσαίο {C} και στα δύο πεντάγραμμα.','Παίξε τη σκάλα {G}3 ως {G}4 διαβάζοντας από το σχήμα του μαθήματος: πρώτα το αριστερό, μετά το δεξί.','Παίξε το «Κάλεσμα και απάντηση» μετρώντας φωναχτά και στις παύσεις.','Άνοιξε μια παρτιτούρα πιάνου και βρες τρεις νότες που είναι στην ίδια κάθετη θέση και στα δύο πεντάγραμμα.'],
           en:['On staff paper, draw a grand staff with a brace, and write middle {C} on both staves.','Play the staircase {G}3 to {G}4 reading from the lesson’s figure: first the left hand, then the right.','Play “Call and response” counting aloud through the rests as well.','Open a piano score and find three notes that are in the same vertical position on both staves.']},
 quiz:{el:[['Τι ενώνει το άγκιστρο στο μεγάλο πεντάγραμμο;',['Δύο κομμάτια','Τα δύο πεντάγραμμα ενός οργάνου','Δύο μέτρα'],1,'Το άγκιστρο λέει ότι τα δύο πεντάγραμμα είναι ένα όργανο και διαβάζονται μαζί.'],
   ['Το μεσαίο {C} γραμμένο πάνω από το κλειδί του Φα και το μεσαίο {C} γραμμένο κάτω από το κλειδί του Σολ είναι…',['Δύο διαφορετικά πλήκτρα','Το ίδιο πλήκτρο','Μια οκτάβα απόσταση'],1,'Είναι το ίδιο ακριβώς πλήκτρο· αλλάζει μόνο το πεντάγραμμο, ανάλογα με το χέρι που το παίζει.'],
   ['Δύο νότες, μία σε κάθε πεντάγραμμο, είναι η μία ακριβώς κάτω από την άλλη. Πότε παίζονται;',['Πρώτα η πάνω','Πρώτα η κάτω','Ταυτόχρονα'],2,'Η ίδια κάθετη θέση σημαίνει την ίδια στιγμή.']],
  en:[['What does the brace join on the grand staff?',['Two pieces','The two staves of one instrument','Two bars'],1,'The brace says the two staves are one instrument and are read together.'],
   ['Middle {C} written above the bass staff and middle {C} written below the treble staff are…',['Two different keys','The same key','An octave apart'],1,'They are exactly the same key; only the staff changes, depending on which hand plays it.'],
   ['Two notes, one on each staff, are exactly one above the other. When are they played?',['The upper one first','The lower one first','At the same time'],2,'The same vertical position means the same moment.']]},
 teacher:[
  {el:'Ο όρος «άγκιστρο» για το brace: χρησιμοποιείται στα ελληνικά εγχειρίδια θεωρίας· αν προτιμάς άλλο (π.χ. «αγκύλη»), άλλαξέ το και στους όρους. Την ευθεία αγκύλη (bracket) της ορχήστρας την αναφέρουμε μόνο στη «Μουσική παιδεία».',en:'Greek term «άγκιστρο» for the brace: used in Greek theory textbooks; if you prefer another, change it in the terms too. The orchestral bracket is only mentioned in the culture sidebar.'},
  {el:'Η άσκηση «Διάβασε και τα δύο πεντάγραμμα» και το «Κάλεσμα και απάντηση» είναι δικές μας μελωδίες, με τα χέρια εναλλάξ (τα χέρια μαζί έρχονται στο μάθημα 28).',en:'“Read both staves” and “Call and response” are original melodies with the hands taking turns (hands together come in lesson 28).'},
  {el:'Πηγή «Μουσικής παιδείας»: Wikipedia, Staff (music): grand staff / great stave, το brace για πιάνο, όργανο, άρπα, μαρίμπα, και το bracket για ομάδες οργάνων.',en:'Culture source: Wikipedia, Staff (music): grand staff / great stave, the brace for piano, organ, harp, marimba, and the bracket for groups of instruments.'}]},

21:{
 ex:['rh21','echo21','buns8','run'],
 goals:{el:['Να αναγνωρίζεις το όγδοο, μόνο του ή ενωμένο με άλλα','Να μετράς «1-και-2-και»','Να παίζεις όγδοα ίσα και σταθερά','Να ξέρεις ότι σε κάποια στυλ τα όγδοα παίζονται άνισα'],
        en:['Recognise eighth notes, alone or joined','Count “1-and-2-and”','Play even, steady eighth notes','Know that in some styles eighths are played unevenly']},
 lede:{el:'Ως τώρα κάθε χτύπος είχε το πολύ μία νότα. Σήμερα ο χτύπος σπάει στα δύο, και η μουσική αρχίζει να τρέχει. Αν το τέταρτο είναι βήμα, τα δύο όγδοα είναι δύο γρήγορα, ελαφριά βηματάκια στον ίδιο χρόνο.',
       en:'Until now each beat had at most one note. Today the beat splits in two, and the music begins to run. If a quarter note is a step, two eighth notes are two quick, light little steps in the same time.'},
 body:H=>[
  H.sec({el:'Μισός χτύπος',en:'Half a beat'}),
  H.p({el:'Το <b>όγδοο</b> μοιάζει με τέταρτο που έχει μια μικρή <b>σημαία</b> στην άκρη της ουράς. Κρατάει <b>μισό χτύπο</b>: δύο όγδοα χωρούν σε ένα τέταρτο, οκτώ σε ένα ολόκληρο, γι’ αυτό και το όνομα.',
       en:'An <b>eighth note</b> looks like a quarter note with a little <b>flag</b> at the end of its stem. It lasts <b>half a beat</b>: two eighths fit in one quarter note, eight in a whole note, hence the name.'}),
  H.p({el:'Όταν δύο ή περισσότερα όγδοα βρίσκονται στον ίδιο χτύπο, οι σημαίες τους γίνονται μια χοντρή γραμμή που τα ενώνει, η <b>ράβδος</b>. Η ράβδος βοηθά το μάτι: κάθε ενωμένη ομάδα είναι ένας χτύπος.',
       en:'When two or more eighth notes share a beat, their flags become one thick line that joins them, the <b>beam</b>. The beam helps the eye: each beamed group is one beat.'}),
  H.notation(`M:4/4
   L:1/4
   K:C
   G G G G | G/G/ G/G/ G/G/ G/G/ | G G/G/ G G/G/ | G2 z2 |]`,{el:'Τέταρτα, και μετά ζευγάρια από όγδοα ενωμένα με ράβδο. Κάθε ζευγάρι πιάνει έναν χτύπο.',en:'Quarter notes, then pairs of eighths joined by a beam. Each pair takes one beat.'}),
  H.sec({el:'1-και-2-και',en:'1-and-2-and'}),
  H.p({el:'Για να μετρήσεις όγδοα, χωρίζεις κάθε χτύπο στα δύο με τη λέξη «και»: <b>«1-και-2-και-3-και-4-και»</b>. Οι αριθμοί πέφτουν πάνω στον χτύπο, τα «και» ανάμεσα. Ένα τέταρτο κρατάει από τον αριθμό ως το επόμενο «και» και πέρα· ένα όγδοο μόνο ως το «και».',
       en:'To count eighth notes, split each beat in two with the word “and”: <b>“1-and-2-and-3-and-4-and”</b>. The numbers fall on the beat, the “ands” in between. A quarter note lasts from its number through the “and”; an eighth only up to the “and”.'}),
  H.p({el:'Το πιο σημαντικό: τα όγδοα πρέπει να είναι <b>ίσα</b>. Το «και» πέφτει ακριβώς στη μέση του χτύπου, ούτε νωρίτερα ούτε αργότερα. Άκου το μετρονόμο και φαντάσου ότι κάθε κλικ έχει έναν «αόρατο» δίδυμο ακριβώς ανάμεσα.',
       en:'Most important: the eighths must be <b>even</b>. The “and” lands exactly in the middle of the beat, neither early nor late. Listen to the metronome and imagine each click has an “invisible” twin exactly halfway.'}),
  H.ex('compare',{id:'rh21',title:{el:'Μόνο με το αυτί',en:'By ear only'},phrases:['L:1/8\nK:C\nC2 CC C2 C2|','L:1/8\nK:C\nE2 E2 EE E2|','L:1/8\nK:C\nGG GG G4|','L:1/8\nK:C\nCC D2 EE C2|'],show:false,rhythm:true,tempo:72,text:{el:'Χωρίς παρτιτούρα αυτή τη φορά. Άκου πού χωρίζεται ο χτύπος στα δύο και παίξε τον ίδιο ρυθμό, λέγοντας από μέσα σου «1-και-2-και».',en:'No score this time. Listen for where the beat splits in two and play the same rhythm, saying “1-and-2-and” to yourself.'}}),
  H.ex('compare',{id:'echo21',title:{el:'Άκου και παίξε τα όγδοα',en:'Hear and play the eighths'},phrases:['L:1/8\nK:C\nC2 D2 EF G2|C8|','L:1/8\nK:C\nE2 DC D2 E2|C8|','L:1/8\nK:C\nGF ED C2 z2|EF G2 C4|'],show:true,rhythm:true,tempo:72,text:{el:'Κάθε φράση έχει τέταρτα και όγδοα. Άκου, και παίξε την πίσω με τον ίδιο ρυθμό.',en:'Each phrase has quarters and eighths. Listen, then play it back in the same rhythm.'}}),
  H.sec({el:'Τα όγδοα στη μουσική',en:'Eighth notes in music'}),
  H.p({el:'Θυμάσαι το <i>Hot Cross Buns</i> του μαθήματος 15; Στο 3ο μέτρο το είχαμε απλοποιήσει. Τώρα μπορείς να το παίξεις όπως τραγουδιέται: τέσσερα {C} και τέσσερα {D} σε όγδοα, «one a penny, two a penny».',
       en:'Remember <i>Hot Cross Buns</i> from lesson 15? We simplified bar 3. Now you can play it the way it is sung: four {C}s and four {D}s in eighth notes, “one a penny, two a penny”.'}),
  H.ex('piece',{id:'buns8',title:'Hot Cross Buns',sub:{el:'αγγλικό παραδοσιακό, 18ος αι. · με τα όγδοα',en:'English traditional, 18th c. · with the eighth notes'},
   abc:`X:1
   M:4/4
   L:1/8
   Q:1/4=80
   K:C
   !3!E2 !2!D2 !1!C4 | E2 D2 C4 | CCCC !2!DDDD | !3!E2 D2 C4 |]`,
   text:{el:'Στο 3ο μέτρο μέτρα «1-και-2-και-3-και-4-και»: μία νότα σε κάθε συλλαβή. Κράτα τον καρπό χαλαρό· τα επαναλαμβανόμενα όγδοα παίζονται από το δάχτυλο, όχι από όλο το χέρι.',en:'In bar 3 count “1-and-2-and-3-and-4-and”: one note per syllable. Keep the wrist loose; repeated eighths are played from the finger, not the whole arm.'}}),
  H.ex('piece',{id:'run',title:{el:'Περπάτα και τρέξε',en:'Walk and run'},sub:{el:'μελωδία για αρχάριους, με όγδοα',en:'a melody for beginners, with eighth notes'},
   abc:`X:1
   M:4/4
   L:1/8
   Q:1/4=76
   K:C
   !1!C2 !2!D2 !3!E2 !4!F2 | !5!G2 FE D2 C2 | E2 FG F2 ED | C2 E2 C4 |
   G2 G2 FE FG | E2 E2 DC DE | C2 D2 E2 D2 | C8 |]`,
   text:{el:'Τα τέταρτα «περπατούν», τα όγδοα «τρέχουν». Ξεκίνα αργά, ώστε τα όγδοα να βγαίνουν ίσα· ανέβασε το τέμπο μόνο όταν είναι σταθερά.',en:'Quarter notes “walk”, eighth notes “run”. Start slowly so the eighths come out even; raise the tempo only when they are steady.'}}),
  H.note({el:'Και η παύση του όγδοου',en:'And the eighth rest'},{el:'Όπως κάθε αξία, και το όγδοο έχει την παύση του: ένα μικρό σημάδι σαν το νούμερο 7 με μια τελεία στην κορυφή. Κρατάει μισό χτύπο σιωπή. Είναι η παύση με την οποία ξεκινά η Πέμπτη Συμφωνία του Μπετόβεν, που είδες στο μάθημα 17.',
       en:'Like every value, the eighth note has its own rest: a little mark like the number 7 with a dot at its top. It lasts half a beat of silence. It is the rest that opens Beethoven’s Fifth Symphony, which you met in lesson 17.'})],
 culture:{el:'Στη Γαλλία του 17ου και 18ου αιώνα οι μουσικοί έπαιζαν συχνά τα γραμμένα «ίσα» όγδοα <b>άνισα</b>, μακρύ-κοντό, μακρύ-κοντό, όπως τους δίδασκε το ύφος της εποχής. Η συνήθεια λεγόταν <i>notes inégales</i>, «άνισες νότες», και δεν γραφόταν στην παρτιτούρα: ο μουσικός έπρεπε να την ξέρει. Κάτι παρόμοιο ζει στην τζαζ του 20ού αιώνα, όπου τα όγδοα παίζονται συνήθως «swing», άνισα, και όταν ο συνθέτης τα θέλει ίσα γράφει <i>straight eighths</i>. Η παρτιτούρα λοιπόν δεν τα λέει όλα· ένα μέρος της μουσικής ζει στην παράδοση.',
          en:'In 17th- and 18th-century France musicians often played written “even” eighth notes <b>unevenly</b>, long-short, long-short, as the style of the time taught them. The practice was called <i>notes inégales</i>, “unequal notes”, and it was not written in the score: the player had to know it. Something similar lives on in 20th-century jazz, where eighths are usually played “swung”, unevenly, and when the composer wants them even they write <i>straight eighths</i>. So the score does not say everything; part of music lives in tradition.'},
 terms:{l21_eighth:{match:{el:['όγδοο','όγδοα'],en:['eighth note','eighth notes']},def:{el:'Νότα με γεμάτο κεφάλι, ουρά και σημαία (ή ράβδο)· κρατάει μισό χτύπο στα 4/4, 3/4 και 2/4.',en:'A filled head with a stem and a flag (or beam); it lasts half a beat in 4/4, 3/4 and 2/4.'}},
   l21_beam:{match:{el:['ράβδος'],en:['beam']},def:{el:'Η χοντρή γραμμή που ενώνει όγδοα (και μικρότερες αξίες) που ανήκουν στον ίδιο χτύπο.',en:'The thick line joining eighth notes (and shorter values) that belong to the same beat.'}}},
 takeaways:{el:['Όγδοο: γεμάτο κεφάλι, ουρά, σημαία· μισός χτύπος.','Δύο όγδοα = ένα τέταρτο· τα ενωμένα με ράβδο όγδοα δείχνουν έναν χτύπο.','Μετράμε «1-και-2-και»· το «και» πέφτει ακριβώς στη μέση.','Στην κλασική ανάγνωση τα όγδοα παίζονται ίσα, εκτός αν το ύφος ζητά κάτι άλλο.'],
            en:['Eighth note: filled head, stem, flag; half a beat.','Two eighths = one quarter; beamed eighths show one beat.','Count “1-and-2-and”; the “and” falls exactly halfway.','In classical reading eighths are played evenly, unless the style asks for something else.']},
 secrets:{el:['<b>Μέτρα όγδοα από πριν.</b> Πριν από ένα δύσκολο σημείο, μέτρα «1-και-2-και» ήδη από το προηγούμενο μέτρο. Αν μπεις στα όγδοα χωρίς να τα «έχεις» στο κεφάλι, θα βιαστείς.','<b>Τα όγδοα είναι ελαφριά.</b> Οι γρήγορες νότες θέλουν λιγότερο βάρος, όχι περισσότερο. Άφησε τα δάχτυλα να τρέχουν κοντά στα πλήκτρα.','<b>Το μετρονόμο στο «και».</b> Για ένα προχωρημένο τεστ, ρύθμισε το μετρονόμο στο διπλάσιο τέμπο ώστε να χτυπά και τα όγδοα. Θα ακούσεις αμέσως αν τα «και» σου είναι στη θέση τους.'],
          en:['<b>Count eighths ahead.</b> Before a tricky spot, count “1-and-2-and” from the bar before. If you enter the eighths without already “having” them in your head, you will rush.','<b>Eighths are light.</b> Fast notes need less weight, not more. Let the fingers run close to the keys.','<b>Metronome on the “and”.</b> For an advanced test, set the metronome to double tempo so it clicks the eighths too. You will hear at once whether your “ands” are in place.']},
 practice:{el:['Χτύπα παλαμάκια σε τέταρτα ενώ λες «1-και-2-και». Μετά χτύπα σε όγδοα, μία φορά σε κάθε συλλαβή.','Παίξε το {C} επαναλαμβανόμενο: τέσσερα τέταρτα, μετά οκτώ όγδοα, μετά πάλι τέσσερα τέταρτα, χωρίς να αλλάξει ο χτύπος.','Παίξε το «Περπάτα και τρέξε» με μετρονόμο στα 60, μετά στα 72.','Άκου μια ηχογράφηση τζαζ και μια μπαρόκ σουίτα και προσπάθησε να καταλάβεις αν τα όγδοα είναι ίσα ή άνισα.'],
           en:['Clap quarter notes while saying “1-and-2-and”. Then clap eighths, one on every syllable.','Play a repeated {C}: four quarters, then eight eighths, then four quarters again, without changing the beat.','Play “Walk and run” with a metronome at 60, then at 72.','Listen to a jazz recording and a Baroque suite and try to hear whether the eighths are even or uneven.']},
 quiz:{el:[['Πόσα όγδοα χωρούν σε ένα μισό;',['Δύο','Τέσσερα','Οκτώ'],1,'Ένα μισό = δύο τέταρτα, και κάθε τέταρτο = δύο όγδοα: σύνολο τέσσερα.'],
   ['Πώς μετράμε δύο όγδοα στον 3ο χτύπο;',['«3-και»','«3-4»','«και-3»'],0,'Το πρώτο όγδοο πέφτει στο «3», το δεύτερο στο «και» αμέσως μετά.'],
   ['Τι δείχνει η ράβδος που ενώνει όγδοα;',['Ότι παίζονται πιο δυνατά','Ότι ανήκουν στον ίδιο χτύπο','Ότι παίζονται με το ίδιο δάχτυλο'],1,'Η ράβδος ομαδοποιεί τα όγδοα ανά χτύπο, για να βλέπει το μάτι πού αρχίζει κάθε χτύπος.']],
  en:[['How many eighth notes fit in a half note?',['Two','Four','Eight'],1,'A half note = two quarters, and each quarter = two eighths: four in total.'],
   ['How do we count two eighth notes on beat 3?',['“3-and”','“3-4”','“and-3”'],0,'The first eighth falls on “3”, the second on the “and” right after it.'],
   ['What does a beam joining eighth notes show?',['They are played louder','They belong to the same beat','They are played with the same finger'],1,'The beam groups eighths by beat, so the eye can see where each beat begins.']]},
 teacher:[
  {el:'Στα ελληνικά η «ράβδος» (beam) λέγεται και «γέφυρα» ή «μπάρα» σε διάφορα βιβλία· διάλεξα «ράβδος». Η σημαία (flag) είναι καθιερωμένος όρος.',en:'In Greek the beam is called «ράβδος», «γέφυρα» or «μπάρα» in different books; I chose «ράβδος». The flag («σημαία») is standard.'},
  {el:'Η άσκηση «ΤΑΠ» (rhythm) δεν μπήκε για τα όγδοα: με μισούς χτύπους οι κύκλοι δείχνουν δεκαδικούς αριθμούς (π.χ. «2.5») και στο κινητό ξεχειλίζουν. Χρησιμοποιήθηκε η άσκηση «Άκου και παίξε» με έλεγχο ρυθμού. Ζητήθηκε από τον συντονιστή ετικέτα «&» για τα μισά.',en:'The TAP (rhythm) exercise is not used for eighths: with half-beats the circles show decimals (e.g. “2.5”) and overflow on phones. The listen-and-play exercise with rhythm checking is used instead. An “&” label for half-beats has been requested from the coordinator.'},
  {el:'<i>Hot Cross Buns</i> με τα όγδοα: τώρα στον αρχικό ρυθμό του 3ου μέτρου. Πηγή «Μουσικής παιδείας»: Wikipedia, Notes inégales.',en:'<i>Hot Cross Buns</i> with eighths: now in bar 3’s original rhythm. Culture source: Wikipedia, Notes inégales.'}]},

22:{
 ex:['rh22a','rh22b','dwaltz','jingle'],
 goals:{el:['Να ξέρεις τον κανόνα της τελείας: προσθέτει το μισό της αξίας','Να παίζεις σωστά το παρεστιγμένο μισό (3 χτύποι)','Να μετράς και να παίζεις το παρεστιγμένο τέταρτο με το όγδοο που το ακολουθεί','Να αναγνωρίζεις τον «χορευτικό» ρυθμό μακρύ-κοντό'],
        en:['Know the rule of the dot: it adds half the value','Play the dotted half note (3 beats) correctly','Count and play the dotted quarter with the eighth that follows','Recognise the “dancing” long-short rhythm']},
 lede:{el:'Μια μικρή τελεία δίπλα σε μια νότα αλλάζει πολλά. Κάνει μια νότα να κρατά λίγο περισσότερο, και η επόμενη αναγκάζεται να έρθει λίγο αργότερα και πιο γρήγορα. Από αυτή την ελάχιστη ανισότητα γεννιούνται μερικοί από τους πιο ζωντανούς ρυθμούς της μουσικής.',
       en:'A tiny dot beside a note changes a lot. It makes the note last a little longer, and the next one has to come a little later and quicker. From that small unevenness some of music’s liveliest rhythms are born.'},
 body:H=>[
  H.sec({el:'Ο κανόνας της τελείας',en:'The rule of the dot'}),
  H.p({el:'Μια τελεία δεξιά από το κεφάλι της νότας σημαίνει: <b>πρόσθεσε το μισό της αξίας της</b>. Ο κανόνας είναι ένας και ισχύει για όλες τις νότες.',
       en:'A dot to the right of a note head means: <b>add half of its value</b>. There is one rule, and it works for every note.'}),
  H.ul([{el:'<b>Παρεστιγμένο μισό</b>: 2 + 1 = <b>3 χτύποι</b>. Γεμίζει ακριβώς ένα μέτρο 3/4.',en:'<b>Dotted half note</b>: 2 + 1 = <b>3 beats</b>. It fills exactly one bar of 3/4.'},
   {el:'<b>Παρεστιγμένο τέταρτο</b>: 1 + ½ = <b>1½ χτύπος</b>. Σχεδόν πάντα ακολουθείται από ένα όγδοο, ώστε μαζί να γεμίζουν δύο χτύπους.',en:'<b>Dotted quarter note</b>: 1 + ½ = <b>1½ beats</b>. It is almost always followed by an eighth note, so that together they fill two beats.'}]),
  H.notation(`M:3/4
   L:1/4
   K:C
   C2 E | G3 | E2 C | C3 |]`,{el:'Το παρεστιγμένο μισό σε 3/4: «1-2-3» με το πλήκτρο πατημένο. Αυτή ήταν η τελευταία νότα του «Μικρού βαλς» (μάθημα 16).',en:'The dotted half note in 3/4: “1-2-3” with the key held. This was the last note of “Little waltz” (lesson 16).'}),
  H.p({el:'Το παρεστιγμένο μισό είναι εύκολο: μετράς τρεις χτύπους. Θυμάσαι το «Μικρό βαλς» του μαθήματος 16; Η τελευταία του νότα είχε τελεία· τώρα ξέρεις γιατί.',
       en:'The dotted half note is easy: you count three beats. Remember “Little waltz” from lesson 16? Its last note had a dot; now you know why.'}),
  H.ex('rhythm',{id:'rh22a',title:{el:'Το παρεστιγμένο μισό',en:'The dotted half note'},meter:[3,4],pattern:[1,2, 3, 2,1, 3],bpm:96,text:{el:'Τέσσερα μέτρα 3/4: «τέταρτο-μισό», «παρεστιγμένο μισό», «μισό-τέταρτο», «παρεστιγμένο μισό». Στα παρεστιγμένα πάτα μία φορά και μέτρα ως το «3».',en:'Four bars of 3/4: “quarter-half”, “dotted half”, “half-quarter”, “dotted half”. On the dotted halves press once and count to “3”.'}}),
  H.ex('piece',{id:'dwaltz',title:{el:'Βαλς με τελείες',en:'Waltz with dots'},sub:{el:'μελωδία για αρχάριους · 3/4',en:'a melody for beginners · 3/4'},
   abc:`X:1
   M:3/4
   L:1/4
   Q:1/4=108
   K:C
   !1!C !3!E !5!G | G3 | !4!F !2!D F | E3 |
   E G E | D2 F | E D D | C3 |]`,
   text:{el:'ΕΝΑ-δύο-τρία. Στα παρεστιγμένα μισά κράτα το πλήκτρο ως το τέλος του μέτρου· μην το αφήσεις στο «2».',en:'ONE-two-three. Hold each dotted half to the end of the bar; do not let go on “2”.'}}),
  H.sec({el:'Το παρεστιγμένο τέταρτο',en:'The dotted quarter note'}),
  H.p({el:'Εδώ χρειάζεται προσοχή. Το παρεστιγμένο τέταρτο αρχίζει στον χτύπο, κρατάει όλο τον επόμενο χτύπο… και μισό ακόμη. Το όγδοο που ακολουθεί πέφτει στο «και» του δεύτερου χτύπου. Μέτρα: <b>«1 – (2) – και»</b>: παίζεις στο «1», κρατάς στο «2», και η επόμενη νότα μπαίνει στο «και».',
       en:'This one needs care. The dotted quarter starts on the beat, lasts through the next beat… and half more. The eighth that follows lands on the “and” of the second beat. Count: <b>“1 – (2) – and”</b>: play on “1”, hold through “2”, and the next note comes in on “and”.'}),
  H.notation(`M:4/4
   L:1/8
   K:C
   E3 D C2 z2 | E2 D2 C4 | C3 D E2 C2 | D3 C C4 |]`,{el:'Παρεστιγμένα τέταρτα με το όγδοο που τα ακολουθεί. Μέτρα «1 – (2) – και 3 – 4».',en:'Dotted quarters followed by their eighths. Count “1 – (2) – and 3 – 4”.'}),
  H.p({el:'Ο ρυθμός αυτός, μακρύ-κοντό, ακούγεται σαν ένα μικρό σκίρτημα. Είναι από τους πιο κοινούς ρυθμούς στα τραγούδια όλου του κόσμου.',
       en:'This long-short rhythm sounds like a little skip in your step. It is one of the most common rhythms in songs all over the world.'}),
  H.ex('compare',{id:'rh22b',title:{el:'Μακρύ-κοντό',en:'Long-short'},phrases:['L:1/8\nK:C\nC3 D E4|','L:1/8\nK:C\nE3 D C4|','L:1/8\nK:C\nG3 F E2 D2|C8|'],show:true,rhythm:true,tempo:72,text:{el:'Κάθε φράση αρχίζει με παρεστιγμένο τέταρτο και όγδοο. Άκου και παίξε τη, αφήνοντας το όγδοο να πέσει στο «και» του 2ου χτύπου, όχι νωρίτερα.',en:'Each phrase starts with a dotted quarter and an eighth. Listen and play it back, letting the eighth fall on the “and” of beat 2, not earlier.'}}),
  H.p({el:'Ένα τραγούδι που όλοι ξέρουν έχει αυτόν ακριβώς τον ρυθμό στο «jin-gle all the way». Το <i>Jingle Bells</i> το έγραψε ο Αμερικανός Τζέιμς Λορντ Πιερπόντ και εκδόθηκε το 1857 με τον τίτλο <i>The One Horse Open Sleigh</i>. Αρχικά δεν είχε σχέση με τα Χριστούγεννα· τραγουδούσε απλώς μια βόλτα με έλκηθρο στο χιόνι.',
       en:'A song everyone knows has exactly this rhythm on “jin-gle all the way”. <i>Jingle Bells</i> was written by the American James Lord Pierpont and published in 1857 as <i>The One Horse Open Sleigh</i>. At first it had nothing to do with Christmas; it simply sang of a sleigh ride in the snow.'}),
  H.ex('piece',{id:'jingle',title:'Jingle Bells',sub:{el:'J. L. Pierpont, 1857 · το ρεφρέν, διασκευή για αρχάριους',en:'J. L. Pierpont, 1857 · the chorus, arranged for beginners'},
   abc:`X:1
   M:4/4
   L:1/8
   Q:1/4=100
   K:C
   !3!E2 E2 E4 | E2 E2 E4 | E2 !5!G2 !1!C3 !2!D | !3!E8 |
   !4!F2 F2 F2 F2 | F2 E2 E2 EE | E2 D2 D2 E2 | D4 G4 |
   E2 E2 E4 | E2 E2 E4 | E2 G2 C3 D | E8 |
   F2 F2 F2 F2 | F2 E2 E2 EE | G2 G2 F2 D2 | C8 |]`,
   text:{el:'Όλες οι νότες στη θέση του {C}. Πρόσεξε το 3ο μέτρο: το {C} είναι παρεστιγμένο τέταρτο, το {D} όγδοο. Μέτρα «1-2-3 – (4) – και» και άφησε το {D} να πέσει στο «και».',en:'All the notes are in {C} position. Watch bar 3: {C} is a dotted quarter, {D} an eighth. Count “1-2-3 – (4) – and” and let {D} fall on the “and”.'}})],
 culture:{el:'Η τελεία είναι από τα παλαιότερα σημάδια της μουσικής γραφής: οι παρεστιγμένες νότες υπάρχουν τουλάχιστον από τον 10ο αιώνα, αν και στην παλιά μουσική το πόσο ακριβώς μάκραινε μια νότα δεν ήταν πάντα σταθερό. Η <b>διπλή τελεία</b>, που προσθέτει μισό και ακόμη ένα τέταρτο της αξίας, άργησε πολύ: δεν χρησιμοποιήθηκε πριν από τα μέσα του 18ου αιώνα. Την ίδια εποχή, το 1756, ο Λέοπολντ Μότσαρτ, ο πατέρας του Βόλφγκανγκ, εξέδωσε τη μέθοδο βιολιού του, το <i>Versuch einer gründlichen Violinschule</i>. Ήταν η χρονιά που γεννήθηκε ο γιος του.',
          en:'The dot is one of the oldest signs in music notation: dotted notes go back at least to the 10th century, although in early music exactly how much a dot lengthened a note was not always fixed. The <b>double dot</b>, which adds half and then another quarter of the value, came much later: it was not used before the mid-18th century. In that same period, in 1756, Leopold Mozart, Wolfgang’s father, published his violin method, the <i>Versuch einer gründlichen Violinschule</i>. It was the year his son was born.'},
 terms:{l22_dot:{match:{el:['παρεστιγμένο μισό','παρεστιγμένο τέταρτο','παρεστιγμένα'],en:['dotted half note','dotted quarter note','dotted quarter','dotted halves']},def:{el:'Νότα με τελεία: η τελεία προσθέτει το μισό της αξίας. Παρεστιγμένο μισό = 3 χτύποι, παρεστιγμένο τέταρτο = 1½.',en:'A note with a dot: the dot adds half the value. Dotted half = 3 beats, dotted quarter = 1½.'}},
   l22_ddot:{match:{el:['διπλή τελεία'],en:['double dot']},def:{el:'Δύο τελείες: προσθέτουν το μισό και ακόμη ένα τέταρτο της αξίας της νότας.',en:'Two dots: they add half and then another quarter of the note’s value.'}}},
 takeaways:{el:['Η τελεία προσθέτει το μισό της αξίας της νότας.','Παρεστιγμένο μισό = 3 χτύποι: γεμίζει ένα μέτρο 3/4.','Παρεστιγμένο τέταρτο = 1½ χτύπος, συνήθως με ένα όγδοο μετά.','Μέτρα «1 – (2) – και»: το όγδοο πέφτει στο «και».'],
            en:['A dot adds half of the note’s value.','Dotted half note = 3 beats: it fills a bar of 3/4.','Dotted quarter = 1½ beats, usually followed by an eighth.','Count “1 – (2) – and”: the eighth lands on “and”.']},
 secrets:{el:['<b>Πρώτα χωρίς την τελεία.</b> Παίξε το σημείο με δύο τέταρτα αντί για «παρεστιγμένο τέταρτο-όγδοο», και μετά άρχισε να «καθυστερείς» τη δεύτερη νότα ως το «και». Ο ρυθμός χτίζεται πάνω στον σταθερό χτύπο.','<b>Μη βιάζεσαι στο όγδοο.</b> Το συνηθισμένο λάθος είναι να κοντύνεις το παρεστιγμένο τέταρτο και να παίξεις το όγδοο νωρίς. Κράτα το «2» μέσα σου ολόκληρο.','<b>Τραγούδα τον ρυθμό.</b> Στο «jin-gle all the way» το ρυθμό τον ξέρεις ήδη από το αυτί. Το χαρτί απλώς σου δείχνει πώς γράφεται κάτι που ήδη τραγουδάς.'],
          en:['<b>First without the dot.</b> Play the spot as two quarter notes instead of “dotted quarter-eighth”, then start “delaying” the second note to the “and”. Rhythm is built on the steady beat.','<b>Do not rush the eighth.</b> The usual mistake is to shorten the dotted quarter and play the eighth early. Keep the whole “2” inside you.','<b>Sing the rhythm.</b> On “jin-gle all the way” you already know the rhythm by ear. The paper just shows you how to write something you already sing.']},
 practice:{el:['Χτύπα με το χέρι: «παρεστιγμένο τέταρτο-όγδοο-μισό» τέσσερις φορές, λέγοντας «1 – (2) – και 3 – 4».','Παίξε το «Βαλς με τελείες» με μετρονόμο στα 84 και κράτα κάθε παρεστιγμένο μισό ως το «3».','Παίξε το ρεφρέν του <i>Jingle Bells</i>, πρώτα αργά (♩ = 72) και μετά πιο γρήγορα.','Γράψε σε χαρτί δύο μέτρα 4/4 που να έχουν παρεστιγμένο τέταρτο και όγδοο, και παίξε τα σε νότες της θέσης του {C}.'],
           en:['Tap with your hand: “dotted quarter-eighth-half” four times, saying “1 – (2) – and 3 – 4”.','Play “Waltz with dots” with a metronome at 84 and hold every dotted half to “3”.','Play the chorus of <i>Jingle Bells</i>, first slowly (♩ = 72), then faster.','On paper, write two bars of 4/4 that include a dotted quarter and an eighth, and play them with notes of {C} position.']},
 quiz:{el:[['Πόσους χτύπους κρατάει ένα παρεστιγμένο μισό;',['Δύο','Τρεις','Τέσσερις'],1,'Μισό = 2 χτύποι· η τελεία προσθέτει το μισό του, 1. Σύνολο 3.'],
   ['Πόσο κρατάει ένα παρεστιγμένο τέταρτο;',['1½ χτύπο','2 χτύπους','½ χτύπο'],0,'Τέταρτο = 1 χτύπος· η τελεία προσθέτει ½. Μαζί με το όγδοο που ακολουθεί γεμίζουν δύο χτύπους.'],
   ['Παρεστιγμένο τέταρτο στο «1». Πού πέφτει το όγδοο που ακολουθεί;',['Στο «2»','Στο «και» μετά το 2','Στο «3»'],1,'Το παρεστιγμένο τέταρτο κρατάει το 1, το 2 και μισό χτύπο ακόμη· το όγδοο μπαίνει στο «και» του 2.']],
  en:[['How many beats does a dotted half note last?',['Two','Three','Four'],1,'Half note = 2 beats; the dot adds half of that, 1. Total 3.'],
   ['How long does a dotted quarter last?',['1½ beats','2 beats','½ beat'],0,'Quarter = 1 beat; the dot adds ½. With the eighth that follows they fill two beats.'],
   ['A dotted quarter on “1”. Where does the following eighth land?',['On “2”','On the “and” after 2','On “3”'],1,'The dotted quarter lasts through 1, 2 and half a beat more; the eighth comes in on the “and” of 2.']]},
 teacher:[
  {el:'<i>Jingle Bells</i>: James Lord Pierpont (1822–1893), έκδοση 16 Σεπτεμβρίου 1857 (Oliver Ditson, Βοστόνη) ως <i>The One Horse Open Sleigh</i>: ελεύθερο. Μπαίνει μόνο το ρεφρέν, χωρίς στίχους, σε {C}. Το «Oh what fun» (μέτρο 5) γράφτηκε σε ίσα τέταρτα για απλότητα· σε κάποιες εκδοχές έχει κι εκεί παρεστιγμένο.',en:'<i>Jingle Bells</i>: James Lord Pierpont (1822–1893), published 16 September 1857 (Oliver Ditson, Boston) as <i>The One Horse Open Sleigh</i>: public domain. Only the chorus, without lyrics, in {C}. “Oh what fun” (bar 5) is written in even quarters for simplicity; some versions dot it too.'},
  {el:'Η διπλή τελεία αναφέρεται μόνο στη «Μουσική παιδεία». Πηγές: Wikipedia, Dotted note (10ος αι., διπλή τελεία από τα μέσα του 18ου) και Leopold Mozart (1756). Δεν αποδίδουμε την εφεύρεσή της σε κάποιο πρόσωπο, γιατί δεν βρήκα επιβεβαίωση.',en:'The double dot is mentioned only in the culture sidebar. Sources: Wikipedia, Dotted note (10th c.; double dots from the mid-18th c.) and Leopold Mozart (1756). We do not credit its invention to anyone, as I found no confirmation.'},
  {el:'Το «Βαλς με τελείες» είναι παραλλαγή του «Μικρού βαλς» (μάθημα 16) για να συνδεθούν τα δύο μαθήματα.',en:'“Waltz with dots” is a variant of “Little waltz” (lesson 16), to connect the two lessons.'}]},

23:{
 ex:['phA','phB','ode'],
 goals:{el:['Να παίζεις ολόκληρη την <i>Ωδή στη χαρά</i> με το δεξί, στον πραγματικό της ρυθμό','Να βρίσκεις τη μορφή ενός κομματιού: ποιες φράσεις επαναλαμβάνονται','Να μελετάς πρώτα τα δύσκολα σημεία, χωριστά','Να παίζεις από την αρχή ως το τέλος χωρίς να σταματάς'],
        en:['Play the whole <i>Ode to Joy</i> with the right hand, in its real rhythm','Find the form of a piece: which phrases repeat','Practise the hard spots first, on their own','Play from beginning to end without stopping']},
 lede:{el:'Ό,τι έμαθες σε αυτό το επίπεδο συναντιέται σε μία μελωδία: νότες στο κλειδί του Σολ, βήματα και πηδήματα, μισά, όγδοα, ένα παρεστιγμένο τέταρτο. Η μελωδία είναι από τις πιο γνωστές του κόσμου, και σήμερα θα την παίξεις ολόκληρη, όπως την έγραψε ο Μπετόβεν.',
       en:'Everything you learned in this level meets in one melody: notes in the treble clef, steps and skips, half notes, eighth notes, a dotted quarter. The melody is one of the best known in the world, and today you will play all of it, in Beethoven’s own rhythm.'},
 body:H=>[
  H.sec({el:'Η μορφή: τέσσερις φράσεις',en:'The form: four phrases'}),
  H.p({el:'Στο μάθημα 11 έπαιξες το πρώτο μισό της μελωδίας με απλοποιημένο ρυθμό. Ολόκληρη, η <i>Ωδή</i> έχει <b>τέσσερις φράσεις</b> των τεσσάρων μέτρων. Πριν παίξεις οτιδήποτε, κοίτα την παρτιτούρα και ψάξε ποιες μοιάζουν:',
       en:'In lesson 11 you played the first half of the melody in a simplified rhythm. In full, the <i>Ode</i> has <b>four phrases</b> of four bars each. Before you play anything, look at the score and find which ones are alike:'}),
  H.ul([{el:'<b>Φράση 1 (Α)</b>: ανεβαίνει και κατεβαίνει με βήματα, και σταματά «ανοιχτά» στο {D}, σαν ερώτηση.',en:'<b>Phrase 1 (A)</b>: climbs and falls by steps, and stops “open” on {D}, like a question.'},
   {el:'<b>Φράση 2 (Α′)</b>: ίδια με την πρώτη, αλλά κλείνει στο {C}, σαν απάντηση.',en:'<b>Phrase 2 (A′)</b>: the same as the first, but it closes on {C}, like an answer.'},
   {el:'<b>Φράση 3 (Β)</b>: καινούργια. Έχει όγδοα, πηδήματα, και φτάνει σε ένα χαμηλό {G}3.',en:'<b>Phrase 3 (B)</b>: new. It has eighth notes, skips, and reaches a low {G}3.'},
   {el:'<b>Φράση 4 (Α′)</b>: ξανά η δεύτερη φράση, για να κλείσει το τραγούδι.',en:'<b>Phrase 4 (A′)</b>: the second phrase again, to end the song.'}]),
  H.p({el:'Δεκαέξι μέτρα στο χαρτί, αλλά μόνο <b>δύο ιδέες</b> να μάθεις: την Α και τη Β. Αυτό λέγεται <b>μορφή</b> του κομματιού: Α Α′ Β Α′. Οι μουσικοί ψάχνουν πάντα πρώτα τη μορφή, γιατί έτσι η δουλειά μειώνεται στο μισό.',
       en:'Sixteen bars on paper, but only <b>two ideas</b> to learn: A and B. This is the <b>form</b> of the piece: A A′ B A′. Musicians always look for the form first, because it halves the work.'}),
  H.sec({el:'Τα δύσκολα σημεία, χωριστά',en:'The hard spots, on their own'}),
  H.p({el:'Ένας έμπειρος μουσικός δεν μελετά ένα κομμάτι από την αρχή ως το τέλος ξανά και ξανά. Βρίσκει τα <b>δύσκολα σημεία</b> και τα δουλεύει πρώτα, μόνα τους. Στην <i>Ωδή</i> είναι τρία:',
       en:'An experienced musician does not practise a piece from beginning to end over and over. They find the <b>hard spots</b> and work on them first, on their own. In the <i>Ode</i> there are three:'}),
  H.ol([{el:'<b>Το τέλος κάθε φράσης Α</b>: παρεστιγμένο τέταρτο, όγδοο, μισό. Μέτρα «1 – (2) – και 3-4», όπως στο μάθημα 22.',en:'<b>The end of each A phrase</b>: dotted quarter, eighth, half note. Count “1 – (2) – and 3-4”, as in lesson 22.'},
   {el:'<b>Τα όγδοα της φράσης Β</b>: {D} {E}-{F} {E} {C}. Τα δύο όγδοα, {E}-{F}, παίζονται ελαφριά, μέσα σε έναν χτύπο.',en:'<b>The eighth notes in phrase B</b>: {D} {E}-{F} {E} {C}. The two eighths, {E}-{F}, are light, within one beat.'},
   {el:'<b>Το χαμηλό {G}3</b> στο τέλος της Β. Είναι κάτω από τη θέση του {C}: το παίζει ο <b>αντίχειρας του αριστερού χεριού</b>, που στη θέση του {C} κάθεται ακριβώς εκεί. Γι’ αυτό γράφεται στο κάτω πεντάγραμμο.',en:'<b>The low {G}3</b> at the end of B. It is below {C} position: the <b>left-hand thumb</b> plays it, since in {C} position it sits right there. That is why it is written on the lower staff.'}]),
  H.ex('seq',{id:'phA',title:{el:'Το τέλος της φράσης Α',en:'The end of phrase A'},hand:'R',seqs:[{notes:'C4 C4 D4 E4 E4 D4 D4',fingers:[1,1,2,3,3,2,2],label:{el:'Ερώτηση',en:'Question'}},{notes:'C4 C4 D4 E4 D4 C4 C4',fingers:[1,1,2,3,2,1,1],label:{el:'Απάντηση',en:'Answer'}}],text:{el:'Παίξε τα δύο τελειώματα με τα σωστά δάχτυλα. Στο αληθινό πιάνο μέτρα «1 – (2) – και 3-4» στο παρεστιγμένο.',en:'Play the two endings with the right fingers. On a real piano count “1 – (2) – and 3-4” on the dotted note.'}}),
  H.ex('seq',{id:'phB',title:{el:'Η φράση Β',en:'Phrase B'},hand:'R',seqs:[{notes:'D4 D4 E4 C4 D4 E4 F4 E4 C4',fingers:[2,2,3,1,2,3,4,3,1]},{notes:'D4 E4 F4 E4 D4 C4 D4',fingers:[2,3,4,3,2,1,2]}],text:{el:'Η φράση Β σε δύο κομμάτια. Το {G}3 που ακολουθεί το παίζει το αριστερό χέρι, γι’ αυτό δεν είναι εδώ.',en:'Phrase B in two pieces. The {G}3 that follows is played by the left hand, so it is not here.'}}),
  H.sec({el:'Ολόκληρη, χωρίς να σταματάς',en:'All of it, without stopping'}),
  H.p({el:'Τώρα ένωσε τα κομμάτια. Ο στόχος αυτού του μαθήματος είναι ένας: να φτάσεις από την αρχή ως το τέλος <b>χωρίς να σταματήσεις</b>. Αν παίξεις μια λάθος νότα, μη γυρίσεις πίσω· συνέχισε στον χτύπο. Ένα κομμάτι με ένα λάθος αλλά σταθερό ρυθμό ακούγεται μουσική· ένα κομμάτι που σταματά συνέχεια, όχι.',
       en:'Now join the pieces. This lesson has one goal: to get from beginning to end <b>without stopping</b>. If you play a wrong note, do not go back; carry on with the beat. A piece with one mistake but a steady pulse sounds like music; a piece that keeps stopping does not.'}),
  H.p({el:'Ξεκίνα πολύ αργά, με τον ρυθμιστή του τέμπο στο αριστερό άκρο, και άνοιξε το μετρονόμο. Ανέβασε το τέμπο μόνο όταν παίζεις δύο φορές στη σειρά χωρίς σταμάτημα.',
       en:'Start very slowly, with the tempo slider far to the left, and turn on the metronome. Raise the tempo only when you play it twice in a row without stopping.'}),
  H.ex('piece',{id:'ode',title:{el:'Ωδή στη χαρά',en:'Ode to Joy'},sub:{el:'L. van Beethoven, Συμφωνία αρ. 9 (1824) · ολόκληρη η μελωδία, διασκευή για αρχάριους',en:'L. van Beethoven, Symphony No. 9 (1824) · the complete melody, arranged for beginners'},metronome:true,
   abc:`X:1
   M:4/4
   L:1/4
   Q:1/4=84
   K:C
   V:1
   !3!E E !4!F !5!G | G F E D | !1!C C !2!D !3!E | E3/2 D/ D2 |
   E E F G | G F E D | C C D E | D3/2 C/ C2 |
   !2!D D !3!E !1!C | D E/F/ E C | D E/F/ E D | C D z2 |
   !3!E E F G | G F E D | C C D E | D3/2 C/ C2 |]
   V:2 clef=bass
   z4 | z4 | z4 | z4 |
   z4 | z4 | z4 | z4 |
   z4 | z4 | z4 | z2 !1!G,2 |
   z4 | z4 | z4 | z4 |]`,
   text:{el:'Δεξί χέρι στη θέση του {C}· το αριστερό ακουμπά επίσης στη θέση του {C}, έτοιμο για ένα μόνο {G}3 στο 12ο μέτρο. Άκου πρώτα, μετά «Παίξε εσύ» με «Και τα δύο χέρια».',en:'Right hand in {C} position; the left hand also rests in {C} position, ready for a single {G}3 in bar 12. Listen first, then “You play” with “Both hands”.'}}),
  H.note({el:'Ο Μπετόβεν δεν άκουσε το χειροκρότημα',en:'Beethoven did not hear the applause'},{el:'Η Ένατη Συμφωνία παίχτηκε πρώτη φορά στις 7 Μαΐου 1824, στο θέατρο Kärntnertor της Βιέννης. Ο Μπετόβεν ήταν πάνω στη σκηνή και κρατούσε τον χρόνο, αλλά ήταν σχεδόν εντελώς κουφός. Όταν τελείωσε η μουσική, η κοντράλτο Καρολίνε Ούνγκερ τον γύρισε απαλά προς το κοινό, για να δει το χειροκρότημα που δεν μπορούσε να ακούσει. Οι μαρτυρίες διαφωνούν για το αν αυτό έγινε στο τέλος του δεύτερου μέρους ή στο τέλος της συμφωνίας.',
       en:'The Ninth Symphony was first performed on 7 May 1824, at the Kärntnertor theatre in Vienna. Beethoven was on stage beating time, but he was almost completely deaf. When the music ended, the contralto Caroline Unger gently turned him round to face the audience, so he could see the applause he could not hear. Accounts differ on whether this happened at the end of the second movement or of the whole symphony.'})],
 culture:{el:'Το 2001 η UNESCO έγραψε το χειρόγραφο της Ένατης Συμφωνίας στο Μητρώο «Μνήμη του Κόσμου», τον κατάλογο με τα έγγραφα που θεωρούνται κληρονομιά όλης της ανθρωπότητας. Ήταν η πρώτη παρτιτούρα που μπήκε σε αυτόν, και φυλάσσεται στην Κρατική Βιβλιοθήκη του Βερολίνου. Μπορείς να δεις ελεύθερα σαρωμένα αντίγραφα της παρτιτούρας στο IMSLP: οι σελίδες που κρατάς σήμερα μπροστά σου, απλοποιημένες, ξεκινούν από εκεί.',
          en:'In 2001 UNESCO added the manuscript of the Ninth Symphony to its Memory of the World Register, the list of documents considered the heritage of all humanity. It was the first musical score to be included, and it is kept at the Berlin State Library. You can see freely scanned copies of the score on IMSLP: the pages in front of you today, simplified, start there.'},
 terms:{l23_form:{match:{el:['μορφή'],en:['form']},def:{el:'Η αρχιτεκτονική ενός κομματιού: ποιες φράσεις επαναλαμβάνονται και ποιες είναι καινούργιες, π.χ. Α Α′ Β Α′.',en:'The architecture of a piece: which phrases repeat and which are new, e.g. A A′ B A′.'}}},
 takeaways:{el:['Ψάξε πρώτα τη μορφή: η <i>Ωδή</i> είναι Α Α′ Β Α′.','Μελέτησε τα δύσκολα σημεία χωριστά, πριν από όλο το κομμάτι.','Η Α ρωτά (τελειώνει στο {D}), η Α′ απαντά (τελειώνει στο {C}).','Ο στόχος είναι να μη σταματάς: ο χτύπος συνεχίζει, ακόμη και μετά από ένα λάθος.'],
            en:['Look for the form first: the <i>Ode</i> is A A′ B A′.','Practise the hard spots on their own, before the whole piece.','A asks (ends on {D}), A′ answers (ends on {C}).','The goal is not to stop: the beat goes on, even after a mistake.']},
 secrets:{el:['<b>Μελέτα ανάποδα.</b> Μάθε πρώτα την τελευταία φράση, μετά την προτελευταία, και ούτω καθεξής. Έτσι κάθε φορά που παίζεις, πηγαίνεις προς κάτι που ξέρεις καλύτερα, και το τέλος είναι το πιο σίγουρο κομμάτι σου.','<b>Τραγούδα τη Β.</b> Η φράση Β είναι η πιο ρυθμικά πλούσια. Τραγούδησέ τη με «τα» και «τι-τι» για τα όγδοα πριν την παίξεις.','<b>Η μουσική δεν περιμένει.</b> Σε μια συναυλία δεν υπάρχει «ξανά από την αρχή». Μάθε από νωρίς να συνεχίζεις μετά από ένα λάθος· είναι δεξιότητα, και εξασκείται.'],
          en:['<b>Practise backwards.</b> Learn the last phrase first, then the one before, and so on. That way every time you play, you are heading into something you know better, and the ending is your safest part.','<b>Sing phrase B.</b> Phrase B is the richest in rhythm. Sing it with “ta” and “ti-ti” for the eighths before you play it.','<b>Music does not wait.</b> In a concert there is no “from the top again”. Learn early to keep going after a mistake; it is a skill, and it can be practised.']},
 practice:{el:['Σημείωσε με μολύβι στην παρτιτούρα Α, Α′, Β, Α′ πάνω από κάθε φράση.','Μελέτησε τη Β μόνη της, πρώτα τα δύο μέτρα με τα όγδοα, με μετρονόμο στα 60.','Παίξε ολόκληρη την <i>Ωδή</i> τρεις φορές στη σειρά χωρίς να σταματήσεις, όσο αργά χρειάζεται.','Ηχογράφησε τον εαυτό σου με το κινητό και άκου: πού χάθηκε ο χτύπος;'],
           en:['Mark A, A′, B, A′ in pencil above each phrase of the score.','Practise B on its own, first the two bars with eighths, with a metronome at 60.','Play the whole <i>Ode</i> three times in a row without stopping, as slowly as you need.','Record yourself on your phone and listen: where did the beat get lost?']},
 quiz:{el:[['Ποια είναι η μορφή της <i>Ωδής στη χαρά</i>;',['Α Β Γ Δ','Α Α′ Β Α′','Α Β Α Β'],1,'Δύο σχεδόν ίδιες φράσεις Α, μια καινούργια Β, και ξανά η Α′ στο τέλος.'],
   ['Παίζεις και κάνεις ένα λάθος στο 6ο μέτρο. Τι κάνεις;',['Γυρίζω στην αρχή','Συνεχίζω στον χτύπο','Σταματώ και διορθώνω τη νότα'],1,'Ο στόχος είναι η συνέχεια. Σημείωσε το σημείο και μελέτησέ το χωριστά μετά.'],
   ['Ποιο χέρι παίζει το χαμηλό {G}3 στο τέλος της φράσης Β;',['Το δεξί, με το 1','Το αριστερό, με τον αντίχειρα','Το δεξί, με το 5'],1,'Στη θέση του {C} ο αντίχειρας του αριστερού κάθεται στο {G}3, γι’ αυτό η νότα γράφεται στο κάτω πεντάγραμμο.']],
  en:[['What is the form of <i>Ode to Joy</i>?',['A B C D','A A′ B A′','A B A B'],1,'Two almost identical A phrases, a new B, and A′ again at the end.'],
   ['You play and make a mistake in bar 6. What do you do?',['Go back to the start','Carry on with the beat','Stop and fix the note'],1,'The goal is continuity. Mark the spot and practise it separately afterwards.'],
   ['Which hand plays the low {G}3 at the end of phrase B?',['The right, with 1','The left, with the thumb','The right, with 5'],1,'In {C} position the left thumb sits on {G}3, which is why the note is written on the lower staff.']]},
 teacher:[
  {el:'Η μελωδία μεταφέρθηκε από τη ρε μείζονα του πρωτοτύπου σε ντο μείζονα, για τη θέση του {C}. Στην επανέκθεση ο Μπετόβεν μπαίνει έναν χτύπο νωρίτερα με συγκοπή· εδώ απλοποιήθηκε σε κανονική είσοδο (οι συγκοπές έρχονται στο μάθημα 35). Το {G}3 του μέτρου 12 πάει στο αριστερό χέρι.',en:'The melody is transposed from the original D major to C major for {C} position. In the reprise Beethoven enters a beat early with a syncopation; here it is simplified to a regular entry (syncopation comes in lesson 35). The {G}3 in bar 12 goes to the left hand.'},
  {el:'Επικάλυψη: το μάθημα 11 (Επίπεδο 1) χρησιμοποιεί ήδη την <i>Ωδή</i> (πρώτο μισό, ρυθμός απλοποιημένος) και το 12 με τα χέρια εναλλάξ, με «Μουσική παιδεία» για τον ύμνο της Ευρώπης. Εδώ αποφεύγουμε την επανάληψη: ολόκληρη η μελωδία, πραγματικός ρυθμός, και «Μουσική παιδεία» για την πρεμιέρα και το χειρόγραφο (UNESCO 2001).',en:'Overlap: lesson 11 (Level 1) already uses the <i>Ode</i> (first half, simplified rhythm) and lesson 12 with hands taking turns, with a culture sidebar on the anthem of Europe. Here we avoid repeating it: the complete melody, the real rhythm, and culture on the premiere and the manuscript (UNESCO 2001).'},
  {el:'Πηγή: Wikipedia, Symphony No. 9 (Beethoven): 7 Μαΐου 1824, Theater am Kärntnertor, Caroline Unger, UNESCO 2001, Staatsbibliothek zu Berlin.',en:'Source: Wikipedia, Symphony No. 9 (Beethoven): 7 May 1824, Theater am Kärntnertor, Caroline Unger, UNESCO 2001, Berlin State Library.'}]},

24:{
 range:['C2','C6'],
 ex:['sr1','sr2','sr3','sr4'],
 goals:{el:['Να έχεις μια σταθερή διαδικασία μισού λεπτού πριν παίξεις κάτι άγνωστο','Να διαλέγεις τέμπο που σου επιτρέπει να μη σταματήσεις','Να κρατάς το μάτι ένα βήμα μπροστά από το χέρι','Να διαβάζεις τέσσερα άγνωστα κομματάκια χωρίς να σταματήσεις'],
        en:['Have a steady thirty-second routine before you play something new','Choose a tempo that lets you not stop','Keep your eye one step ahead of your hand','Read four unknown little pieces without stopping']},
 lede:{el:'Ανάγνωση με την πρώτη ματιά σημαίνει να παίζεις μια μουσική που δεν έχεις ξαναδεί, την πρώτη φορά που τη βλέπεις. Ακούγεται σαν μαγεία, αλλά είναι δεξιότητα, όπως το να διαβάζεις δυνατά ένα άγνωστο κείμενο. Και όπως κάθε δεξιότητα, χτίζεται λίγο λίγο, κάθε μέρα.',
       en:'Sight-reading means playing music you have never seen, the first time you see it. It sounds like magic, but it is a skill, like reading an unknown text aloud. And like every skill, it is built a little at a time, every day.'},
 body:H=>[
  H.sec({el:'Μισό λεπτό πριν παίξεις',en:'Thirty seconds before you play'}),
  H.p({el:'Στην <b>ανάγνωση με την πρώτη ματιά</b> ο καλός αναγνώστης δεν αρχίζει να παίζει αμέσως. Κοιτάζει πρώτα τη σελίδα για λίγα δευτερόλεπτα, με μια σταθερή σειρά ερωτήσεων. Μάθε τη απέξω:',
       en:'In <b>sight-reading</b>, a good reader does not start playing at once. First they look at the page for a few seconds, with a fixed order of questions. Learn it by heart:'}),
  H.ol([{el:'<b>Κλειδί.</b> Σολ, Φα, ή και τα δύο;',en:'<b>Clef.</b> Treble, bass, or both?'},
   {el:'<b>Ρυθμικός δείκτης.</b> Πόσοι χτύποι σε κάθε μέτρο;',en:'<b>Time signature.</b> How many beats in each bar?'},
   {el:'<b>Θέση του χεριού.</b> Ποια είναι η πρώτη νότα; Ποια η πιο ψηλή και ποια η πιο χαμηλή; Χωράνε όλες στη θέση του {C};',en:'<b>Hand position.</b> What is the first note? Which is the highest and the lowest? Do they all fit in {C} position?'},
   {el:'<b>Ρυθμός.</b> Βρες το πιο δύσκολο μέτρο και χτύπησέ το μία φορά στο γόνατο.',en:'<b>Rhythm.</b> Find the hardest bar and tap it once on your knee.'},
   {el:'<b>Σχήματα.</b> Υπάρχουν επαναλήψεις; Σκάλες; Πηδήματα;',en:'<b>Shapes.</b> Are there repeats? Staircases? Skips?'},
   {el:'<b>Τέμπο.</b> Διάλεξε ένα τέμπο τόσο αργό ώστε να παίξεις και το πιο δύσκολο μέτρο χωρίς να σταματήσεις. Μέτρα ένα μέτρο φωναχτά και ξεκίνα.',en:'<b>Tempo.</b> Choose a tempo slow enough to play even the hardest bar without stopping. Count one bar aloud and begin.'}]),
  H.sec({el:'Οι δύο χρυσοί κανόνες',en:'The two golden rules'}),
  H.p({el:'<b>Πρώτος κανόνας: μη σταματάς.</b> Στην ανάγνωση με την πρώτη ματιά ο χτύπος είναι πιο σημαντικός από τις νότες. Αν χάσεις μια νότα, άφησέ τη και πιάσε την επόμενη στη θέση της. Αν χαθείς τελείως, βρες την αρχή του επόμενου μέτρου.',
       en:'<b>First rule: do not stop.</b> In sight-reading the beat matters more than the notes. If you miss a note, let it go and catch the next one in its place. If you are completely lost, find the start of the next bar.'}),
  H.p({el:'<b>Δεύτερος κανόνας: το μάτι μπροστά.</b> Τη στιγμή που παίζεις μια νότα, το μάτι κοιτάζει ήδη την επόμενη, ή και τις δύο επόμενες. Τα χέρια παίζουν αυτό που το μάτι διάβασε λίγο πριν. Στην αρχή το μάτι θα είναι μόλις μία νότα μπροστά· με τον καιρό η απόσταση μεγαλώνει.',
       en:'<b>Second rule: eyes ahead.</b> While you play one note, your eye is already on the next, or the next two. The hands play what the eye read a moment before. At first your eye will be just one note ahead; with time the gap grows.'}),
  H.p({el:'Ένα ακόμη μυστικό: <b>μην κοιτάς τα χέρια</b>. Στη θέση του {C} δεν χρειάζεται. Κάθε φορά που το μάτι κατεβαίνει στα πλήκτρα, χάνει τη θέση του στη σελίδα και πρέπει να την ξαναβρεί.',
       en:'One more secret: <b>do not look at your hands</b>. In {C} position there is no need. Every time your eye drops to the keys, it loses its place on the page and has to find it again.'}),
  H.sec({el:'Τέσσερα άγνωστα κομματάκια',en:'Four unknown little pieces'}),
  H.p({el:'Για κάθε κομματάκι: κάνε τη διαδικασία του μισού λεπτού, χαμήλωσε το τέμπο, και πάτα <b>«Παίξε εσύ»</b> χωρίς να ακούσεις πρώτα. Αυτό είναι το τεστ: να διαβάσεις χωρίς να έχεις ακούσει. Μετά άκου το για να ελέγξεις.',
       en:'For each little piece: do the thirty-second routine, lower the tempo, and press <b>“You play”</b> without listening first. That is the test: to read without having heard it. Then listen to check.'}),
  H.ex('piece',{id:'sr1',title:{el:'Ανάγνωση 1',en:'Sight-reading 1'},sub:{el:'κλειδί του Σολ · 4/4',en:'treble clef · 4/4'},
   abc:`X:1
   M:4/4
   L:1/4
   Q:1/4=72
   K:C
   E F G2 | F E D2 | E D C E | D4 |
   E G F D | E C D2 | E F D G | C4 |]`,text:{el:'Τέταρτα, μισά, ένα ολόκληρο. Πρώτα η διαδικασία, μετά «Παίξε εσύ».',en:'Quarters, halves, a whole note. First the routine, then “You play”.'}}),
  H.ex('piece',{id:'sr2',title:{el:'Ανάγνωση 2',en:'Sight-reading 2'},sub:{el:'κλειδί του Σολ · 3/4',en:'treble clef · 3/4'},
   abc:`X:1
   M:3/4
   L:1/4
   Q:1/4=96
   K:C
   G E C | D2 E | F D B, | C3 |
   E F G | F2 D | E D z | C3 |]`,text:{el:'Ένα βαλς, με μια παύση. Πρόσεξε την πιο χαμηλή νότα του 3ου μέτρου: βγαίνει έξω από τη θέση του {C}. Αποφάσισε από πριν ποιο δάχτυλο θα την παίξει.',en:'A waltz, with one rest. Watch the lowest note in bar 3: it lies outside {C} position. Decide beforehand which finger will play it.'}}),
  H.ex('piece',{id:'sr3',title:{el:'Ανάγνωση 3',en:'Sight-reading 3'},sub:{el:'κλειδί του Φα · 4/4',en:'bass clef · 4/4'},
   abc:`X:1
   M:4/4
   L:1/4
   Q:1/4=72
   K:C clef=bass
   C, E, G,2 | F, E, D,2 | E, F, G, E, | C,4 |]`,text:{el:'Για το αριστερό χέρι. Βρες πρώτα το {F}3 (ανάμεσα στις τελείες) και δες σε ποια νότα αρχίζεις.',en:'For the left hand. Find {F}3 first (between the dots) and see which note you start on.'}}),
  H.ex('piece',{id:'sr4',title:{el:'Ανάγνωση 4',en:'Sight-reading 4'},sub:{el:'κλειδί του Σολ · όγδοα και παρεστιγμένα',en:'treble clef · eighths and dots'},
   abc:`X:1
   M:4/4
   L:1/8
   Q:1/4=66
   K:C
   C2 D2 E2 FE | D4 G4 | E3 D C2 E2 | D2 C2 C4 |]`,text:{el:'Το πιο δύσκολο. Πριν παίξεις, χτύπησε στο γόνατο το 1ο και το 3ο μέτρο. Τέμπο αργό: καλύτερα αργά και χωρίς στάση, παρά γρήγορα με στάσεις.',en:'The hardest one. Before you play, tap bars 1 and 3 on your knee. Slow tempo: better slow without stops than fast with stops.'}})],
 culture:{el:'Τι κάνουν διαφορετικά οι καλοί αναγνώστες; Έρευνες με συσκευές που καταγράφουν πού κοιτάζει το μάτι έδειξαν ότι οι πολύ έμπειροι μουσικοί κοιτάζουν <b>πιο μπροστά</b> στην παρτιτούρα από τους αρχάριους, και κρατούν στη μνήμη τις νότες ώσπου να τις παίξουν. Διαβάζουν επίσης συχνά ολόκληρα σχήματα, σκάλες ή γνωστές συγχορδίες, σαν μία μονάδα, όπως διαβάζουμε λέξεις και όχι γράμματα. Οι μουσικοί του στούντιο ηχογραφούν συχνά με την πρώτη λήψη, πάνω σε μουσική που μόλις είδαν. Κι όμως, σε μια έρευνα του 1998 το 86% των δασκάλων πιάνου είπε ότι η ανάγνωση με την πρώτη ματιά είναι πολύ σημαντική, ενώ μόνο το 7% τη δίδασκε συστηματικά. Αυτό το μάθημα είναι η αρχή αυτής της συστηματικής εξάσκησης.',
          en:'What do good readers do differently? Studies with devices that track where the eye looks have shown that highly skilled musicians look <b>further ahead</b> in the score than beginners, and keep the notes in memory until they play them. They also often read whole shapes, scales or familiar chords, as a single unit, the way we read words and not letters. Studio musicians often record on the first take, from music they have only just seen. And yet in a 1998 study, 86% of piano teachers said sight-reading was highly important, while only 7% taught it systematically. This lesson is the start of that systematic practice.'},
 terms:{l24_sr:{match:{el:['ανάγνωση με την πρώτη ματιά','Ανάγνωση με την πρώτη ματιά'],en:['sight-reading','Sight-reading']},def:{el:'Παίζεις μουσική που δεν έχεις ξαναδεί, την πρώτη φορά που τη βλέπεις· στα ιταλικά <i>a prima vista</i>.',en:'Playing music you have never seen, the first time you see it; in Italian <i>a prima vista</i>.'}}},
 takeaways:{el:['Πριν παίξεις: κλειδί, ρυθμικός δείκτης, θέση, ρυθμός, σχήματα, τέμπο.','Μη σταματάς: ο χτύπος είναι πιο σημαντικός από τις νότες.','Το μάτι πάντα ένα βήμα μπροστά από το χέρι.','Μην κοιτάς τα χέρια· η θέση στη σελίδα χάνεται.','Λίγη ανάγνωση κάθε μέρα, πάντα με καινούργια μουσική.'],
            en:['Before you play: clef, time signature, position, rhythm, shapes, tempo.','Do not stop: the beat matters more than the notes.','The eye always one step ahead of the hand.','Do not look at your hands; you lose your place on the page.','A little reading every day, always with new music.']},
 secrets:{el:['<b>Πολλά εύκολα, όχι λίγα δύσκολα.</b> Η ανάγνωση βελτιώνεται με πολλή μουσική πολύ πιο εύκολη από το επίπεδό σου. Δέκα απλά κομματάκια την εβδομάδα κάνουν περισσότερα από ένα δύσκολο.','<b>Ένα μολύβι κάτω από τη γραμμή.</b> Αν το μάτι σου «πέφτει» στη νότα που παίζεις, σύρε ένα μολύβι κάτω από το πεντάγραμμο, λίγο πιο μπροστά από εκεί που παίζεις. Το μάτι θα το ακολουθεί.','<b>Διάβασε παρέα.</b> Τα ντουέτα με έναν δάσκαλο ή φίλο είναι η καλύτερη εξάσκηση: ο άλλος δεν σταματά, άρα ούτε εσύ.'],
          en:['<b>Lots of easy, not a little hard.</b> Reading improves with plenty of music far easier than your level. Ten simple pieces a week do more than one hard one.','<b>A pencil under the line.</b> If your eye keeps “falling” onto the note you are playing, move a pencil under the staff, a little ahead of where you play. Your eye will follow it.','<b>Read with someone.</b> Duets with a teacher or friend are the best practice: the other player does not stop, so neither do you.']},
 practice:{el:['Γράψε τη διαδικασία του μισού λεπτού σε ένα χαρτάκι και κόλλησέ το στο αναλόγιο.','Κάθε μέρα αυτής της εβδομάδας, διάβασε ένα κομματάκι που δεν έχεις ξαναδεί (π.χ. από μια παλιά μέθοδο για αρχάριους) και παίξε το μία φορά μόνο, χωρίς να σταματήσεις.','Ξαναπαίξε τα τέσσερα κομματάκια του μαθήματος σε τρεις μέρες: είναι ακόμη «άγνωστα»; Αν όχι, βρες καινούργια.','Ζήτα από κάποιον να σου κρατάει τον χτύπο με παλαμάκια ενώ διαβάζεις. Αν σταματήσεις, εκείνος συνεχίζει.'],
           en:['Write the thirty-second routine on a card and stick it on your music stand.','Every day this week, read one little piece you have never seen (for example from an old beginner method) and play it once only, without stopping.','Replay the lesson’s four pieces in three days: are they still “unknown”? If not, find new ones.','Ask someone to clap the beat while you read. If you stop, they keep going.']},
 quiz:{el:[['Στην ανάγνωση με την πρώτη ματιά, τι είναι πιο σημαντικό;',['Να μην παίξεις καμία λάθος νότα','Να κρατήσεις τον χτύπο χωρίς να σταματήσεις','Να παίξεις γρήγορα'],1,'Ο σταθερός χτύπος κρατά τη μουσική ζωντανή· μια χαμένη νότα ξεχνιέται, μια στάση όχι.'],
   ['Πού κοιτάζει το μάτι ενώ παίζεις;',['Στα πλήκτρα','Στη νότα που παίζεις','Λίγο πιο μπροστά, στις επόμενες νότες'],2,'Το μάτι διαβάζει μπροστά, και τα χέρια παίζουν αυτό που διαβάστηκε ένα βήμα πριν.'],
   ['Πώς διαλέγεις το τέμπο;',['Όσο γράφει η παρτιτούρα','Τόσο αργό ώστε να παίξεις και το πιο δύσκολο μέτρο χωρίς στάση','Όσο πιο γρήγορα μπορείς'],1,'Το σωστό τέμπο ανάγνωσης ορίζεται από το πιο δύσκολο μέτρο, όχι από το πιο εύκολο.']],
  en:[['In sight-reading, what matters most?',['Not playing a single wrong note','Keeping the beat without stopping','Playing fast'],1,'A steady beat keeps the music alive; a missed note is forgotten, a stop is not.'],
   ['Where does your eye look while you play?',['At the keys','At the note you are playing','A little ahead, at the next notes'],2,'The eye reads ahead, and the hands play what was read a step earlier.'],
   ['How do you choose the tempo?',['As marked in the score','Slow enough to play even the hardest bar without stopping','As fast as you can'],1,'The right reading tempo is set by the hardest bar, not the easiest.']]},
 teacher:[
  {el:'Τα τέσσερα κομματάκια είναι δικά μας και γραμμένα ώστε να μην μοιάζουν με τα κομμάτια του επιπέδου. Στο 2ο υπάρχει ένα {B}3, έξω από τη θέση του {C}, επίτηδες: λύσεις είναι το 1 του δεξιού με μικρή επέκταση ή ο αντίχειρας του αριστερού. Θέλεις να το αφαιρέσουμε;',en:'The four little pieces are original and written to be unlike the level’s other pieces. Piece 2 contains a {B}3, outside {C} position, on purpose: the solutions are RH 1 with a small stretch or the LH thumb. Should we remove it?'},
  {el:'Η άσκηση «piece» δεν βαθμολογεί τον χρόνο, μόνο τις νότες. Το κείμενο ζητά «Παίξε εσύ» χωρίς να ακούσει πρώτα, και με το μετρονόμο του ίδιου του μαθητή στο αληθινό πιάνο. Μια λειτουργία «ανάγνωση με χρονόμετρο/χωρίς προακρόαση» θα ήταν χρήσιμη στο εργαλείο.',en:'The piece exercise grades notes, not timing. The text asks the pupil to press “You play” without listening first, and to use a metronome on a real piano. A “timed reading / no preview” mode would be a useful toolkit feature.'},
  {el:'Πηγή «Μουσικής παιδείας»: Wikipedia, Sight-reading (eye-tracking, chunking, μουσικοί στούντιο, έρευνα Hardy 1998: 86% / 7%). Η ιστορία Λιστ–Γκριγκ (Ρώμη 1870) δεν μπαίνει εδώ, γιατί χρησιμοποιείται στο μάθημα 89.',en:'Culture source: Wikipedia, Sight-reading (eye-tracking, chunking, studio musicians, Hardy 1998 study: 86% / 7%). The Liszt–Grieg story (Rome 1870) is not used here because lesson 89 uses it.'}]},

25:{
 ex:['rhy25','partA','partB','rhody'],
 goals:{el:['Να μάθεις ένα κομμάτι μόνο από την παρτιτούρα, χωρίς να το ακούσεις πρώτα','Να ακολουθείς ένα σχέδιο μελέτης σε πέντε βήματα','Να διαβάζεις και τα δύο κλειδιά μέσα στο ίδιο κομμάτι','Να παίζεις το κομμάτι ολόκληρο, χωρίς να σταματάς'],
        en:['Learn a piece from the score alone, without hearing it first','Follow a five-step practice plan','Read both clefs within the same piece','Play the whole piece without stopping']},
 lede:{el:'Αυτή τη φορά δεν σου δείχνουμε τίποτα. Έχεις μπροστά σου μια παρτιτούρα και όλα όσα έμαθες σε αυτό το επίπεδο: κλειδιά, αξίες, μέτρα, παύσεις, βήματα και πηδήματα. Το κομμάτι είναι μια μελωδία πάνω από 270 ετών, και θα τη μάθεις μόνος σου.',
       en:'This time we show you nothing. You have a score in front of you and everything you learned in this level: clefs, values, time signatures, rests, steps and skips. The piece is a melody more than 270 years old, and you will learn it on your own.'},
 body:H=>[
  H.sec({el:'Η παρτιτούρα',en:'The score'}),
  H.p({el:'Μην πατήσεις ακόμη «Άκου». Κοίτα την παρτιτούρα παρακάτω και απάντησε μόνος σου, πριν διαβάσεις τις απαντήσεις στο τέλος του μαθήματος: Ποια κλειδιά έχει; Ποιο μέτρο; Ποιο χέρι παίζει πρώτο; Πόσες φράσεις υπάρχουν και ποιες μοιάζουν;',
       en:'Do not press “Listen” yet. Look at the score below and answer by yourself, before reading the answers at the end of the lesson: Which clefs does it have? Which time signature? Which hand plays first? How many phrases are there, and which are alike?'}),
  H.notation(`X:1
   M:4/4
   L:1/4
   K:C
   V:1
   !3!E2 E !2!D | !1!C2 C2 | !2!D2 D !4!F | !3!E D C2 |
   !5!G2 G !4!F | !3!E2 E2 | !2!D C D E | C4 |
   z4 | z4 | z4 | z4 |
   z4 | z4 | z4 | z4 |]
   V:2 clef=bass
   z4 | z4 | z4 | z4 |
   z4 | z4 | z4 | z4 |
   !3!E,2 E, !4!D, | !5!C,2 C,2 | !4!D,2 D, !2!F, | !3!E, D, C,2 |
   !1!G,2 G, !2!F, | !3!E,2 E,2 | !4!D, C, D, E, | C,4 |]`,{el:'Η μελωδία του Ρουσσώ, διασκευή για αρχάριους: πρώτα το δεξί χέρι, μετά το αριστερό μία οκτάβα πιο χαμηλά.',en:'Rousseau’s melody, arranged for beginners: first the right hand, then the left hand one octave lower.'}),
  H.sec({el:'Το σχέδιο σε πέντε βήματα',en:'The five-step plan'}),
  H.p({el:'Αυτό είναι το σχέδιο με το οποίο μαθαίνουν ένα καινούργιο κομμάτι οι μουσικοί σε όλο τον κόσμο. Θα το χρησιμοποιείς για όλη σου τη ζωή.',
       en:'This is the plan musicians all over the world use to learn a new piece. You will use it for the rest of your life.'}),
  H.ol([{el:'<b>Χάρτης.</b> Κλειδιά, μέτρο, θέση των χεριών, φράσεις. Σημείωσε με μολύβι τις φράσεις που επαναλαμβάνονται.',en:'<b>Map.</b> Clefs, time signature, hand positions, phrases. Mark repeated phrases in pencil.'},
   {el:'<b>Ρυθμός μόνος.</b> Χτύπησε τον ρυθμό με το χέρι μετρώντας φωναχτά, χωρίς νότες.',en:'<b>Rhythm alone.</b> Tap the rhythm with your hand, counting aloud, with no notes.'},
   {el:'<b>Κάθε χέρι χωριστά, κομμάτι κομμάτι.</b> Τέσσερα μέτρα τη φορά, αργά, με τα σωστά δάχτυλα.',en:'<b>Each hand separately, section by section.</b> Four bars at a time, slowly, with the right fingers.'},
   {el:'<b>Ένωσε.</b> Όλο το κομμάτι με αργό τέμπο και μετρονόμο, χωρίς να σταματάς.',en:'<b>Join.</b> The whole piece at a slow tempo with a metronome, without stopping.'},
   {el:'<b>Μουσική.</b> Τώρα μόνο άκου την ηχογράφηση και σύγκρινε. Μετά ανέβασε σιγά σιγά το τέμπο και φρόντισε τις παύσεις και τα τελειώματα των φράσεων.',en:'<b>Music.</b> Only now listen to the recording and compare. Then raise the tempo gradually and take care of the rests and phrase endings.'}]),
  H.ex('rhythm',{id:'rhy25',title:{el:'Βήμα 2: ο ρυθμός',en:'Step 2: the rhythm'},meter:[4,4],pattern:[2,1,1, 2,2],bpm:76,text:{el:'Ο ρυθμός των δύο πρώτων μέτρων, που επαναλαμβάνεται σε όλο το κομμάτι: «μισό, τέταρτο, τέταρτο» και «μισό, μισό».',en:'The rhythm of the first two bars, which comes back throughout the piece: “half, quarter, quarter” and “half, half”.'}}),
  H.ex('read',{id:'partA',title:{el:'Βήμα 3: το δεξί χέρι',en:'Step 3: the right hand'},abc:`M:4/4
   L:1/4
   K:C
   E2 E D | C2 C2 | D2 D F | E D C2 |
   G2 G F | E2 E2 | D C D E | C4 |]`,text:{el:'Το πρώτο μισό, στο κλειδί του Σολ. Θέση του {C}, 1 στο μεσαίο {C}.',en:'The first half, in the treble clef. {C} position, 1 on middle {C}.'}}),
  H.ex('read',{id:'partB',title:{el:'Βήμα 3: το αριστερό χέρι',en:'Step 3: the left hand'},abc:`M:4/4
   L:1/4
   K:C clef=bass
   E,2 E, D, | C,2 C,2 | D,2 D, F, | E, D, C,2 |
   G,2 G, F, | E,2 E,2 | D, C, D, E, | C,4 |]`,text:{el:'Το δεύτερο μισό, στο κλειδί του Φα. Θέση του {C}, 5 στο {C}3. Ίδια μελωδία, άλλο κλειδί, άλλα δάχτυλα.',en:'The second half, in the bass clef. {C} position, 5 on {C}3. The same melody, a different clef, different fingers.'}}),
  H.sec({el:'Το κομμάτι ολόκληρο',en:'The whole piece'}),
  H.ex('piece',{id:'rhody',title:{el:'Η μελωδία του Ρουσσώ',en:'Rousseau’s melody'},sub:{el:'J.-J. Rousseau, «Le devin du village» (1752), γνωστή και ως «Go Tell Aunt Rhody» · διασκευή για αρχάριους',en:'J.-J. Rousseau, “Le devin du village” (1752), also known as “Go Tell Aunt Rhody” · arranged for beginners'},metronome:true,
   abc:`X:1
   M:4/4
   L:1/4
   Q:1/4=88
   K:C
   V:1
   !3!E2 E !2!D | !1!C2 C2 | !2!D2 D !4!F | !3!E D C2 |
   !5!G2 G !4!F | !3!E2 E2 | !2!D C D E | C4 |
   z4 | z4 | z4 | z4 |
   z4 | z4 | z4 | z4 |]
   V:2 clef=bass
   z4 | z4 | z4 | z4 |
   z4 | z4 | z4 | z4 |
   !3!E,2 E, !4!D, | !5!C,2 C,2 | !4!D,2 D, !2!F, | !3!E, D, C,2 |
   !1!G,2 G, !2!F, | !3!E,2 E,2 | !4!D, C, D, E, | C,4 |]`,
   text:{el:'Βήμα 4: πάτα «Παίξε εσύ» με «Και τα δύο χέρια» και παίξε από την αρχή ως το τέλος, αργά. Βήμα 5: μόνο αφού το παίξεις, πάτα «Άκου» και σύγκρινε.',en:'Step 4: press “You play” with “Both hands” and play from beginning to end, slowly. Step 5: only after you have played it, press “Listen” and compare.'}}),
  H.note({el:'Οι απαντήσεις',en:'The answers'},{el:'Κλειδί του Σολ και κλειδί του Φα, σε μεγάλο πεντάγραμμο· μέτρο 4/4. Πρώτο παίζει το δεξί χέρι, στη θέση του {C}, για οκτώ μέτρα· μετά το αριστερό παίζει την ίδια μελωδία μία οκτάβα πιο χαμηλά. Κάθε μισό έχει δύο φράσεις των τεσσάρων μέτρων· η πρώτη τελειώνει στο {C} και η δεύτερη ξανά στο {C}, μετά από ένα πήδημα ως το {G}.',
       en:'Treble and bass clef, on a grand staff; time signature 4/4. The right hand plays first, in {C} position, for eight bars; then the left hand plays the same melody one octave lower. Each half has two four-bar phrases; the first ends on {C} and the second on {C} again, after a climb to {G}.'})],
 culture:{el:['Ο Ζαν-Ζακ Ρουσσώ (1712–1778) είναι γνωστός ως ένας από τους μεγάλους φιλοσόφους του Διαφωτισμού. Ήταν όμως και συνθέτης. Η μικρή του όπερα <i>Le devin du village</i> («Ο μάντης του χωριού») παρουσιάστηκε το 1752 μπροστά στον βασιλιά της Γαλλίας Λουδοβίκο ΙΕ΄ και έγινε μεγάλη επιτυχία. Μια γαβότα από αυτή την όπερα ταξίδεψε ως την Αμερική και τον 19ο αιώνα έγινε λαϊκό τραγούδι, το <i>Go Tell Aunt Rhody</i>: αυτή είναι η μελωδία που μόλις έμαθες.','Ο Ρουσσώ σκέφτηκε πολύ και το πώς διαβάζεται η μουσική. Το 1742 παρουσίασε στη Γαλλική Ακαδημία Επιστημών ένα σύστημα γραφής με <b>αριθμούς</b> αντί για νότες στο πεντάγραμμο. Παρόμοια συστήματα αναπτύχθηκαν αργότερα στη Γαλλία, και ένας απόγονός τους, το <i>jianpu</i>, είναι σήμερα πολύ διαδεδομένο στην Κίνα: τα περισσότερα βιβλία με παραδοσιακή κινέζικη μουσική και με τραγούδια τυπώνονται με αριθμούς, και περισσότεροι Κινέζοι διαβάζουν με την πρώτη ματιά το jianpu παρά το πεντάγραμμο.'],
          en:['Jean-Jacques Rousseau (1712–1778) is known as one of the great philosophers of the Enlightenment. But he was also a composer. His little opera <i>Le devin du village</i> (“The Village Soothsayer”) was performed in 1752 before King Louis XV of France and was a great success. A gavotte from this opera travelled to America and in the 19th century became a folk song, <i>Go Tell Aunt Rhody</i>: that is the melody you have just learned.','Rousseau also thought hard about how music is read. In 1742 he presented to the French Academy of Sciences a system of writing music with <b>numbers</b> instead of notes on a staff. Similar systems were developed later in France, and one of their descendants, <i>jianpu</i>, is widely used in China today: most books of traditional Chinese music and of songs are printed in numbers, and more Chinese people can sight-read jianpu than standard staff notation.']},
 takeaways:{el:['Ένα καινούργιο κομμάτι μαθαίνεται σε πέντε βήματα: χάρτης, ρυθμός, χέρια χωριστά, ένωση, μουσική.','Ο χάρτης έρχεται πρώτος: κλειδιά, μέτρο, θέση, φράσεις.','Η ίδια μελωδία γράφεται αλλιώς σε κάθε κλειδί και παίζεται με άλλα δάχτυλα σε κάθε χέρι.','Άκου την ηχογράφηση στο τέλος, για να ελέγξεις, όχι στην αρχή, για να αντιγράψεις.'],
            en:['A new piece is learned in five steps: map, rhythm, hands separately, join, music.','The map comes first: clefs, time signature, position, phrases.','The same melody is written differently in each clef and played with different fingers in each hand.','Listen to the recording at the end, to check, not at the start, to copy.']},
 secrets:{el:['<b>Η παρτιτούρα είναι ο δάσκαλος.</b> Όταν ακούς πρώτα μια ηχογράφηση, μαθαίνεις με το αυτί και το μάτι τεμπελιάζει. Όταν μαθαίνεις από το χαρτί, μαθαίνεις να διαβάζεις, και αυτό σε κάνει ελεύθερο να παίξεις μουσική που κανείς δεν σου έχει δείξει.','<b>Γράψε την ημερομηνία.</b> Γράψε με μολύβι στην παρτιτούρα την ημέρα που άρχισες και την ημέρα που το έπαιξες ολόκληρο. Σε έναν χρόνο θα δεις πόσο πιο γρήγορα μαθαίνεις.','<b>Παίξε για κάποιον.</b> Ένα κομμάτι δεν έχει τελειώσει μέχρι να το παίξεις σε άλλον άνθρωπο, έστω και σε ένα μέλος της οικογένειας. Το άγχος του «κοινού» είναι μέρος της εξάσκησης.'],
          en:['<b>The score is the teacher.</b> When you hear a recording first, you learn by ear and the eye gets lazy. When you learn from paper, you learn to read, and that sets you free to play music nobody has shown you.','<b>Write the date.</b> Pencil on the score the day you started and the day you played it through. In a year you will see how much faster you learn.','<b>Play for someone.</b> A piece is not finished until you play it to another person, even a family member. The nerves of an “audience” are part of the practice.']},
 practice:{el:['Κάνε τα πέντε βήματα με τη μελωδία του Ρουσσώ, σε τρεις μέρες: μέρα 1 χάρτης και ρυθμός, μέρα 2 χέρια χωριστά, μέρα 3 ένωση και μουσική.','Παίξε το κομμάτι από την αρχή ως το τέλος τρεις φορές στη σειρά χωρίς στάση.','Γράψε στο τετράδιο μελέτης πόσες μέρες χρειάστηκες και ποιο βήμα ήταν το πιο δύσκολο.','Παίξε το για κάποιον, και μετά πες του την ιστορία του Ρουσσώ.'],
           en:['Do the five steps with Rousseau’s melody over three days: day 1 map and rhythm, day 2 hands separately, day 3 join and music.','Play the piece from beginning to end three times in a row without stopping.','Write in your practice notebook how many days you needed and which step was hardest.','Play it for someone, then tell them Rousseau’s story.']},
 quiz:{el:[['Ποιο είναι το πρώτο βήμα όταν μαθαίνεις ένα καινούργιο κομμάτι;',['Να ακούσεις μια ηχογράφηση','Να φτιάξεις τον «χάρτη»: κλειδιά, μέτρο, θέση, φράσεις','Να το παίξεις αμέσως γρήγορα'],1,'Ο χάρτης σού λέει τι θα συναντήσεις και πόσα πράγματα πραγματικά χρειάζεται να μάθεις.'],
   ['Στο κομμάτι, το αριστερό χέρι παίζει την ίδια μελωδία. Τι αλλάζει;',['Τίποτα','Το κλειδί, η οκτάβα και τα δάχτυλα','Μόνο ο ρυθμός'],1,'Ίδιες νότες μία οκτάβα πιο χαμηλά: γράφονται στο κλειδί του Φα και παίζονται με τα δάχτυλα του αριστερού (3-3-4-5…).'],
   ['Από ποια όπερα προέρχεται η μελωδία;',['Τον <i>Μαγικό αυλό</i> του Μότσαρτ','Το <i>Le devin du village</i> του Ρουσσώ','Την Ένατη του Μπετόβεν'],1,'Είναι γαβότα από το <i>Le devin du village</i> (1752), που αργότερα έγινε στην Αμερική το <i>Go Tell Aunt Rhody</i>.']],
  en:[['What is the first step when you learn a new piece?',['Listen to a recording','Make the “map”: clefs, time signature, position, phrases','Play it fast at once'],1,'The map tells you what you will meet and how much you really need to learn.'],
   ['In the piece, the left hand plays the same melody. What changes?',['Nothing','The clef, the octave and the fingers','Only the rhythm'],1,'The same notes one octave lower: written in the bass clef and played with left-hand fingers (3-3-4-5…).'],
   ['Which opera does the melody come from?',['Mozart’s <i>The Magic Flute</i>','Rousseau’s <i>Le devin du village</i>','Beethoven’s Ninth'],1,'It is a gavotte from <i>Le devin du village</i> (1752), which later became <i>Go Tell Aunt Rhody</i> in America.']]},
 teacher:[
  {el:'Η μελωδία: γαβότα από το <i>Le devin du village</i> του Ρουσσώ (1752, πρώτη παράσταση 18 Οκτ. 1752 κατά το IMSLP), αργότερα το αμερικανικό λαϊκό <i>Go Tell Aunt Rhody</i>: ελεύθερη. Η διασκευή ακολουθεί τη γνωστή λαϊκή εκδοχή σε {C}, όχι το πρωτότυπο της όπερας· ο χαρακτηρισμός «διασκευή για αρχάριους» το καλύπτει, αλλά αν θέλεις να βασιστούμε στη γαβότα όπως είναι στην παρτιτούρα του IMSLP, χρειάζεται έλεγχος από εσένα.',en:'The melody: a gavotte from Rousseau’s <i>Le devin du village</i> (1752; first performance 18 Oct 1752 according to IMSLP), later the American folk song <i>Go Tell Aunt Rhody</i>: public domain. The arrangement follows the well-known folk version in {C}, not the opera’s original; the “arranged for beginners” label covers this, but if you want it based on the gavotte as printed in the IMSLP score, it needs your check.'},
  {el:'Τα χέρια εναλλάξ (8 μέτρα δεξί, 8 αριστερό), γιατί τα χέρια μαζί είναι αντικείμενο του Επιπέδου 3. Η μορφή «το ίδιο μία οκτάβα κάτω» δίνει εξάσκηση στο κλειδί του Φα με γνωστή μελωδία.',en:'Hands take turns (8 bars right, 8 left), because hands together belong to Level 3. “The same an octave lower” gives bass-clef practice with a known tune.'},
  {el:'Πηγές «Μουσικής παιδείας»: Wikipedia (Jean-Jacques Rousseau· Go Tell Aunt Rhody· Numbered musical notation: 1742, Γαλλική Ακαδημία Επιστημών, jianpu). Η Wikipedia σημειώνει ότι το σύστημα του Ρουσσώ ήταν «παρόμοια εφεύρεση» με παλαιότερο (Souhaitty), γι’ αυτό δεν τον λέμε εφευρέτη.',en:'Culture sources: Wikipedia (Jean-Jacques Rousseau; Go Tell Aunt Rhody; Numbered musical notation: 1742, French Academy of Sciences, jianpu). Wikipedia notes Rousseau’s system was “a similar invention” to an earlier one (Souhaitty), so we do not call him its inventor.'}]},

});
