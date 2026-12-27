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

const About = () => {
  const gridRef = useRef();

  useEffect(() => {
    // Inside matchMedia, so with reduced motion the cards are never hidden.
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      [...gridRef.current.children].forEach((card) => {
        gsap.from(card, { opacity: 0, y: 24, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 95%', once: true } });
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

      <div className="grid-container">
        <h2 className="grid-headtext mb-0">Results so far</h2>
        <dl className="space-y-4">
          {results.map((r) => (
            <div key={r.value} className="flex items-baseline gap-4">
              <dt className="w-24 flex-shrink-0 text-2xl font-semibold text-white">{r.value}</dt>
              <dd className="grid-subtext">{r.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="grid-container">
        <h2 className="grid-headtext mb-0">Education</h2>
        <div className="flex items-center gap-5">
          <img src="/assets/CIT.webp" alt="" width="96" height="94" loading="lazy" className="w-24 flex-shrink-0" />
          <p className="grid-subtext">
            {education.degree}, graduated {education.graduated} from <strong>{education.school}</strong>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
