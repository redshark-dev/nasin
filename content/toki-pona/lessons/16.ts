import { build, express, meanings, phrase, word } from '../make'

export default [
  [
    word('kulupu', ['Three circles close together.', 'Drei Kreise dicht beieinander.'], ['group', 'Gruppe'], ['wheel', 'Rad'], ['group, team, community', 'Gruppe, Team, Gemeinschaft']),
    word('nasin', ['A straight path with an arrow. You know this word.', 'Ein gerader Weg mit einem Pfeil. Du kennst dieses Wort.'], ['way', 'Weg'], ['house', 'Haus'], ['way, method, tradition', 'Weg, Methode, Tradition']),
    word('esun', ['One thing for another.', 'Das eine gegen das andere.'], ['to trade', 'handeln'], ['to sleep', 'schlafen'], ['to swap, to trade; shop, market', 'tauschen, handeln; Laden, Markt']),
    word('mani', ['A cow. People once paid with cattle.', 'Eine Kuh. Früher bezahlte man mit Vieh.'], ['money', 'Geld'], ['milk', 'Milch'], ['money, something valuable', 'Geld, etwas Wertvolles']),
    meanings({ kulupu: ['group', 'Gruppe'], nasin: ['way', 'Weg'], esun: ['trade', 'Handel'], mani: ['money', 'Geld'] }),
    word('mute', ['Three lines stand for a lot.', 'Drei Striche stehen für eine Menge.'], ['many', 'viele'], ['few', 'wenige'], ['many, much, very', 'viele, viel, sehr']),
    word('moli', ['A face with crosses for eyes.', 'Ein Gesicht mit Kreuzen als Augen.'], ['dead', 'tot'], ['happy', 'fröhlich'], ['dead, to die; to kill', 'tot, sterben; töten']),
    meanings({ moli: ['dead', 'tot'], mute: ['many', 'viele'] }, ['moli', 'mute', 'esun', 'nasin']),
  ],
  [
    phrase('nasin mute li lon', ['lon alone: to exist.', 'lon allein: existieren.'], ['There are many traditions', 'Es gibt viele Traditionen'], ['The road is very long', 'Der Weg ist sehr lang'], ['… li lon: there is, there are', '… li lon: es gibt']),
    phrase('jan li pali lon kulupu', ['Where do they work?', 'Wo arbeiten sie?'], ['People work in teams', 'Leute arbeiten in Teams'], ['The team is on holiday', 'Das Team hat frei'], ['lon kulupu: in a group, together', 'lon kulupu: in einer Gruppe, zusammen']),
    phrase('len pona li wile e mani mute', ['It needs a lot of money.', 'Sie braucht viel Geld.'], ['Good clothes are expensive', 'Gute Kleidung ist teuer'], ['Good clothes make you rich', 'Gute Kleidung macht reich'], ['mani mute: a lot of money', 'mani mute: viel Geld']),
    phrase('jan mute li moli tan utala suli', ['tan: because of.', 'tan: wegen.'], ['Many people died because of the war', 'Viele Menschen starben im Krieg'], ['Many people fled from the war', 'Viele Menschen flohen vor dem Krieg'], ['utala suli: war', 'utala suli: Krieg']),
    phrase('mi wile esun e soweli mi', ['It is my cow.', 'Es ist meine Kuh.'], ['I want to sell my cow', 'Ich will meine Kuh verkaufen'], ['I want to buy my cow', 'Ich will meine Kuh kaufen'], ['You sell what is yours', 'Man verkauft, was einem gehört']),
    phrase('mi wile ala esun e soweli sina', ['Now it is your cow.', 'Jetzt ist es deine Kuh.'], ['I do not want to buy your cow', 'Ich will deine Kuh nicht kaufen'], ['I do not want to sell your cow', 'Ich will deine Kuh nicht verkaufen'], ['esun is both. The sentence tells which.', 'esun ist beides. Der Satz verrät, was.']),
    build('kasi mi li moli tan pipi.', ['My plant died because of bugs.', 'Meine Pflanze ist wegen Käfern gestorben.'], 'e'),
    build('kulupu waso li tawa sewi.', ['A flock of birds flew into the sky.', 'Ein Schwarm Vögel ist in den Himmel geflogen.'], 'e'),
    build('jan lili li wile lukin e sitelen mute.', ['The child wants to look at a lot of pictures.', 'Das Kind will sich viele Bilder ansehen.'], 'tan'),
  ],
  [
    phrase('mi mute', ['Many of me?', 'Viele von mir?'], ['we', 'wir'], ['I, very much', 'ich, sehr'], ['we, many of us', 'wir, viele von uns']),
    phrase('sina mute', ['And many of you?', 'Und viele von dir?'], ['you all', 'ihr'], ['they', 'sie'], ['all of you, many of you', 'ihr, viele von euch']),
    express(['We make music', 'Wir machen Musik'], ['With li or without?', 'Mit li oder ohne?'], 'mi mute li kalama musi', 'mi mute kalama musi', ['Only mi and sina alone go without li', 'Nur mi und sina allein kommen ohne li aus'], ['Not quite. This is more than just mi.', 'Nicht ganz. Das ist mehr als nur mi.']),
    phrase('sina mute li sona e ni', ['li shows where the action starts.', 'li zeigt, wo die Tätigkeit beginnt.'], ['Many of you know this', 'Viele von euch wissen das'], ['You know a lot', 'Du weißt viel'], ['Without li, mute would be the action', 'Ohne li wäre mute die Tätigkeit']),
    phrase('kulupu pali li jo e mi mute', ['A group for work.', 'Eine Gruppe für die Arbeit.'], ['Many of us are in the union', 'Viele von uns sind in der Gewerkschaft'], ['We have a lot of work', 'Wir haben viel Arbeit'], ['jo: to have, to include', 'jo: haben, enthalten']),
    phrase('ona li ken sitelen e sina mute', ['Who is in the picture?', 'Wer ist auf dem Bild?'], ['They can take a picture of you all', 'Sie können ein Foto von euch machen'], ['You can draw them', 'Du kannst sie zeichnen'], ['sitelen e: to draw, to take a picture', 'sitelen e: zeichnen, fotografieren']),
    build('jan mute li musi lon kulupu.', ['Many people have fun together.', 'Viele Leute haben zusammen Spaß.'], 'sitelen'),
    build('nasin mute li tawa ma tomo Loma.', ['Many roads go to Rome.', 'Viele Wege führen nach Rom.'], 'e', ['nasin mute li tawa ma Loma.']),
    build('ilo ni li wile e mani mute.', ['This phone costs a lot of money.', 'Dieses Handy kostet viel Geld.'], 'mi'),
  ],
  [build('kulupu musi mi li wawa!', ['My sports team is awesome!', 'Mein Sportteam ist großartig!'], 'e', ['kulupu mi musi li wawa!']), build('jan lili li tawa mute.', ['The young child moves around a lot.', 'Das kleine Kind bewegt sich viel.'], 'e'), build('jan o moli ala e jan.', ['People should not kill people.', 'Menschen sollen keine Menschen töten.'], 'li'), build('ma ante li kepeken mani ante.', ['Other countries use other currencies.', 'Andere Länder benutzen andere Währungen.'], 'ni'), build('tomo esun mute li lon nasin ni.', ['There are many shops on this street.', 'An dieser Straße gibt es viele Läden.'], 'e', ['esun mute li lon nasin ni.', 'esun mute li lon nasin tomo ni.', 'esun mute li lon nasin ni tomo.', 'tomo mute esun li lon nasin ni.'])],
]
