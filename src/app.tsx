import { Component, useEffect, useLayoutEffect, useState, type ReactNode } from 'react'
import { onSilence } from './audio'
import { Chats, Chatting } from './chat-page'
import { Dictionary } from './dictionary'
import { course } from './course'
import { Home } from './home'
import { Introduction, Lesson } from './lesson'
import { About, Courses, Done, Overview, Settings, Welcome } from './pages'
import { Practice, PracticeRound } from './practice-page'
import { Reading } from './reading-page'
import { Review } from './review'
import { useRoute, useStore } from './store'
import { LanguageContext, useText } from './text'
import { Writing } from './writing-page'

function Broken() {
  const { ui } = useText()
  return (
    <main className="screen broken">
      <p>{ui('broken')}</p>
      <button className="go" onClick={() => location.reload()}>
        {ui('tryAgain')}
      </button>
    </main>
  )
}

class Guard extends Component<{ children: ReactNode }> {
  state = { failed: false }
  static getDerivedStateFromError = () => ({ failed: true })
  render = () => (this.state.failed ? <Broken /> : this.props.children)
}

function Silence() {
  const { ui } = useText()
  const [shown, show] = useState(0)
  useEffect(() => onSilence(() => show(Date.now())), [])
  useEffect(() => {
    if (!shown) return
    const timer = setTimeout(show, 4000, 0)
    return () => clearTimeout(timer)
  }, [shown])
  return (
    <div className="silence" role="alert">
      {shown ? <span>{ui('silence')}</span> : null}
    </div>
  )
}

/** Where the list of lessons was left. */
let overviewTop = 0

function Screen({ route }: { route: string }) {
  const [page, id = '', step = ''] = route.split('/')
  const { started } = useStore()
  // The browser keeps the scroll position of the page before.
  useLayoutEffect(() => {
    scrollTo(0, page === 'all' ? overviewTop : 0)
    return () => {
      if (page === 'all') overviewTop = scrollY
    }
  }, [])
  if (page === 'start') return <Introduction at={Number(id) || 0} />
  if (!started) return <Welcome />
  if (page === 'lesson') return <Lesson id={id} at={Number(step) || 0} />
  if (page === 'review') return <Review />
  if (page === 'practice') return <Practice />
  if (page === 'listen' || page === 'build' || page === 'change') return <PracticeRound exercise={page} />
  if (page === 'read') return <Reading />
  if (page === 'write') return <Writing />
  if (page === 'chat' && course.chat) return id ? <Chatting id={Number(id)} /> : <Chats />
  if (page === 'done') return <Done id={id} />
  if (page === 'all') return <Overview />
  if (page === 'words') return <Dictionary word={id} />
  if (page === 'settings') return <Settings />
  if (page === 'courses') return <Courses />
  if (page === 'about') return <About />
  return <Home />
}

export function App() {
  const { language, appearance } = useStore()
  const route = useRoute()
  useEffect(() => {
    document.documentElement.lang = language
  }, [language])
  useEffect(() => {
    document.documentElement.dataset.theme = appearance
    // The bar of the phone follows a chosen appearance, too. Without a choice each tag keeps its own color.
    for (const tag of document.querySelectorAll<HTMLMetaElement>('meta[name=theme-color]'))
      tag.content = (appearance === 'auto' ? tag.media.includes('dark') : appearance === 'dark') ? '#101011' : '#fcf9f2'
    // The phone apps are told directly, see native/android/MainActivity.java.
    const { Capacitor } = window as { Capacitor?: { getPlatform(): string; nativePromise(plugin: string, method: string, options: object): Promise<void> } }
    void Capacitor?.nativePromise(Capacitor.getPlatform() === 'android' ? 'Appearance' : 'SystemBars', 'setStyle', { style: { auto: 'DEFAULT', light: 'LIGHT', dark: 'DARK' }[appearance] })
  }, [appearance])
  return (
    <LanguageContext value={language}>
      {/* The dictionary keeps its search while words open and close. */}
      <Guard key={/^words\b/.test(route) ? 'words' : route}>
        <Screen route={route} />
      </Guard>
      <Silence />
    </LanguageContext>
  )
}
