// ===========================================================================
// KOMPENDIUM der Klavierschule — 8 Grade × 12 Termine (Entwurf 02.12.2026)
// Grundlage: Konzept aus dem ChatGPT-Gespräch (hybrid, Lehrer kontrolliert),
// angepasst an die Schule: 30-Minuten-Stunde, Übe-Werkzeuge, »Eigenes« in jedem Grad.
// Wird von schule.html (Stand am Laternenweg) und kompendium.html (eigene Seite) benutzt.
// Alles statisch: Übekarten werden nur im Browser des Schülers gespeichert.
// ===========================================================================

export const SLOGAN = 'Lerne Klavier. Lerne üben.';
export const STAND = 'Entwurf · Dezember 2026';

// --- the five steps every Termin goes through ---------------------------------
export const CYCLE = [
  { k: 'vor', n: 'Vorbereiten', i: '▶', d: 'Ein kurzes Video vor der Stunde: Was ist das Ziel, wie klingt es?' },
  { k: 'std', n: 'Stunde', i: '🎹', d: '30 Minuten live per Video mit Konstantin: zeigen, erklären, gemeinsam üben.' },
  { k: 'ueb', n: 'Üben', i: '🛠', d: 'Fünf Tage nach Plan – mit einem Übe-Werkzeug statt »einfach durchspielen«.' },
  { k: 'zei', n: 'Zeigen', i: '📱', d: 'Übekarte, drei Fragen und eine kurze Aufnahme an Konstantin.' },
  { k: 'rue', n: 'Rückmeldung', i: '✓', d: 'Konstantin hört, schreibt zurück und gibt den nächsten Termin frei.' },
];

// --- the 30-minute live lesson -------------------------------------------------
export const LESSON = [
  [3, 'Rückblick', 'Übekarte und Aufnahme – Konstantin kennt sie schon vor der Stunde.'],
  [7, 'Kontrolle', 'Die Aufgabe der letzten Woche: Was sitzt, was noch nicht?'],
  [10, 'Neues Ziel', 'Konstantin zeigt und erklärt die nächste Aufgabe.'],
  [7, 'Gemeinsam üben', 'Das neue Übe-Werkzeug direkt ausprobieren.'],
  [3, 'Übeplan', 'Was, wie oft, welche Aufnahme – für die nächste Woche.'],
];

// --- teacher's feedback: four criteria, three levels -----------------------------
export const CRIT = [
  ['Technik', 'Ist die Bewegung locker und kontrolliert?'],
  ['Rhythmus', 'Bleibt der Puls stabil?'],
  ['Musik', 'Ist die musikalische Aufgabe verstanden?'],
  ['Selbstständigkeit', 'Kann ich das Übe-Werkzeug allein anwenden?'],
];
export const LEVELS = [['○', 'noch nicht sicher'], ['◐', 'teilweise sicher'], ['●', 'sicher']];
export const QUESTIONS = ['Was habe ich geübt?', 'Was hat noch nicht geklappt?', 'Was mache ich nächstes Mal anders?'];

// --- the phases inside a grade ----------------------------------------------------
export const PHASES = [
  { n: 'Einführung', from: 1, to: 3, c: '#9CC2EA' },
  { n: 'Festigung', from: 4, to: 6, c: '#A9C47F' },
  { n: 'Transfer', from: 7, to: 9, c: '#F0B27A' },
  { n: 'Eigenes', from: 10, to: 10, c: '#C8A9E0' },
  { n: 'Generalprobe', from: 11, to: 11, c: '#E3B1A1' },
  { n: 'Vorspiel', from: 12, to: 12, c: '#F1BF4A' },
];
export const phaseOf = (t) => PHASES.find((p) => t >= p.from && t <= p.to);

// --- the toolbox: practice methods, each with one short video for all grades ------------
export const TOOLS = {
  lang: { n: 'Langsam ist schnell', i: '🐢', d: 'So langsam spielen, dass kein Fehler passiert. Erst wenn es dreimal sauber klingt, ein kleines Stück schneller.' },
  einzeln: { n: 'Hände einzeln', i: '✋', d: 'Jede Hand allein, bis sie ohne Nachdenken läuft. Erst dann zusammen – und dann wieder langsam.' },
  zaehlen: { n: 'Laut zählen', i: '🗣', d: 'Laut mitzählen. Der Puls läuft weiter, auch wenn ein Ton danebengeht.' },
  inseln: { n: 'Kleine Inseln', i: '🏝', d: 'Das Stück in Inseln von zwei bis vier Takten teilen. Eine Insel üben, nicht das Ganze. Dann zwei Inseln verbinden.' },
  landkarte: { n: 'Landkarte', i: '🗺', d: 'Vor dem ersten Ton: Noten anschauen. Tonart, Takt, Wiederholungen, schwere Stellen – markieren.' },
  stopp: { n: 'Stopp & Vorbereiten', i: '⏸', d: 'Vor der schweren Stelle anhalten, Hand und Finger in Position bringen, dann weiterspielen. Die Pause wird immer kürzer.' },
  drei: { n: 'Drei-mal-richtig', i: '③', d: 'Ein Fehler ist erst behoben, wenn die Stelle dreimal hintereinander richtig klingt. Ein Fehler – Zähler zurück auf null.' },
  detektiv: { n: 'Fehler-Detektiv', i: '🔍', d: 'Nicht wiederholen, sondern fragen: Welcher Ton? Welcher Finger? Warum? Dann genau diese Stelle üben.' },
  rhythmus: { n: 'Rhythmus-Varianten', i: '♪♫', d: 'Läufe punktiert, umgekehrt punktiert und in Gruppen üben. Danach klingen sie gerade gespielt gleichmäßig.' },
  kette: { n: 'Rückwärts-Kette', i: '⛓', d: 'Den letzten Takt zuerst lernen, dann den vorletzten davor hängen. So wird der Schluss am sichersten.' },
  ohr: { n: 'Ohr zuerst', i: '👂', d: 'Erst singen oder innerlich hören, dann spielen. Was du hören kannst, kannst du formen.' },
  aufnahme: { n: 'Aufnehmen & Abhören', i: '🎙', d: 'Mit dem Handy aufnehmen und zuhören wie ein Lehrer: Was ist gut? Was fehlt? Eine Sache für morgen aufschreiben.' },
  kopf: { n: 'Üben im Kopf', i: '💭', d: 'Ohne Klavier: Noten lesen, Finger und Klang vorstellen. Fünf Minuten im Kopf sparen zwanzig am Klavier.' },
  geruest: { n: 'Akkord-Gerüst', i: '🧱', d: 'Eine Stelle auf ihre Akkorde reduzieren und als Blöcke spielen. Danach kommen die Figuren zurück.' },
  metronom: { n: 'Metronom-Leiter', i: '⏱', d: 'Langsam beginnen, in kleinen Schritten steigern. Rutscht es, zwei Stufen zurück.' },
  plan: { n: 'Übeplan', i: '📝', d: 'Vorher aufschreiben: Was übe ich heute, wie lange, woran merke ich, dass es geklappt hat?' },
  varianten: { n: 'Drei Varianten', i: '🎨', d: 'Eine Phrase auf drei Arten spielen – laut/leise, gebunden/kurz, ziehend/drängend – und bewusst wählen.' },
  auswendig: { n: 'Auswendig nach Plan', i: '🧠', d: 'Abschnittweise auswendig lernen: Form, Harmonie, Hände. Prüfen: Kann ich an jeder Stelle einsetzen?' },
  durch: { n: 'Durchspielen ohne Stopp', i: '🎭', d: 'Generalprobe: einmal von Anfang bis Ende, egal was passiert. So übst du das Vorspiel.' },
};

// t: title · z: goal (»Ich kann …«) · w: practice tool · a: recording to send · c: self-check · x: explainer video (only where a new idea comes in)
const T = (t, z, w, a, c, x) => ({ t, z, w, a, c, x });
const PROBE = () => T('Generalprobe', 'Ich spiele mein Vorspielprogramm einmal ganz durch – ohne anzuhalten.', 'durch',
  'Das ganze Programm in einem Durchgang, ohne zu schneiden.', 'Bin ich nach einem Fehler sofort weitergekommen?');
