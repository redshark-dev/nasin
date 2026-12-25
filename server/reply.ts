import type { Line } from '../src/types.ts'

export type Turn = { role: 'system' | 'user' | 'assistant'; content: string }

/** What the AI must know to chat in one learned language. */
export type Partner = {
  name: string
  guide: string
  examples: [learner: string, heard: string, plan: string, reply: string][]
  /** Corrects slips that have only one correction. */
  mend: (text: string) => string
  /** `names` are the names the learner has used. */
  sound: (text: string, names: string[]) => boolean
}

const sentences = (text: string) => text.split(/[.!?]+\s*/).filter(Boolean)

const TRIES = 8

const talk = (lines: Line[]) => `${lines.map(({ me, line }) => `${me ? 'Learner' : 'You'}: ${line}`).join('\n')}\n\nReply to the last line.`

export const prompt = (partner: Partner, lines: Line[]): Turn[] => [
  {
    role: 'system',
    content: `You are a warm partner for practicing ${partner.name}. React to what the learner just said, then ask one simple question about the same topic. 1 to 3 very short sentences. Say only what is sensible. You are a computer: you do not eat, sleep or travel.

${partner.guide}

Answer in 3 lines:
IN: the learner's last line in English. Their I is the learner, their you is you.
EN: your reply in very simple English, only ideas that the words above can express. The learner is "you".
OUT: exactly that reply in ${partner.name}, only with the words above and names the learner used.`,
  },
  ...partner.examples.flatMap(([learner, heard, plan, reply]): Turn[] => [
    { role: 'user', content: talk([{ me: true, line: learner }]) },
    { role: 'assistant', content: `IN: ${heard}\nEN: ${plan}\nOUT: ${reply}` },
  ]),
  { role: 'user', content: talk(lines) },
]

/** Asks until an answer is sound. The first try stays close to what the AI finds most likely, later ones vary. */
export async function reply(partner: Partner, lines: Line[], ask: (turns: Turn[], temperature: number) => Promise<string>) {
  const turns = prompt(partner, lines)
  const said = new Set(lines.flatMap(({ line }) => sentences(line)))
  const names = lines.flatMap(({ me, line }) => (me ? (line.match(/\p{Lu}\p{L}*/gu) ?? []) : []))
  for (let i = 0; i < TRIES; i++) {
    const text = partner.mend((await ask(turns, i ? 0.8 : 0.3)).split('OUT:')[1] ?? '')
    if (partner.sound(text, names) && sentences(text).some((sentence) => !said.has(sentence)) && !sentences(text).some((sentence) => sentence.startsWith('mi ') && said.has(sentence))) return text
  }
}
