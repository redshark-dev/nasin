import type { Quiz } from '../../../src/types'
import { build, meanings, orders, phrase, word } from '../make'

const neutral: Quiz = {
  kind: 'quiz',
  title: ['Without gender', 'Ohne Geschlecht'],
  front: { signs: 'jan pali', word: 'jan pali' },
  say: 'jan pali',
  ask: ['Someone who works. Man or woman?', 'Jemand, der arbeitet. Mann oder Frau?'],
  wrong: ['Not quite. jan is simply a person.', 'Nicht ganz. jan ist einfach ein Mensch.'],
  options: [['It does not say', 'Das bleibt offen'], ['a man', 'ein Mann']],
  right: 0,
  back: { signs: 'jan pali', small: 'jan pali', big: ['worker', 'arbeitende Person'], sub: ['In Toki Pona, gender is rarely mentioned', 'In Toki Pona nennt man das Geschlecht selten'] },
}

export default [
  [
    phrase('mi olin e sina', ['You know the two hearts.', 'Du kennst die zwei Herzen.'], ['I love you', 'Ich liebe dich'], ['You love me', 'Du liebst mich'], ['li pona tawa mi: I like. olin: I love.', 'li pona tawa mi: Ich mag. olin: Ich liebe.']),
    word('mama', ['A big circle holds a small one.', 'Ein großer Kreis hält einen kleinen.'], ['parent', 'Elternteil'], ['child', 'Kind'], ['mother, father, someone who cares for you', 'Mutter, Vater, jemand, der sich kümmert']),
    word('meli', ['A head with long hair.', 'Ein Kopf mit langen Haaren.'], ['woman', 'Frau'], ['child', 'Kind'], ['woman, wife; feminine', 'Frau, Ehefrau; weiblich']),
    word('mije', ['A head on broad shoulders.', 'Ein Kopf auf breiten Schultern.'], ['man', 'Mann'], ['parent', 'Elternteil'], ['man, husband; masculine', 'Mann, Ehemann; männlich']),
    word('tonsi', ['Neither meli nor mije.', 'Weder meli noch mije.'], ['non-binary', 'nicht-binär'], ['married', 'verheiratet'], ['non-binary, trans, gender-nonconforming', 'nicht-binär, trans, geschlechtsnonkonform']),
    meanings({ mama: ['parent', 'Elternteil'], mije: ['man', 'Mann'], meli: ['woman', 'Frau'], tonsi: ['non-binary', 'nicht-binär'] }),
    word('unpa', ['Shapes that overlap.', 'Formen, die sich überschneiden.'], ['sex', 'Sex'], ['dance', 'Tanz'], ['sex, to have sex', 'Sex, Sex haben']),
    meanings({ olin: ['love', 'Liebe'], unpa: ['sex', 'Sex'] }, ['olin', 'unpa', 'mama', 'mije']),
  ],
  [
    neutral,
    phrase('mama o!', ['A child calls.', 'Ein Kind ruft.'], ['Mom! or: Dad!', 'Mama! oder: Papa!'], ['Child!', 'Kind!'], ['mama is any parent', 'mama ist jeder Elternteil']),
    phrase('mi olin e mije mi', ['Whom do I love?', 'Wen liebe ich?'], ['I love my boyfriend', 'Ich liebe meinen Freund'], ['I love my father', 'Ich liebe meinen Vater'], ['mije mi: my boyfriend, my husband', 'mije mi: mein Freund, mein Mann']),
    phrase('mi olin e meli', ['And without mi at the end?', 'Und ohne mi am Ende?'], ['I love women', 'Ich liebe Frauen'], ['Women love me', 'Frauen lieben mich'], ['meli in general, not one person', 'meli im Allgemeinen, nicht eine Person']),
    phrase('len mi li mije', ['How are my clothes?', 'Wie ist meine Kleidung?'], ['I dress masculine', 'Ich kleide mich männlich'], ['My husband has clothes', 'Mein Mann hat Kleidung'], ['mije as a description: masculine', 'mije als Beschreibung: männlich']),
    phrase('jan olin mi li tonsi', ['The person I love.', 'Der Mensch, den ich liebe.'], ['My partner is non-binary', 'Der Mensch, den ich liebe, ist nicht-binär'], ['My partner is a man', 'Der Mensch, den ich liebe, ist ein Mann'], ['tonsi fits people of any culture', 'tonsi passt für Menschen aus jeder Kultur']),
    phrase('mi meli e sijelo mi kepeken misikeke', ['meli as an action.', 'meli als Tätigkeit.'], ['I make my body more feminine with medicine', 'Ich mache meinen Körper mit Medizin weiblicher'], ['A woman gives me medicine', 'Eine Frau gibt mir Medizin'], ['meli e: to make feminine', 'meli e: weiblich machen']),
    build('mama mije mi li olin e mama meli mi.', ['My dad loves my mom.', 'Mein Vater liebt meine Mutter.'], 'pona', ['mama mi mije li olin e mama mi meli.', 'mama mi mije li olin e mama meli mi.', 'mama mije mi li olin e mama mi meli.', 'mama mi li olin e mama mi.']),
    build('meli mi li suwi.', ['My girlfriend is sweet.', 'Meine Freundin ist süß.'], 'pi'),
  ],
  [
    word('en', ['A plus sign.', 'Ein Pluszeichen.'], ['and', 'und'], ['or', 'oder'], ['joins those who do something', 'verbindet die, die etwas tun']),
    phrase('mi en ona li toki', ['2 of them before li.', '2 Leute vor li.'], ['We are talking, she and I', 'Sie und ich reden'], ['I talk about her', 'Ich rede über sie'], ['With en, li stays, even with mi', 'Mit en bleibt li, auch bei mi']),
    phrase('soweli en waso li utala', ['Who fights?', 'Wer kämpft?'], ['The animal and the bird fight', 'Das Tier und der Vogel kämpfen'], ['The animal fights a bug', 'Das Tier bekämpft den Käfer'], ['en stands only between those who act', 'en steht nur zwischen denen, die etwas tun']),
    phrase('meli en mije li unpa', ['Two people.', 'Zwei Menschen.'], ['The woman and the man have sex', 'Die Frau und der Mann haben Sex'], ['The woman sees the man', 'Die Frau sieht den Mann'], ['Several who act: en', 'Mehrere, die handeln: en']),
    phrase('mi lukin e waso e pipi', ['Here you need no en.', 'Hier braucht es kein en.'], ['I see a bird and a bug', 'Ich sehe einen Vogel und einen Käfer'], ['The bird sees me and a bug', 'Der Vogel sieht mich und einen Käfer'], ['Several things get e, several actions get li', 'Mehrere Dinge: e. Mehrere Tätigkeiten: li.']),
    meanings({ en: ['joins those who do something', 'verbindet, wer etwas tut'], olin: ['love', 'Liebe'], mama: ['parent', 'Elternteil'] }, ['en', 'olin', 'mama', 'li']),
    build('meli en mije en tonsi li pona tawa mi.', ['I like women, men, and non-binary people.', 'Ich mag Frauen, Männer und nicht-binäre Leute.'], 'e', orders(['meli', 'mije', 'tonsi'], ' en ').map((list) => `${list} li pona tawa mi`)),
  ],
]
