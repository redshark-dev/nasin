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
