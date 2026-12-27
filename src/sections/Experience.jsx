import useSeen from '../hooks/useSeen.js';
import { experience } from '../data/profile.js';

// Every bar is drawn to scale, by month. The current job runs to today and off the edge of the page.
const month = (s) => { const d = s === 'Present' ? new Date() : new Date(`${s.slice(0, 3)} 1, ${s.slice(4)}`); return d.getFullYear() * 12 + d.getMonth(); };
const first = Math.min(...experience.map((e) => month(e.start)));
const span = month('Present') + 1 - first;

const Experience = () => {
  const [ref, seen] = useSeen(0.15);
  return (
    <section id="experience" className="relative overflow-hidden bg-years">
      <div ref={ref} className="wrap relative py-20 lg:py-32">
        <h2 className="display max-w-[9ch] text-[clamp(3.25rem,7.6vw,7rem)] lg:absolute">Where I’ve worked</h2>
        <ol className="mt-14 space-y-12 lg:mt-0 lg:space-y-10">
          {experience.map((e, i) => {
            const from = (month(e.start) - first) / span;
            const length = (month(e.end) + 1 - month(e.start)) / span;
            const now = e.end === 'Present';
            return (
              <li key={e.code} style={{ '--from': `${from * 100}%` }}>
                <div className="relative h-5 bg-ink/10 lg:h-7 lg:bg-transparent" aria-hidden="true">
                  <div
                    className={`absolute inset-y-0 origin-left transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${now ? 'bg-lot' : 'bg-ink'} ${seen ? '' : 'scale-x-0'}`}
                    style={{ left: `${from * 100}%`, width: now ? '100vw' : `${length * 100}%`, transitionDelay: `${(experience.length - 1 - i) * 180}ms` }}
                  />
                </div>
                <div className="mt-5 flex items-start gap-4 lg:ml-[var(--from)] lg:max-w-[27rem]">
                  <img src={e.logo} alt="" width="56" height="56" loading="lazy" className="h-14 w-14 shrink-0 rounded-xl bg-white object-contain" />
                  <div>
                    <h3 className="text-2xl font-semibold leading-tight tracking-tight">{e.company}</h3>
                    <p className="mt-1 text-lg font-medium leading-snug">{e.role}</p>
                    <p className="text-lg leading-snug text-ink/75">{e.start} to {e.end}</p>
                    <p className="mt-3 text-lg leading-snug">{e.highlight}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
