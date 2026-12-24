import { build, express, meanings, phrase, word } from '../make'

export default [
  [
    word('suli', ['A big wide V. What could it mean?', 'Ein großes, weites V. Was könnte das heißen?'], ['big', 'groß'], ['sweet', 'süß'], ['large, important', 'groß, wichtig']),
    word('lili', ['The same shape, but tiny.', 'Dieselbe Form, aber winzig.'], ['small', 'klein'], ['loud', 'laut'], ['small, young', 'klein, jung']),
    word('pona', ['You know the smile. It also describes things.', 'Du kennst das Lächeln. Es beschreibt auch Dinge.'], ['good', 'gut'], ['old', 'alt'], ['good, pleasant', 'gut, angenehm']),
    word('ike', ['Now the mouth points down.', 'Jetzt zeigt der Mund nach unten.'], ['bad', 'schlecht'], ['good', 'gut'], ['bad, unpleasant', 'schlecht, unangenehm']),
    meanings({ suli: ['large', 'groß'], lili: ['small', 'klein'], pona: ['good', 'gut'], ike: ['bad', 'schlecht'] }),
    phrase('soweli suli', ['Two words you know. What is it?', 'Zwei Wörter, die du kennst. Was ist das?'], ['a big animal', 'ein großes Tier'], ['a small animal', 'ein kleines Tier'], ['The description comes after the word', 'Die Beschreibung steht hinter dem Wort']),
    express(['a small bug', 'ein kleiner Käfer'], ['Which one is it?', 'Was passt?'], 'pipi lili', 'lili pipi', ['The first word is the most important', 'Das erste Wort ist das wichtigste']),
  ],
  [
    word('wawa', ['Someone showing their muscles.', 'Jemand zeigt seine Muskeln.'], ['strong', 'stark'], ['tired', 'müde'], ['powerful, amazing', 'kräftig, großartig']),
    word('suwi', ['Two happy eyes and a little nose.', 'Zwei fröhliche Augen und eine kleine Nase.'], ['cute', 'süß'], ['angry', 'wütend'], ['cute, sweet', 'niedlich, süß']),
    phrase('waso sona', ['sona means to know. What kind of bird is it?', 'sona heißt wissen. Was für ein Vogel ist das?'], ['a wise bird', 'ein weiser Vogel'], ['a sleepy bird', 'ein müder Vogel'], ['sona also means wise', 'sona heißt auch weise']),
    meanings({ wawa: ['strong', 'stark'], suwi: ['cute', 'süß'] }, ['wawa', 'suwi', 'sona', 'ike']),
    phrase('waso suwi', ['Bird first, then what it is like.', 'Erst der Vogel, dann, wie er ist.'], ['an adorable bird', 'ein niedlicher Vogel'], ['a strong bird', 'ein starker Vogel'], ['Words never change their form', 'Wörter ändern nie ihre Form']),
    build('soweli suwi', ['a sweet animal', 'ein süßes Tier']),
    build('pipi ike', ['a bad insect', 'ein schlechtes Insekt']),
    build('waso wawa', ['a powerful bird', 'ein starker Vogel']),
  ],
  [
    phrase('waso li lukin e soweli suwi', ['What does the bird see?', 'Was sieht der Vogel?'], ['a cute animal', 'ein süßes Tier'], ['a big plant', 'eine große Pflanze'], ['The bird sees a cute animal', 'Der Vogel sieht ein süßes Tier']),
    phrase('soweli wawa li moku e kasi suli', ['Who eats?', 'Wer frisst?'], ['the strong animal', 'das starke Tier'], ['the big plant', 'die große Pflanze'], ['The strong animal eats large plants', 'Das starke Tier frisst große Pflanzen']),
    phrase('pipi ike li moku lili e soweli', ['lili stands after moku. How do they bite?', 'lili steht hinter moku. Wie beißen sie?'], ['a little', 'ein bisschen'], ['a lot', 'sehr viel'], ['Mean bugs bite the animal a little', 'Gemeine Käfer beißen das Tier ein bisschen']),
    phrase('sona pona', ['Descriptions work for actions too.', 'Beschreibungen passen auch zu Tätigkeiten.'], ['to know well', 'gut kennen'], ['to eat well', 'gut essen'], ['First what someone does, then how', 'Erst, was jemand tut, dann, wie']),
    phrase('waso sona li sona pona e pipi lili', ['li and e cut the sentence into 3 pieces.', 'li und e teilen den Satz in 3 Stücke.'], ['The wise bird knows little bugs well', 'Der weise Vogel kennt kleine Käfer gut'], ['The little bug knows the wise bird', 'Der kleine Käfer kennt den weisen Vogel'], ['waso sona, li sona pona, e pipi lili', 'waso sona, li sona pona, e pipi lili']),
    build('waso li sona e soweli wawa.', ['The bird knows a strong animal.', 'Der Vogel kennt ein starkes Tier.'], 'lili'),
    build('pipi lili li lukin e soweli suli.', ['A tiny insect looks at a big animal.', 'Ein kleines Insekt schaut ein großes Tier an.'], 'wawa'),
  ],
]
