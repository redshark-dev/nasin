import { readFileSync } from 'node:fs'
import type { Turn } from './reply.ts'

const { AI_URL = 'https://ki.anien.me:8443/v1/chat/completions', AI_KEY_FILE } = process.env
if (!AI_KEY_FILE) throw new Error('AI_KEY_FILE names the file with the key of the AI.')
const key = readFileSync(AI_KEY_FILE, 'utf8').trim()

export async function ask(messages: Turn[], temperature: number, signal = AbortSignal.timeout(20_000)) {
  const response = await fetch(AI_URL, {
    method: 'POST',
    headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
    body: JSON.stringify({ messages, temperature, max_tokens: 160, chat_template_kwargs: { enable_thinking: false } }),
    signal,
  })
  if (!response.ok) throw new Error(`The AI answered ${response.status}.`)
  const { choices } = (await response.json()) as { choices: [{ message: { content: string } }] }
  return choices[0].message.content
}
