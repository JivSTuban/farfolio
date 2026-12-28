/* eslint-disable react/prop-types */
import { lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LazyScene from '../components/LazyScene.jsx';
import { person, education, results } from '../data/profile.js';

gsap.registerPlugin(ScrollTrigger);

const GlobeScene = lazy(() => import('../components/scenes/GlobeScene.jsx'));
const MidoriyaScene = lazy(() => import('../components/scenes/MidoriyaScene.jsx'));

const icon = (file) => `/assets/stack/${file}.svg`;
// The tools used day to day (resume, Technical Skills).
const stackIcons = [
  { name: 'TypeScript', src: icon('typescript') },
  { name: 'React', src: icon('react') },
  { name: 'Next.js', src: icon('nextjs') },
  { name: 'Node.js', src: icon('nodejs') },
  { name: 'NestJS', src: icon('nestjs') },
  { name: 'Python', src: icon('python') },
  { name: 'PostgreSQL', src: icon('postgresql') },
  { name: 'Supabase', src: icon('supabase') },
  { name: 'n8n', src: '/assets/n8n-color.svg' },
  { name: 'Playwright', src: icon('playwright') },
  { name: 'Flutter', src: icon('flutter') },
  { name: 'Docker', src: icon('docker') },
  { name: 'Google Cloud', src: icon('googlecloud') },
  { name: 'AWS', src: icon('aws') },
  { name: 'Tailwind CSS', src: icon('tailwindcss') },
  { name: 'Git', src: icon('git') },
];

// The object that shows a result, larger than its card needs, so the card reads as a picture first. It drifts as the page scrolls.
const Art = ({ name, width, height, className }) => (
  <img data-drift src={`/assets/results/${name}.webp`} alt="" width={width} height={height} loading="lazy" className={`pointer-events-none select-none ${className}`} />
);

const Figure = ({ value, className = '' }) => <span className={`block whitespace-nowrap font-manga leading-none text-white ${className}`}>{value}</span>;

const [spend, calls, bill] = results;

const About = () => {
  const gridRef = useRef();

  useEffect(() => {
    // Inside matchMedia, so with reduced motion the cards are never hidden.
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      [...gridRef.current.children].forEach((card) => {
        gsap.from(card, { opacity: 0, y: 24, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 95%', once: true } });
      });
      gridRef.current.querySelectorAll('[data-drift]').forEach((el) => {
        const turn = Number(el.dataset.drift) || 5;
        gsap.fromTo(el, { rotate: -turn, y: 14 }, { rotate: turn, y: -14, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={gridRef} className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      <div className="grid-container">
        <LazyScene scene={MidoriyaScene} className="h-60" />
        <div>
          <h2 className="grid-headtext">What I do</h2>
          <p className="grid-subtext">{person.summary}</p>
        </div>
      </div>

      <div className="grid-container">
        <ul className="grid h-60 grid-cols-4 place-items-center">
          {stackIcons.map((t) => (
            <li key={t.name}>
              <img alt={t.name} title={t.name} width="40" height="40" loading="lazy" className="h-10 w-10" src={t.src} />
            </li>
          ))}
        </ul>
        <div>
          <h2 className="grid-headtext">Tech Stack</h2>
          <p className="grid-subtext">
            TypeScript and Python services on Supabase and Postgres, n8n and Playwright for automation, Google Cloud and AWS for hosting.
          </p>
        </div>
      </div>

      <div className="grid-container justify-between md:order-last md:col-span-2 xl:order-none xl:col-span-1 xl:row-span-2">
        <LazyScene scene={GlobeScene} className="globe-container xl:my-auto" />
        <div>
          <h2 className="grid-headtext">I work across time zones</h2>
          <p className="grid-subtext">Based in <strong>Cebu, Philippines</strong>. Clients so far in New York, Houston, Los Angeles and Lafayette.</p>
          <a href="#contact" className="btn mt-6 w-full">Contact Me</a>
        </div>
      </div>

      <div className="grid-container relative min-h-[28rem] justify-between overflow-hidden md:col-span-2 lg:min-h-[22rem]">
        <h2 className="grid-headtext mb-0">Results so far</h2>
        <p className="grid-subtext">
          <Figure value={spend.value} className="mb-3 text-[5.5rem] sm:text-[7rem]" />
          {spend.label}
        </p>
        <Art name="megaphone" width="1200" height="784" className="absolute -right-12 top-16 w-[23rem] max-w-none lg:-right-16 lg:top-4 lg:w-[30.5rem]" />
      </div>

      <div className="grid-container justify-between overflow-hidden">
        <Art name="telephone" width="746" height="800" className="mx-auto h-64 w-auto" />
        <p className="grid-subtext">
          <Figure value={calls.value} className="mb-2 text-7xl" />
          <span className="block xl:min-h-12">{calls.label}</span>
        </p>
      </div>

      <div className="grid-container justify-between overflow-hidden">
        <Art name="scissors" width="767" height="800" className="mx-auto h-64 w-auto" />
        <p className="grid-subtext">
          <Figure value={bill.value} className="mb-2 text-7xl" />
          <span className="block xl:min-h-12">{bill.label}</span>
        </p>
      </div>

      <div className="grid-container justify-between overflow-hidden md:col-span-2 xl:col-span-1">
        <h2 className="sr-only">Education</h2>
        {/* The seal is a gear, so it turns like one. */}
        <img data-drift="14" src="/assets/CIT.webp" alt="" width="260" height="253" loading="lazy" className="mx-auto my-6 h-52 w-auto" />
        <p className="grid-subtext">
          <Figure value={education.graduated.split(' ')[1]} className="mb-2 text-7xl" />
          {education.degree}, <strong>{education.school}</strong>
        </p>
      </div>
    </div>
  );
};

export default About;
