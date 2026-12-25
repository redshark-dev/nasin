import { afterEach, expect, test, vi } from 'vitest'
import { load } from './file'

afterEach(() => vi.unstubAllGlobals())

test('a file without a status counts as loaded, a missing one does not', async () => {
  vi.stubGlobal('fetch', async () => Response.error())
  expect((await load('/a.mp3')).status).toBe(0)
  vi.stubGlobal('fetch', async () => new Response('', { status: 404 }))
  await expect(load('/a.mp3')).rejects.toThrow('404')
})
