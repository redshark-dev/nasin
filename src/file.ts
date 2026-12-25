/** The iPhone app answers for sounds and videos without a status, which reads as 0. A file that is missing there rejects instead. */
export async function load(path: string) {
  const response = await fetch(path, { signal: AbortSignal.timeout(8000) })
  if (!response.ok && response.status !== 0) throw new Error(`${response.status} for ${path}`)
  return response
}
