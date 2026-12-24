import { build, express, phrase, word } from '../make'

export default [
  [
    word('ala', ['A big cross.', 'Ein großes Kreuz.'], ['not', 'nicht'], ['yes', 'ja'], ['not, no, nothing', 'nicht, kein, nichts']),
    phrase('jan ala', ['ala goes after the word.', 'ala steht hinter dem Wort.'], ['nobody', 'niemand'], ['everybody', 'alle'], ['Like any other description', 'Wie jede andere Beschreibung']),
    phrase('jan ala li wile utala', ['Who wants to fight?', 'Wer will kämpfen?'], ['Nobody wants to fight', 'Niemand will kämpfen'], ['Everybody wants to fight', 'Alle wollen kämpfen'], ['jan ala: no person', 'jan ala: keine Person']),
    phrase('ni li suli ala tawa mi', ['ala after a description.', 'ala hinter einer Beschreibung.'], ['This is not important to me', 'Das ist mir nicht wichtig'], ['This is very important to me', 'Das ist mir sehr wichtig'], ['suli ala: not big, not important', 'suli ala: nicht groß, nicht wichtig']),
    phrase('pipi li moku ala e soweli', ['ala after an action.', 'ala hinter einer Tätigkeit.'], ['Bugs do not eat animals', 'Käfer fressen keine Tiere'], ['Animals do not eat bugs', 'Tiere fressen keine Käfer'], ['moku ala: not to eat', 'moku ala: nicht essen']),
    phrase('sina wile ala moku e suwi', ['ala right after wile.', 'ala direkt hinter wile.'], ['You do not want to eat sweets', 'Du willst nichts Süßes essen'], ['You want to eat all sweets', 'Du willst alles Süße essen'], ['wile ala: not to want', 'wile ala: nicht wollen']),
    phrase('pipi li tawa ala kasi', ['ala right after tawa.', 'ala direkt hinter tawa.'], ['The bug does not go to the plant', 'Der Käfer geht nicht zur Pflanze'], ['The bug lives in the plant', 'Der Käfer wohnt in der Pflanze'], ['tawa ala: not to go to', 'tawa ala: nicht hingehen']),
    express(['I do not see you', 'Ich sehe dich nicht'], ['Where does ala go?', 'Wohin gehört ala?'], 'mi lukin ala e sina', 'mi ala lukin e sina', ['ala usually follows the first word of the action', 'ala steht meist hinter dem ersten Wort der Tätigkeit']),
  ],
  [build('sina moku ala e pipi.', ['You do not eat bugs.', 'Du isst keine Käfer.'], 'li'), build('jan li sona ala e mi.', ['People do not know me.', 'Menschen kennen mich nicht.'], 'o'), build('jan ala li sona e mi.', ['No one knows me.', 'Niemand kennt mich.'], 'o'), build('jan Mili li wile ala e lipu.', ['Millie does not want the book.', 'Millie will das Buch nicht.'], 'tawa'), build('waso li ken ala sitelen e tomo.', ['Birds cannot draw houses.', 'Vögel können keine Häuser zeichnen.'], 'lon'), build('jan Ana li tawa ala ma Tosi.', ['Anna does not go to Germany.', 'Anna fährt nicht nach Deutschland.'], 'e'), build('jan Iman li lon ala ma Mewika.', ['Iman is not in the US.', 'Iman ist nicht in den USA.'], 'e')],
  [
    phrase('sina ken ala lape', ['ala stands after ken.', 'ala steht hinter ken.'], ['You cannot sleep', 'Du kannst nicht schlafen'], ['You may stay awake', 'Du kannst wach bleiben'], ['ken ala: cannot', 'ken ala: nicht können']),
    phrase('sina ken lape ala', ['Now ala stands after lape.', 'Jetzt steht ala hinter lape.'], ['You may stay awake', 'Du kannst wach bleiben'], ['You cannot sleep', 'Du kannst nicht schlafen'], ['lape ala: not sleeping', 'lape ala: nicht schlafen']),
    build('sina ken ala lape.', ['You cannot sleep.', 'Du kannst nicht schlafen.'], 'li'),
    build('sina ken lape ala.', ['You may be awake.', 'Du könntest wach sein.'], 'li'),
    build('ma Masu li lon ala ma Elopa.', ['Egypt is not in Europe.', 'Ägypten ist nicht in Europa.'], 'Mewika'),
    build('o sewi ala e jan.', ['Do not idolise people.', 'Verherrliche keine Leute.'], 'suwi'),
    build('ma o utala ala e ma!', ['Countries should not fight one another!', 'Länder sollen einander nicht bekriegen!'], 'li'),
  ],
]
