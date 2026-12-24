import { build, express, meanings, phrase, word } from '../make'

export default [
  [
    word('wan', ['You know this shape.', 'Diese Form kennst du.'], ['one', 'eins'], ['seven', 'sieben'], ['one; united', 'eins; vereint']),
    word('tu', ['Two lines.', 'Zwei Striche.'], ['two', 'zwei'], ['eleven', 'elf'], ['two; to divide', 'zwei; teilen']),
    phrase('luka', ['A hand has this many fingers.', 'So viele Finger hat eine Hand.'], ['five', 'fünf'], ['ten', 'zehn'], ['hand, and also five', 'Hand, und auch fünf']),
    phrase('tu wan', ['Like coins: 2 and 1.', 'Wie Münzen: 2 und 1.'], ['three', 'drei'], ['twelve', 'zwölf'], ['You add the numbers up', 'Man zählt die Zahlen zusammen']),
    phrase('tu tu', ['2 and 2.', '2 und 2.'], ['four', 'vier'], ['two', 'zwei'], ['There is no word for 3 or 4', 'Für 3 und 4 gibt es kein eigenes Wort']),
    express(['seven', 'sieben'], ['5 and how many more?', '5 und wie viele dazu?'], 'luka tu', 'tu luka', ['The largest number comes first', 'Die größte Zahl steht vorn']),
    phrase('luka luka', ['Both hands.', 'Beide Hände.'], ['ten', 'zehn'], ['twenty-five', 'fünfundzwanzig'], ['9 is luka tu tu', '9 ist luka tu tu']),
    build('luka tu wan', ['eight', 'acht'], 'tu'),
  ],
  [
    word('ale', ['The sign for infinity.', 'Das Zeichen für unendlich.'], ['all', 'alle'], ['none', 'keine'], ['all, every, everything', 'alle, jedes, alles']),
    word('kipisi', ['A cut between two parts.', 'Ein Schnitt zwischen zwei Teilen.'], ['to cut', 'schneiden'], ['to glue', 'kleben'], ['to split; piece, part', 'teilen; Stück, Teil']),
    word('nanpa', ['It looks like #.', 'Es sieht aus wie #.'], ['number', 'Zahl'], ['fence', 'Zaun'], ['number; the …-th', 'Zahl; der, die, das …-te']),
    meanings({ nanpa: ['number', 'Zahl'], wan: ['one', 'eins'], tu: ['two', 'zwei'], ale: ['all', 'alle'] }),
    meanings({ kipisi: ['to split', 'teilen'], nanpa: ['number', 'Zahl'] }, ['kipisi', 'nanpa', 'wan', 'ale']),
    phrase('kala wan', ['A number behind a word.', 'Eine Zahl hinter einem Wort.'], ['one fish', 'ein Fisch'], ['the first fish', 'der erste Fisch'], ['Numbers follow the word, like descriptions', 'Zahlen stehen hinten, wie Beschreibungen']),
    phrase('soko tu tu', ['How many?', 'Wie viele?'], ['four mushrooms', 'vier Pilze'], ['two mushrooms', 'zwei Pilze'], ['tu tu: 2 + 2', 'tu tu: 2 + 2']),
    phrase('kala nanpa wan', ['Now nanpa stands in between.', 'Jetzt steht nanpa dazwischen.'], ['the first fish', 'der erste Fisch'], ['one fish', 'ein Fisch'], ['nanpa turns one into first', 'nanpa macht aus eins das erste']),
    phrase('soko nanpa tu tu', ['Which mushroom?', 'Welcher Pilz?'], ['the fourth mushroom', 'der vierte Pilz'], ['four mushrooms', 'vier Pilze'], ['nanpa works without pi', 'nanpa kommt ohne pi aus']),
    phrase('mun nanpa luka', ['A moon is a month.', 'Ein Mond ist ein Monat.'], ['the fifth month', 'der fünfte Monat'], ['five months', 'fünf Monate'], ['May. And mun luka: five months', 'Der Mai. Und mun luka: fünf Monate']),
  ],
  [build('sina kipisi e pan.', ['You slice the bread.', 'Du schneidest das Brot.'], 'li'), build('mi tu li kama wan.', ['The two of us join together.', 'Wir beide schließen uns zusammen.'], 'pi'), build('mi sona e toki tu wan.', ['I can speak three languages.', 'Ich kann drei Sprachen sprechen.'], 'luka', ['mi sona toki tu wan.']), build('mani luka pi ma Elopa', ['5 Euro', '5 Euro'], 'tu'), build('tenpo mun nanpa tu tu li open.', ['April begins.', 'Der April fängt an.'], 'suno', ['mun nanpa tu tu li open.'])],
]
