/* eslint-disable react/prop-types */
import { person, contact, proof, experience, resumeOrder, products, education, certificates, skills } from './data/profile.js';

// The resume page, and the one source of the PDF: `npm run resume:pdf` prints this page on one Letter sheet.
// `print:` classes are the PDF. In print 1rem is 10pt (index.css).
const jobs = resumeOrder.map((code) => experience.find((e) => e.code === code));

const page = 'mx-auto w-full max-w-[68rem] px-5 sm:px-10 print:max-w-none print:px-[0.6in]';

// **bold** in the copy marks the number to see first.
const Text = ({ children }) => children.split('**').map((t, i) => (i % 2 ? <b key={i} className="font-semibold text-black">{t}</b> : t));

const Section = ({ title, children }) => (
  <section className="mt-12 sm:mt-16 print:mt-[1.15rem]">
    <h2 className="border-b border-ink/20 pb-2 text-xl font-semibold text-resume sm:text-2xl print:pb-0.5 print:text-[1.1rem] print:leading-snug">{title}</h2>
    {children}
  </section>
);

const Entry = ({ title, where, href, when, bullets }) => (
  <article className="mt-7 print:mt-2">
    <div className="sm:flex sm:items-baseline sm:justify-between sm:gap-6">
      <h3 className="text-xl font-semibold leading-snug text-black print:text-[1.05rem]">
        {title} <span className="block font-normal text-ink sm:inline"><span className="hidden sm:inline">· </span>{href ? <a href={href} className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink touch:-my-3 touch:inline-block touch:py-3 print:no-underline">{where}</a> : where}</span>
      </h3>
      <p className="mt-1 text-base text-ink/70 sm:mt-0 sm:shrink-0 print:text-[0.88rem]">{when}</p>
    </div>
    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-lg leading-snug marker:text-resume print:mt-0.5 print:space-y-0 print:text-base print:leading-[1.42]">
      {bullets.map((b) => <li key={b}><Text>{b}</Text></li>)}
    </ul>
  </article>
);

export default function Resume() {
  return (
    <main className="resume min-h-dvh bg-white pb-20 text-ink print:min-h-0 print:pb-0 print:pt-[0.5in]">
      <nav aria-label="Resume" className={`${page} flex items-center justify-between py-3 sm:py-6 print:hidden`}>
        <a href="/" className="flex min-h-12 items-center font-medium underline decoration-ink/30 underline-offset-4 hover:decoration-ink">See my work</a>
        <a href="/resume/Jiv_Tuban_Resume.pdf" download className="btn min-h-12 bg-ink text-white">Download PDF</a>
      </nav>

      <div className={page}>
        <header className="mt-4 border-b-[3px] border-ink pb-3 sm:flex sm:items-end sm:justify-between sm:gap-8 sm:mt-0 sm:pb-6 print:pb-3">
          <div>
            <h1 className="display text-[clamp(3rem,7vw,5.5rem)] print:text-[31pt]">{person.name}</h1>
            <p className="mt-2 text-lg font-semibold leading-snug text-resume sm:mt-3 sm:text-2xl print:mt-1.5 print:text-[1.2rem]">{person.headline}</p>
          </div>
          <address className="mt-2 flex shrink-0 flex-wrap gap-x-5 text-base not-italic text-ink/80 sm:mt-0 sm:block sm:text-right print:text-[0.88rem] print:leading-[1.55]">
            <span className="hidden sm:block">{person.location} · Remote</span>
            {contact.map(({ label, text, href, wideOnly }) => (
              <a key={label} href={href} className={`${wideOnly ? 'hidden' : 'flex'} -mx-1.5 min-h-12 items-center px-1.5 sm:mx-0 sm:px-0 underline decoration-ink/30 underline-offset-4 hover:decoration-ink sm:block sm:min-h-0 sm:py-0.5 touch:sm:flex touch:sm:min-h-12 touch:sm:justify-end print:py-0 print:no-underline`}>
                <span className="sm:hidden">{label}</span><span className="hidden sm:inline">{text}</span>
              </a>
            ))}
          </address>
        </header>

        <dl className="mt-5 grid grid-cols-2 gap-x-5 gap-y-5 sm:mt-8 md:grid-cols-4 md:gap-x-0 print:mt-3.5">
          {proof.map(({ value, text }) => (
            <div key={value} className="flex flex-col-reverse justify-end md:border-l md:border-ink/20 md:px-5 md:first:border-0 md:first:pl-0 md:last:pr-0 print:px-3.5">
              <dt className="mt-1.5 text-balance text-base leading-tight text-ink/80 lg:text-lg lg:leading-snug print:mt-1 print:text-[0.86rem] print:leading-[1.3]">{text}</dt>
              <dd className="whitespace-nowrap text-[clamp(1.6rem,8.4vw,2.5rem)] font-semibold leading-none tracking-[-0.035em] text-resume md:text-[2.1rem] lg:text-[3.25rem] print:text-[20pt] print:tracking-normal">{value}</dd>
            </div>
          ))}
        </dl>

        <Section title="Experience">
          {jobs.map((j) => <Entry key={j.code} title={j.title ?? j.role} where={j.company} when={`${j.start} – ${j.end} · ${j.city}`} bullets={j.bullets} />)}
        </Section>

        <Section title="Products">
          {products.map((p) => <Entry key={p.name} title={p.name} where={p.site} href={p.href} when={p.when} bullets={[p.text]} />)}
        </Section>

        <Section title="Skills">
          <dl className="mt-4 grid gap-y-3 text-lg leading-snug sm:grid-cols-[9rem_1fr] print:mt-2 print:grid-cols-[1.15in_1fr] print:gap-y-0.5 print:text-base print:leading-[1.42]">
            {skills.map((s) => (
              <div key={s.group} className="sm:contents">
                <dt className="font-semibold text-black">{s.group}</dt>
                <dd>{s.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Education and certifications">
          <p className="mt-4 text-lg leading-snug print:mt-2 print:text-base print:leading-[1.42]"><Text>{`**${education.degree}**, ${education.school}, ${education.graduated.replace(' ', '\u00a0')}`}</Text></p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-lg leading-snug touch:mt-1 touch:space-y-0 touch:leading-[3rem] marker:text-resume print:mt-0.5 print:grid print:grid-cols-2 print:space-y-0 print:text-base print:leading-[1.42]">
            {certificates.map(({ title, href }) => (
              <li key={title}>{href ? <a href={href} className="inline-block underline decoration-ink/30 underline-offset-4 hover:decoration-ink print:no-underline">{title}</a> : title}</li>
            ))}
          </ul>
        </Section>
      </div>
    </main>
  );
}
