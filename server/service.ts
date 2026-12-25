import { createServer, type IncomingMessage } from 'node:http'
import type { Line } from '../src/types.ts'
import { reply, type Partner, type Turn } from './reply.ts'

export type Ask = (turns: Turn[], temperature: number, signal: AbortSignal) => Promise<string>

const LINES = 10
const LETTERS = 300
const BYTES = 16_384
/** The AI answers one request after the other. More would wait too long. */
const WAITING = 6
const PER_MINUTE = 15
const PATIENCE = 20_000

const isLine = (x: unknown): x is Line => typeof x === 'object' && x !== null && 'line' in x && typeof x.line === 'string' && x.line.trim() !== '' && x.line.length <= LETTERS

export function parseRequest(raw: string, partners: Record<string, Partner>) {
  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    return
  }
  if (typeof body !== 'object' || body === null || !('course' in body) || !('lines' in body)) return
  const { course, lines } = body
  if (typeof course !== 'string' || !Object.hasOwn(partners, course) || !Array.isArray(lines) || !lines.every(isLine)) return
  const last = lines.slice(-LINES).map(({ me, line }): Line => ({ ...(me === true && { me }), line: line.replace(/\s+/g, ' ') }))
  return last.at(-1)?.me ? { partner: partners[course]!, lines: last } : undefined
}

async function read(request: IncomingMessage) {
  let text = ''
  for await (const chunk of request.setEncoding('utf8')) if ((text += chunk).length > BYTES) return ''
  return text
}

export function createService(partners: Record<string, Partner>, ask: Ask) {
  let waiting = 0
  let minute = 0
  const asked = new Map<string, number>()
  return createServer(async (request, response) => {
    // The apps ask from their own origins. There are no accounts or cookies to protect.
    response.setHeader('access-control-allow-origin', '*')
    response.setHeader('access-control-allow-headers', 'content-type')
    response.setHeader('cache-control', 'no-store')
    const end = (status: number, body?: object) => response.writeHead(status, { 'content-type': 'application/json' }).end(body && JSON.stringify(body))
    if (request.method === 'OPTIONS') return end(204)
    if (request.method !== 'POST') return end(405)

    const now = Math.floor(Date.now() / 60_000)
    if (now !== minute) {
      minute = now
      asked.clear()
    }
    const from = String(request.headers['x-real-ip'] ?? request.socket.remoteAddress)
    const count = (asked.get(from) ?? 0) + 1
    asked.set(from, count)
    if (count > PER_MINUTE) return end(429)

    const gone = new AbortController()
    response.on('close', () => gone.abort())
    const wanted = parseRequest(await read(request).catch(() => ''), partners)
    if (!wanted) return end(400)
    if (waiting >= WAITING) return end(503)
    waiting++
    try {
      const signal = AbortSignal.any([gone.signal, AbortSignal.timeout(PATIENCE)])
      const line = await reply(wanted.partner, wanted.lines, (turns, temperature) => ask(turns, temperature, signal))
      return line ? end(200, { line }) : end(502)
    } catch (error) {
      if (!gone.signal.aborted) console.error(error instanceof Error ? error.message : error)
      return end(502)
    } finally {
      waiting--
    }
  })
}
