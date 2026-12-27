import { badges } from '../data/certifications.js';

const more = 'underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white';

const Certificates = () => (
  <section id="certificates" className="bg-ink text-white">
    <div className="wrap py-20 lg:py-32">
      <h2 className="display max-w-[14ch] text-[clamp(3rem,7vw,6.75rem)]">Certified. Press a badge to check.</h2>
      <ul className="mt-14 grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-4 sm:gap-10 lg:mt-20 lg:grid-cols-6">
        {badges.map((c) => (
          <li key={c.badge}>
            <a href={c.url} target="_blank" rel="noopener noreferrer" className="block transition-transform duration-200 ease-out hover:-translate-y-2 active:scale-[0.97]">
              <img src={`/badges/${c.badge}.webp`} width="400" height="400" loading="lazy" alt={`${c.title}, ${c.company}`} className="w-full" />
            </a>
          </li>
        ))}
        <li className="flex">
          <a href="https://www.credly.com/users/jiv-tuban/badges" target="_blank" rel="noopener noreferrer" className="flex aspect-square w-full items-center justify-center rounded-full bg-sun p-3 text-center text-base font-semibold leading-tight text-ink transition-transform duration-200 ease-out hover:-translate-y-2 active:scale-[0.97] sm:text-xl">See all on Credly</a>
        </li>
      </ul>
      <dl className="mt-16 grid gap-8 border-t border-white/25 pt-8 text-lg leading-snug sm:grid-cols-3 sm:gap-10 lg:mt-24">
        <div><dt className="text-2xl font-semibold">Anthropic Academy</dt><dd className="mt-2 text-white/80">Claude Code in Action, Building with the Claude API, Model Context Protocol, Agent Skills and Subagents</dd></div>
        <div><dt className="text-2xl font-semibold">Oracle</dt><dd className="mt-2 text-white/80">Cloud Infrastructure 2026 Certified Foundations Associate</dd></div>
        <div><dt className="text-2xl font-semibold">Google</dt><dd className="mt-2 text-white/80"><a href="https://skillshop.credential.net/c7d0d3fe-329e-467c-adab-a15ecf0c8bcb" target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-12 items-start ${more}`}>Ads Measurement Certification</a></dd></div>
      </dl>
    </div>
  </section>
);

export default Certificates;
