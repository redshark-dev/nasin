import { build, express, sentence, word } from '../make'

export default [
  [
    word('peko', ['One polite word for many moments.', 'Ein höfliches Wort für viele Momente.'], ['hello, please, thanks', 'hallo, bitte, danke'], ['no, never', 'nein, niemals'], ['also: goodbye and sorry', 'auch: tschüss und Entschuldigung']),
    word('ju', ['You look at the last piece of cake.', 'Du schaust auf das letzte Stück Kuchen.'], ['to want', 'wollen'], ['to know', 'wissen']),
    word('na', ['Point at something over there.', 'Zeig auf etwas dort drüben.'], ['that', 'das da'], ['me', 'mich'], undefined, 'ni'),
    sentence('mi le ju in na peko', ['peko at the end makes it polite.', 'peko am Ende macht es höflich.'], ['I would like that, please', 'das da hätte ich gern'], ['I know that, thanks', 'das weiß ich, danke'], ['Without peko: I want that', 'Ohne peko: Ich will das da']),
    word('tene', ['You do this with a gift.', 'Das machst du mit einem Geschenk.'], ['to give', 'geben'], ['to see', 'sehen']),
    sentence('o tene in na ki mi', ['o takes the place of le. ki: to.', 'o steht statt le. ki: zu, an.'], ['give that to me', 'gib mir das da'], ['I give you that', 'ich gebe dir das da'], ['o asks someone to do something', 'o fordert jemanden auf']),
    build('o tene in kuwosi ki mi', ['Give me the fruit', 'Gib mir die Frucht'], 'le'),
  ],
  [
    word('ka', ['It turns a sentence into something you can answer with yes.', 'Damit kann man auf einen Satz mit Ja antworten.'], ['a question', 'eine Frage'], ['a request', 'eine Bitte'], ['It has no meaning of its own', 'Es hat keine eigene Bedeutung']),
    sentence('tu le antomi ka?', ['ka stands at the end.', 'ka steht am Ende.'], ['do you sleep?', 'schläfst du?'], ['you do not sleep', 'du schläfst nicht'], ['ka can also stand at the start', 'ka kann auch am Anfang stehen']),
    build('tu le suki in meja ka?', ['Do you like cats?', 'Magst du Katzen?'], 'no'),
    word('ci', ['You ask for something with it.', 'Damit fragst du nach etwas.'], ['what?', 'was?'], ['yes!', 'ja!'], undefined, 'seme'),
    sentence('tu le makan in ci?', ['ci stands where the answer will be.', 'ci steht dort, wo die Antwort hinkommt.'], ['what do you eat?', 'was isst du?'], ['do you eat that?', 'isst du das da?'], ['The order stays the same', 'Die Reihenfolge bleibt gleich']),
    express(['what do you want?', 'was willst du?'], ['Where does ci stand?', 'Wo steht ci?'], 'tu le ju in ci?', 'ci tu le ju?', ['Behind in, like the answer', 'Hinter in, wie die Antwort']),
    { kind: 'read' as const, title: 'peko! mi le suki in tu.', line: 'peko! mi le suki in tu.', means: ['Hello! I like you.', 'Hallo! Ich mag dich.'] as const },
  ],
]
