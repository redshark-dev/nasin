import { build, meanings, phrase, word } from '../make'

export default [
  [
    word('sama', ['Two equal lines.', 'Zwei gleiche Striche.'], ['same, similar', 'gleich, ähnlich'], ['different', 'anders'], ['similar to, like', 'ähnlich wie, so wie']),
    word('ante', ['One points up, one points down.', 'Eins zeigt nach oben, eins nach unten.'], ['different', 'anders'], ['same', 'gleich'], ['different, other; to change', 'anders, andere; ändern']),
    word('pali', ['Someone with a hand at work.', 'Jemand mit einer Hand bei der Arbeit.'], ['to work', 'arbeiten'], ['to sleep', 'schlafen'], ['to work, to build, to make', 'arbeiten, bauen, machen']),
    word('kepeken', ['A tool above a hand.', 'Ein Werkzeug über einer Hand.'], ['to use', 'benutzen'], ['to lose', 'verlieren'], ['using, by means of', 'mit, mithilfe von']),
    word('leko', ['A square, seen from above.', 'Ein Quadrat von oben.'], ['block', 'Block'], ['ball', 'Ball'], ['brick, block', 'Ziegelstein, Block']),
    meanings({ sama: ['similar', 'ähnlich'], kepeken: ['using', 'mithilfe von'], leko: ['brick', 'Ziegelstein'], ante: ['change', 'ändern'] }),
    meanings({ pali: ['work', 'arbeiten'], kepeken: ['using', 'mithilfe von'] }, ['pali', 'kepeken', 'ante', 'sama']),
    phrase('sama sina', ['Similar to whom?', 'Wem ähnlich?'], ['like you', 'wie du'], ['with you', 'mit dir'], ['sama goes before its word, like tawa', 'sama steht vor seinem Wort, wie tawa']),
    phrase('kepeken ilo ante', ['By means of what?', 'Womit?'], ['with a different tool', 'mit einem anderen Werkzeug'], ['without tools', 'ohne Werkzeug'], ['kepeken goes before its word too', 'Auch kepeken steht vor seinem Wort']),
  ],
  [
    phrase('mi toki sama sina', ['At the end of a sentence.', 'Am Ende eines Satzes.'], ['I speak like you', 'Ich spreche wie du'], ['I speak with you', 'Ich spreche mit dir'], ['sama sina tells how', 'sama sina sagt, wie']),
    phrase('mi pali e leko kepeken ilo', ['What for the tool?', 'Wozu das Werkzeug?'], ['I make bricks with a tool', 'Ich mache Ziegel mit einem Werkzeug'], ['I make a tool from bricks', 'Ich mache ein Werkzeug aus Ziegeln'], ['First e, then kepeken', 'Erst e, dann kepeken']),
    phrase('ona li sama sina', ['sama right after li.', 'sama direkt hinter li.'], ['They are like you', 'Sie sind wie du'], ['They see you', 'Sie sehen dich'], ['li sama: is like', 'li sama: ist wie']),
    phrase('ona li kepeken ilo', ['kepeken right after li. And no e!', 'kepeken direkt hinter li. Und kein e!'], ['They use a tool', 'Sie benutzen ein Werkzeug'], ['They are a tool', 'Sie sind ein Werkzeug'], ['li kepeken: uses', 'li kepeken: benutzt']),
    build('mi ante e nimi mi.', ['I changed my name.', 'Ich habe meinen Namen geändert.'], 'li'),
    build('kama sona li pali suli.', ['Learning is a lot of effort.', 'Lernen ist viel Arbeit.'], 'e'),
    build('ona li musi kepeken sitelen.', ['He has fun using drawings.', 'Er hat Spaß mit Zeichnungen.'], 'e'),
    build('jan Ali li pona e supa kepeken ko.', ['Ali fixed the desk with glue.', 'Ali hat den Tisch mit Kleber repariert.'], 'sona'),
    build('mi kalama sama jan Nowa.', ['I sing like Noah.', 'Ich singe wie Noah.'], 'e'),
  ],
  [
    phrase('toki sina li lon', ['lon, and nothing after it.', 'lon, und nichts danach.'], ['What you say is true', 'Was du sagst, stimmt'], ['You talk at home', 'Du redest zu Hause'], ['lon alone: real, true', 'lon allein: echt, wahr']),
    phrase('mi wile lukin e sitelen tawa', ['A picture that moves.', 'Ein Bild, das sich bewegt.'], ['I want to watch a film', 'Ich will einen Film sehen'], ['I want to draw a road', 'Ich will eine Straße zeichnen'], ['tawa alone: to move, moving', 'tawa allein: sich bewegen, bewegt']),
    phrase('mi sona ala e tan', ['tan after e. So it is a thing.', 'tan hinter e. Also ein Ding.'], ['I do not know the reason', 'Ich kenne den Grund nicht'], ['I do not know where you are', 'Ich weiß nicht, wo du bist'], ['tan alone: reason, origin', 'tan allein: Grund, Ursprung']),
    phrase('jan li tawa tomo', ['No e.', 'Ohne e.'], ['Someone goes to the house', 'Jemand geht zum Haus'], ['Someone moves the house', 'Jemand verschiebt das Haus'], ['tawa without e: to go to', 'tawa ohne e: hingehen']),
    phrase('jan li tawa e tomo', ['With e.', 'Mit e.'], ['Someone moves the house', 'Jemand verschiebt das Haus'], ['Someone goes to the house', 'Jemand geht zum Haus'], ['tawa with e: to move something', 'tawa mit e: etwas bewegen']),
    phrase('mi lon e ma', ['mi lon ma: I am on land. And with e?', 'mi lon ma: Ich bin an Land. Und mit e?'], ['I make land exist', 'Ich erschaffe Land'], ['I am on land', 'Ich bin an Land'], ['lon with e: to make real', 'lon mit e: wirklich machen']),
    phrase('sona mi li sama', ['Nothing comes after sama.', 'Nach sama kommt nichts.'], ['My knowledge is similar', 'Mein Wissen ist ähnlich'], ['I know nothing', 'Ich weiß nichts'], ['sama alone: similar, alike', 'sama allein: ähnlich, gleich']),
    build('mi kepeken lipu Wikipesija.', ['I use Wikipedia.', 'Ich benutze Wikipedia.'], 'li'),
    build('kiwen ni li sama soweli.', ['This rock is like a cat.', 'Dieser Stein ist wie eine Katze.'], 'e'),
    build('mi wile ala tawa.', ['I don\'t want to move.', 'Ich will mich nicht bewegen.'], 'pali'),
  ],
  [build('waso suli li tawa sama soweli.', ['The large bird moves like an animal.', 'Der große Vogel bewegt sich wie ein Tier.'], 'e'), build('mi ante e toki.', ['I translate.', 'Ich übersetze.'], 'li'), build('sina awen pali e lipu suli.', ['You are still working on a novel.', 'Du arbeitest immer noch an einem Roman.'], 'li'), build('o pona tawa jan ante!', ['Be good to other people!', 'Sei lieb zu anderen Menschen!'], 'e'), build('jan li kepeken sitelen Lasina lon ma Tuki.', ['People use the Latin alphabet in Turkey.', 'In der Türkei benutzen Leute das lateinische Alphabet.'], 'toki'), build('mi ken tawa ma Pasiju kepeken lipu tawa.', ['I can go to Brazil using a passport.', 'Ich kann mit einem Reisepass nach Brasilien reisen.'], 'e'), build('o tawa wawa e poki.', ['Please forcefully move the box.', 'Bitte verschiebe die Kiste mit Kraft.'], 'li')],
]
