import { partner } from '../content/toki-pona/partner.ts'
import { ask } from './ask.ts'
import type { Line } from '../src/types.ts'
import { reply } from './reply.ts'

const talks = [
  ['toki! sina pilin seme?', 'mi pilin pona. mi moku e kili.', 'kili li suwi. sina wile e seme?'],
  ['tenpo suno ni la mi tawa ma kasi.', 'mi lukin e waso mute. ona li kalama pona.', 'waso li loje. sina olin e soweli seme?'],
  ['mi pilin ike. mi lape lili.', 'jan pona mi li toki mute lon tenpo pimeja.', 'mi wile lape. tawa pona!'],
  ['mi jan Lisa. mi lon ma Osi.', 'mama mi li pali e moku.', 'mi olin e mama mi.'],
  ['mi kama sona e toki pona.', 'nimi mute li ike tawa mi.', 'sina ken pana e sona tawa mi?'],
  ['mi musi kepeken ilo.', 'jan pona mi li musi kin.', 'tenpo kama la mi mute li tawa telo suli.'],
  ['toki', 'mi wile toki e soweli.', 'soweli mi li wawa. ona li moku mute.', 'ona li lape lon supa mi.'],
  ['tenpo pini la mi pali mute.', 'mi pali lon tomo sona.', 'mi pana e sona tawa jan lili.', 'ona li wile ala kute.'],
  ['seli li mute lon tenpo suno ni.', 'mi lon poka telo.', 'mi lukin e kala.', 'sina ken ala ken tawa telo?'],
  ['mi kute e kalama musi.', 'kalama musi li pona mute tawa mi.', 'sina wile kute e seme?'],
]

const times: number[] = []
let calls = 0
let unanswered = 0
for (const talk of talks) {
  const lines: Line[] = []
  console.log('')
  for (const line of talk) {
    lines.push({ me: true, line })
    const start = Date.now()
    const answer = await reply(partner, lines, (turns, temperature) => (calls++, ask(turns, temperature)))
    times.push(Date.now() - start)
    if (answer) lines.push({ line: answer })
    else unanswered++
    console.log(`> ${line}\n  ${answer ?? '-'}`)
  }
}
times.sort((a, b) => a - b)
console.log({ turns: times.length, calls, unanswered, median: times[times.length >> 1], longest: times.at(-1) })
