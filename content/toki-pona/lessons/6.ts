import { build, express, meanings, phrase, word } from '../make'

export default [
  [
    word('ni', ['An arrow that points at something.', 'Ein Pfeil, der auf etwas zeigt.'], ['this', 'das hier'], ['up', 'oben'], ['this, that', 'das hier, das da, dieses']),
    phrase('ni li soweli', ['Someone points at a cat.', 'Jemand zeigt auf eine Katze.'], ['This is an animal', 'Das ist ein Tier'], ['The animal sees this', 'Das Tier sieht das'], ['No word for is: li does the job', 'Es gibt kein Wort für ist, li genügt']),
    phrase('ni li moku suwi', ['Someone points at a cake.', 'Jemand zeigt auf einen Kuchen.'], ['This is sweet food', 'Das ist süßes Essen'], ['This eats something sweet', 'Das isst etwas Süßes'], ['A thing after li: to be that thing', 'Ein Ding nach li: dieses Ding sein']),
    phrase('ni li suli', ['suli has 2 meanings. Which one fits?', 'suli hat 2 Bedeutungen. Welche passt?'], ['This is important', 'Das ist wichtig'], ['This is sweet', 'Das ist süß'], ['Or: This is big', 'Oder: Das ist groß']),
    express(['This is a plant', 'Das ist eine Pflanze'], ['Is there an e?', 'Braucht es ein e?'], 'ni li kasi', 'ni li e kasi', ['Nothing is done to anything, so no e', 'Niemand tut etwas mit etwas, also kein e'], ['Not quite. Nobody does anything here.', 'Nicht ganz. Hier tut niemand etwas.']),
    phrase('ni li pona wawa', ['pona, but powerful.', 'pona, aber kräftig.'], ['This is amazingly good', 'Das ist supergut'], ['This is a good animal', 'Das ist ein gutes Tier'], ['wawa makes pona stronger', 'wawa verstärkt pona']),
    build('ni li kasi suwi.', ['This is a sweet plant.', 'Das ist eine süße Pflanze.'], 'e'),
    build('ni li lukin suli.', ['These are big eyes.', 'Das sind große Augen.'], 'e'),
  ],
  [
    word('sina', ['mi, turned upside down.', 'mi, auf den Kopf gestellt.'], ['you', 'du'], ['I', 'ich'], ['you, your', 'du, ihr, Sie; dein, euer, Ihr']),
    word('ona', ['mi, lying on its side.', 'mi, auf die Seite gelegt.'], ['he, she, it', 'er, sie, es'], ['you', 'du'], ['he, she, it, they; his, her, its, their', 'er, sie, es, sie alle; sein, ihr']),
    meanings({ ni: ['this', 'das'], mi: ['me', 'ich'], sina: ['you', 'du'], ona: ['they', 'sie'] }),
    phrase('pipi mi', ['mi behind a word.', 'mi hinter einem Wort.'], ['my bug', 'mein Käfer'], ['I see a bug', 'Ich sehe einen Käfer'], ['mi: I, we; behind a word: my, our', 'mi: ich, wir; dahinter: mein, unser']),
    phrase('sona sina li wawa', ['Whose knowledge?', 'Wessen Wissen?'], ['Your knowledge is amazing', 'Dein Wissen ist großartig'], ['My knowledge is amazing', 'Mein Wissen ist großartig'], ['sina behind a word: your', 'sina dahinter: dein']),
    phrase('kasi ni li suli', ['ni can stand behind a word too.', 'Auch ni kann hinter einem Wort stehen.'], ['This plant is big', 'Diese Pflanze ist groß'], ['This is a big plant', 'Das ist eine große Pflanze'], ['kasi ni: this plant', 'kasi ni: diese Pflanze']),
    phrase('soweli mi li moku e kasi ona', ['Whose plant is it?', 'Wessen Pflanze ist es?'], ['My animal eats its plant', 'Mein Tier frisst seine Pflanze'], ['Your animal eats my plant', 'Dein Tier frisst meine Pflanze'], ['kasi ona: his, her, its or their plant', 'kasi ona: seine oder ihre Pflanze']),
    build('lukin sina li suli.', ['Your eyes are big.', 'Deine Augen sind groß.'], 'e'),
    build('waso ni li lili.', ['This bird is tiny.', 'Dieser Vogel ist winzig.'], 'e'),
  ],
  [
    phrase('mi wawa', ['Something is missing here.', 'Hier fehlt etwas.'], ['I am strong', 'Ich bin stark'], ['I see you', 'Ich sehe dich'], ['After mi there is no li', 'Nach mi steht kein li']),
    express(['You see food', 'Du siehst Essen'], ['The same goes for sina.', 'Für sina gilt dasselbe.'], 'sina lukin e moku', 'sina li lukin e moku', ['After sina there is no li either', 'Auch nach sina steht kein li'], ['Not quite. sina goes without li.', 'Nicht ganz. sina kommt ohne li aus.']),
    express(['Your bird sees me', 'Dein Vogel sieht mich'], ['Careful: who sees?', 'Achtung: Wer sieht?'], 'waso sina li lukin e mi', 'waso sina lukin e mi', ['The bird sees, not sina. So li stays.', 'Der Vogel sieht, nicht sina. Also bleibt li.'], ['Not quite. The bird is the one who sees.', 'Nicht ganz. Der Vogel sieht, nicht du.']),
    phrase('sina sona e suli kasi', ['Read the end twice.', 'Lies das Ende zweimal.'], ['You know the size of the plant', 'Du kennst die Größe der Pflanze'], ['You know the big plant', 'Du kennst die große Pflanze'], ['kasi suli would be the big plant', 'kasi suli wäre die große Pflanze']),
    build('pipi ike li moku e kasi mi.', ['Mean bugs ate my plant.', 'Gemeine Käfer haben meine Pflanze gefressen.'], 'ona'),
    build('sina suwi.', ['You are cute.', 'Du bist süß.'], 'li'),
    build('mi lukin e ona.', ['I see them.', 'Ich sehe sie.'], 'li'),
    build('ona li moku pona.', ['They eat well.', 'Sie essen gut.'], 'e'),
  ],
  [build('pipi wawa ni', ['this strong beetle', 'dieser starke Käfer'], 'mi', ['pipi ni wawa']), build('mi sona pona e wawa sina.', ['I know your strengths well.', 'Ich kenne deine Stärken gut.'], 'li'), build('sona waso li suli.', ['Knowing about birds is important.', 'Wissen über Vögel ist wichtig.'], 'e'), build('kasi ona li suli ike.', ['Their tree is too large.', 'Ihr Baum ist zu groß.'], 'e'), build('pona sina li wawa e mi.', ['Your help has strengthened me.', 'Deine Hilfe hat mich gestärkt.'], 'ike'), build('waso lili suwi mi', ['my adorable little pigeon', 'meine putzige kleine Taube'], 'e', ['waso lili mi suwi', 'waso suwi lili mi', 'waso suwi mi lili', 'waso mi suwi lili', 'waso mi lili suwi'])],
]
