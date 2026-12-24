import '@fontsource-variable/atkinson-hyperlegible-next'
import { createRoot } from 'react-dom/client'
import { App } from './app'
import { keepFilms } from './film'
import './style.css'
import { keepUpToDate } from './update'

createRoot(document.getElementById('root')!).render(<App />)

keepUpToDate()
// What is missing after a lost connection comes with the next start.
keepFilms().catch(() => {})
