import { describe, expect, test } from 'vitest'
import { partner } from './partner'

describe('mend', () => {
  test.each([
    ['ona moku mute.', 'ona li moku mute.'],
    ['mi li ken pana sona.', 'mi ken pana e sona.'],
    ['telo li suli ala?', 'telo li suli ala suli?'],
    ['kala li suli ala lili?', 'kala li suli ala suli?'],
    ['sina wile moku e kala?', 'sina wile ala wile moku e kala?'],
    ['tenpo kama la, sina tawa telo suli.', 'tenpo kama la sina tawa telo suli.'],
    ['sina pana e sona e seme?', 'sina pana e sona seme?'],
  ])('%s', (slip, right) => expect(partner.mend(slip)).toBe(right))

  test('leaves the examples as they are', () => {
    for (const [, , , reply] of partner.examples) expect(partner.mend(reply).replaceAll(',', '')).toBe(reply.replaceAll(',', ''))
  })
})

describe('sound', () => {
  test('accepts the examples', () => {
    for (const [learner, , , reply] of partner.examples) expect([reply, partner.sound(reply, learner.match(/\p{Lu}\p{L}*/gu) ?? [])]).toEqual([reply, true])
  })

  test.each(['', 'ja, toki li pona.', 'jan pona toki mute.', 'e toki li pona.', 'sina pilin pona?', 'sina wile e seme.', 'jan pi pona li lape.', 'mi jan Lisa.', 'soweli mi li wawa.', 'toki jan Lisa!'])('rejects “%s”', (line) => expect(partner.sound(line, [])).toBe(false))
})
