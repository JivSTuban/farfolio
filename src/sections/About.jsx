/* eslint-disable react/prop-types */
const icon = (file) => `/assets/stack/${file}.svg`;
// The tools used day to day (resume, Technical Skills).
const stack = [
  ['TypeScript', icon('typescript')], ['React', icon('react')], ['Next.js', icon('nextjs')], ['Node.js', icon('nodejs')],
  ['NestJS', icon('nestjs')], ['Python', icon('python')], ['PostgreSQL', icon('postgresql')], ['Supabase', icon('supabase')],
  ['n8n', '/assets/n8n-color.svg'], ['Playwright', icon('playwright')], ['Flutter', icon('flutter')], ['Docker', icon('docker')],
  ['Google Cloud', icon('googlecloud')], ['AWS', icon('aws')], ['Tailwind CSS', icon('tailwindcss')], ['Git', icon('git')],
];

const About = ({ onOpenCV }) => (
  <section id="about" className="bg-paper">
    <div className="wrap py-20 lg:py-32">
      <div className="grid gap-10 lg:grid-cols-[auto_1fr] lg:gap-20">
        <img src="/assets/jiv.webp" alt="Jiv Tuban" width="320" height="320" loading="lazy" className="h-40 w-40 rounded-2xl sm:h-56 sm:w-56" />
        <div>
          <h2 className="display text-[clamp(2.5rem,5.6vw,5.25rem)]">I’m Jiv, an AI engineer in Cebu, Philippines.</h2>
          <p className="mt-6 max-w-[40rem] text-xl leading-snug sm:text-2xl">I build the systems companies use to win customers, count their ad money correctly and cut manual work. I ship to production and run it after launch.</p>
          <p className="mt-4 max-w-[40rem] text-lg leading-snug text-ink/75">
            I’ve worked with teams in New York, Houston, Los Angeles and Lafayette. I finished BS Information Technology at CIT University in 2026.
          </p>
          <button type="button" onClick={onOpenCV} className="btn mt-8 bg-ink text-white">Read my CV</button>
        </div>
      </div>
      <ul className="mt-16 grid grid-cols-2 gap-x-6 border-t border-ink/20 pt-6 sm:grid-cols-4 lg:mt-24">
        {stack.map(([name, src]) => (
          <li key={name} className="flex min-h-14 items-center gap-3 text-lg font-medium">
            <img src={src} alt="" width="28" height="28" loading="lazy" className="h-7 w-7 object-contain" />{name}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default About;
