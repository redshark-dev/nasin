import { build, meanings, sentence, word } from '../make'

export default [
  [
    word('kuku', ['It sounds like its call.', 'Klingt wie sein Ruf.'], ['bird', 'Vogel'], ['dog', 'Hund'], undefined, 'waso'),
    word('meja', ['Say it aloud: that is what this animal says.', 'Sprich es laut: So klingt das Tier.'], ['cat', 'Katze'], ['fish', 'Fisch'], ['j sounds like the y in yes', 'j klingt wie in ja'], 'soweli-suwi'),
    word('pawo', ['This one barks.', 'Dieses Tier bellt.'], ['dog', 'Hund'], ['cat', 'Katze'], undefined, 'pawo'),
    word('micin', ['It lives in the water.', 'Es lebt im Wasser.'], ['fish', 'Fisch'], ['bird', 'Vogel'], ['c sounds like the ch in chat', 'c klingt wie tsch'], 'kala'),
    meanings({ pawo: ['dog', 'Hund'], kuku: ['bird', 'Vogel'], micin: ['fish', 'Fisch'], meja: ['cat', 'Katze'] }),
    word('canwa', ['All four of them are this.', 'Alle vier sind das.'], ['animal', 'Tier'], ['plant', 'Pflanze'], undefined, 'soweli'),
  ],
  [
    word('mi', ['Point at yourself.', 'Zeig auf dich selbst.'], ['I', 'ich'], ['this', 'das hier'], ['also: we', 'auch: wir']),
    word('tu', ['Now point at the other person.', 'Zeig jetzt auf dein Gegenüber.'], ['you', 'du'], ['I', 'ich'], ['one person or many', 'eine Person oder viele']),
    word('makan', ['You do this with a bowl of noodles.', 'Das machst du mit einer Schüssel Nudeln.'], ['to eat', 'essen'], ['to sleep', 'schlafen'], ['also: to drink', 'auch: trinken'], 'moku'),
    sentence('mi le makan', ['le stands before what someone does.', 'le steht vor dem, was jemand tut.'], ['I eat', 'ich esse'], ['my food', 'mein Essen'], ['le marks the action', 'le zeigt die Tätigkeit an']),
    sentence('tu le makan', ['Who is it now?', 'Wer ist es jetzt?'], ['you eat', 'du isst'], ['I eat', 'ich esse'], ['Only the first word changed', 'Nur das erste Wort ist anders']),
    build('mi le makan', ['I eat', 'Ich esse'], 'tu'),
  ],
  [
    word('kuwosi', ['An apple is one.', 'Ein Apfel ist so etwas.'], ['fruit', 'Frucht'], ['animal', 'Tier'], undefined, 'kuwosi'),
    sentence('tu le makan in kuwosi', ['in stands before what is eaten.', 'in steht vor dem, was gegessen wird.'], ['you eat a fruit', 'du isst eine Frucht'], ['a fruit eats you', 'eine Frucht isst dich'], ['in marks the target', 'in zeigt das Ziel an']),
    word('teka', ['You do this with your eyes.', 'Das machst du mit den Augen.'], ['to see', 'sehen'], ['to eat', 'essen']),
    word('ja', ['Not me and not you.', 'Nicht ich und nicht du.'], ['he, she, it, they', 'er, sie, es'], ['we', 'wir'], ['one or many', 'eins oder viele']),
    sentence('ja le teka in kuku', ['Who sees whom?', 'Wer sieht wen?'], ['they see a bird', 'sie sehen einen Vogel'], ['a bird sees them', 'ein Vogel sieht sie'], ['in stands before what is seen', 'in steht vor dem, was gesehen wird']),
    word('suki', ['Cats, music, a long sleep.', 'Katzen, Musik, lange schlafen.'], ['to like', 'mögen'], ['to fear', 'fürchten'], undefined, 'pilin'),
    build('mi le suki in pawo', ['I like dogs', 'Ich mag Hunde'], 'teka'),
    build('tu le teka in micin', ['You see a fish', 'Du siehst einen Fisch'], 'makan'),
  ],
]
