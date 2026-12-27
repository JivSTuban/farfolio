import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import Root, { loadFor } from './Root.jsx'

// A tab opened before a deploy can ask for a file that no longer exists: load the new version, once.
window.addEventListener('vite:preloadError', (e) => {
  const last = Number(sessionStorage.getItem('reloaded') || 0)
  if (!navigator.onLine || Date.now() - last < 60_000) return
  e.preventDefault()
  sessionStorage.setItem('reloaded', Date.now())
  window.location.reload()
})

const el = document.getElementById('root')
const path = window.location.pathname
const app = <StrictMode><Root path={path} /></StrictMode>
if (el.hasChildNodes()) {
  // If the code cannot be loaded, the built HTML simply stays: text, links and the form all work without it.
  loadFor(path).then(() => hydrateRoot(el, app), console.error)
} else createRoot(el).render(app) // `vite dev`, where the HTML is not built ahead