const VORSPIEL = (prog, last) => T(last ? 'Abschlusskonzert' : 'Vorspiel',
  `Ich spiele ${prog} vor und zeige in einer Minute, wie ich eine schwere Stelle übe.`, 'aufnahme',
  'Video: dein Programm und eine Minute »So übe ich diese Stelle«. Live beim Hauskonzert oder als Aufnahme.',
  'Konstantin bewertet Technik, Rhythmus, Musik und Selbstständigkeit. Danach ist der nächste Grad frei.');

export const GRADES = [
  {
    n: 1, name: 'Erste Schritte', c: '#9CC2EA',
    f: 'Orientierung auf den Tasten, Puls, fünf Finger, erste Melodien',
    e: 'eine einfache Übung nach Anleitung selbst üben',
    min: '5 Tage · 10–15 Min.',
    rep: ['Kinder- und Volkslieder in der Fünftonlage', 'Stücke auf den schwarzen Tasten', 'kleine Stücke von Konstantin (geplant)'],
    T: [
      T('Sitzen, Hand, Klang', 'Ich sitze locker, meine Hand ist rund und jeder Finger spielt einen klaren Ton.', 'lang',
        'Mit jedem Finger der rechten Hand einen Ton – langsam, schön, locker.', 'Bleiben Schultern und Handgelenk locker, auch beim fünften Finger?', 'Wie sitze ich am Klavier?'),
      T('Die Tasten-Landkarte', 'Ich finde jedes C, D und E sofort – über die Gruppen der schwarzen Tasten.', 'lang',
        'Alle C von unten nach oben spielen und ihre Namen sagen.', 'Finde ich das C, ohne zu suchen?', 'Zweier und Dreier: die schwarzen Tasten'),
      T('Fünf Finger, fünf Töne', 'Ich spiele C–D–E–F–G mit den Fingern 1 bis 5, mit jeder Hand.', 'einzeln',
        'Fünf Töne auf und ab: erst rechts, dann links.', 'Klingt jeder Finger gleich laut – auch der vierte?'),
      T('Der Puls', 'Ich halte einen gleichmäßigen Puls und zähle laut dazu.', 'zaehlen',
        'Vier Takte klatschen und zählen, dann auf einem Ton spielen.', 'Werde ich schneller, wenn es schwerer wird?', 'Was ist ein Puls?'),
      T('Viertel, Halbe, Ganze', 'Ich lese drei Notenwerte und spiele sie im Puls.', 'zaehlen',
        'Die Rhythmuskarte auf dem C spielen und laut zählen.', 'Halte ich die Ganze wirklich vier Schläge lang?'),
      T('Erste Melodie rechts', 'Ich spiele ein Lied mit der rechten Hand in der Fünftonlage.', 'inseln',
        'Das ganze Lied, langsam, ohne Pause zwischen den Inseln.', 'Kann ich jede Insel allein, bevor ich sie verbinde?', 'Kleine Inseln: so übt man ein Lied'),
      T('Erste Melodie links', 'Ich spiele dasselbe Lied mit der linken Hand.', 'einzeln',
        'Das Lied links, dann noch einmal rechts.', 'Kennt die linke Hand ihren Fingersatz so sicher wie die rechte?'),
      T('Hand in Hand', 'Die Melodie wandert zwischen den Händen, ohne dass der Puls stockt.', 'inseln',
        'Ein Lied, in dem sich die Hände abwechseln.', 'Gibt es beim Handwechsel eine Lücke?'),
      T('Laut und leise', 'Ich spiele bewusst forte und piano.', 'aufnahme',
        'Dein Lied einmal laut, einmal leise.', 'Hört man den Unterschied auch in der Aufnahme?'),
      T('Eigenes: schwarze Tasten', 'Ich erfinde eine kleine Melodie auf den schwarzen Tasten – mit Frage und Antwort.', 'ohr',
        'Deine eigene Melodie, mit einem Titel.', 'Klingt die Antwort wie ein Ende?', 'Frage und Antwort'),
      PROBE(), VORSPIEL('zwei kleine Stücke und deine eigene Melodie'),
    ],
  },
  {
    n: 2, name: 'Noten lesen', c: '#8CC3BB',
    f: 'Noten in beiden Schlüsseln, Fingersatz, Achtel, zwei Hände zusammen',
    e: 'kleine Abschnitte selbstständig üben',
    min: '5 Tage · 10–15 Min.',
    rep: ['Bartók: Mikrokosmos, Band 1 (Auswahl)', 'Türk: Handstücke für angehende Klavierspieler', 'Volkslieder mit einfacher Begleitung'],
    T: [
      T('Landmarken im Violinschlüssel', 'Ich lese die Töne rund um das eingestrichene C und G sicher.', 'landkarte',
        'Notenkarte 1 lesen und spielen, ohne auf die Hände zu schauen.', 'Lese ich die Note – oder rate ich mit den Fingern?', 'Landmarken-Noten'),
      T('Der Bassschlüssel', 'Ich lese die Töne rund um das kleine C und F im Bassschlüssel.', 'landkarte',
        'Notenkarte 2 mit der linken Hand.', 'Verwechsle ich noch Bass- und Violinschlüssel?'),
      T('Fingersatz ist ein Plan', 'Ich lese Fingersätze, schreibe eigene ein und halte mich daran.', 'stopp',
        'Ein Stück mit deinem eingeschriebenen Fingersatz.', 'Nehme ich jedes Mal denselben Finger?', 'Warum der Fingersatz zählt'),
      T('Lage wechseln', 'Ich wechsle die Handlage ohne Pause und ohne hinzuschauen.', 'stopp',
        'Die Stelle mit dem Lagenwechsel, dreimal hintereinander.', 'Bereite ich den Wechsel vor, bevor er kommt?'),
      T('Zwei Hände, eine Musik', 'Rechts spielt die Melodie, links hält lange Töne – beide zusammen.', 'einzeln',
        'Das Stück mit beiden Händen, sehr langsam.', 'Halte ich die Töne links wirklich aus?'),
      T('Achtelnoten', 'Ich zähle »1 und 2 und« und spiele Achtel gleichmäßig.', 'zaehlen',
        'Ein Stück mit Achteln, laut gezählt.', 'Sind alle Achtel gleich lang?'),
      T('Punktierte Viertel', 'Ich spiele punktierte Rhythmen genau.', 'drei',
        'Die punktierte Stelle dreimal richtig hintereinander, dann das ganze Stück.', 'Ist der Punkt lang genug – oder klingt es wie zwei Viertel?', 'Drei-mal-richtig'),
      T('Legato und Staccato', 'Ich spiele gebunden und kurz – und höre den Unterschied.', 'lang',
        'Eine Phrase legato, dieselbe staccato.', 'Sind die gebundenen Töne wirklich verbunden?'),
      T('Erster Blick auf ein neues Stück', 'Ich lese ein neues kurzes Stück zwei Minuten lang und spiele es dann langsam vom Blatt.', 'landkarte',
        'Ein Stück, das du nie gespielt hast: erst die Landkarte erzählen, dann spielen.', 'Habe ich vorher Tonart, Takt und schwere Stellen gefunden?', 'Die Landkarte eines Stücks'),
      T('Eigenes: mein Stück auf Papier', 'Ich erfinde vier Takte und schreibe sie in Noten auf.', 'ohr',
        'Dein Stück – und das Notenblatt in die Kamera halten.', 'Könnte jemand anderes mein Stück nach meinen Noten spielen?'),
      PROBE(), VORSPIEL('zwei Stücke und dein aufgeschriebenes Stück'),
    ],
  },
  {
    n: 3, name: 'Beide Hände', c: '#A9C47F',
    f: 'Spieltechnik, Koordination, Melodie und Begleitung, erste Tonleitern',
    e: 'Schwierigkeiten erkennen und gezielt bearbeiten',
    min: '5 Tage · 15–20 Min.',
    rep: ['Notenbüchlein für Anna Magdalena Bach (leichte Stücke)', 'Gurlitt: Op. 117 (Auswahl)', 'Kabalewski: Op. 39 (Auswahl)'],
    T: [
      T('Der Fehler-Detektiv', 'Ich finde bei einem Fehler die Ursache, statt nur zu wiederholen.', 'detektiv',
        'Eine Stelle, an der du einen Fehler gefunden hast – und was die Ursache war.', 'Weiß ich, warum der Fehler passiert?', 'Warum Wiederholen allein nicht hilft'),
      T('Parallel und gegeneinander', 'Meine Hände spielen in Parallel- und Gegenbewegung zusammen.', 'einzeln',
        'Die Übung parallel und in Gegenbewegung.', 'Treffen beide Hände genau gleichzeitig?'),
      T('Melodie und Begleitung', 'Rechts singt die Melodie, links begleitet mit gebrochenen Akkorden.', 'inseln',
        'Das Stück mit Begleitung, langsam.', 'Ist die Begleitung leiser als die Melodie?'),
      T('Daumen unter', 'Ich spiele C- und G-Dur über eine Oktave mit Daumenuntersatz.', 'lang',
        'C-Dur und G-Dur, jede Hand allein, eine Oktave auf und ab.', 'Bleibt die Hand ruhig, wenn der Daumen untergeht?', 'Daumenuntersatz'),
      T('Gleichmäßige Läufe', 'Ich übe Läufe mit Rhythmus-Varianten, bis sie gleichmäßig klingen.', 'rhythmus',
        'Den Lauf erst punktiert, dann gerade.', 'Klingt der gerade Lauf jetzt gleichmäßiger als vorher?', 'Rhythmus-Varianten'),
      T('Bindebögen und Synkopen', 'Ich halte übergebundene Töne und spiele Synkopen im Puls.', 'zaehlen',
        'Die synkopierte Stelle, laut gezählt.', 'Bleibt mein Puls stabil, wenn der Ton gegen den Schlag kommt?'),
      T('Das Ende zuerst', 'Ich lerne ein Stück vom Schluss her – Takt für Takt rückwärts.', 'kette',
        'Die letzten vier Takte – sie sollen die sichersten des Stücks sein.', 'Kann ich von jedem Takt aus bis zum Schluss spielen?', 'Die Rückwärts-Kette'),
      T('Dreiklänge greifen', 'Ich greife Dur-Dreiklänge sicher mit beiden Händen.', 'stopp',
        'C-, F- und G-Dur-Dreiklang nacheinander, jede Hand.', 'Klingen alle drei Töne genau zusammen?'),
      T('Tempo mit dem Metronom', 'Ich spiele mit dem Metronom und steigere das Tempo in kleinen Schritten.', 'metronom',
        'Dein Stück in zwei Tempi: langsam und Zieltempo.', 'Bin ich mit dem Metronom zusammen – oder läuft es mir davon?', 'Das Metronom als Freund'),
      T('Eigenes: Variationen', 'Ich verändere ein bekanntes Lied: anderer Rhythmus, andere Lage, aus Dur wird Moll.', 'ohr',
        'Das Original und zwei Variationen.', 'Erkennt man das Lied noch?'),
      PROBE(), VORSPIEL('zwei Stücke mit beiden Händen und deine Variationen'),
    ],
  },
  {
    n: 4, name: 'Klang und Ausdruck', c: '#F1BF4A',
    f: 'Phrasierung, Dynamik, Artikulation, das Pedal, Klangfarbe',
    e: 'musikalisch bewusst üben – mit dem Ohr als Maßstab',
    min: '5 Tage · 15–20 Min.',
    rep: ['Bach: Menuett G-Dur (BWV Anh. 114)', 'Schumann: Album für die Jugend – »Melodie«, »Soldatenmarsch«', 'Tschaikowsky: Kinderalbum (Auswahl)'],
    T: [
      T('Musik spricht in Sätzen', 'Ich forme eine Phrase mit Anfang, Höhepunkt und Ende – wie beim Sprechen.', 'ohr',
        'Die Phrase erst singen, dann spielen.', 'Wo ist der Höhepunkt meiner Phrase – und hört man ihn?', 'Phrasen wie Sätze'),
      T('Crescendo und Diminuendo', 'Ich werde gleichmäßig lauter und leiser.', 'aufnahme',
        'Eine Tonleiter: hinauf crescendo, hinab diminuendo.', 'Hört man in der Aufnahme eine Kurve – oder Stufen?', 'Aufnehmen und Abhören'),
      T('Melodie singt, Begleitung flüstert', 'Ich verteile die Lautstärke zwischen den Händen.', 'aufnahme',
        'Ein Stück, in dem die Melodie über der Begleitung schwebt.', 'Ist die Begleitung in der Aufnahme wirklich leiser?'),
      T('Artikulation', 'Ich spiele Bögen, Staccato und Akzente genau nach Noten.', 'varianten',
        'Eine Phrase auf drei Arten, dann so, wie sie in den Noten steht.', 'Endet jeder Bogen leiser, als er beginnt?', 'Drei Varianten'),
      T('Das Pedal', 'Ich trete das Pedal nach dem Ton – ohne Löcher und ohne Matsch.', 'lang',
        'Eine Akkordfolge mit Pedal, sehr langsam.', 'Gibt es Löcher oder Verschwimmen zwischen den Akkorden?', 'So funktioniert das Pedal'),
      T('Das Pedal hört mit', 'Ich wechsle das Pedal mit der Harmonie und höre, wann es klar klingt.', 'ohr',
        'Dein Stück mit Pedal.', 'Entscheidet mein Ohr – oder mein Fuß aus Gewohnheit?'),
      T('Ein Ton, viele Farben', 'Ich spiele einen Ton weich, hell, warm, dunkel – mit Gewicht statt Kraft.', 'varianten',
        'Ein Ton in vier Farben, dann eine Phrase in deiner Lieblingsfarbe.', 'Unterscheiden sich die Farben auch in der Aufnahme?'),
      T('Zwei Stimmen: Bach', 'In einem Menuett von Bach sind beide Hände gleich wichtig.', 'einzeln',
        'Das Menuett, jede Hand allein, dann zusammen.', 'Hört man die linke Hand als eigene Melodie?'),
      T('Eine Melodie: Schumann', 'Ich spiele Schumanns »Melodie« mit Bogen, Pedal und Atem.', 'aufnahme',
        'Schumann, »Melodie«.', 'Singt meine Melodie über der Begleitung?'),
      T('Eigenes: ein Bild in Musik', 'Ich improvisiere zu einem Bild: Regen, Nacht, Wind.', 'varianten',
        'Deine Improvisation – und das Bild dazu.', 'Würde jemand das Bild in meiner Musik wiedererkennen?'),
      PROBE(), VORSPIEL('ein barockes und ein romantisches Stück und dein Bild in Musik'),
    ],
  },
  {
    n: 5, name: 'Harmonie und Begleiten', c: '#F0B27A',
    f: 'Akkorde, Kadenzen, Lead Sheets, Begleitmuster, Stücke verstehen',
    e: 'einfache Stücke selbst erarbeiten',
    min: '5 Tage · 20–30 Min.',
    rep: ['Bach: Präludium C-Dur (BWV 846)', 'Lieder und Songs nach Akkordsymbolen', 'Burgmüller: 25 Etüden Op. 100 (Auswahl)'],
    T: [
      T('Dur und Moll', 'Ich spiele Dur- und Molldreiklänge auf allen weißen Tasten.', 'geruest',
        'Dreiklänge in Dur und Moll auf C, D, E, F, G, A.', 'Höre ich den Unterschied, bevor ich ihn spiele?', 'Dur und Moll'),
      T('Die Kadenz', 'Ich spiele I–IV–V–I in C-, G- und F-Dur.', 'geruest',
        'Die Kadenz in drei Tonarten.', 'Klingt der Schluss nach »fertig«?', 'Warum eine Kadenz nach Ende klingt'),
      T('Umkehrungen: kurze Wege', 'Ich verbinde Akkorde über Umkehrungen mit möglichst wenig Bewegung.', 'stopp',
        'Die Kadenz mit Umkehrungen.', 'Bleibt meine Hand nah an den Tasten?'),
      T('Lead Sheet lesen', 'Ich begleite ein Lied nach Akkordsymbolen.', 'geruest',
        'Ein Lied: Melodie rechts, Akkorde links.', 'Kommt jeder Akkordwechsel pünktlich?', 'Was ein Lead Sheet ist'),
      T('Begleitmuster', 'Ich beherrsche drei Begleitmuster: Walzer, Ballade, gebrochen.', 'rhythmus',
        'Ein Lied mit drei verschiedenen Mustern.', 'Passt das Muster zum Charakter des Liedes?'),
      T('Der Bass bewegt sich', 'Ich verbinde Akkorde mit Durchgangstönen im Bass.', 'ohr',
        'Die Begleitung mit laufendem Bass.', 'Führt mein Bass irgendwohin?'),
      T('Ein Stück als Akkorde', 'Ich reduziere Bachs Präludium in C-Dur auf seine Akkorde.', 'geruest',
        'Die ersten acht Takte als Blockakkorde, dann wie notiert.', 'Weiß ich in jedem Takt, welcher Akkord es ist?'),
      T('Üben im Kopf', 'Ich bereite eine Stelle ohne Klavier vor: lesen, hören, Finger vorstellen.', 'kopf',
        'Eine Stelle, die du nur im Kopf geübt hast – dein erster Versuch am Klavier.', 'Wie viel konnte ich schon, bevor ich am Klavier saß?', 'Üben im Kopf'),
      T('Allein erarbeitet', 'Ich erarbeite ein neues kurzes Stück in einer Woche selbst – mit Landkarte und Werkzeugen.', 'landkarte',
        'Das neue Stück – und welche Werkzeuge du benutzt hast.', 'Welches Werkzeug hat mir am meisten geholfen?'),
      T('Eigenes: ein Lied begleiten', 'Ich finde selbst Akkorde zu einer Melodie und begleite sie – gern auch singend.', 'ohr',
        'Dein begleitetes Lied.', 'Passen meine Akkorde überall zur Melodie?'),
      PROBE(), VORSPIEL('Bachs Präludium, ein begleitetes Lied und ein selbst erarbeitetes Stück'),
    ],
  },
  {
    n: 6, name: 'Technik und Rhythmus', c: '#C88C86',
    f: 'Tonleitern und Arpeggien, Lockerheit, Polyrhythmik, Tempo, Ausdauer',
    e: 'den eigenen Übeplan erstellen',
    min: '5 Tage · 20–30 Min.',
    rep: ['Czerny: Op. 599 / Op. 849 (Auswahl)', 'Burgmüller: 25 Etüden Op. 100', 'Clementi: Sonatine C-Dur Op. 36 Nr. 1'],
    T: [
      T('Mein eigener Übeplan', 'Ich plane meine Übewoche selbst: Ziele, Zeiten, Kontrolle.', 'plan',
        'Zeig deinen Plan und spiel, was du nach drei Tagen kannst.', 'Habe ich meinen Plan eingehalten – und war er realistisch?', 'Wie schreibe ich einen Übeplan?'),
      T('Tonleitern im Quintenzirkel', 'Ich spiele Dur-Tonleitern bis vier Vorzeichen, zwei Oktaven, beide Hände.', 'metronom',
        'Drei Tonleitern deiner Wahl im Zieltempo.', 'Ist der Daumenuntersatz unhörbar?', 'Die Metronom-Leiter'),
      T('Molltonleitern', 'Ich spiele harmonische und melodische Molltonleitern.', 'kopf',
        'a-, e- und d-Moll.', 'Weiß ich vor dem Spielen, wo die Erhöhungen kommen?'),
      T('Arpeggien', 'Ich spiele Dreiklangsbrechungen fließend über zwei Oktaven.', 'rhythmus',
        'C-, G- und F-Dur-Arpeggio.', 'Gibt es beim Übergang eine Lücke?'),
      T('Locker bei Tempo', 'Ich spiele schnell, ohne fest zu werden – mit Armgewicht statt Druck.', 'lang',
        'Eine schnelle Stelle, vorher und nachher die Arme ausgeschüttelt.', 'Wo wird mein Körper fest?', 'Locker bleiben'),
      T('Zwei gegen drei', 'Ich spiele zwei gegen drei gleichmäßig zwischen den Händen.', 'zaehlen',
        'Die Übung 2 gegen 3, dann eine Stelle aus einem Stück.', 'Spüre ich das gemeinsame Muster – oder rechne ich?', 'Zwei gegen drei'),
      T('Eine Etüde', 'Ich spiele eine Etüde und finde die Musik in der Technik.', 'metronom',
        'Die Etüde im Zieltempo.', 'Klingt es nach Musik – oder nach Übung?'),
      T('Tempo steigern', 'Ich erreiche mein Zieltempo in kleinen Schritten, ohne zu verkrampfen.', 'rhythmus',
        'Die Stelle in drei Tempostufen.', 'Wann rutscht es – und gehe ich dann zwei Stufen zurück?'),
      T('Ein langes Stück', 'Ich halte ein längeres Stück zusammen – Abschnitt für Abschnitt.', 'inseln',
        'Das ganze Stück.', 'Weiß ich, wo jeder Abschnitt beginnt?'),
      T('Eigenes: Groove', 'Links ein Riff, rechts improvisiert – Rock-Energie am Klavier.', 'ohr',
        'Dein Groove, mindestens eine Minute.', 'Bleibt das Riff stabil, während die rechte Hand frei spielt?'),
      PROBE(), VORSPIEL('eine Etüde, einen Sonatinensatz und deinen Groove'),
    ],
  },
  {
    n: 7, name: 'Interpretation und Improvisation', c: '#B6A2DC',
    f: 'Stile von Barock bis heute, Rubato, auswendig spielen, Improvisation',
    e: 'eigene musikalische Entscheidungen treffen',
    min: '5 Tage · 30–40 Min.',
    rep: ['Bach: Kleine Präludien', 'Mozart: Sonate C-Dur KV 545, 1. Satz', 'Chopin: Prélude e-Moll Op. 28 Nr. 4', 'Debussy: »The Little Shepherd« · Bartók: Rumänische Volkstänze'],
    T: [
      T('Interpretieren heißt entscheiden', 'Ich probiere drei Varianten und entscheide mich bewusst.', 'varianten',
        'Drei Varianten einer Phrase und deine Entscheidung mit Begründung.', 'Warum habe ich mich so entschieden?', 'Entscheiden statt nachmachen'),
      T('Barock', 'Ich spiele Barockmusik mit klarer Artikulation und kleinen Verzierungen.', 'varianten',
        'Ein kleines Präludium von Bach.', 'Sind die Stimmen durchsichtig?'),
      T('Klassik', 'Ich spiele eine Sonate klar, leicht und elegant.', 'aufnahme',
        'Der erste Satz der Sonate.', 'Ist die Begleitung leicht genug?'),
      T('Romantik', 'Ich spiele mit Rubato, Pedal und Klangfarbe – Chopins Prélude e-Moll.', 'ohr',
        'Chopin, Prélude e-Moll.', 'Kommt mein Rubato in den Puls zurück?', 'Was Rubato ist'),
      T('Farben des 20. Jahrhunderts', 'Ich spiele Debussy oder Bartók: neue Klangfarben, neue Rhythmen.', 'varianten',
        'Dein Stück aus dem 20. Jahrhundert.', 'Welche Farbe will ich hier hören?'),
      T('Auswendig, sicher', 'Ich lerne ein Stück auswendig – über Form, Harmonie und Hände.', 'auswendig',
        'Das Stück auswendig, dann ab drei Stellen, die Konstantin nennt.', 'Kann ich an jeder Stelle einsetzen?', 'Sicher auswendig'),
      T('Improvisation über Akkorde', 'Ich improvisiere über eine Akkordfolge, zum Beispiel a – F – C – G.', 'geruest',
        'Zwei Minuten Improvisation über deine Akkordfolge.', 'Treffe ich auf den Schlägen die Töne des Akkords?'),
      T('Ein Motiv entwickeln', 'Ich nehme ein kleines Motiv und entwickle es: wiederholen, versetzen, umkehren.', 'ohr',
        'Dein Motiv und seine Entwicklung.', 'Hört man, dass alles aus einem Motiv wächst?'),
      T('Hörvergleich', 'Ich vergleiche zwei große Aufnahmen eines Stücks und beschreibe den Unterschied.', 'aufnahme',
        'Deine Aufnahme – und drei Sätze, was du von den Großen gelernt hast.', 'Was habe ich übernommen, was bewusst nicht?'),
      T('Eigenes: Improvisation mit Form', 'Ich improvisiere in der Form A – B – A.', 'varianten',
        'Deine Improvisation A – B – A.', 'Kommt A am Ende verändert zurück?'),
      PROBE(), VORSPIEL('drei Stücke aus verschiedenen Epochen – eins davon auswendig – und eine Improvisation'),
    ],
  },
  {
    n: 8, name: 'Eigener Weg', c: '#C38F2E',
    f: 'eigenes Programm, selbstständige Erarbeitung, Komposition, Zusammenspiel, Bühne',
    e: 'neue Stücke weitgehend selbstständig erarbeiten',
    min: '5 Tage · 30–45 Min.',
    rep: ['freie Wahl mit Konstantin', 'eine eigene Komposition', 'vierhändig oder Begleitung'],
    T: [
      T('Mein Programm', 'Ich wähle drei Stücke für mein Abschlusskonzert und begründe die Wahl.', 'plan',
        'Den Anfang jedes Stücks – und warum du es gewählt hast.', 'Passt das Programm zu mir, und schaffe ich es in zwölf Wochen?'),
      T('Projektplan', 'Ich plane zwölf Wochen: was bis wann fertig sein soll.', 'plan',
        'Zeig deinen Plan.', 'Gibt es Pufferwochen?'),
      T('Die erste Woche allein', 'Ich erarbeite ein Stück selbst: Landkarte, Fingersatz, schwere Stellen.', 'landkarte',
        'Was du nach einer Woche allein kannst.', 'Habe ich die schweren Stellen zuerst geübt?'),
      T('Werkstatt der schweren Stellen', 'Ich löse meine drei schwersten Stellen mit passenden Werkzeugen.', 'detektiv',
        'Die drei Stellen vorher – nachher.', 'Welches Werkzeug passt zu welchem Problem?'),
      T('Klang zuerst', 'Ich höre das Stück innerlich, bevor ich spiele.', 'kopf',
        'Eine Stelle nach deiner Vorstellung, ohne sie vorher zu spielen.', 'Klingt es so, wie ich es mir vorgestellt habe?'),
      T('Mein eigener Lehrer', 'Ich höre meine Aufnahme ab und schreibe mir selbst eine Rückmeldung.', 'aufnahme',
        'Aufnahme plus deine schriftliche Rückmeldung.', 'Stimmt meine Rückmeldung mit Konstantins überein?'),
      T('Eigenes: Komposition', 'Ich schreibe ein eigenes Stück mit Form, Harmonie und Titel.', 'ohr',
        'Dein Stück.', 'Würde ich es jemandem vorspielen wollen?'),
      T('Mit anderen spielen', 'Ich spiele vierhändig oder begleite eine Stimme oder ein Instrument.', 'zaehlen',
        'Eine Aufnahme mit deinem Partner.', 'Höre ich auf die andere Stimme – oder nur auf mich?'),
      T('Über Musik sprechen', 'Ich stelle mein Stück in ein paar Sätzen vor, bevor ich es spiele.', 'varianten',
        'Deine Moderation und das Stück.', 'Macht meine Moderation neugierig?'),
      T('Bühne und Lampenfieber', 'Ich habe meine Routine vor dem Auftritt und spiele trotz Nervosität weiter.', 'durch',
        'Ein Durchlauf vor Publikum – Familie, Freunde.', 'Was hat mir gegen die Nervosität geholfen?', 'Lampenfieber'),
      PROBE(), VORSPIEL('dein Programm von etwa 15 Minuten mit Moderation – beim Hauskonzert der Schule', true),
    ],
  },
];

