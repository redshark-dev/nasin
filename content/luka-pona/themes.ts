import type { Text } from '../../src/types'

/** A word is named like its Toki Pona word, see words.ts. */
type Theme = [id: string, title: Text, picture: string, signs: [word: string, hint: Text][]]

/** Lessons 4 to 11. The hints say what a sign shows, after the notes in Linku. */
export const themes: Theme[] = [
  ['4a', ['Animals', 'Tiere'], 'soweli', [
    ['soweli', ['The ears of an animal', 'Die Ohren eines Tieres']],
    ['waso', ['Flapping wings', 'Schlagende Flügel']],
    ['pipi', ['An insect flies around', 'Ein Insekt schwirrt herum']],
    ['kala', ['A fish swims through the water', 'Ein Fisch schwimmt durchs Wasser']],
    ['akesi', ['The tongue of a snake', 'Die Zunge einer Schlange']],
  ]],
  ['4b', ['Food and drink', 'Essen und Trinken'], 'moku', [
    ['moku', ['The hand brings food to the mouth', 'Die Hand führt Essen zum Mund']],
    ['kili', ['Something round at the mouth', 'Etwas Rundes am Mund']],
    ['pan', ['Grains at the mouth', 'Körner am Mund']],
    ['telo', ['Water flows', 'Wasser fließt']],
    ['kasi', ['A stem with branches', 'Ein Stamm mit Ästen']],
  ]],
  ['4c', ['Sky and weather', 'Himmel und Wetter'], 'seli', [
    ['suno', ['The rays of the sun', 'Die Strahlen der Sonne']],
    ['mun', ['Something round in the sky', 'Etwas Rundes am Himmel']],
    ['seli', ['The skin burns', 'Die Haut brennt']],
    ['lete', ['Shivering', 'Zittern vor Kälte']],
    ['kon', ['The hand makes wind', 'Die Hand macht Wind']],
  ]],
  ['4d', ['On the ground', 'Auf dem Boden'], 'nasin', [
    ['ma', ['The land around you', 'Das Land ringsum']],
    ['nena', ['The hand is a hill', 'Die Hand ist ein Hügel']],
    ['lupa', ['The hand forms a hole', 'Die Hand formt ein Loch']],
    ['kiwen', ['The fist is a stone', 'Die Faust ist ein Stein']],
    ['ko', ['Kneading dough', 'Teig kneten']],
  ]],
  ['5a', ['The head', 'Der Kopf'], 'sijelo', [
    ['lawa', ['A fist beside the head', 'Eine Faust neben dem Kopf']],
    ['uta', ['The finger points at the mouth', 'Der Finger zeigt auf den Mund']],
    ['oko', ['Two fingers at the eye', 'Zwei Finger am Auge']],
    ['kute', ['The finger points at the ear', 'Der Finger zeigt auf das Ohr']],
    ['insa', ['Pointing at the inside', 'Man zeigt auf das Innere']],
  ]],
  ['5b', ['The body', 'Der Körper'], 'pilin', [
    ['sijelo', ['The hands pat the body', 'Die Hände klopfen den Körper ab']],
    ['luka', ['You show your hand', 'Man zeigt die Hand']],
    ['noka', ['The fingers are two legs', 'Die Finger sind zwei Beine']],
    ['selo', ['You pinch your skin', 'Man zwickt sich in die Haut']],
    ['pilin', ['Something from the heart', 'Etwas aus dem Herzen']],
  ]],
  ['6a', ['People', 'Leute'], 'jan', [
    ['jan', ['The outline of a person', 'Der Umriss einer Person']],
    ['mama', ['Someone cares for a baby', 'Jemand kümmert sich um ein Baby']],
    ['meli', ['At the chin', 'Am Kinn']],
    ['mije', ['At the eye', 'Am Auge']],
    ['tonsi', ['Beside the head, a third place', 'Neben dem Kopf, ein dritter Ort']],
  ]],
  ['6b', ['Together', 'Zusammen'], 'olin', [
    ['kulupu', ['A circle of people', 'Ein Kreis aus Leuten']],
    ['olin', ['A fire in the heart', 'Ein Feuer im Herzen']],
    ['nimi', ['The hand taps at the eye', 'Die Hand tippt ans Auge']],
    ['unpa', ['Two fingers up, then down', 'Zwei Finger nach oben, dann nach unten']],
    ['moli', ['The hand moves along the neck', 'Die Hand fährt am Hals entlang']],
  ]],
  ['7a', ['Coming and going', 'Kommen und gehen'], 'tawa', [
    ['tawa', ['An arrow that points somewhere', 'Ein Pfeil, der irgendwohin zeigt']],
    ['awen', ['The arm holds something close', 'Der Arm hält etwas fest']],
    ['pana', ['Something changes hands', 'Etwas wechselt den Besitzer']],
    ['weka', ['Shooing someone away', 'Jemanden wegscheuchen']],
    ['jo', ['The hand holds something', 'Die Hand hält etwas']],
  ]],
  ['7b', ['Thinking and wanting', 'Denken und wollen'], 'waso-sona', [
    ['lukin', ['Two eyes that look', 'Zwei Augen, die schauen']],
    ['sona', ['A thought in the head', 'Ein Gedanke im Kopf']],
    ['isipin', ['The finger at the eye', 'Der Finger am Auge']],
    ['wile', ['The hand reaches for something', 'Die Hand greift nach etwas']],
    ['ken', ['Both fists come down', 'Beide Fäuste gehen nach unten']],
  ]],
  ['7c', ['Fun and games', 'Spiel und Spaß'], 'musi', [
    ['musi', ['Hands that shake with joy', 'Hände, die vor Freude zappeln']],
    ['utala', ['A punch', 'Ein Faustschlag']],
    ['sitelen', ['A pen that writes', 'Ein Stift, der schreibt']],
    ['esun', ['People swap things', 'Leute tauschen Dinge']],
    ['alasa', ['You follow what you look for', 'Man folgt dem, was man sucht']],
  ]],
  ['7d', ['Working with things', 'Mit Dingen arbeiten'], 'pali', [
    ['open', ['Opening a box', 'Eine Kiste geht auf']],
    ['pini', ['Closing a box', 'Eine Kiste geht zu']],
    ['pakala', ['Something breaks apart', 'Etwas bricht auseinander']],
    ['kipisi', ['Scissors that cut', 'Eine Schere, die schneidet']],
    ['kepeken', ['Turning something to make it work', 'Man dreht an etwas, damit es läuft']],
  ]],
  ['8a', ['Big and strong', 'Groß und stark'], 'suli', [
    ['suli', ['So big', 'So groß']],
    ['lili', ['So small', 'So klein']],
    ['wawa', ['Beating your chest', 'Man schlägt sich auf die Brust']],
    ['suwi', ['Licking your fingers', 'Man leckt sich die Finger']],
    ['nasa', ['A spiral of confusion', 'Eine Spirale der Verwirrung']],
  ]],
  ['8b', ['The same and new', 'Gleich und neu'], 'soweli-suwi', [
    ['sin', ['Something springs up', 'Etwas taucht plötzlich auf']],
    ['sama', ['Two things side by side', 'Zwei Dinge nebeneinander']],
    ['ante', ['Something is turned over', 'Etwas wird umgedreht']],
    ['jaki', ['Bad to look at', 'Schlecht anzusehen']],
    ['monsuta', ['The claws of a monster', 'Die Krallen eines Monsters']],
  ]],
  ['8c', ['Colors', 'Farben'], 'kule', [
    ['loje', ['As red as the mouth', 'Rot wie der Mund']],
    ['jelo', ['As yellow as the sun', 'Gelb wie die Sonne']],
    ['laso', ['The veins at the wrist', 'Die Adern am Handgelenk']],
    ['walo', ['The white of the eye', 'Das Weiße im Auge']],
    ['pimeja', ['The shadow under the arm', 'Der Schatten unter dem Arm']],
  ]],
  ['9a', ['Things at home', 'Dinge zu Hause'], 'ilo-toki', [
    ['ijo', ['A thing in the hand', 'Ein Ding in der Hand']],
    ['ilo', ['A tool with a button', 'Ein Werkzeug mit einem Knopf']],
    ['lipu', ['A flat sheet', 'Ein flaches Blatt']],
    ['poki', ['An empty container', 'Ein leeres Gefäß']],
    ['len', ['Clothes on the body', 'Kleidung am Körper']],
  ]],
  ['9b', ['Houses and shapes', 'Häuser und Formen'], 'tomo', [
    ['tomo', ['The roof of a house', 'Das Dach eines Hauses']],
    ['supa', ['A flat surface', 'Eine glatte Fläche']],
    ['palisa', ['Holding a pole', 'Man hält eine Stange']],
    ['linja', ['A thin line', 'Eine dünne Linie']],
    ['leko', ['The sides of a box', 'Die Seiten einer Kiste']],
  ]],
  ['9c', ['Round and pointed', 'Rund und spitz'], 'esun', [
    ['sike', ['A circle', 'Ein Kreis']],
    ['kiki', ['A thorn', 'Ein Stachel']],
    ['kule', ['Picking a color from a wheel', 'Man wählt eine Farbe aus']],
    ['mani', ['The horns of a cow', 'Die Hörner einer Kuh']],
    ['misikeke', ['Grinding medicine', 'Medizin wird gemahlen']],
  ]],
  ['10a', ['Above and below', 'Oben und unten'], 'poka', [
    ['sewi', ['Pointing up', 'Es geht nach oben']],
    ['anpa', ['Pointing down', 'Es geht nach unten']],
    ['sinpin', ['The palm is a face', 'Die Handfläche ist ein Gesicht']],
    ['monsi', ['The back of the hand', 'Der Handrücken']],
    ['poka', ['Pointing to the side', 'Es geht zur Seite']],
  ]],
  ['10b', ['Where and when', 'Wo und wann'], 'tenpo', [
    ['lon', ['Something is put down here', 'Etwas wird hier abgelegt']],
    ['tan', ['From one place to another', 'Von einem Ort zum anderen']],
    ['tenpo', ['A look at the watch', 'Ein Blick auf die Uhr']],
    ['nasin', ['A straight path', 'Ein gerader Weg']],
    ['meso', ['More or less', 'So ungefähr']],
  ]],
  ['11a', ['Numbers', 'Zahlen'], 'nanpa', [
    ['wan', ['One finger', 'Ein Finger']],
    ['tu', ['Two fingers', 'Zwei Finger']],
    ['mute', ['All the fingers', 'Alle Finger']],
    ['ale', ['Everything around you', 'Alles ringsum']],
    ['nanpa', ['Counting what you see', 'Man zählt, was man sieht']],
  ]],
  ['11b', ['Asking and joining', 'Fragen und verbinden'], 'seme', [
    ['seme', ['Open hands, a shrug', 'Offene Hände, ein Schulterzucken']],
    ['en', ['Something is added', 'Etwas kommt dazu']],
    ['anu', ['The opposite movement of and', 'Umgekehrt wie bei und']],
    ['taso', ['A finger that says wait', 'Ein Finger, der sagt: Moment']],
    ['oWord', ['It comes after the one you ask', 'Es steht hinter dem, den man bittet']],
  ]],
  ['11c', ['Sounds and little words', 'Laute und kleine Wörter'], 'mu', [
    ['kalama', ['A sound at the ear', 'Ein Klang am Ohr']],
    ['mu', ['A hand at the mouth to shout', 'Eine Hand am Mund zum Rufen']],
    ['kijetesantakalu', ['The mask of a raccoon', 'Die Maske eines Waschbären']],
    ['la', ['The hand forms an L', 'Die Hand formt ein L']],
    ['pi', ['Something is picked out', 'Etwas wird herausgegriffen']],
  ]],
]

/** Their video shows more than one way to sign them. */
export const several = new Set(
  'alasa ale anpa ante awen esun ijo jan kalama ken kijetesantakalu ko kulupu len lili linja lon lukin mama mani misikeke monsuta mute open palisa pini sama seli seme sewi sijelo sin suli supa tenpo waso wile'.split(' '),
)
