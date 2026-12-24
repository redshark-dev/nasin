import { build, phrase, word } from '../make'

export default [
  [
    word('o', ['A call with an exclamation mark.', 'Ein Ruf mit Ausrufezeichen.'], ['please do it!', 'Bitte tu es!'], ['it was so', 'So war es'], ['starts a request, a command or a wish', 'beginnt eine Bitte, einen Befehl oder einen Wunsch']),
    phrase('ilo li sitelen e pipi', ['With li, as you know it.', 'Mit li, wie du es kennst.'], ['The phone shows a bug', 'Das Handy zeigt einen Käfer'], ['Phone, show a bug!', 'Handy, zeig einen Käfer!'], ['li: this is how it is', 'li: So ist es']),
    phrase('ilo o sitelen e waso!', ['o stands where li was.', 'o steht da, wo li war.'], ['Phone, show a bird!', 'Handy, zeig einen Vogel!'], ['The phone shows a bird', 'Das Handy zeigt einen Vogel'], ['o: this is what I want', 'o: Das wünsche ich mir']),
    phrase('jan Ema o!', ['Only a call.', 'Nur ein Ruf.'], ['Hey, Emma!', 'Hey, Emma!'], ['This is Emma', 'Das ist Emma'], ['Before o: who is called', 'Vor o: wer gerufen wird']),
    phrase('o pini e lupa tomo!', ['Only the request.', 'Nur die Bitte.'], ['Close the door, please!', 'Schließ bitte die Tür!'], ['The door is closed', 'Die Tür ist zu'], ['After o: what should happen', 'Nach o: was geschehen soll']),
    phrase('jan lili sina o kama wawa!', ['A wish for a child.', 'Ein Wunsch für ein Kind.'], ['May your child become strong!', 'Möge dein Kind stark werden!'], ['Your child is strong', 'Dein Kind ist stark'], ['o also makes wishes', 'o macht auch Wünsche']),
    phrase('pona o tawa sina!', ['Goodness should go to you.', 'Das Gute soll zu dir gehen.'], ['All the best!', 'Alles Gute!'], ['Go away!', 'Geh weg!'], ['People also say it to thank someone', 'So bedankt man sich auch']),
    build('jan Kenta o!', ['Hey, Kenta!', 'Hey, Kenta!'], 'li'),
    build('o toki tawa jan Nina!', ['Talk to Nina!', 'Sprich mit Nina!'], 'li'),
  ],
  [build('jan Ema o alasa lape!', ['Emma, try to sleep!', 'Emma, versuche zu schlafen!'], 'e'), build('waso o kalama tawa mi!', ['Hey bird, sing to me!', 'Hey Vogel, sing für mich!'], 'e'), build('o sitelen e ijo nasa!', ['Draw something strange!', 'Zeichne etwas Seltsames!'], 'li'), build('jan Maja o pana e ilo moku tawa mi!', ['Maya, give me the spoon!', 'Maya, gib mir den Löffel!'], 'li', ['jan Maja o pana e ilo tawa mi!']), build('o kalama e ijo pona!', ['Sing something nice!', 'Sing etwas Schönes!'], 'ilo', ['o kalama pona!', 'o kalama pona e ijo!']), build('o weka tan lupa ma!', ['Get out of the cave!', 'Komm aus der Höhle!'], 'e'), build('lipu o toki e ma Sinkapo.', ['The article should talk about Singapore.', 'Der Artikel sollte über Singapur sprechen.'], 'li'), build('jan Nowa o, soweli sina li wile musi!', ['Hey Noah, your dog wants to have fun!', 'Hey Noah, dein Hund will Spaß haben!'], 'e'), build('jan Iman o awen lon supa lape.', ['Hey Iman, please stay in bed.', 'Hey Iman, bitte bleib im Bett.'], 'e')],
]
