import type { Text, Word } from '../../src/types'

type Entry = [word: string, part: string, meaning: Text, detail?: Text]

const list: Entry[] = [
  ['mi', '2', ['I, me', 'ich'], ['also: we, us', 'auch: wir']],
  ['moku', '2', ['food', 'Essen'], ['to eat, to drink', 'essen, trinken']],
  ['olin', '2', ['love', 'Liebe'], ['love, to love', 'Liebe, lieben']],
  ['utala', '2', ['fight', 'Kampf'], ['fight, to fight', 'Kampf, kämpfen']],
  ['sitelen', '2', ['picture, writing', 'Bild, Schrift'], ['picture, writing; to draw, to write', 'Bild, Schrift; zeichnen, schreiben']],
  ['pona', '2', ['good', 'gut'], ['good, pleasant', 'gut, angenehm']],

  ['soweli', '3a', ['animal', 'Tier'], ['any land animal: cat, dog, mouse', 'jedes Landtier: Katze, Hund, Maus']],
  ['waso', '3a', ['bird', 'Vogel'], ['pigeon, goose, owl', 'Taube, Gans, Eule']],
  ['pipi', '3a', ['bug', 'Insekt'], ['beetle, ant, butterfly', 'Käfer, Ameise, Schmetterling']],
  ['kasi', '3a', ['plant', 'Pflanze'], ['tree, moss, cactus', 'Baum, Moos, Kaktus']],

  ['li', '3b', ['before the action', 'vor der Tätigkeit'], ['comes before what someone does', 'steht vor dem, was jemand tut']],
  ['e', '3b', ['before the target', 'vor dem Ziel'], ['points to what is acted on', 'zeigt auf das, womit etwas geschieht']],
  ['lukin', '3b', ['to see', 'sehen'], ['also: to look at', 'auch: ansehen']],
  ['sona', '3b', ['to know', 'wissen, kennen'], ['to know; knowledge, wise', 'wissen, kennen; Wissen, weise']],

  ['suli', '4a', ['big', 'groß'], ['large, important', 'groß, wichtig']],
  ['lili', '4a', ['small', 'klein'], ['small, young', 'klein, jung']],
  ['ike', '4a', ['bad', 'schlecht'], ['bad, unpleasant', 'schlecht, unangenehm']],

  ['wawa', '4b', ['strong', 'stark'], ['powerful, amazing', 'kräftig, großartig']],
  ['suwi', '4b', ['cute', 'süß'], ['cute, sweet', 'niedlich, süß']],

  ['ni', '6a', ['this', 'das hier'], ['this, that', 'das hier, das da, dieses']],

  ['sina', '6b', ['you', 'du'], ['you, your', 'du, ihr, Sie; dein, euer, Ihr']],
  ['ona', '6b', ['he, she, it', 'er, sie, es'], ['he, she, it, they; his, her, its, their', 'er, sie, es, sie alle; sein, ihr']],

  ['jan', '7a', ['person', 'Person'], ['person, people, someone', 'Person, Leute, jemand']],
  ['tomo', '7a', ['building', 'Gebäude'], ['building, room, home', 'Gebäude, Raum, Zuhause']],
  ['ma', '7a', ['land', 'Land'], ['land, country, place', 'Land, Ort']],
  ['toki', '7a', ['to talk', 'reden'], ['to talk; speech, language', 'reden, sprechen; Sprache']],
  ['nimi', '7a', ['name, word', 'Name, Wort']],

  ['kama', '8a', ['to come', 'kommen'], ['to come, to arrive', 'kommen, ankommen']],
  ['awen', '8a', ['to stay', 'bleiben'], ['to stay, to protect', 'bleiben, beschützen']],
  ['pana', '8a', ['to give', 'geben'], ['to give, to put', 'geben, hintun']],
  ['weka', '8a', ['away', 'weg'], ['away, absent; to remove', 'weg, abwesend; entfernen']],
  ['tawa', '8a', ['towards', 'zu, nach'], ['to, towards', 'zu, nach, zu … hin']],
  ['lon', '8a', ['at, on, in', 'bei, auf, in'], ['being somewhere', 'irgendwo sein']],
  ['tan', '8a', ['from', 'von, aus'], ['from, because of', 'von, aus, wegen']],

  ['lape', '9a', ['to sleep', 'schlafen'], ['to sleep, to rest', 'schlafen, sich ausruhen']],
  ['kalama', '9a', ['sound', 'Klang'], ['sound; to make a sound, to sing', 'Klang, Ton; Geräusche machen, singen']],
  ['musi', '9a', ['fun', 'Spaß'], ['to have fun; funny, interesting', 'Spaß haben; lustig, interessant']],
  ['nasa', '9a', ['strange', 'seltsam'], ['strange, silly, drunk', 'seltsam, albern, betrunken']],

  ['wile', '9b', ['to want', 'wollen'], ['to want, to need', 'wollen, brauchen']],
  ['ken', '9b', ['can', 'können'], ['can, may; possible', 'können, dürfen; möglich']],
  ['alasa', '9b', ['to hunt', 'jagen'], ['to hunt, to seek; to try', 'jagen, suchen; versuchen']],

  ['ilo', '11a', ['tool', 'Werkzeug'], ['hammer, fork, phone, app', 'Hammer, Gabel, Handy, App']],
  ['lipu', '11a', ['paper, book', 'Papier, Buch'], ['paper, card, book, website', 'Papier, Karte, Buch, Website']],
  ['poki', '11a', ['box', 'Kiste'], ['box, drawer, bottle', 'Kiste, Schublade, Flasche']],
  ['supa', '11a', ['table', 'Tisch'], ['shelf, desk, couch: flat surfaces', 'Regal, Tisch, Sofa: flache Flächen']],
  ['lupa', '11a', ['hole', 'Loch'], ['door, window, hole: openings', 'Tür, Fenster, Loch: Öffnungen']],
  ['len', '11a', ['clothes', 'Kleidung'], ['clothes, shoes, blanket: covers', 'Kleidung, Schuhe, Decke: Bedeckung']],

  ['open', '11b', ['to open', 'öffnen'], ['to open, to begin, to turn on', 'öffnen, anfangen, einschalten']],
  ['pini', '11b', ['to close', 'schließen'], ['to close, to end, to turn off', 'schließen, beenden, ausschalten']],
  ['jo', '11b', ['to have', 'haben'], ['to hold, to have, to contain', 'halten, haben, enthalten']],
  ['ijo', '11b', ['thing', 'Ding'], ['something, thing, stuff', 'etwas, Ding, Zeug']],

  ['o', '12a', ['please do it!', 'Bitte tu es!'], ['starts a request, a command or a wish', 'beginnt eine Bitte, einen Befehl oder einen Wunsch']],

  ['telo', '13a', ['water', 'Wasser'], ['water, thin liquids', 'Wasser, dünne Flüssigkeiten']],
  ['kon', '13a', ['air', 'Luft'], ['air, soul, meaning', 'Luft, Seele, Bedeutung']],
  ['kiwen', '13a', ['something hard', 'etwas Hartes'], ['stone, wood, metal', 'Stein, Holz, Metall']],
  ['ko', '13a', ['something soft', 'etwas Weiches'], ['sand, clay, dough, glue', 'Sand, Ton, Teig, Kleber']],
  ['seli', '13a', ['fire', 'Feuer'], ['fire, hot, to burn, to cook', 'Feuer, heiß, brennen, kochen']],
  ['lete', '13a', ['cold', 'kalt'], ['cold, coldness', 'kalt, Kälte']],
  ['sewi', '13a', ['sky, above', 'Himmel, oben'], ['sky; high, divine', 'Himmel; oben, heilig']],

  ['ala', '14a', ['not', 'nicht'], ['not, no, nothing', 'nicht, kein, nichts']],

  ['sama', '15a', ['same, similar', 'gleich, ähnlich'], ['similar to, like', 'ähnlich wie, so wie']],
  ['ante', '15a', ['different', 'anders'], ['different, other; to change', 'anders, andere; ändern']],
  ['pali', '15a', ['to work', 'arbeiten'], ['to work, to build, to make', 'arbeiten, bauen, machen']],
  ['kepeken', '15a', ['to use', 'benutzen'], ['using, by means of', 'mit, mithilfe von']],
  ['leko', '15a', ['block', 'Block'], ['brick, block', 'Ziegelstein, Block']],

  ['kulupu', '16a', ['group', 'Gruppe'], ['group, team, community', 'Gruppe, Team, Gemeinschaft']],
  ['nasin', '16a', ['way', 'Weg'], ['way, method, tradition', 'Weg, Methode, Tradition']],
  ['esun', '16a', ['to trade', 'handeln'], ['to swap, to trade; shop, market', 'tauschen, handeln; Laden, Markt']],
  ['mani', '16a', ['money', 'Geld'], ['money, something valuable', 'Geld, etwas Wertvolles']],
  ['mute', '16a', ['many', 'viele'], ['many, much, very', 'viele, viel, sehr']],
  ['moli', '16a', ['dead', 'tot'], ['dead, to die; to kill', 'tot, sterben; töten']],

  ['seme', '17b', ['what?', 'was?'], ['what? which?', 'was? welches?']],
  ['anu', '17b', ['or', 'oder'], ['this or that', 'dies oder das']],

  ['pilin', '18a', ['to feel', 'fühlen'], ['to feel; heart, feeling', 'fühlen, spüren; Herz, Gefühl']],
  ['jaki', '18a', ['dirty', 'schmutzig'], ['dirty, disgusting, rotten', 'schmutzig, ekelhaft, verfault']],
  ['monsuta', '18a', ['scary', 'gruselig'], ['fear, something scary', 'Angst, etwas Gruseliges']],
  ['pakala', '18a', ['to break', 'kaputtmachen'], ['to break, to harm; damage, mistake', 'zerbrechen, schaden; Schaden, Fehler']],

  ['a', '18c', ['ah! oh!', 'ah! oh!'], ['any sound of joy, surprise or doubt', 'jeder Laut der Freude, Überraschung oder des Zögerns']],

  ['tenpo', '20a', ['time', 'Zeit'], ['time, moment, situation', 'Zeit, Moment, Situation']],
  ['suno', '20a', ['sun', 'Sonne'], ['sun, light, day; bright', 'Sonne, Licht, Tag; hell']],
  ['mun', '20a', ['moon', 'Mond'], ['moon, star, month', 'Mond, Stern, Monat']],
  ['sike', '20a', ['round', 'rund'], ['circle, ball; repeating, yearly', 'Kreis, Ball; wiederkehrend, jährlich']],
  ['sin', '20a', ['new', 'neu'], ['new, fresh; again', 'neu, frisch; noch einmal']],
  ['poka', '20a', ['side', 'Seite'], ['side, nearby', 'Seite, Nähe; nahe']],

  ['la', '20c', ['as for', 'was … angeht'], ['What stands before la sets the scene', 'Was vor la steht, gibt den Rahmen']],

  ['kala', '21a', ['fish', 'Fisch'], ['salmon, whale, shark, octopus', 'Lachs, Wal, Hai, Krake']],
  ['akesi', '21a', ['lizard', 'Eidechse'], ['frog, lizard, snake', 'Frosch, Eidechse, Schlange']],
  ['pan', '21a', ['bread', 'Brot'], ['wheat, rice, bread, pasta', 'Weizen, Reis, Brot, Nudeln']],
  ['kili', '21a', ['fruit', 'Obst'], ['fruit, vegetables', 'Obst, Gemüse']],
  ['soko', '21a', ['mushroom', 'Pilz']],
  ['namako', '21a', ['spice', 'Gewürz'], ['spice, garnish, decoration', 'Gewürz, Garnitur, Verzierung']],
  ['misikeke', '21a', ['medicine', 'Medizin']],

  ['pi', '22a', ['it groups words', 'es gruppiert Wörter'], ['The words after pi belong together', 'Die Wörter nach pi gehören zusammen']],

  ['insa', '23a', ['inside', 'innen'], ['inside, middle, belly', 'das Innere, Mitte, Bauch']],
  ['anpa', '23a', ['bottom', 'unten'], ['bottom, below; to defeat', 'unten; besiegen']],
  ['sinpin', '23a', ['front', 'vorne'], ['front, face, wall', 'vorne, Gesicht, Wand']],
  ['monsi', '23a', ['back', 'hinten'], ['back, behind', 'hinten, Rücken']],
  ['selo', '23a', ['skin', 'Haut'], ['skin, peel, shell, bark', 'Haut, Schale, Rinde']],

  ['lawa', '24a', ['head', 'Kopf'], ['head; to lead', 'Kopf; führen']],
  ['kute', '24a', ['ear', 'Ohr'], ['ear; to hear, to listen', 'Ohr; hören']],
  ['uta', '24a', ['mouth', 'Mund'], ['mouth, lips; to kiss, to bite', 'Mund, Lippen; küssen, beißen']],
  ['luka', '24a', ['hand', 'Hand'], ['hand, arm; to touch', 'Hand, Arm; berühren']],
  ['noka', '24a', ['leg', 'Bein'], ['foot, leg', 'Fuß, Bein']],

  ['sijelo', '24b', ['body', 'Körper'], ['the whole body', 'der ganze Körper']],
  ['nena', '24b', ['bump, hill', 'Hügel'], ['hill, nose, breast', 'Hügel, Nase, Brust']],
  ['palisa', '24b', ['stick', 'Stock'], ['branch, rod: long hard things', 'Ast, Stange: Langes und Hartes']],
  ['linja', '24b', ['string', 'Schnur'], ['string, rope, hair', 'Schnur, Seil, Haar']],

  ['wan', '25a', ['one', 'eins'], ['one; united', 'eins; vereint']],
  ['tu', '25a', ['two', 'zwei'], ['two; to divide', 'zwei; teilen']],

  ['ale', '25b', ['all', 'alle'], ['all, every, everything', 'alle, jedes, alles']],
  ['kipisi', '25b', ['to cut', 'schneiden'], ['to split; piece, part', 'teilen; Stück, Teil']],
  ['nanpa', '25b', ['number', 'Zahl'], ['number; the …-th', 'Zahl; der, die, das …-te']],

  ['mama', '26a', ['parent', 'Elternteil'], ['mother, father, someone who cares for you', 'Mutter, Vater, jemand, der sich kümmert']],
  ['meli', '26a', ['woman', 'Frau'], ['woman, wife; feminine', 'Frau, Ehefrau; weiblich']],
  ['mije', '26a', ['man', 'Mann'], ['man, husband; masculine', 'Mann, Ehemann; männlich']],
  ['tonsi', '26a', ['non-binary', 'nicht-binär'], ['non-binary, trans, gender-nonconforming', 'nicht-binär, trans, geschlechtsnonkonform']],
  ['unpa', '26a', ['sex', 'Sex'], ['sex, to have sex', 'Sex, Sex haben']],

  ['en', '26c', ['and', 'und'], ['joins those who do something', 'verbindet die, die etwas tun']],

  ['kule', '27a', ['color', 'Farbe'], ['color, kind; colorful', 'Farbe, Art; bunt']],
  ['loje', '27a', ['red', 'rot'], ['red, magenta', 'rot, magenta']],
  ['jelo', '27a', ['yellow', 'gelb'], ['yellow, light orange', 'gelb, hellorange']],
  ['laso', '27a', ['green, blue', 'grün, blau'], ['green, teal and blue are one color', 'Grün, Türkis und Blau sind eine Farbe']],
  ['walo', '27a', ['white', 'weiß'], ['white, pale', 'weiß, blass']],
  ['pimeja', '27a', ['black', 'schwarz'], ['black, dark', 'schwarz, dunkel']],
  ['kin', '27a', ['also', 'auch'], ['also, too', 'auch, ebenfalls']],

  ['taso', '28a', ['but, only', 'aber, nur'], ['only; at the start of a sentence: but', 'nur; am Satzanfang: aber']],
  ['n', '28a', ['hmm', 'hmm'], ['hmm, umm', 'hmm, ähm']],

  ['mu', '28b', ['moo!', 'muh!'], ['moo, meow, woof: any animal sound', 'muh, miau, wau: jeder Tierlaut']],
  ['kijetesantakalu', '28b', ['raccoon', 'Waschbär'], ['It began as an April fools’ joke in 2009', '2009 begann es als Aprilscherz']],

  ['oko', '30b', ['eye', 'Auge'], ['Others say lukin', 'Andere sagen lukin']],
  ['ali', '30b', ['all (like ale)', 'alle (wie ale)'], ['a rarer form of ale', 'eine seltenere Form von ale']],
]

export const vocabulary: Word[] = list.map(([word, part, meaning, detail]) => ({ word, part, meaning, detail }))
