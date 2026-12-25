import type { AddressInfo } from 'node:net'
import { afterEach, expect, test } from 'vitest'
import { partner } from '../content/toki-pona/partner'
import { createService, type Ask } from './service'

const good = 'IN: I eat.\nEN: What do you eat?\nOUT: sina moku e seme?'
const servers: ReturnType<typeof createService>[] = []
afterEach(() => servers.splice(0).forEach((server) => (server.closeAllConnections(), server.close())))

async function start(ask: Ask) {
  const server = createService({ 'toki-pona': partner }, ask)
  servers.push(server)
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done))
  const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
  return (from = 'a', body: unknown = { course: 'toki-pona', lines: [{ me: true, line: 'mi moku.' }] }, signal?: AbortSignal) =>
    fetch(url, { method: 'POST', headers: { 'x-real-ip': from }, body: typeof body === 'string' ? body : JSON.stringify(body), signal })
}

test('asks again until the answer is sound', async () => {
  const answers = ['nonsense', 'OUT: ja, toki li pona.', 'OUT: mi moku.', good]
  const send = await start(async () => answers.shift()!)
  expect(await (await send()).json()).toEqual({ line: 'sina moku e seme?' })
  expect(answers).toEqual([])
})

test('says so when no answer is sound or the AI fails', async () => {
  expect((await (await start(async () => 'OUT: ja'))()).status).toBe(502)
  expect((await (await start(async () => Promise.reject(new Error('expected in this test'))))()).status).toBe(502)
})

test('refuses what is no conversation', async () => {
  const send = await start(async () => good)
  const line = { me: true, line: 'toki' }
  const bodies = ['{', 'null', {}, { course: 'constructor', lines: [line] }, { course: 'toki-pona', lines: [] }, { course: 'toki-pona', lines: [{ line: 'toki' }] }, { course: 'toki-pona', lines: [{ me: true, line: 'a'.repeat(301) }] }, 'a'.repeat(20_000)]
  for (const body of bodies) expect((await send('a', body)).status).toBe(400)
})

test('limits each person, not everyone', async () => {
  const send = await start(async () => good)
  const statuses: number[] = []
  for (let i = 0; i < 16; i++) statuses.push((await send('a')).status)
  expect(statuses).toContain(429)
  expect((await send('b')).status).toBe(200)
})

test('is busy when too many wait, and free again when they leave', async () => {
  const signals: AbortSignal[] = []
  const heard = Promise.withResolvers<void>()
  const left = Promise.withResolvers<void>()
  let gone = 0
  const send = await start((_, __, signal) => {
    if (signals.length === 6) return Promise.resolve(good)
    signals.push(signal)
    if (signals.length === 6) heard.resolve()
    return new Promise((_, fail) =>
      signal.addEventListener('abort', () => {
        fail(signal.reason)
        if (++gone === 6) left.resolve()
      }),
    )
  })
  const leave = new AbortController()
  const waiting = Array.from({ length: 6 }, (_, i) => send(String(i), undefined, leave.signal).catch(() => {}))
  await heard.promise
  expect((await send('late')).status).toBe(503)
  leave.abort()
  await Promise.all([...waiting, left.promise])
  expect((await send('later')).status).toBe(200)
})
