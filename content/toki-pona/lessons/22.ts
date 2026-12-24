import { build, phrase, word } from '../make'

export default [
  [
    phrase('soweli mute', ['One cat or more?', 'Eine Katze oder mehr?'], ['many cats', 'viele Katzen'], ['a big cat', 'eine große Katze'], ['soweli suwi: a lovely cat', 'soweli suwi: eine süße Katze']),
    phrase('suwi mute', ['mute after a description.', 'mute hinter einer Beschreibung.'], ['very lovely', 'sehr süß'], ['not lovely', 'nicht süß'], ['mute: many, very', 'mute: viele, sehr']),
    phrase('soweli suwi mute', ['All 3 together. What is many?', 'Alle 3 zusammen. Wovon gibt es viel?'], ['many lovely cats', 'viele süße Katzen'], ['a very lovely cat', 'eine sehr süße Katze'], ['Both words describe soweli', 'Beide Wörter beschreiben soweli'], ['Not quite. mute still belongs to soweli.', 'Nicht ganz. mute gehört noch zu soweli.']),
    word('pi', ['A corner that holds what follows.', 'Eine Ecke, die das Folgende zusammenhält.'], ['it groups words', 'es gruppiert Wörter'], ['it ends a sentence', 'es beendet einen Satz'], ['The words after pi belong together', 'Die Wörter nach pi gehören zusammen']),
    phrase('soweli pi suwi mute', ['Now suwi mute belongs together.', 'Jetzt gehört suwi mute zusammen.'], ['a very lovely cat', 'eine sehr süße Katze'], ['many lovely cats', 'viele süße Katzen'], ['cat (very lovely)', 'Katze (sehr süß)']),
    phrase('sitelen tomo mute', ['No pi. What is many?', 'Ohne pi. Wovon gibt es viel?'], ['photos of a house', 'Fotos von einem Haus'], ['a photo of houses', 'ein Foto von Häusern'], ['mute describes sitelen', 'mute beschreibt sitelen']),
    phrase('sitelen pi tomo mute', ['And with pi?', 'Und mit pi?'], ['a photo of houses', 'ein Foto von Häusern'], ['photos of a house', 'Fotos von einem Haus'], ['photo (many houses)', 'Foto (viele Häuser)']),
    phrase('jan pi pona lili', ['Is the person small, or the niceness?', 'Ist die Person klein oder das Nette?'], ['a somewhat nice person', 'eine einigermaßen nette Person'], ['a small nice person', 'eine kleine nette Person'], ['jan pona lili would be the small one', 'jan pona lili wäre die kleine']),
    phrase('sona utala sin', ['War knowledge. What is new?', 'Kriegswissen. Was ist neu?'], ['The knowledge is new', 'Das Wissen ist neu'], ['The war is new', 'Der Krieg ist neu'], ['Without pi, sin describes sona', 'Ohne pi beschreibt sin das Wort sona']),
    phrase('sona pi utala sin', ['And now?', 'Und jetzt?'], ['The war is new', 'Der Krieg ist neu'], ['The knowledge is new', 'Das Wissen ist neu'], ['knowledge (new war)', 'Wissen (neuer Krieg)']),
  ],
  [build('ko lete mute', ['a lot of snow', 'viel Schnee'], 'pi', ['ko mute lete']), build('ko pi lete mute', ['very cold snow', 'sehr kalter Schnee']), build('pakala mi mute', ['my many mistakes', 'meine vielen Fehler'], 'pi', ['pakala mute mi']), build('pakala pi mi mute', ['our mistake', 'unser Fehler']), build('lipu toki ante', ['the other language-book', 'das andere Sprachbuch'], 'pi', ['lipu ante toki']), build('lipu pi toki ante', ['a book in another language', 'ein Buch in einer anderen Sprache']), build('tomo jan lili', ['someone’s small room', 'das kleine Zimmer von jemandem'], 'pi', ['tomo lili jan']), build('tomo pi jan lili', ['a room for someone small', 'ein Zimmer für einen kleinen Menschen'])],
]
