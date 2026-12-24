import { build, meanings, phrase, word } from '../make'

export default [
  [
    word('ilo', ['It has a head and a handle.', 'Es hat einen Kopf und einen Griff.'], ['tool', 'Werkzeug'], ['tree', 'Baum'], ['hammer, fork, phone, app', 'Hammer, Gabel, Handy, App']),
    word('lipu', ['A plain sheet.', 'Ein leeres Blatt.'], ['paper, book', 'Papier, Buch'], ['wall', 'Wand'], ['paper, card, book, website', 'Papier, Karte, Buch, Website']),
    word('poki', ['Open at the top.', 'Oben offen.'], ['box', 'Kiste'], ['hat', 'Hut'], ['box, drawer, bottle', 'Kiste, Schublade, Flasche']),
    word('supa', ['A flat top on two legs.', 'Eine Platte auf zwei Beinen.'], ['table', 'Tisch'], ['door', 'Tür'], ['shelf, desk, couch: flat surfaces', 'Regal, Tisch, Sofa: flache Flächen']),
    meanings({ ilo: ['tool', 'Werkzeug'], lipu: ['document', 'Dokument'], poki: ['box', 'Behälter'], supa: ['shelf, table', 'Regal, Tisch'] }),
    word('lupa', ['You can fall into it.', 'Man kann hineinfallen.'], ['hole', 'Loch'], ['roof', 'Dach'], ['door, window, hole: openings', 'Tür, Fenster, Loch: Öffnungen']),
    word('len', ['A piece of cloth with fringe.', 'Ein Stück Stoff mit Fransen.'], ['clothes', 'Kleidung'], ['book', 'Buch'], ['clothes, shoes, blanket: covers', 'Kleidung, Schuhe, Decke: Bedeckung']),
    meanings({ lupa: ['hole', 'Loch'], len: ['cover', 'Bedeckung'] }, ['lupa', 'len', 'supa', 'ilo']),
  ],
  [
    word('open', ['A box, and its lid is off.', 'Eine Kiste, und der Deckel ist ab.'], ['to open', 'öffnen'], ['to break', 'zerbrechen'], ['to open, to begin, to turn on', 'öffnen, anfangen, einschalten']),
    word('pini', ['Shut at the top and the bottom.', 'Oben und unten zu.'], ['to close', 'schließen'], ['to grow', 'wachsen'], ['to close, to end, to turn off', 'schließen, beenden, ausschalten']),
    word('jo', ['An arm holding something.', 'Ein Arm, der etwas hält.'], ['to have', 'haben'], ['to throw', 'werfen'], ['to hold, to have, to contain', 'halten, haben, enthalten']),
    word('ijo', ['Just a circle. It could be anything.', 'Nur ein Kreis. Es könnte alles sein.'], ['thing', 'Ding'], ['animal', 'Tier'], ['something, thing, stuff', 'etwas, Ding, Zeug']),
    meanings({ open: ['open', 'öffnen'], pini: ['close', 'schließen'], jo: ['hold', 'halten'], ijo: ['something', 'etwas'] }),
    phrase('mi open e lupa', ['What gets opened?', 'Was wird geöffnet?'], ['I open the door', 'Ich öffne die Tür'], ['I open the box', 'Ich öffne die Kiste'], ['lupa: a door is an opening too', 'lupa: Auch eine Tür ist eine Öffnung']),
    phrase('jan li pini e poki moku', ['A box for food.', 'Eine Kiste für Essen.'], ['Someone closes the fridge', 'Jemand schließt den Kühlschrank'], ['Someone finishes the meal', 'Jemand isst auf'], ['poki moku: fridge, lunch box', 'poki moku: Kühlschrank, Brotdose']),
    phrase('lipu li lon supa lape', ['A flat thing for sleeping.', 'Eine flache Fläche zum Schlafen.'], ['The book is on the bed', 'Das Buch ist auf dem Bett'], ['The book is under the table', 'Das Buch ist unter dem Tisch'], ['supa lape: bed', 'supa lape: Bett']),
  ],
  [
    phrase('poki mi li ken jo e len', ['ken before jo.', 'ken vor jo.'], ['My drawer may contain clothes', 'In meiner Schublade ist vielleicht Kleidung'], ['My drawer must be empty', 'Meine Schublade muss leer sein'], ['ken jo: may contain', 'ken jo: könnte enthalten']),
    phrase('ilo mi li wile e wawa', ['wile e: to need something.', 'wile e: etwas brauchen.'], ['My phone needs electricity', 'Mein Handy braucht Strom'], ['My phone is very strong', 'Mein Handy ist sehr stark'], ['wawa is also power', 'wawa ist auch Energie']),
    phrase('poki li jo e ijo', ['What is in it?', 'Was ist darin?'], ['The box has stuff in it', 'In der Kiste ist Zeug'], ['The box has clothes in it', 'In der Kiste ist Kleidung'], ['ijo leaves it open', 'ijo lässt es offen']),
    phrase('jan li sitelen e ijo suwi', ['ijo with a description.', 'ijo mit einer Beschreibung.'], ['Someone draws something cute', 'Jemand zeichnet etwas Süßes'], ['Someone draws a cute animal', 'Jemand zeichnet ein süßes Tier'], ['ijo suwi: something cute', 'ijo suwi: etwas Süßes']),
    phrase('mi wile toki e ijo kasi', ['Talk about what?', 'Worüber reden?'], ['about something with plants', 'über etwas mit Pflanzen'], ['about a new house', 'über ein neues Haus'], ['ijo kasi: something related to plants', 'ijo kasi: etwas, das mit Pflanzen zu tun hat']),
    build('sina pini e lupa.', ['You close the door.', 'Du schließt die Tür.'], 'supa'),
    build('soweli li lon tomo mi.', ['There is a cat in my house.', 'In meinem Haus ist eine Katze.'], 'e'),
    build('tomo mi li jo e soweli.', ['My house contains a cat.', 'Mein Haus hat eine Katze.'], 'ni'),
  ],
  [build('waso sina li wile e moku.', ['Your bird needs food.', 'Dein Vogel braucht Essen.'], 'ona'), build('jan Sunita li ken kalama pona.', ['Sunita can sing well.', 'Sunita kann gut singen.'], 'e'), build('mi wile toki e ilo len.', ['I want to speak about a sewing machine.', 'Ich will über eine Nähmaschine sprechen.'], 'li'), build('soweli li alasa e waso.', ['Cats hunt birds.', 'Katzen jagen Vögel.'], 'wile'), build('poki ni li wile e ilo open.', ['This chest requires a key.', 'Diese Kiste braucht einen Schlüssel.'], 'ijo'), build('ona li len e jan lili lape.', ['She covered the sleeping child (with a blanket).', 'Sie hat das schlafende Kind zugedeckt.'], 'lon', ['ona li len e jan lape lili.']), build('jan li pana e lipu pipi tawa supa.', ['Someone put the book about bugs on the desk.', 'Jemand hat das Buch über Käfer auf den Tisch gelegt.'], 'pona'), build('lipu Wikipesija li pana e sona pona.', ['The website called Wikipedia shares useful knowledge.', 'Die Website namens Wikipedia verbreitet nützliches Wissen.'], 'tawa')],
]
