/* eslint-disable react/prop-types */
// The CV on a phone. Jiv's approved design of 2026-12-28 (resume-jarocki.fig), styled after cv.jarocki.me by
// Bartosz Jarocki (MIT, github.com/BartoszJarocki/cv). The sizes are the design's own; from 768px up CV.jsx is shown.
import { person } from '../../data/profile';
import { phone, certifications } from '../../data/cv';

const out = { target: '_blank', rel: 'noopener noreferrer' };

// The buttons are 36px as drawn; the finger gets 48 by 44.
const IconLink = ({ label, children, ...rest }) => (
  <a aria-label={label} className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 after:absolute after:-inset-x-[5px] after:-inset-y-[7px] active:bg-zinc-100" {...rest}>
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">{children}</svg>
  </a>
);

// The arrow of IBM Plex Mono Bold, which its small Latin file leaves out.
const Arrow = () => (
  <svg viewBox="0 0 600 1300" className="ml-[1ch] inline-block h-[1.3em] w-[0.6em] align-[-0.275em]" fill="currentColor" aria-hidden="true">
    <path transform="matrix(1 0 0 -1 0 1025)" d="M558 284H445V369L449 427L446 429L392 370L103 81L17 167L306 456L365 510L363 513L305 509H220V622H558Z" />
  </svg>
);

const Chips = ({ items }) => (
  <ul className="flex flex-wrap gap-1.5">
    {items.map((x) => <li key={x} className="rounded-md bg-zinc-100 px-2 py-0.5 text-[10px] font-medium leading-[1.55] text-zinc-800">{x}</li>)}
  </ul>
);

const heading = 'text-[13px] font-bold text-zinc-950';

const Job = ({ company, url, logo, dates, role, bullets, stack }) => (
  <article className="flex flex-col gap-[7px]">
    <div className="relative flex items-center gap-3">
      <img src={logo} alt="" width="36" height="36" className="h-9 w-9 flex-shrink-0 rounded-lg object-cover" />
      <div className="min-w-0 flex-1">
        <div className="flex justify-between gap-2.5">
          <h3 className={heading}><a href={url} {...out} className="after:absolute after:-inset-y-1.5 after:inset-x-0">{company}<Arrow /></a></h3>
          <p className="flex-shrink-0 text-[10px] text-zinc-500">{dates}</p>
        </div>
        <p className="text-[11px] font-medium text-zinc-500">{role}</p>
      </div>
    </div>
    <ul className="flex flex-col gap-[7px]">
      {bullets.map((b) => (
        <li key={b} className="flex gap-2 text-[11px]">
          <span className="flex h-[15.5px] w-1.5 flex-shrink-0 items-center" aria-hidden="true"><span className="mx-auto h-[3px] w-[3px] -translate-y-px bg-zinc-500" /></span>
          {b}
        </li>
      ))}
    </ul>
    <Chips items={stack} />
  </article>
);

const Fact = ({ name, title, note }) => (
  <section className="flex flex-col gap-0.5">
    <h2 className={heading}>{name}</h2>
    <p className="text-xs font-bold leading-[1.55] text-zinc-950">{title}</p>
    <p className="text-[11px] text-zinc-500">{note}</p>
  </section>
);

export default function PhoneCV({ onHome }) {
  return (
    <div className="flex flex-col gap-7 bg-white px-4 py-6 font-['IBM_Plex_Mono',ui-monospace,monospace] leading-[1.55] text-zinc-700">
      <header className="flex gap-4">
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <h1 className="text-[26px] font-bold leading-[41px] text-zinc-950">{person.name}</h1>
          <p className="text-xs leading-[1.55] text-zinc-500">{phone.tagline}</p>
          <p className="text-[10px] text-zinc-500">{person.location} · Remote</p>
        </div>
        <img src="/assets/jiv.webp" alt="Jiv Tuban" width="108" height="108" className="h-[108px] w-[108px] flex-shrink-0 rounded-xl object-cover" />
      </header>

      <nav aria-label="Contact" className="flex gap-2">
        <IconLink label="Email" href={`mailto:${person.email}`}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></IconLink>
        <IconLink label="Call" href="tel:+639292862564"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" /></IconLink>
        <IconLink label="Portfolio" href="/" onClick={onHome}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></IconLink>
        <IconLink label="LinkedIn" href={person.linkedin} {...out}><path d="M16 8a6 6 0 016 6v6h-4v-6a2 2 0 00-4 0v6h-4v-6a6 6 0 016-6zM2 9h4v11H2zM4 3a2 2 0 110 4 2 2 0 010-4z" /></IconLink>
        <IconLink label="GitHub" href={person.github} {...out}><path d="M16 18l6-6-6-6M8 6l-6 6 6 6" /></IconLink>
        <IconLink label="Download PDF" href="/resume/Jiv_Tuban_Resume.pdf" download><path d="M12 4v12m0 0l-5-5m5 5l5-5M4 20h16" /></IconLink>
      </nav>

      <section className="flex flex-col gap-3">
        <h2 className={heading}>about</h2>
        <p className="text-[11px]">{phone.about}</p>
      </section>

      <section className="flex flex-col gap-5">
        <h2 className={heading}>work experience</h2>
        {phone.jobs.map((job) => <Job key={job.company} {...job} />)}
      </section>

      <Fact name="awards" {...phone.award} />
      <Fact name="education" {...phone.education} />

      <section className="flex flex-col gap-3">
        <h2 className={heading}>skills</h2>
        <Chips items={phone.skills} />
      </section>

      <details className="group -my-3">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden">
          <h2 className={heading}>certifications</h2>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
        </summary>
        <ul className="pb-3 text-[11px]">
          {certifications.map((c) => (
            <li key={c.title} className="py-1.5">
              {c.url ? <a href={c.url} {...out} className="-my-1.5 block py-1.5 text-zinc-950 underline decoration-zinc-300 underline-offset-2">{c.title}</a> : <p className="text-zinc-950">{c.title}</p>}
              <p className="text-zinc-500">{c.company}</p>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
