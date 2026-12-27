/* eslint-disable react/prop-types */
import { lazy, Suspense } from 'react'
import ErrorBoundary from './components/ErrorBoundary.jsx'

const loadApp = () => import('./App.jsx')
const loadResume = () => import('./Resume.jsx')
const App = lazy(loadApp)
const Resume = lazy(loadResume)
const isResume = (path) => /^\/resume\/?$/.test(path)

// The code one page needs before React may take over its HTML.
// eslint-disable-next-line react-refresh/only-export-components
export const loadFor = (path) => (isResume(path) ? loadResume() : loadApp())

// Two pages, joined by plain links: the site and the resume.
export default function Root({ path }) {
  return (
    <ErrorBoundary>
      <Suspense fallback={null}>{isResume(path) ? <Resume /> : <App />}</Suspense>
    </ErrorBoundary>
  )
}
