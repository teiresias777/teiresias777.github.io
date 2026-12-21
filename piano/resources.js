/* Piano 0→100 · "Learn more" resources and the course Library · © Lambros Kazan
   HOW TO ADD RESOURCES (for writers of lessons 4–100):
   1. Add an item to ITEMS once, under a short id. Fields:
        g     group: 'books' | 'read' | 'scores' | 'bios' | 'academies' | 'listen'
        t     title (string, or {el,en} when it is translated)
        a     author(s)                      (books, scores)
        y     year of first publication      (books, scores; leave out if not verified)
        d     one line: why read / what it is   {el,en}
        lv    level: 'beg' | 'all' | 'int' | 'adv'   (books)
        lang  language of the item: 'en' | 'el' | 'de' ...
        u     a stable URL that you have opened and checked yourself
        s     site name shown after the link
   2. List the ids for a lesson in LESSONS[n] (an array). The Library page gathers every item.
   Rule: never add a title, year or URL you have not verified.
   Owner rules (21 Dec 2026): BOOKS = only old classic public-domain works with a free copy (IMSLP, Project Gutenberg, archive.org); no modern/commercial books, no shops, no advertising. ACADEMIES/ORGANISATIONS = only major, well-known institutions. */
(function(){
const ITEMS={
 /* ---------- books ---------- */
 cpebach:{g:'books',t:'Versuch über die wahre Art das Clavier zu spielen',a:'Carl Philipp Emanuel Bach',y:1753,lv:'adv',lang:'de',
  d:{el:'Το πρώτο μεγάλο βιβλίο για το παίξιμο των πλήκτρων, με το κεφάλαιο για τον δακτυλισμό. Ελεύθερο αντίγραφο.',en:'The first great book on keyboard playing, with its chapter on fingering. Free copy.'},
  u:'https://imslp.org/wiki/Versuch_%C3%BCber_die_wahre_Art_das_Clavier_zu_spielen,_H.868,_870_%28Bach,_Carl_Philipp_Emanuel%29',s:'IMSLP'},
 czernyL:{g:'books',t:'Letters to a Young Lady on the Art of Playing the Pianoforte',a:'Carl Czerny',y:1842,lv:'beg',lang:'en',
  d:{el:'Ο δάσκαλος του Λιστ γράφει γράμματα σε μια νέα μαθήτρια: στάση, νότες, μελέτη. Ελεύθερα σαρωμένα αντίτυπα.',en:'Liszt’s teacher writes letters to a young pupil: posture, notes, practice. Free scanned copies.'},
  u:'https://imslp.org/wiki/Letters_to_a_Young_Lady_on_the_Art_of_Playing_the_Pianoforte_(Czerny,_Carl)',s:'IMSLP'},
 wieck:{g:'books',t:'Piano and Song: How to Teach, How to Learn',a:'Friedrich Wieck',y:1853,lv:'all',lang:'en',
  d:{el:'Ο πατέρας και δάσκαλος της Κλάρα Σούμαν για τη διδασκαλία, το άγγιγμα και την υπομονή. Ελεύθερο e-book.',en:'Clara Schumann’s father and teacher on teaching, touch and patience. Free e-book.'},
  u:'https://www.gutenberg.org/ebooks/16658',s:'Project Gutenberg'},
 /* ---------- reading ---------- */
 wPiano:{g:'read',t:{el:'Πιάνο (άρθρο στα αγγλικά)',en:'Piano'},d:{el:'Πώς είναι φτιαγμένο το πιάνο, πώς βγάζει ήχο, η ιστορία του.',en:'How the piano is built, how it makes sound, its history.'},u:'https://en.wikipedia.org/wiki/Piano',s:'Wikipedia'},
 wMidC:{g:'read',t:{el:'Η νότα Ντο και το μεσαίο Ντο (στα αγγλικά)',en:'C (musical note) and middle C'},d:{el:'Γιατί το μεσαίο Ντο λέγεται και C4 και ποια είναι η συχνότητά του.',en:'Why middle C is also called C4, and its frequency.'},u:'https://en.wikipedia.org/wiki/C_(musical_note)',s:'Wikipedia'},
 wFing:{g:'read',t:{el:'Δακτυλισμός (στα αγγλικά)',en:'Fingering (music)'},d:{el:'Η αρίθμηση 1–5 των δαχτύλων και η ιστορία της.',en:'The 1–5 finger numbers and their history.'},u:'https://en.wikipedia.org/wiki/Fingering_(music)',s:'Wikipedia'},
 /* ---------- scores ---------- */
 beyer101:{g:'scores',t:'Vorschule im Klavierspiel, Op. 101',a:'Ferdinand Beyer',y:1850,lang:'de',
  d:{el:'Η πιο διαδεδομένη μέθοδος για αρχάριους: τα πρώτα κομμάτια ξεκινούν ακριβώς στη θέση του Ντο.',en:'The most widely used beginner method: the first pieces start right in C position.'},
  u:'https://imslp.org/wiki/Vorschule_im_Klavierspiel%2C_Op.101_(Beyer%2C_Ferdinand)',s:'IMSLP'},
 /* ---------- biographies ---------- */
 bCristofori:{g:'bios',t:'Bartolomeo Cristofori (1655–1731)',d:{el:'Ο Ιταλός κατασκευαστής που εφηύρε το πιάνο γύρω στο 1700.',en:'The Italian maker who invented the piano around 1700.'},u:'https://en.wikipedia.org/wiki/Bartolomeo_Cristofori',s:'Wikipedia'},
 bCzerny:{g:'bios',t:'Carl Czerny (1791–1857)',d:{el:'Μαθητής του Μπετόβεν, δάσκαλος του Λιστ, ο συνθέτης των σπουδών.',en:'Beethoven’s pupil, Liszt’s teacher, the composer of the études.'},u:'https://en.wikipedia.org/wiki/Carl_Czerny',s:'Wikipedia'},
 bBeyer:{g:'bios',t:'Ferdinand Beyer (1806–1863)',d:{el:'Ο Γερμανός δάσκαλος της μεθόδου που έμαθε πιάνο σε γενιές μαθητών.',en:'The German teacher whose method taught generations of pupils.'},u:'https://en.wikipedia.org/wiki/Ferdinand_Beyer',s:'Wikipedia'},
 /* ---------- academies & concert halls ---------- */
 athensCons:{g:'academies',t:{el:'Ωδείο Αθηνών',en:'Athens Conservatoire'},d:{el:'Το παλαιότερο ωδείο της Ελλάδας, από το 1871.',en:'Greece’s oldest conservatoire, founded in 1871.'},u:'https://www.athensconservatoire.gr/about/',s:'athensconservatoire.gr'},
 rcm:{g:'academies',t:'Royal College of Music, London',d:{el:'Από τις κορυφαίες μουσικές σχολές του κόσμου.',en:'One of the world’s leading music schools.'},u:'https://www.rcm.ac.uk/',s:'rcm.ac.uk'},
 juilliard:{g:'academies',t:'The Juilliard School, New York',d:{el:'Η πιο γνωστή σχολή μουσικής των ΗΠΑ.',en:'The best-known music school in the United States.'},u:'https://www.juilliard.edu/',s:'juilliard.edu'},
 tch:{g:'academies',t:{el:'Μέγαρο Μουσικής Θεσσαλονίκης',en:'Thessaloniki Concert Hall'},d:{el:'Ρεσιτάλ πιάνου και συναυλίες: το καλύτερο σχολείο είναι να ακούς ζωντανά.',en:'Piano recitals and concerts: listening live is the best school.'},u:'https://www.tch.gr/',s:'tch.gr'},
 megaron:{g:'academies',t:{el:'Μέγαρο Μουσικής Αθηνών',en:'Athens Concert Hall'},d:{el:'Το πρόγραμμα με τα ρεσιτάλ πιάνου της σεζόν.',en:'The season’s piano recitals.'},u:'https://www.megaron.gr/',s:'megaron.gr'},
 /* ---------- listen / see ---------- */
 metCristofori:{g:'listen',t:{el:'Το παλαιότερο σωζόμενο πιάνο (Cristofori, 1720)',en:'The oldest surviving piano (Cristofori, 1720)'},d:{el:'Δες το πιάνο του Cristofori στο Metropolitan Museum της Νέας Υόρκης.',en:'See Cristofori’s piano at the Metropolitan Museum, New York.'},u:'https://www.metmuseum.org/art/collection/search/501788',s:'The Met'},
};
const LESSONS={
 1:['czernyL','cpebach','wPiano','wMidC','bCristofori','metCristofori','athensCons','rcm','tch'],
 2:['wieck','cpebach','wFing','bCzerny','juilliard','megaron'],
 3:['czernyL','wieck','wMidC','beyer101','bBeyer','athensCons','tch'],
};
const GROUPS=[['books',{el:'Βιβλία',en:'Books'}],['read',{el:'Διάβασε',en:'Read'}],['scores',{el:'Παρτιτούρες',en:'Scores'}],
 ['bios',{el:'Βιογραφίες',en:'Biographies'}],['academies',{el:'Ακαδημίες & σχολές',en:'Academies & schools'}],['listen',{el:'Άκουσε / Δες',en:'Listen / Watch'}]];
const LV={beg:{el:'αρχάριοι',en:'beginners'},all:{el:'όλα τα επίπεδα',en:'all levels'},int:{el:'μέτριο επίπεδο',en:'intermediate'},adv:{el:'προχωρημένοι',en:'advanced'}};
const LANGN={en:{el:'στα αγγλικά',en:'in English'},el:{el:'στα ελληνικά',en:'in Greek'},de:{el:'στα γερμανικά',en:'in German'}};
window.PIANO_RES={ITEMS,LESSONS,GROUPS,LV,LANGN};
})();
