import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { App } from './App'
import { BASE_PATH } from './content/site'
import { pageFor } from './routes'
import './styles/index.css'

declare global {
  interface Window {
    __started?: boolean
  }
}

const root = document.getElementById('root')

async function start() {
  if (!root) return
  await pageFor(location.pathname.slice(BASE_PATH.length) || '/').preload()
  const app = (
    <StrictMode>
      <BrowserRouter
        basename={`${BASE_PATH}/`}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <App />
      </BrowserRouter>
    </StrictMode>
  )
  if (root.firstElementChild) hydrateRoot(root, app)
  else createRoot(root).render(app)
  window.__started = true
}

void start()
