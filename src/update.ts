import { registerSW } from 'virtual:pwa-register'

/** Loading the app again would lose the round, or the message being written. */
export const inRound = (hash: string) => /^#\/(start|lesson|review|listen|build|change|read|write|chat)\b/.test(hash)

/** A new version takes over on the next change of page or when the app is hidden, but never during a round or a chat. */
export function keepUpToDate() {
  const update = registerSW({
    immediate: true,
    onNeedRefresh() {
      const apply = () => {
        if (!inRound(location.hash)) void update()
      }
      addEventListener('hashchange', apply)
      document.addEventListener('visibilitychange', apply)
    },
  })
}
