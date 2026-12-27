import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import CVModal from './components/CVModal.jsx'

const App = lazy(() => import('./App.jsx'))
const isResume = () => /^\/resume\/?$/.test(window.location.pathname)

// /resume is the link to the open CV. Opened directly, the 3D site stays unloaded
// until the CV is closed, so the link is fast on a phone.
export default function Root() {
  const [showCV, setShowCV] = useState(isResume)
  const [siteLoaded, setSiteLoaded] = useState(!showCV)

  useEffect(() => {
    const sync = () => {
      setShowCV(isResume())
      if (!isResume()) setSiteLoaded(true)
    }
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  const openCV = useCallback(() => {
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
    <>
      {siteLoaded && <Suspense fallback={null}><App onOpenCV={openCV} /></Suspense>}
      {showCV && <CVModal onClose={closeCV} />}
    </>
  )
}
