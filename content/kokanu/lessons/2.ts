import { build, express, meanings, sentence, word } from '../make'

export default [
  [
    word('cenpo', ['An elephant is.', 'Ein Elefant ist es.'], ['big', 'groß'], ['small', 'klein'], undefined, 'suli'),
    word('cina', ['A beetle is.', 'Ein Käfer ist es.'], ['small', 'klein'], ['big', 'groß'], undefined, 'pipi'),
    word('tope', ['You say it about a meal that you like.', 'Das sagst du über ein Essen, das dir schmeckt.'], ['good', 'gut'], ['red', 'rot']),
    word('hunsi', ['Tomatoes are.', 'Tomaten sind es.'], ['red', 'rot'], ['good', 'gut']),
    meanings({ cina: ['small', 'klein'], tope: ['good', 'gut'], cenpo: ['big', 'groß'], hunsi: ['red', 'rot'] }),
    sentence('pawo cenpo', ['The description comes second.', 'Die Eigenschaft steht hinten.'], ['a big dog', 'ein großer Hund'], ['a small dog', 'ein kleiner Hund'], ['First the thing, then what it is like', 'Erst das Ding, dann wie es ist']),
    sentence('kuku mi', ['mi stands behind the word now.', 'Jetzt steht mi hinten.'], ['my bird', 'mein Vogel'], ['I am a bird', 'ich bin ein Vogel'], ['mi, tu and ja also say whose it is', 'mi, tu und ja sagen auch, wem etwas gehört']),
    express(['red fruit', 'rote Frucht'], ['What comes first?', 'Was steht vorn?'], 'kuwosi hunsi', 'hunsi kuwosi', ['First the thing, then the color', 'Erst das Ding, dann die Farbe']),
  ],
  [
    sentence('tu le cina', ['le again, but nobody does anything.', 'Wieder le, aber niemand tut etwas.'], ['you are small', 'du bist klein'], ['your small one', 'dein Kleines'], ['After le, cina means to be small', 'Nach le heißt cina: klein sein']),
    sentence('mi le canwa', ['The same with a thing.', 'Dasselbe mit einem Ding.'], ['I am an animal', 'ich bin ein Tier'], ['my animal', 'mein Tier'], ['After le, canwa means to be an animal', 'Nach le heißt canwa: ein Tier sein']),
    word('suwina', ['It grunts and likes mud.', 'Es grunzt und mag Schlamm.'], ['pig', 'Schwein'], ['bird', 'Vogel']),
    sentence('canwa le suwina', ['Who is what?', 'Wer ist was?'], ['the animal is a pig', 'das Tier ist ein Schwein'], ['the animal sees a pig', 'das Tier sieht ein Schwein'], ['There are no words for a and the', 'Für ein und das gibt es keine Wörter']),
    word('antomi', ['Eyes closed, breathing calmly.', 'Augen zu, ruhiger Atem.'], ['asleep', 'schlafend'], ['hungry', 'hungrig'], undefined, 'mumu-lape'),
    sentence('mi le antomi', ['And after le?', 'Und nach le?'], ['I sleep', 'ich schlafe'], ['my bed', 'mein Bett'], ['To be asleep is to sleep', 'Schlafend sein heißt schlafen']),
    build('pawo mi le cenpo', ['My dog is big', 'Mein Hund ist groß'], 'in'),
  ],
  [
    word('no', ['Short and clear, as in English.', 'Kurz und klar, wie im Englischen.'], ['not', 'nicht'], ['very', 'sehr'], undefined, 'ala'),
    sentence('mi le no makan in kuwosi', ['no stands behind le.', 'no steht hinter le.'], ['I do not eat fruit', 'ich esse kein Obst'], ['I only eat fruit', 'ich esse nur Obst'], ['le no turns the sentence around', 'le no verneint den Satz']),
    word('loso', ['The opposite of tope.', 'Das Gegenteil von tope.'], ['bad', 'schlecht'], ['small', 'klein']),
    express(['I do not sleep', 'ich schlafe nicht'], ['Where does no stand?', 'Wo steht no?'], 'mi le no antomi', 'mi no le antomi', ['Right behind le', 'Direkt hinter le']),
    build('pawo le no makan in micin', ['The dog does not eat the fish', 'Der Hund isst den Fisch nicht'], 'mi'),
    build('meja mi le no loso', ['My cat is not bad', 'Meine Katze ist nicht schlecht'], 'in'),
  ],
]
