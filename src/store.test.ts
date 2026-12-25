import { afterEach, expect, test, vi } from 'vitest'

afterEach(() => vi.unstubAllGlobals())

test('a lesson finished in another tab survives a change in this one', async () => {
  const saved = new Map<string, string>()
  const page = new EventTarget()
  vi.stubGlobal('localStorage', { getItem: (key: string) => saved.get(key) ?? null, setItem: (key: string, value: string) => saved.set(key, value) })
  vi.stubGlobal('addEventListener', page.addEventListener.bind(page))
  const { update } = await import('./store')

  const elsewhere = JSON.stringify({ started: true, done: { 'toki-pona': ['1'] } })
  saved.set('nasin', elsewhere)
  page.dispatchEvent(Object.assign(new Event('storage'), { key: 'nasin', newValue: elsewhere }))
  page.dispatchEvent(Object.assign(new Event('storage'), { key: 'other', newValue: '{}' }))
  update({ appearance: 'dark' })

  expect(JSON.parse(saved.get('nasin')!)).toMatchObject({ started: true, done: { 'toki-pona': ['1'] }, appearance: 'dark' })
})

test('goes back to the last visit of a page, never forward', async () => {
  vi.stubGlobal('addEventListener', () => {})
  const { visitBefore } = await import('./store')
  const entries = ['', '#/', '#/all', '#/words', '#/words/moku', '#/all'].map((hash, at) => ({ at, url: `https://nasin.test/${hash}` }))
  expect(visitBefore(entries, 4, 'words')?.at).toBe(3)
  expect(visitBefore(entries, 4, 'all')?.at).toBe(2)
  expect(visitBefore(entries, 4, '')?.at).toBe(1)
  expect(visitBefore(entries, 2, 'all')).toBeUndefined()
  expect(visitBefore(entries, 5, 'settings')).toBeUndefined()
})
