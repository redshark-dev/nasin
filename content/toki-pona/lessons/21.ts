import { build, meanings, orders, phrase, word } from '../make'

export default [
  [
    word('kala', ['A body and a tail fin.', 'Ein Körper und eine Schwanzflosse.'], ['fish', 'Fisch'], ['bird', 'Vogel'], ['salmon, whale, shark, octopus', 'Lachs, Wal, Hai, Krake']),
    word('akesi', ['Two eyes and four short legs.', 'Zwei Augen und vier kurze Beine.'], ['lizard', 'Eidechse'], ['cat', 'Katze'], ['frog, lizard, snake', 'Frosch, Eidechse, Schlange']),
    word('pan', ['An ear of wheat.', 'Eine Weizenähre.'], ['bread', 'Brot'], ['meat', 'Fleisch'], ['wheat, rice, bread, pasta', 'Weizen, Reis, Brot, Nudeln']),
    word('kili', ['An apple with a stem.', 'Ein Apfel mit Stiel.'], ['fruit', 'Obst'], ['bread', 'Brot'], ['fruit, vegetables', 'Obst, Gemüse']),
    meanings({ akesi: ['lizard', 'Eidechse'], kala: ['fish', 'Fisch'], pan: ['bread', 'Brot'], kili: ['fruit', 'Obst'] }),
    word('soko', ['A cap on a stem.', 'Ein Hut auf einem Stiel.'], ['mushroom', 'Pilz'], ['umbrella', 'Regenschirm'], ['mushroom', 'Pilz']),
    word('namako', ['Something hot that sparkles.', 'Etwas Scharfes, das sprüht.'], ['spice', 'Gewürz'], ['water', 'Wasser'], ['spice, garnish, decoration', 'Gewürz, Garnitur, Verzierung']),
    word('misikeke', ['A capsule.', 'Eine Kapsel.'], ['medicine', 'Medizin'], ['bottle', 'Flasche'], ['medicine', 'Medizin']),
    meanings({ soko: ['mushroom', 'Pilz'], misikeke: ['medicine', 'Medizin'], namako: ['spice', 'Gewürz'] }, ['soko', 'misikeke', 'namako', 'pan']),
  ],
  [
    phrase('soko li kili nasa', ['What are mushrooms?', 'Was sind Pilze?'], ['Mushrooms are strange fruit', 'Pilze sind seltsames Obst'], ['Mushrooms eat fruit', 'Pilze fressen Obst'], ['li without an action: is', 'li ohne Tätigkeit: ist']),
    phrase('kala suli li alasa e kala lili', ['Who hunts whom?', 'Wer jagt wen?'], ['The big fish hunts little fish', 'Der große Fisch jagt kleine Fische'], ['The little fish hunts the big fish', 'Der kleine Fisch jagt den großen'], ['First who, then li, then e', 'Erst wer, dann li, dann e']),
    phrase('mi o moku e misikeke lon tenpo mute', ['mi o: I should.', 'mi o: Ich soll.'], ['I have to take medicine often', 'Ich muss oft Medizin nehmen'], ['I never take medicine', 'Ich nehme nie Medizin'], ['lon tenpo mute: often', 'lon tenpo mute: oft']),
    phrase('pan li jo e soweli', ['A pizza. What is on it?', 'Eine Pizza. Was ist darauf?'], ['The pizza has meat on it', 'Auf der Pizza ist Fleisch'], ['The animal has a pizza', 'Das Tier hat eine Pizza'], ['As food, soweli is meat', 'Als Essen ist soweli Fleisch']),
    phrase('pan li jo e soweli e kili e namako', ['e 3 times.', 'Dreimal e.'], ['It has meat, vegetables and spices', 'Sie hat Fleisch, Gemüse und Gewürze'], ['It has only vegetables', 'Sie hat nur Gemüse'], ['Every new thing gets its own e', 'Jedes weitere Ding bekommt sein eigenes e']),
    phrase('jan li alasa e kala', ['Someone hunts fish.', 'Jemand jagt Fische.'], ['Someone goes fishing', 'Jemand angelt'], ['A fish hunts someone', 'Ein Fisch jagt jemanden'], ['alasa e kala: to fish', 'alasa e kala: angeln']),
    phrase('jan li alasa e kala, li seli e ona, li moku e ona', ['li 3 times.', 'Dreimal li.'], ['Someone catches, cooks and eats fish', 'Jemand fängt, kocht und isst Fisch'], ['Someone buys fish and eats it raw', 'Jemand kauft Fisch und isst ihn roh'], ['Every new action gets its own li', 'Jede weitere Tätigkeit bekommt ihr eigenes li']),
    build('soko li moku e kasi moli.', ['Fungi consume deceased plants.', 'Pilze fressen tote Pflanzen.'], 'mani'),
    build('o seli e ko pan.', ['Bake the dough.', 'Backe den Teig.'], 'sewi'),
    build('mi weka e kili tan ma.', ['I dug up the vegetable.', 'Ich habe das Gemüse ausgegraben.'], 'o'),
  ],
  [build('kasi li wile e telo, e suno, e ma.', ['Plants need water, sunlight, and land.', 'Pflanzen brauchen Wasser, Sonnenlicht und Land.'], 'soko', orders(['e telo', 'e suno', 'e ma']).map((list) => `kasi li wile ${list}`)), build('jan li toki, li musi, li kalama, li lape.', ['People talk, have fun, sing, and sleep.', 'Menschen reden, haben Spaß, singen und schlafen.'], 'e', orders(['li toki', 'li musi', 'li kalama', 'li lape']).map((list) => `jan ${list}`)), build('kala li ken ala ken moku e pan?', ['Can fish eat bread?', 'Können Fische Brot fressen?'], 'seme'), build('pan sina o jo ala jo e kili suwi?', ['Should your pizza include sweet fruit?', 'Soll deine Pizza süßes Obst enthalten?'], 'li'), build('o moku ala e kili jaki e soko nasa.', ['Do not eat rotten fruit and strange mushrooms.', 'Iss kein verfaultes Obst und keine seltsamen Pilze.'], 'pan', ['o moku ala e soko nasa e kili jaki.']), build('akesi li ken lon telo li ken lon ma.', ['Frogs can be in water and on land.', 'Frösche können im Wasser und an Land sein.'], 'sewi', ['akesi li ken lon telo lon ma.', 'akesi li ken lon ma lon telo.', 'akesi li ken lon ma li ken lon telo.'])],
]
