import '@fontsource-variable/montserrat'
import '@fontsource-variable/noto-sans-kr'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { App } from './App'
import { resolvePrototypeLink } from './scripts/navigation'
import { siteBase } from './scripts/publicAsset'
import './styles/tokens.css'
import './styles/base.css'
import './styles/layout.css'
import './styles/home.css'
import './styles/work.css'
import './styles/project.css'
import './styles/notes.css'

resolvePrototypeLink()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={siteBase}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
