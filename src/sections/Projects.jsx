import { lazy, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { myProjects } from '../constants/index.js';
import LazyScene from '../components/LazyScene.jsx';

const ProjectScene = lazy(() => import('../components/scenes/ProjectScene.jsx'));
const count = myProjects.length;

const Projects = () => {
  const [index, setIndex] = useState(0);
  const textRef = useRef();
  const project = myProjects[index];
  const step = (by) => setIndex((i) => (i + by + count) % count);

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(textRef.current.children, { opacity: 0 }, { opacity: 1, duration: 0.35, stagger: 0.05, ease: 'power2.out' });
  }, [index]);

  return (
    <section aria-label="Selected projects">
      {/* The arrows stay beside the heading, so they never move when the text below changes length. */}
      <div className="flex items-center justify-between gap-4">
        <h2 className="head-text">Selected Projects</h2>
        <div className="flex gap-2">
          <button type="button" className="arrow-btn" onClick={() => step(-1)} aria-label="Previous project"><ArrowLeft className="h-5 w-5 text-white" aria-hidden="true" /></button>
          <button type="button" className="arrow-btn" onClick={() => step(1)} aria-label="Next project"><ArrowRight className="h-5 w-5 text-white" aria-hidden="true" /></button>
        </div>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <LazyScene scene={ProjectScene} texture={project.texture} className="h-80 rounded-lg border border-black-300 bg-black-200 sm:h-96 lg:order-2 lg:h-[34rem]" />

        <div className="relative overflow-hidden rounded-lg border border-black-300 bg-black-200 p-5 sm:p-10 lg:h-[34rem]">
          <img src={project.spotlight} alt="" className="absolute right-0 top-0 h-96 w-full object-cover" />
          <div ref={textRef} className="relative flex h-full flex-col gap-5 text-white-600" aria-live="polite">
            <div className="flex h-16 w-16 items-center justify-center rounded-lg text-xl font-semibold text-white" style={project.logoStyle}>
              {project.logo ? <img className="h-10 w-10 object-contain" src={project.logo} alt="" /> : project.monogram}
            </div>
            <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
            <p>{project.desc}</p>
            <p>{project.subdesc}</p>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-3">
                {project.tags.map((tag) => (
                  <div key={tag.id} className="tech-logo"><img src={tag.path} alt={tag.name} title={tag.name} /></div>
                ))}
              </div>
              {/* private projects (GAssure) have no public link */}
              {project.href && (
                <a className="flex min-h-11 items-center gap-1.5 font-medium text-white hover:text-white-600" href={project.href} target="_blank" rel="noreferrer">
                  {project.cta || 'Visit site'} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
