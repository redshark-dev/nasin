import type { Message, Text } from '../../../src/types'
import { me, phrase, place, you } from '../make'

const chat = (title: Text, ...messages: Message[]) => ({ kind: 'chat' as const, title, messages })

export default [
  [
    chat(
      ['Hello', 'Hallo'],
      me('toki', ['Hello', 'Hallo']),
      you('toki a!', ['Hiii!', 'Hiii!']),
      me('sina pilin ala pilin pona?', ['Are you feeling good?', 'Geht’s dir gut?']),
      you('pilin ala', ['No :(', 'Nein :(']),
      me('tan seme?', ['Why?', 'Warum?']),
      you('mi o pali suli a', ['I need to do a lot of work!', 'Ich muss viel arbeiten!']),
      you('wawa mi li lili', ['I don’t have the energy …', 'Ich hab keine Energie …']),
    ),
    phrase('tan seme?', ['Because of what?', 'Wegen was?'], ['Why?', 'Warum?'], ['Where?', 'Wo?'], ['seme fills the gap, as always', 'seme füllt die Lücke, wie immer']),
    chat(
      ['Help', 'Hilfe'],
      me('mi ken ala ken pana e pona?', ['Can I help you?', 'Kann ich dir helfen?']),
      you('ken a!', ['Yes, you can!', 'Ja, kannst du!']),
      you('o toki tawa mi', ['Talk to me!', 'Sprich mit mir!']),
      me('pona', ['Okay!', 'Okay!']),
      me('sina o pali seme?', ['What do you need to do?', 'Was musst du denn tun?']),
      you('ijo mute li lon supa mi', ['There is a lot of stuff on my desk', 'Auf meinem Tisch liegt viel Zeug']),
      you('poki lete mi li jo e ala', ['There is nothing in my fridge', 'Mein Kühlschrank ist leer']),
      you('ilo seli mi li pakala', ['And my heater is broken', 'Und meine Heizung ist kaputt']),
      me('a, sona!', ['Ah, I see!', 'Ah, verstehe!']),
    ),
    phrase('poki lete', ['A cold box.', 'Eine kalte Kiste.'], ['fridge', 'Kühlschrank'], ['heater', 'Heizung'], ['And ilo seli: a tool for heat, a heater', 'Und ilo seli: ein Gerät für Wärme, eine Heizung']),
  ],
  [
    chat(
      ['The desk', 'Der Tisch'],
      me('o lukin e supa sina lon open', ['Look at your desk, to begin with', 'Schau dir erst mal deinen Tisch an']),
      me('seme o weka tan supa?', ['What should go?', 'Was soll weg?']),
      me('seme o awen?', ['What should stay?', 'Was soll bleiben?']),
      you('pona', ['Okay', 'Okay']),
      you('mi lukin e ijo mute', ['I’m looking at a lot of stuff', 'Ich sehe viel Zeug']),
      you('mi pana e ona tawa poki pona', ['I’m putting it into the right drawers', 'Ich räume es in die richtigen Schubladen']),
      you('supa li kama pona tawa lukin', ['The desk looks nice now', 'Der Tisch sieht jetzt schön aus']),
      me('pona a!', ['Great!', 'Super!']),
    ),
    chat(
      ['The fridge', 'Der Kühlschrank'],
      me('sina jo ala e moku anu seme?', ['So you don’t have any food, right?', 'Du hast also kein Essen, oder?']),
      you('jo ala', ['I don’t :(', 'Hab ich nicht :(']),
      me('sina jo ala jo e mani?', ['Do you have money?', 'Hast du Geld?']),
      you('jo', ['I do', 'Hab ich']),
      me('pona', ['Good!', 'Gut!']),
      me('o tawa esun', ['Go to the shop', 'Geh in den Laden']),
      you('mi tawa', ['I’m going', 'Bin unterwegs']),
    ),
    phrase('mi tawa', ['Someone says this and leaves.', 'Jemand sagt das und geht.'], ['I’m off', 'Ich gehe dann'], ['Come with me', 'Komm mit'], ['Also a way to say goodbye', 'So verabschiedet man sich auch']),
    chat(
      ['Warm again', 'Wieder warm'],
      you('mi kama jo e moku', ['I got food', 'Ich hab jetzt Essen']),
      me('wawa', ['Awesome!', 'Toll!']),
      you('tomo mi li awen lete a', ['Ahh, my room is still cold', 'Ach, mein Zimmer ist immer noch kalt']),
      me('sina ken ala ken pona e ilo?', ['Can you fix the heater?', 'Kannst du die Heizung reparieren?']),
      you('ken ala', ['I can’t!', 'Kann ich nicht!']),
      me('ike a', ['Oh no!', 'Oh nein!']),
      me('o lon supa lape', ['Get into bed', 'Geh ins Bett']),
      me('o kepeken len', ['Use a blanket', 'Nimm eine Decke']),
      you('a pona', ['Ah, good idea', 'Ah, gute Idee']),
      you('pona o tawa sina', ['Thank you', 'Danke']),
    ),
    phrase('kama jo', ['To come to have.', 'Zum Haben kommen.'], ['to get', 'bekommen'], ['to lose', 'verlieren'], ['kama jo: to get, to receive', 'kama jo: bekommen, holen']),
    place('ma pona', ['Now with real people', 'Jetzt mit echten Leuten'], ['ma pona is a big community where people chat in Toki Pona.', 'ma pona ist eine große Community, in der Leute auf Toki Pona chatten.'], 'https://discord.gg/6zkugJFU4x', 'ma pona'),
  ],
]
