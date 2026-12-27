/* eslint-disable react/prop-types */
import { lazy } from 'react'
import LazyScene from '../components/LazyScene.jsx'

const HeroScene = lazy(() => import('../components/scenes/HeroScene.jsx'))

const Hero = ({ onOpenCV }) => (
  <div className="c-space flex min-h-svh flex-col pb-6 pt-28 sm:pb-10 md:pt-32">
    <div className="text-center">
      <h1 className="text-4xl font-semibold text-white md:text-5xl">
        Hi, I am Jiv <span className="waving-hand" aria-hidden="true">👋</span>
      </h1>
      <p className="mx-auto mt-3 max-w-[22rem] text-lg text-white-600 md:max-w-none md:text-2xl">
        I build AI agents and automation that companies run in production.
      </p>
    </div>
    <LazyScene scene={HeroScene} className="-mx-5 min-h-[300px] flex-1 basis-0 sm:-mx-10" />
    <div className="mx-auto flex w-full gap-3 sm:w-auto">
      <a href="#contact" className="btn m-0 flex-1 bg-white font-medium text-black sm:min-w-48">Start a project</a>
      <button type="button" onClick={onOpenCV} className="btn m-0 flex-1 sm:min-w-48">View My CV</button>
    </div>
  </div>
)

export default Hero