// where each tool appears first (computed)
export const TOOL_FIRST = {};
GRADES.forEach((g) => g.T.forEach((t, k) => { if (!TOOL_FIRST[t.w]) TOOL_FIRST[t.w] = [g.n, k + 1]; }));

// video production plan (computed): C = one per tool, B = one demo per Termin, A = explainers
export const VIDEO_COUNT = {
  tools: Object.keys(TOOLS).length,
  demos: GRADES.reduce((s, g) => s + g.T.length, 0),
  explain: GRADES.reduce((s, g) => s + g.T.filter((t) => t.x).length, 0),
};

// ===========================================================================
// UI
// ===========================================================================
const CSS = `
.kp{--kp-ink:#2A1C13;--kp-soft:#5B4331;--kp-faint:#8A735C;--kp-paper:#EFE3C9;--kp-shade:#E2D1B0;--kp-white:#FBF6EA;
  --kp-serif:"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,"DejaVu Serif",serif;
  --kp-sans:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;
  color:var(--kp-ink);font:15px/1.45 var(--kp-sans);-webkit-user-select:text;user-select:text}
.kp *{box-sizing:border-box}
.kp h3,.kp h4{font-family:var(--kp-serif);margin:0}
.kp .kp-head{display:flex;gap:12px;align-items:flex-start;margin:0 34px 12px 0}
.kp .kp-badge{flex:0 0 auto;width:44px;height:44px;border:2px solid var(--kp-ink);border-radius:50%;display:grid;place-items:center;
  font:700 21px/1 var(--kp-serif);transform:rotate(-4deg);box-shadow:2px 3px 0 rgba(42,28,19,.32),inset 0 3px 0 rgba(255,255,255,.45),inset 0 -4px 0 rgba(42,28,19,.12)}
.kp .kp-title{font:700 23px/1.15 var(--kp-serif)}
.kp .kp-sub{font:italic 14px/1.3 var(--kp-serif);color:var(--kp-faint);margin-top:3px}
.kp .kp-slogan{font:700 26px/1.15 var(--kp-serif);margin:2px 0 4px}
.kp p{margin:0 0 10px}
.kp .kp-nav{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}
.kp .kp-btn{font:600 13.5px/1 var(--kp-sans);color:var(--kp-ink);background:var(--kp-paper);border:2px solid var(--kp-ink);border-radius:18px;
  padding:8px 12px;cursor:pointer;box-shadow:2px 3px 0 rgba(42,28,19,.32);text-decoration:none;display:inline-flex;gap:6px;align-items:center;
  -webkit-user-select:none;user-select:none}
.kp .kp-btn.on{background:#F1BF4A}
.kp .kp-btn:active{transform:translate(2px,2px);box-shadow:0 1px 0 rgba(42,28,19,.32)}
.kp .kp-btn[disabled]{opacity:.35;pointer-events:none}
/* the cycle strip */
.kp .kp-cycle{display:flex;gap:6px;margin:6px 0 16px;flex-wrap:wrap}
.kp .kp-step{flex:1 1 110px;background:var(--kp-white);border:2px solid var(--kp-ink);border-radius:12px 14px 11px 13px;padding:8px 9px 9px;position:relative;
  box-shadow:2px 3px 0 rgba(42,28,19,.25)}
.kp .kp-step b{display:block;font:700 15px/1.2 var(--kp-serif);margin-bottom:3px}
.kp .kp-step span{font-size:12.5px;line-height:1.3;color:var(--kp-soft);display:block}
.kp .kp-step i{font-style:normal;position:absolute;right:7px;top:6px;font-size:14px;opacity:.75}
/* the big matrix: 8 grades × 12 Termine */
.kp .kp-matrix{display:flex;flex-direction:column;gap:7px;margin:4px 0 10px}
.kp .kp-row{display:grid;grid-template-columns:minmax(150px,1.4fr) 5fr;gap:8px;align-items:center;cursor:pointer;border-radius:12px;padding:3px 4px}
.kp .kp-row:hover{background:rgba(241,191,74,.18)}
.kp .kp-rname{display:flex;gap:8px;align-items:center;min-width:0}
.kp .kp-rname .kp-badge{width:30px;height:30px;font-size:15px;border-width:2px}
.kp .kp-rname b{font:700 14.5px/1.15 var(--kp-serif);display:block}
.kp .kp-rname small{display:block;font-size:11.5px;color:var(--kp-faint);line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.kp .kp-cells{display:grid;grid-template-columns:repeat(3,1fr) 6px repeat(3,1fr) 6px repeat(3,1fr) 6px repeat(3,1fr);gap:3px}
.kp .kp-cell{height:30px;min-width:0;border:1.6px solid var(--kp-ink);border-radius:6px 7px 5px 6px;display:grid;place-items:center;
  font:700 11.5px/1 var(--kp-sans);color:var(--kp-ink);cursor:pointer;padding:0;
  box-shadow:1.5px 2px 0 rgba(42,28,19,.35),inset 0 2px 0 rgba(255,255,255,.55),inset 0 -3px 0 rgba(42,28,19,.13);transition:transform .12s}
.kp .kp-cell:hover{transform:translateY(-2px) rotate(-2deg)}
.kp .kp-cell:active{transform:translate(1px,1px);box-shadow:0 0 0 rgba(0,0,0,0)}
.kp .kp-cell.done{outline:3px solid #3C8783;outline-offset:1px}
.kp .kp-gap{width:6px}
.kp .kp-legend{display:flex;flex-wrap:wrap;gap:6px 12px;font-size:12px;color:var(--kp-soft);margin:4px 0 14px}
.kp .kp-legend span{display:inline-flex;gap:5px;align-items:center}
.kp .kp-legend i{width:13px;height:13px;border:1.5px solid var(--kp-ink);border-radius:4px;display:inline-block}
@media (max-width:620px){
  .kp .kp-row{grid-template-columns:1fr;gap:4px}
  .kp .kp-cell{font-size:10.5px}
  .kp .kp-title{font-size:20px}.kp .kp-slogan{font-size:22px}
}
/* sections */
.kp .kp-sec{background:var(--kp-white);border:2px solid var(--kp-ink);border-radius:14px 16px 13px 15px;padding:12px 14px;margin:0 0 12px;
  box-shadow:3px 4px 0 rgba(42,28,19,.22)}
.kp .kp-sec h4{font-size:17px;margin:0 0 6px;display:flex;gap:8px;align-items:center}
.kp .kp-sec h4 .n{width:24px;height:24px;border:2px solid var(--kp-ink);border-radius:50%;display:grid;place-items:center;font:700 13px/1 var(--kp-sans);flex:0 0 auto}
.kp .kp-goal{font:700 19px/1.3 var(--kp-serif);margin:2px 0 12px;padding:10px 14px;border-left:6px solid;border-radius:4px;background:rgba(255,255,255,.55)}
.kp .kp-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;margin:0 0 12px}
.kp .kp-fact{background:rgba(255,255,255,.5);border:1.5px dashed var(--kp-faint);border-radius:10px;padding:8px 10px;font-size:13.5px}
.kp .kp-fact b{display:block;font:700 12px/1.2 var(--kp-sans);text-transform:uppercase;letter-spacing:.06em;color:var(--kp-faint);margin-bottom:3px}
.kp .kp-tlist{display:flex;flex-direction:column;gap:6px}
.kp .kp-titem{display:grid;grid-template-columns:34px 1fr;gap:10px;align-items:center;text-align:left;background:var(--kp-white);border:2px solid var(--kp-ink);
  border-radius:11px 13px 10px 12px;padding:7px 10px 7px 7px;cursor:pointer;font:inherit;color:inherit;box-shadow:2px 3px 0 rgba(42,28,19,.25)}
.kp .kp-titem:active{transform:translate(2px,2px);box-shadow:none}
.kp .kp-titem .kp-cell{width:30px;cursor:inherit}
.kp .kp-titem b{font:700 15px/1.2 var(--kp-serif);display:block}
.kp .kp-titem small{display:block;font-size:12.5px;color:var(--kp-soft);line-height:1.3}
.kp .kp-ph{display:inline-block;font:700 10.5px/1 var(--kp-sans);letter-spacing:.06em;text-transform:uppercase;padding:4px 7px;border-radius:10px;border:1.5px solid var(--kp-ink)}
.kp .kp-vids{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}
.kp .kp-vid{background:#1E2433;color:#FBF1D8;border:2px solid var(--kp-ink);border-radius:10px;padding:10px;font-size:13px;line-height:1.3;position:relative;min-height:84px}
.kp .kp-vid b{display:block;font:700 14px/1.2 var(--kp-serif);margin-bottom:3px}
.kp .kp-vid em{position:absolute;right:8px;bottom:7px;font:italic 11.5px var(--kp-serif);color:#C9C1EF}
.kp .kp-vid:before{content:"▶";position:absolute;right:9px;top:7px;opacity:.55}
.kp .kp-tool{display:flex;gap:10px;align-items:flex-start;background:rgba(241,191,74,.16);border:2px solid var(--kp-ink);border-radius:12px;padding:9px 11px}
.kp .kp-tool .ic{font-size:22px;line-height:1;flex:0 0 auto;width:30px;text-align:center}
.kp .kp-tool b{font:700 15.5px/1.2 var(--kp-serif)}
.kp .kp-new{font:700 10px/1 var(--kp-sans);background:#BF3F2C;color:#fff;border-radius:8px;padding:3px 6px;margin-left:6px;vertical-align:2px;letter-spacing:.05em}
.kp .kp-lesson{display:flex;height:34px;border:2px solid var(--kp-ink);border-radius:9px;overflow:hidden;margin:4px 0 8px}
.kp .kp-lesson div{display:grid;place-items:center;font:700 11.5px/1.1 var(--kp-sans);border-right:1.5px solid var(--kp-ink);text-align:center;padding:0 2px;overflow:hidden}
.kp .kp-lesson div:last-child{border-right:0}
.kp .kp-check{display:flex;gap:9px;align-items:flex-start;padding:5px 0;cursor:pointer;font-size:14.5px}
.kp .kp-check input{width:20px;height:20px;accent-color:#3C8783;flex:0 0 auto;margin:1px 0 0}
.kp .kp-days{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin:6px 0 10px}
.kp .kp-days label{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:11.5px;color:var(--kp-faint)}
.kp .kp-days input{width:100%;font:600 15px var(--kp-sans);text-align:center;padding:6px 2px;border:2px solid var(--kp-ink);border-radius:8px;background:#fff}
.kp textarea{width:100%;font:14px/1.35 var(--kp-sans);border:2px solid var(--kp-ink);border-radius:9px;padding:7px 9px;background:#fff;resize:vertical;min-height:44px;margin:3px 0 8px}
.kp .kp-q{font:700 13.5px/1.2 var(--kp-sans);color:var(--kp-soft)}
.kp .kp-crit{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;font-size:13.5px;margin:6px 0}
.kp .kp-crit b{font-family:var(--kp-serif)}
.kp .kp-note{font:italic 12.5px/1.35 var(--kp-serif);color:var(--kp-faint);margin:6px 0 0}
.kp .kp-row2{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:6px}
.kp .kp-pager{display:flex;justify-content:space-between;gap:8px;margin:14px 0 4px}
.kp ul{margin:4px 0 8px;padding-left:20px}.kp li{margin:2px 0}
`;

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem('kp:' + k) || 'null'); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem('kp:' + k, JSON.stringify(v)); } catch (e) {} },
};
const cellStyle = (t) => `background:${phaseOf(t).c}`;
const isDone = (g, t) => { const s = store.get(`${g}-${t}`); return !!(s && s.sent); };

