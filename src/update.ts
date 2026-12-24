import { registerSW } from 'virtual:pwa-register'

const inLesson = () => /^#\/(lesson|start|review)/.test(location.hash)

/** A new version takes over on the next change of page or when the app is hidden, but never during a lesson. */
export function keepUpToDate() {
  const update = registerSW({
    immediate: true,
    onNeedRefresh() {
      const apply = () => {
        if (!inLesson()) void update()
      }
      addEventListener('hashchange', apply)
      document.addEventListener('visibilitychange', apply)
    },
  })
}
