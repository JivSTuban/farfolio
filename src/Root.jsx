/* eslint-disable react/prop-types */
import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import CVModal from './components/CVModal.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'

const loadApp = () => import('./App.jsx')
const App = lazy(loadApp)
const isResume = (path) => /^\/resume\/?$/.test(path)

// The code one address needs before React may take over its HTML.
// eslint-disable-next-line react-refresh/only-export-components
export const loadFor = (path) => (isResume(path) ? Promise.resolve() : loadApp())

// /resume is the link to the open CV. Opened directly, the 3D site stays unloaded
// until the CV is closed, so the link is fast on a phone.
export default function Root({ path }) {
  const [showCV, setShowCV] = useState(() => isResume(path))
  const [siteLoaded, setSiteLoaded] = useState(!showCV)
  const isLink = !siteLoaded // /resume was opened directly, there is no page under the CV

  useEffect(() => {
    const sync = () => {
      const open = isResume(window.location.pathname)
      setShowCV(open)
      if (!open) setSiteLoaded(true)
    }
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  const openCV = useCallback((e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return // a new tab or window was asked for
    e.preventDefault()
    window.history.pushState({ fromSite: true }, '', '/resume')
    setShowCV(true)
  }, [])

  const closeCV = useCallback(() => {
    if (window.history.state?.fromSite) return window.history.back()
    window.history.replaceState(null, '', '/')
    setShowCV(false)
    setSiteLoaded(true)
  }, [])

  return (
    <ErrorBoundary>
      {siteLoaded && <Suspense fallback={null}><App onOpenCV={openCV} /></Suspense>}
      {showCV && <CVModal onClose={closeCV} isLink={isLink} />}
    </ErrorBoundary>
  )
}
