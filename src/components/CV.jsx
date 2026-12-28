/* eslint-disable react/prop-types */
import { Briefcase, Code2, GraduationCap, Mail, MapPin, Phone, Star, User, Linkedin, Github, Globe, Rocket, Trophy } from 'lucide-react'
import Experience from './Experience'
import Certifications from './Certifications'
import { person, experience, products, award, education, skills } from '../data/profile'

const heading = 'mb-3 md:mb-4 flex items-center gap-2 text-xl md:text-2xl font-bold text-zinc-800'
const icon = 'h-5 w-5 md:h-6 md:w-6'

const Bullets = ({ items }) => (
  <ul className="mt-2 space-y-2 text-sm lg:text-base text-gray-600 leading-relaxed">
    {items.map((b) => (
      <li key={b.slice(0, 24)} className="flex items-start">
        <span className="mt-2.5 mr-3 w-1.5 h-1.5 bg-black-500 rounded-full flex-shrink-0"></span>
        <span>{b}</span>
      </li>
    ))}
  </ul>
)

const SidebarLink = ({ href, icon: Icon, children }) => (
  <p className="flex min-h-9 items-center gap-2">
    <Icon className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
    <a href={href} target={/^(mailto|tel):/.test(href) ? undefined : '_blank'} rel="noopener noreferrer" className="break-all py-2 hover:text-white transition-colors">{children}</a>
  </p>
)

// Phone order is who, what he did, then skills; from md up the dark column holds who + skills.
export default function CV() {
  return (
    <div className="grid grid-cols-1 bg-gray-100 text-gray-800 md:grid-cols-[minmax(240px,27%)_minmax(0,1fr)] md:grid-rows-[auto_1fr] min-h-full">
      <header className="bg-zinc-900 px-5 pb-6 pt-5 text-white md:p-6 md:pb-0">
        <div className="flex items-center gap-4 md:block md:text-center">
          <img src="/assets/jiv.webp" alt="" width="144" height="144" className="h-20 w-20 flex-shrink-0 rounded-full object-cover md:mx-auto md:mb-4 md:h-32 md:w-32" />
          <div>
            <h1 className="text-2xl font-bold md:mb-2 md:text-3xl">{person.name}</h1>
            <p className="text-sm text-zinc-300">AI Engineer and Technical Lead</p>
          </div>
        </div>
        <div className="mt-5 text-sm text-zinc-300 md:mt-8">
          <h2 className="mb-2 hidden items-center gap-2 text-lg font-semibold text-white md:flex">
            <Briefcase className="h-5 w-5" aria-hidden="true" /> Contact
          </h2>
          <SidebarLink href={`mailto:${person.email}`} icon={Mail}>{person.email}</SidebarLink>
          <SidebarLink href="tel:+639292862564" icon={Phone}>+63 929 286 2564</SidebarLink>
          <SidebarLink href={person.linkedin} icon={Linkedin}>linkedin.com/in/jiv-tuban</SidebarLink>
          <SidebarLink href={person.github} icon={Github}>github.com/JivSTuban</SidebarLink>
          <SidebarLink href="https://farfolio.vercel.app" icon={Globe}>farfolio.vercel.app</SidebarLink>
          <p className="flex min-h-9 items-center gap-2"><MapPin className="h-4 w-4 flex-shrink-0" aria-hidden="true" /> {person.location}</p>
        </div>
      </header>

      <div className="space-y-8 px-5 py-7 md:col-start-2 md:row-span-2 md:row-start-1 md:p-8">
        <section>
          <h2 className={heading}><User className={icon} aria-hidden="true" /> About Me</h2>
          <p className="text-base text-gray-600 leading-relaxed">{person.summary}</p>
        </section>

        <section>
          <h2 className={heading}><Code2 className={icon} aria-hidden="true" /> Experience</h2>
          <div className="divide-y divide-gray-200">
            {experience.map((job) => (
              <Experience
                key={job.code}
                title={job.role}
                company={job.company}
                date={`${job.start} to ${job.end}`}
                location={`${job.place} · ${job.mode}`}
                description={job.bullets}
                logo={job.logo}
              />
            ))}
          </div>
        </section>

        <section>
          <h2 className={heading}><Rocket className={icon} aria-hidden="true" /> Products I Own</h2>
          <div className="space-y-5">
            {products.map((p) => (
              <article key={p.name}>
                <h3 className="text-base sm:text-lg font-semibold text-zinc-900">
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className="underline decoration-zinc-400 underline-offset-4 hover:decoration-zinc-900">{p.name}</a>
                </h3>
                <p className="mt-0.5 text-sm text-gray-500">{p.when}</p>
                <p className="mt-2 text-sm sm:text-base text-gray-600 leading-relaxed">{p.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2 className={heading}><Trophy className={icon} aria-hidden="true" /> Awards</h2>
          <h3 className="text-base sm:text-lg font-semibold text-zinc-900">{award.title}</h3>
          <p className="text-sm text-gray-500">{award.team} · {award.when}</p>
          <Bullets items={award.bullets} />
        </section>

        <section>
          <h2 className={heading}><GraduationCap className={icon} aria-hidden="true" /> Education</h2>
          <h3 className="text-base sm:text-lg font-semibold text-zinc-900">{education.degree}</h3>
          <p className="mt-1 text-sm sm:text-base text-gray-600">{education.school}</p>
          <p className="text-sm text-gray-500">Graduated {education.graduated} · {education.place}</p>
        </section>

        <Certifications />
      </div>

      <div className="bg-zinc-900 px-5 py-7 text-sm text-zinc-300 md:col-start-1 md:row-start-2 md:p-6 md:pt-8">
        <h2 className="mb-3 flex items-center gap-2 text-xl font-semibold text-white md:text-lg">
          <Star className="h-5 w-5" aria-hidden="true" /> Skills
        </h2>
        <div className="space-y-4">
          {skills.map((s) => (
            <div key={s.group}>
              <h3 className="mb-1 font-medium text-white">{s.group}</h3>
              <p className="leading-relaxed">{s.items.join(', ')}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
