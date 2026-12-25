import type { Step } from '../../../src/types'
import { place, read } from '../make'

const friends: Step = {
  ...place('kulupu', 'toki pona en toki Tosi', ['A community for people who speak German.', 'Eine Community für Leute, die Deutsch sprechen.'], 'https://discord.gg/6QMrNp3X6n', ['Join', 'Mitmachen']),
  only: 'de',
}

export default [
  [
    read('sina sona e nimi mute.', ['You know many words.', 'Du kennst viele Wörter.'], 'nasin'),
    read('sina ken toki pona.', ['You can speak Toki Pona.', 'Du kannst Toki Pona sprechen.'], 'nasin'),
    read('jan mute li wile toki tawa sina.', ['Many people want to talk to you.', 'Viele Leute wollen mit dir reden.'], 'nasin'),
    place('toki', ['Talk', 'Reden'], ['ma pona is a big community. Say toki!', 'ma pona ist eine große Community. Sag toki!'], 'https://discord.gg/6zkugJFU4x', 'ma pona'),
    friends,
    place('lipu', ['Read', 'Lesen'], ['More than 70 short stories for beginners by jan Lakuse.', 'Mehr als 70 kurze Geschichten für den Anfang von jan Lakuse.'], 'https://raacz.neocities.org/toki-pona/beginner-material', ['Stories', 'Geschichten']),
    place('lipu tenpo', ['A magazine', 'Eine Zeitschrift'], ['Several issues a year, with stories and essays in Toki Pona.', 'Mehrere Ausgaben im Jahr, mit Geschichten und Texten auf Toki Pona.'], 'https://liputenpo.org/', 'lipu tenpo'),
    place('kute', ['Listen', 'Hören'], ['A podcast with conversations between good speakers.', 'Ein Podcast mit Gesprächen von Leuten, die es gut können.'], 'https://www.youtube.com/playlist?list=PLjOmpMyMxd8Qs2mAXcLk817tQy_AQj09u', 'kalama sin'),
    place('kalama musi', ['Music', 'Musik'], ['Songs that people write in Toki Pona.', 'Lieder, die Leute auf Toki Pona schreiben.'], 'https://kute.pona.la/', 'kute pona'),
    place('sin kulupu', ['Stay in touch', 'Dabeibleiben'], ['A newsletter in English about what is going on.', 'Ein englischer Newsletter über alles, was passiert.'], 'https://sin-kulupu.pona.la/', 'sin kulupu'),
    read('pona o tawa sina!', ['All the best!', 'Alles Gute!'], 'nasin'),
  ],
]
