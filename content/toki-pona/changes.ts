import type { Change } from '../../src/types'

/** The first answer is right. The others are wrong at this place of the sentence. */
type Piece = [en: string, de: string, answers: string]

const change = (part: string, ...pieces: Piece[]): Change => ({
  part,
  pieces: pieces.map(([en, de, answers]) => {
    const [line, ...wrong] = answers.split(' | ')
    return { text: [en, de], line: line!, wrong }
  }),
})

/** Lines of the lessons, cut into pieces that stand in the same order in all 3 languages. */
export const changes: Change[] = [
  change('3b', ['The animal', 'Das Tier', 'soweli | waso | kasi'], ['sees', 'sieht', 'li lukin | e lukin | li sona'], ['a bug', 'ein Insekt', 'e pipi | li pipi | e waso']),
  change('3c', ['The animal', 'Das Tier', 'soweli | pipi | waso'], ['knows', 'kennt', 'li sona | e sona | li moku'], ['the bug', 'den Käfer', 'e pipi | li pipi | e kasi']),
  change('3c', ['The bug', 'Der Käfer', 'pipi | soweli | kasi'], ['eats', 'frisst', 'li moku | e moku | li lukin'], ['the plants', 'die Pflanzen', 'e kasi | li kasi | e waso']),
  change('3c', ['The bird', 'Der Vogel', 'waso | pipi | soweli'], ['sees', 'sieht', 'li lukin | e lukin | li moku'], ['plants', 'Pflanzen', 'e kasi | li kasi | e pipi']),
  change('3c', ['The bird', 'Der Vogel', 'waso | kasi | soweli'], ['knows', 'kennt', 'li sona | e sona | li lukin'], ['the animal', 'das Tier', 'e soweli | li soweli | e pipi']),
  change('4c', ['The bird', 'Der Vogel', 'waso | soweli | pipi'], ['knows', 'kennt', 'li sona | e sona | li lukin'], ['a strong animal', 'ein starkes Tier', 'e soweli wawa | li soweli wawa | e soweli suwi']),
  change('4c', ['A tiny insect', 'Ein kleines Insekt', 'pipi lili | pipi suli | waso lili'], ['sees', 'sieht', 'li lukin | e lukin | li sona'], ['a big animal', 'ein großes Tier', 'e soweli suli | e soweli lili | li soweli suli']),
  change('5c', ['Animals', 'Tiere', 'soweli | waso | pipi'], ['know', 'kennen', 'li sona | e sona | li lukin'], ['the cuteness of birds', 'die Süße von Vögeln', 'e suwi waso | e waso suwi | li suwi waso']),
  change('6a', ['This', 'Das', 'ni | waso | suli'], ['is a sweet plant', 'ist eine süße Pflanze', 'li kasi suwi | e kasi suwi | li suwi kasi']),
  change('6b', ['Your eyes', 'Deine Augen', 'lukin sina | sina lukin | lukin mi'], ['are big', 'sind groß', 'li suli | e suli | li lili']),
  change('6b', ['This bird', 'Dieser Vogel', 'waso ni | ni waso | waso sina'], ['is tiny', 'ist winzig', 'li lili | e lili | li suli']),
  change('6c', ['Mean bugs', 'Gemeine Käfer', 'pipi ike | pipi pona | ike pipi'], ['eat', 'fressen', 'li moku | e moku | li sona'], ['my plant', 'meine Pflanze', 'e kasi mi | e mi kasi | e kasi sina']),
  change('6c', ['I', 'Ich', 'mi | sina | ona'], ['see', 'sehe', 'lukin | li lukin | e lukin'], ['them', 'sie', 'e ona | li ona | e sina']),
  change('6c', ['They', 'Sie', 'ona | mi | sina'], ['eat well', 'essen gut', 'li moku pona | moku pona | li pona moku']),
  change('6d', ['Their tree', 'Ihr Baum', 'kasi ona | ona kasi | kasi mi'], ['is too large', 'ist zu groß', 'li suli ike | li lili ike | e suli ike']),
  change('7c', ['Your picture', 'Dein Bild', 'sitelen sina | sina sitelen | sitelen mi'], ['is large', 'ist groß', 'li suli | e suli | li lili']),
  change('8b', ['You', 'Du', 'sina | mi | ona'], ['remove', 'entfernst', 'weka | li weka | e weka'], ['the bug', 'den Käfer', 'e pipi | li pipi | e waso'], ['from the house', 'aus dem Haus', 'tan tomo | tawa tomo | e tomo']),
  change('8c', ['People', 'Leute', 'jan | waso | ma'], ['stay', 'bleiben', 'li awen | li kama | e awen'], ['in the house', 'im Haus', 'lon tomo | tan tomo | e tomo']),
  change('8d', ['The bird', 'Der Vogel', 'waso | soweli | jan'], ['protects', 'beschützt', 'li awen | li weka | e awen'], ['its nest', 'sein Nest', 'e tomo ona | e ona tomo | e tomo mi']),
  change('8d', ['I', 'Ich', 'mi | ona | sina'], ['stay', 'bleibe', 'awen | li awen | kama'], ['because of you', 'wegen dir', 'tan sina | tawa sina | tan ona']),
  change('9a', ['A cute bird', 'Ein süßer Vogel', 'waso suwi | suwi waso | waso ike'], ['sleeps', 'schläft', 'li lape | e lape | li kalama']),
  change('9d', ['The bug', 'Der Käfer', 'pipi | waso | jan'], ['wants to be strong', 'möchte kräftig sein', 'li wile wawa | li wawa wile | li ken wawa']),
  change('9d', ['Fighting', 'Kämpfen', 'utala | lape | musi'], ['requires', 'erfordert', 'li wile | e wile | li weka'], ['strength', 'Kraft', 'e wawa | li wawa | e lape']),
  change('11c', ['A cat', 'Eine Katze', 'soweli | waso | jan'], ['is in my house', 'ist in meinem Haus', 'li lon tomo mi | li tan tomo mi | li lon mi tomo']),
  change('11d', ['Your bird', 'Dein Vogel', 'waso sina | sina waso | waso mi'], ['needs', 'braucht', 'li wile | li pana | e wile'], ['food', 'Futter', 'e moku | li moku | e musi']),
  change('11d', ['Cats', 'Katzen', 'soweli | pipi | kasi'], ['hunt', 'jagen', 'li alasa | li pana | e alasa'], ['birds', 'Vögel', 'e waso | li waso | e jan']),
  change('13c', ['The sky', 'Der Himmel', 'sewi | ma | kiwen'], ['gives off', 'spendet', 'li pana | li alasa | e pana'], ['cold water', 'kaltes Wasser', 'e telo lete | e telo seli | li telo lete']),
  change('14b', ['No one', 'Niemand', 'jan ala | ala jan | jan ni'], ['knows', 'kennt', 'li sona | li wile | e sona'], ['me', 'mich', 'e mi | li mi | e sina']),
  change('15b', ['I', 'Ich', 'mi | ona | sina'], ['change', 'ändere', 'ante | li ante | e ante'], ['my name', 'meinen Namen', 'e nimi mi | e mi nimi | e nimi sina']),
  change('16b', ['A flock of birds', 'Ein Vogelschwarm', 'kulupu waso | waso lili | kulupu soweli'], ['flies into the sky', 'fliegt in den Himmel', 'li tawa sewi | li lon sewi | li tan sewi']),
  change('16d', ['Other countries', 'Andere Länder', 'ma ante | ante ma | ma ni'], ['use', 'benutzen', 'li kepeken | li esun | kepeken'], ['other currencies', 'andere Währungen', 'mani ante | mani mute | ante mani']),
  change('21b', ['Fungi', 'Pilze', 'soko | akesi | kala'], ['consume', 'fressen', 'li moku | li seli | e moku'], ['dead plants', 'tote Pflanzen', 'e kasi moli | e moli kasi | li kasi moli']),
  change('23c', ['The bark of a plant', 'Die Rinde einer Pflanze', 'selo kasi | kasi selo | insa kasi'], ['protects', 'schützt', 'li awen | li weka | e awen'], ['the inside of the plant', 'das Innere der Pflanze', 'e insa kasi | e selo kasi | li insa kasi']),
  change('24c', ['Medicine', 'Medizin', 'misikeke | namako | pan'], ['heals', 'heilt', 'li pona | li ike | e pona'], ['her body', 'ihren Körper', 'e sijelo ona | e ona sijelo | e sijelo mi']),
  change('24d', ['I', 'Ich', 'mi | ona | sina'], ['hear', 'höre', 'kute | lukin | li kute'], ['a faint sound', 'ein leises Geräusch', 'e kalama lili | e kalama suli | li kalama lili']),
  change('25c', ['You', 'Du', 'sina | mi | ona'], ['slice', 'schneidest', 'kipisi | li kipisi | moku'], ['the bread', 'das Brot', 'e pan | li pan | e kili']),
  change('26b', ['My dad', 'Mein Vater', 'mama mije mi | mama meli mi | mije mama mi'], ['loves', 'liebt', 'li olin | e olin | li utala'], ['my mom', 'meine Mutter', 'e mama meli mi | e mama mije mi | li mama meli mi']),
  change('28b', ['The raccoon', 'Der Waschbär', 'kijetesantakalu | soweli suwi | akesi'], ['loves', 'liebt', 'li olin | li monsuta | e olin'], ['you', 'dich', 'e sina | li sina | e ona']),
]
