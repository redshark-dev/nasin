import '@fontsource-variable/atkinson-hyperlegible-next'
import { createRoot } from 'react-dom/client'
import { App } from './app'
import './style.css'
import { keepUpToDate } from './update'

createRoot(document.getElementById('root')!).render(<App />)

keepUpToDate()
