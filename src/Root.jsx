/* eslint-disable react/prop-types */
import { lazy, startTransition, Suspense, useCallback, useEffect, useState } from 'react'
import ErrorBoundary from './components/ErrorBoundary.jsx'

const loadApp = () => import('./App.jsx')
const loadCV = () => import('./components/CVModal.jsx')
const App = lazy(loadApp)
const CVModal = lazy(loadCV)
const isResume = (path) => /^\/resume\/?$/.test(path)

// The code one page needs before React may take over its HTML.
// eslint-disable-next-line react-refresh/only-export-components
export const loadFor = (path) => (isResume(path) ? loadCV() : loadApp())

// /resume is the link to the open CV. Opened directly, the site stays unloaded
// until the CV is closed, so the link is fast on a phone.
export default function Root({ path }) {
  const [showCV, setShowCV] = useState(isResume(path))
  const [siteLoaded, setSiteLoaded] = useState(!showCV)

  useEffect(() => {
    const sync = () => {
      const cv = isResume(window.location.pathname)
      startTransition(() => {
        setShowCV(cv)
        if (!cv) setSiteLoaded(true)
      })
    }
    window.addEventListener('popstate', sync)
    const early = () => loadCV().catch(() => {}) // so the CV opens at once
    if (document.readyState === 'complete') early()
    else window.addEventListener('load', early, { once: true })
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('load', early)
    }
  }, [])

  const openCV = useCallback(() => {
    window.history.pushState({ fromSite: true }, '', '/resume')
    startTransition(() => setShowCV(true)) // no blank step: the page stays until the CV is ready
  }, [])

  const closeCV = useCallback(() => {
    if (window.history.state?.fromSite) return window.history.back()
    window.history.replaceState(null, '', '/')
    startTransition(() => {
      setShowCV(false)
      setSiteLoaded(true)
    })
  }, [])

  return (
    <ErrorBoundary>
      <Suspense fallback={null}>
        {siteLoaded && <App onOpenCV={openCV} />}
        {showCV && <CVModal onClose={closeCV} />}
      </Suspense>
    </ErrorBoundary>
  )
}
