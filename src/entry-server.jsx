import { StrictMode } from 'react'
import { renderToPipeableStream } from 'react-dom/server'
import { Writable } from 'node:stream'
import Root from './Root.jsx'

export { person, experience, education, award, skills } from './data/profile.js'

// The finished HTML of one page. Nothing is streamed: a huge chunk size keeps React from adding inline scripts.
export const render = (path) => new Promise((resolve, reject) => {
  let html = ''
  const out = new Writable({ write(chunk, _, done) { html += chunk; done() }, final(done) { resolve(html); done() } })
  const { pipe } = renderToPipeableStream(<StrictMode><Root path={path} /></StrictMode>, {
    progressiveChunkSize: Infinity,
    onAllReady: () => pipe(out),
    onError: reject,
  })
})