// mount the compendium into an element. view: {v:'map'|'grade'|'termin'|'tools'|'about', g, t}
export function mountKompendium(root, opts = {}) {
  if (!document.getElementById('kp-css')) { const s = document.createElement('style'); s.id = 'kp-css'; s.textContent = CSS; document.head.appendChild(s); }
  const wrap = document.createElement('div'); wrap.className = 'kp'; root.appendChild(wrap);
  let view = Object.assign({ v: 'map' }, opts.view || {});
  const onNav = opts.onNav || (() => {});
  const sound = opts.sound || (() => {});

  function go(v) { view = v; render(); onNav(view); const sc = opts.scroller || root; if (sc && sc.scrollTo) sc.scrollTo({ top: 0, behavior: 'smooth' }); }
  const navBar = (extra = '') => `<div class="kp-nav">
      <button class="kp-btn ${view.v === 'map' ? 'on' : ''}" data-go="map">▦ Übersicht</button>
      <button class="kp-btn ${view.v === 'about' ? 'on' : ''}" data-go="about">↻ So läuft ein Termin</button>
      <button class="kp-btn ${view.v === 'tools' ? 'on' : ''}" data-go="tools">🛠 Werkzeugkasten</button>${extra}</div>`;

  function matrix() {
    return `<div class="kp-matrix">${GRADES.map((g) => `
      <div class="kp-row" data-grade="${g.n}">
        <div class="kp-rname"><div class="kp-badge" style="background:${g.c}">${g.n}</div><div style="min-width:0"><b>${esc(g.name)}</b><small>${esc(g.f)}</small></div></div>
        <div class="kp-cells">${g.T.map((t, k) => `${k && k % 3 === 0 ? '<span class="kp-gap"></span>' : ''}<button class="kp-cell ${isDone(g.n, k + 1) ? 'done' : ''}" style="${cellStyle(k + 1)}" title="${esc(`Grad ${g.n} · ${k + 1}: ${t.t}`)}" data-g="${g.n}" data-t="${k + 1}">${k === 11 ? '★' : k + 1}</button>`).join('')}</div>
      </div>`).join('')}</div>
      <div class="kp-legend">${PHASES.map((p) => `<span><i style="background:${p.c}"></i>${p.n} ${p.from === p.to ? p.from : p.from + '–' + p.to}</span>`).join('')}</div>`;
  }

  function vMap() {
    return `<div class="kp-head"><div class="kp-badge" style="background:#9FE8D6">♪</div><div><div class="kp-slogan">${SLOGAN}</div>
        <div class="kp-sub">Der Lehrplan der Klavierschule · 8 Grade · je 12 Termine · ${STAND}</div></div></div>
      ${navBar()}
      <p>Du lernst nicht nur, <b>was</b> du spielst – sondern <b>wie</b> du allein daran arbeitest. Jeder Termin hat ein klares Ziel, ein Video, eine Stunde mit mir und ein Übe-Werkzeug für die Woche. Tipp auf einen Grad oder einen Termin.</p>
      ${matrix()}
      <div class="kp-cycle">${CYCLE.map((c, k) => `<div class="kp-step"><i>${c.i}</i><b>${k + 1} · ${c.n}</b><span>${esc(c.d)}</span></div>`).join('')}</div>
      <p class="kp-note">Ein Grad dauert etwa ein Vierteljahr bei einer Stunde pro Woche. Niemand muss im Takt bleiben: Ein Termin kann wiederholt werden, ein Grad kann länger dauern. Den nächsten Termin gibt immer Konstantin frei – nie ein Häkchen allein.</p>`;
  }

  function vGrade(n) {
    const g = GRADES[n - 1];
    const newTools = Object.entries(TOOL_FIRST).filter(([, [gg]]) => gg === n).map(([k]) => TOOLS[k]);
    return `<div class="kp-head"><div class="kp-badge" style="background:${g.c}">${g.n}</div><div><div class="kp-title">Grad ${g.n} · ${esc(g.name)}</div><div class="kp-sub">${esc(g.f)}</div></div></div>
      ${navBar()}
      <div class="kp-goal" style="border-color:${g.c}">Am Ende kannst du ${esc(g.e)}.</div>
      <div class="kp-facts">
        <div class="kp-fact"><b>Termine</b>12 · eine Stunde pro Woche · 30 Min.</div>
        <div class="kp-fact"><b>Üben</b>${esc(g.min)} – Qualität vor Dauer</div>
        <div class="kp-fact"><b>Neue Werkzeuge</b>${newTools.length ? newTools.map((t) => `${t.i} ${esc(t.n)}`).join(' · ') : 'Wiederholung der bekannten'}</div>
        <div class="kp-fact"><b>Musik (Vorschläge)</b>${g.rep.map(esc).join(' · ')}</div>
      </div>
      <div class="kp-tlist">${g.T.map((t, k) => { const ph = phaseOf(k + 1); return `
        <button class="kp-titem" data-g="${g.n}" data-t="${k + 1}"><span class="kp-cell ${isDone(g.n, k + 1) ? 'done' : ''}" style="${cellStyle(k + 1)}">${k === 11 ? '★' : k + 1}</span>
          <span><b>${esc(t.t)} <span class="kp-ph" style="background:${ph.c};margin-left:4px">${ph.n}</span></b><small>${esc(t.z)} · ${TOOLS[t.w].i} ${esc(TOOLS[t.w].n)}</small></span></button>`; }).join('')}</div>
      <div class="kp-pager"><button class="kp-btn" data-grade="${n - 1}" ${n <= 1 ? 'disabled' : ''}>‹ Grad ${n - 1}</button><button class="kp-btn" data-grade="${n + 1}" ${n >= 8 ? 'disabled' : ''}>Grad ${n + 1} ›</button></div>`;
  }

  function vTermin(n, k) {
    const g = GRADES[n - 1], t = g.T[k - 1], ph = phaseOf(k), tool = TOOLS[t.w], first = TOOL_FIRST[t.w];
    const isNew = first[0] === n && first[1] === k;
    const s = store.get(`${n}-${k}`) || { c: [], m: ['', '', '', '', ''], q: ['', '', ''] };
    const plan = [
      'Video ansehen und das Ziel in eigenen Worten sagen',
      `Werkzeug »${tool.n}« an der schwersten Stelle anwenden`,
      'Jeden Übetag kurz eintragen: Minuten und eine Zeile',
      'Selbstcheck beantworten – ehrlich',
      'Aufnahme machen und an Konstantin schicken',
    ];
    const prev = k > 1 ? [n, k - 1] : n > 1 ? [n - 1, 12] : null, next = k < 12 ? [n, k + 1] : n < 8 ? [n + 1, 1] : null;
    return `<div class="kp-head"><div class="kp-badge" style="background:${g.c}">${g.n}</div><div><div class="kp-sub" style="margin:0 0 2px">Grad ${g.n} · ${esc(g.name)} · Termin ${k} von 12 · <span class="kp-ph" style="background:${ph.c}">${ph.n}</span></div><div class="kp-title">${esc(t.t)}</div></div></div>
      ${navBar(`<button class="kp-btn" data-grade="${n}">≡ Grad ${n}</button>`)}
      <div class="kp-goal" style="border-color:${g.c}">${esc(t.z)}</div>

      <div class="kp-sec"><h4><span class="n" style="background:#9CC2EA">1</span>Vorbereiten · Videos</h4>
        <div class="kp-vids">
          <div class="kp-vid"><b>Vorgespielt</b>Konstantin spielt die Aufgabe vor – Hände und Noten im Bild.<em>Video folgt</em></div>
          ${t.x ? `<div class="kp-vid"><b>Erklärt: ${esc(t.x)}</b>Warum es so funktioniert.<em>Video folgt</em></div>` : ''}
          <div class="kp-vid"><b>Werkzeug: ${esc(tool.n)}</b>So übst du damit allein.<em>Video folgt</em></div>
        </div></div>

      <div class="kp-sec"><h4><span class="n" style="background:#F1BF4A">2</span>Die Stunde · 30 Minuten live</h4>
        <div class="kp-lesson">${LESSON.map(([m, n2], i) => `<div style="flex:${m};background:${['#E2D1B0', '#F0D9B5', '#F1BF4A', '#A9C47F', '#9CC2EA'][i]}" title="${esc(n2)}">${m}′<br>${esc(n2)}</div>`).join('')}</div>
        <p class="kp-note" style="margin:0">Konstantin hat deine Übekarte und Aufnahme schon vor der Stunde gehört – die Zeit gehört dem Neuen.</p></div>

      <div class="kp-sec"><h4><span class="n" style="background:#A9C47F">3</span>Üben · ${esc(g.min)}</h4>
        <div class="kp-tool"><span class="ic">${tool.i}</span><div><b>${esc(tool.n)}</b>${isNew ? '<span class="kp-new">NEU</span>' : ''}<div style="font-size:14px;margin-top:2px">${esc(tool.d)}</div></div></div>
        <div style="margin-top:8px">${plan.map((p, i) => `<label class="kp-check"><input type="checkbox" data-c="${i}" ${s.c[i] ? 'checked' : ''}><span>${esc(p)}</span></label>`).join('')}</div>
        <div class="kp-q" style="margin-top:6px">Minuten pro Übetag</div>
        <div class="kp-days">${[0, 1, 2, 3, 4].map((d) => `<label>Tag ${d + 1}<input inputmode="numeric" maxlength="3" data-m="${d}" value="${esc(s.m[d] || '')}"></label>`).join('')}</div></div>

      <div class="kp-sec"><h4><span class="n" style="background:#F0B27A">4</span>Zeigen</h4>
        <p><b>Aufnahme:</b> ${esc(t.a)}</p>
        <p><b>Selbstcheck:</b> ${esc(t.c)}</p>
        ${QUESTIONS.map((q, i) => `<div class="kp-q">${esc(q)}</div><textarea data-q="${i}" rows="2">${esc(s.q[i] || '')}</textarea>`).join('')}
        <div class="kp-row2"><button class="kp-btn on" data-a="send">📨 Übekarte an Konstantin</button><span class="kp-note" data-a="sent" style="margin:0">${s.sent ? 'zuletzt geschickt: ' + esc(s.sent) : ''}</span></div>
        <p class="kp-note">Die Übekarte bleibt nur auf diesem Gerät. Der Knopf kopiert sie als Text – du schickst sie selbst, zusammen mit der Aufnahme.</p></div>

      <div class="kp-sec"><h4><span class="n" style="background:#C8A9E0">5</span>Rückmeldung von Konstantin</h4>
        <div class="kp-crit">${CRIT.map(([c, q]) => `<b>${c}</b><span>${esc(q)}</span>`).join('')}</div>
        <p class="kp-note" style="margin:0">${LEVELS.map(([s2, l]) => `${s2} ${l}`).join(' · ')} – danach: weiter, wiederholen oder eine Extra-Übung.</p></div>

      <div class="kp-pager"><button class="kp-btn" ${prev ? `data-g="${prev[0]}" data-t="${prev[1]}"` : 'disabled'}>‹ ${prev ? `${prev[0]}·${prev[1]}` : ''}</button>
        <button class="kp-btn" ${next ? `data-g="${next[0]}" data-t="${next[1]}"` : 'disabled'}>${next ? `${next[0]}·${next[1]}` : ''} ›</button></div>`;
  }

  function vTools() {
    const uses = {}; GRADES.forEach((g) => g.T.forEach((t, k) => { (uses[t.w] = uses[t.w] || []).push([g.n, k + 1]); }));
    return `<div class="kp-head"><div class="kp-badge" style="background:#F1BF4A">🛠</div><div><div class="kp-title">Der Werkzeugkasten</div><div class="kp-sub">${Object.keys(TOOLS).length} Übe-Werkzeuge · jedes mit einem kurzen Video · gelten für alle Grade</div></div></div>
      ${navBar()}
      <p>Das unsichtbare Problem: Zu Hause weiß man oft nicht, <b>wie</b> man übt – und spielt das Stück einfach immer wieder durch. Darum lernst du in jedem Termin ein Werkzeug und benutzt es die ganze Woche. Am Ende von Grad 8 hast du alle – und brauchst keinen Lehrer mehr, um ein neues Stück zu lernen.</p>
      <div class="kp-tlist">${Object.entries(TOOLS).map(([k, t]) => `<div class="kp-tool"><span class="ic">${t.i}</span><div style="flex:1"><b>${esc(t.n)}</b> <span class="kp-note">ab Grad ${TOOL_FIRST[k][0]}</span>
        <div style="font-size:14px;margin:2px 0 5px">${esc(t.d)}</div>
        <div style="display:flex;flex-wrap:wrap;gap:3px">${uses[k].map(([g, tt]) => `<button class="kp-cell" style="width:30px;${cellStyle(tt)}" data-g="${g}" data-t="${tt}" title="Grad ${g} · Termin ${tt}">${g}·${tt}</button>`).join('')}</div></div></div>`).join('')}</div>`;
  }

  function vAbout() {
    return `<div class="kp-head"><div class="kp-badge" style="background:#9FE8D6">↻</div><div><div class="kp-title">So läuft ein Termin</div><div class="kp-sub">Video · Stunde · Üben · Zeigen · Rückmeldung</div></div></div>
      ${navBar()}
      <div class="kp-cycle">${CYCLE.map((c, k) => `<div class="kp-step"><i>${c.i}</i><b>${k + 1} · ${c.n}</b><span>${esc(c.d)}</span></div>`).join('')}</div>
      <div class="kp-sec"><h4>Die Stunde: 30 Minuten</h4>
        <div class="kp-lesson">${LESSON.map(([m, n2], i) => `<div style="flex:${m};background:${['#E2D1B0', '#F0D9B5', '#F1BF4A', '#A9C47F', '#9CC2EA'][i]}">${m}′<br>${esc(n2)}</div>`).join('')}</div>
        <ul>${LESSON.map(([m, n2, d]) => `<li><b>${m} Min. · ${esc(n2)}</b> – ${esc(d)}</li>`).join('')}</ul></div>
      <div class="kp-sec"><h4>Drei Fragen nach jedem Üben</h4><ul>${QUESTIONS.map((q) => `<li>${esc(q)}</li>`).join('')}</ul>
        <p class="kp-note" style="margin:0">Nicht die Minuten zählen, sondern was in ihnen passiert: Zehn Minuten an einer schweren Stelle bringen mehr als eine Dreiviertelstunde Durchspielen.</p></div>
      <div class="kp-sec"><h4>Wie Konstantin zurückmeldet</h4><div class="kp-crit">${CRIT.map(([c, q]) => `<b>${c}</b><span>${esc(q)}</span>`).join('')}</div>
        <p class="kp-note" style="margin:0">${LEVELS.map(([s2, l]) => `${s2} ${l}`).join(' · ')}</p></div>
      <div class="kp-sec"><h4>Vorspiel und Hauskonzert</h4>
        <p style="margin:0">Termin 12 jedes Grades ist ein kleines Vorspiel: dein Programm und eine Minute »So übe ich diese Stelle«. Wer mag, spielt beim Hauskonzert der Schule – es findet etwa alle zwei Monate statt, live oder online.</p></div>`;
  }

  function render() {
    wrap.innerHTML = view.v === 'grade' ? vGrade(view.g) : view.v === 'termin' ? vTermin(view.g, view.t) : view.v === 'tools' ? vTools() : view.v === 'about' ? vAbout() : vMap();
    wrap.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => go({ v: b.dataset.go })));
    wrap.querySelectorAll('[data-grade]').forEach((b) => b.addEventListener('click', (e) => { if (e.target.closest('[data-t]')) return; const n = +b.dataset.grade; if (n >= 1 && n <= 8) { sound('grade', n); go({ v: 'grade', g: n }); } }));
    wrap.querySelectorAll('[data-t]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); const n = +b.dataset.g, k = +b.dataset.t; sound('termin', n, k); go({ v: 'termin', g: n, t: k }); }));
    if (view.v === 'termin') wireCard(view.g, view.t);
  }

  function wireCard(n, k) {
    const key = `${n}-${k}`;
    const read = () => store.get(key) || { c: [], m: ['', '', '', '', ''], q: ['', '', ''] };
    const save = (fn) => { const s = read(); fn(s); store.set(key, s); };
    wrap.querySelectorAll('[data-c]').forEach((el) => el.addEventListener('change', () => save((s) => { s.c[+el.dataset.c] = el.checked; })));
    wrap.querySelectorAll('[data-m]').forEach((el) => el.addEventListener('input', () => save((s) => { s.m[+el.dataset.m] = el.value.replace(/\D/g, '').slice(0, 3); })));
    wrap.querySelectorAll('[data-q]').forEach((el) => el.addEventListener('input', () => save((s) => { s.q[+el.dataset.q] = el.value; })));
    const btn = wrap.querySelector('[data-a=send]');
    btn.addEventListener('click', async () => {
      const s = read(), g = GRADES[n - 1], t = g.T[k - 1];
      const mins = s.m.map((x, i) => `T${i + 1}: ${x || '–'}`).join(' · ');
      const total = s.m.reduce((a, x) => a + (parseInt(x, 10) || 0), 0);
      const text = [`Übekarte · Grad ${n} · Termin ${k}: ${t.t}`, `Ziel: ${t.z}`, `Werkzeug: ${TOOLS[t.w].n}`,
        `Minuten: ${mins} (zusammen ${total})`, ...QUESTIONS.map((q, i) => `${q} ${s.q[i] || '–'}`), `Aufnahme: ${t.a}`].join('\n');
      let ok = false;
      try { if (navigator.share && /Mobi|Android|iPhone|iPad/.test(navigator.userAgent)) { await navigator.share({ title: 'Übekarte', text }); ok = true; } } catch (e) {}
      if (!ok) { try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {} }
      const when = new Date().toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' });
      save((x) => { x.sent = when; });
      wrap.querySelector('[data-a=sent]').textContent = ok ? `kopiert – jetzt mit der Aufnahme an Konstantin schicken (${when})` : 'Kopieren ging nicht – bitte den Text abschreiben.';
    });
  }

  render();
  return { go, get view() { return view; } };
}
