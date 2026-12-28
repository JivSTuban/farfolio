/* eslint-disable react/prop-types */
import { Briefcase, Code2, Download, GraduationCap, Mail, MapPin, Phone, Star, User, Bike, Linkedin, Github, Globe, Trophy } from 'lucide-react'
import Experience from './Experience'
import Bullets from './Bullets'
import Certifications from './Certifications'
import { person } from '../../data/profile'
import { roles, about, experience, award, education, skills } from '../../data/cv'

const icon = 'h-6 w-6 flex-shrink-0 lg:h-7 lg:w-7'
const sideHeading = 'mb-3 flex items-center gap-2 text-lg font-semibold'
const sideIcon = 'h-5 w-5 flex-shrink-0'

const StackTags = ({ items }) => (
  <div className="mt-4 flex flex-wrap gap-2">
    {items.map((s) => (
      <span key={s} className="rounded-full bg-zinc-200 px-3 py-1 text-xs font-medium text-zinc-800">{s}</span>
    ))}
  </div>
)

const row = 'flex min-h-11 items-center gap-2 md:min-h-8 md:gap-3'
const Short = ({ of, children }) => <><span className="md:hidden">{children}</span><span className="hidden md:inline">{of}</span></>
const SidebarLink = ({ href, icon: Icon, children, ...rest }) => (
  <a href={href} target={/^(mailto:|tel:|\/)/.test(href) ? undefined : '_blank'} rel="noopener noreferrer" className={`${row} break-all transition-colors hover:text-white`} {...rest}>
    <Icon className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
    {children}
  </a>
)

export default function CV() {
  return (
    // Sidebar + main from md up. The 240px floor keeps the LinkedIn URL on one line at ~1000px.
    // On a phone the sidebar splits: who and contact first, then the main column, then hobbies and skills.
    <div data-cv className="grid min-h-full grid-cols-1 grid-rows-[auto_1fr_auto] md:grid-rows-1 text-gray-800 md:grid-cols-[minmax(240px,25%)_minmax(0,1fr)]">
      {/* Sidebar */}
      <div className="contents text-white md:block md:bg-zinc-900 md:p-6">
        <div className="bg-zinc-900 px-5 pb-4 pt-6 md:p-0">
          <div className="mb-3 flex items-center gap-4 md:mb-8 md:block md:text-center">
            <img
              src="/assets/jiv.webp"
              alt="Jiv Tuban"
              width="144"
              height="144"
              className="h-20 w-20 flex-shrink-0 rounded-full border-4 border-zinc-700 object-cover md:mx-auto md:mb-4 md:h-32 md:w-32 lg:h-36 lg:w-36"
            />
            <div className="min-w-0">
              <h1 className="mb-1 pr-8 text-2xl font-bold tracking-wider md:mb-2 md:pr-0 md:text-3xl">JIV TUBAN</h1>
              <p className="text-balance text-sm leading-relaxed text-zinc-400">{roles.map((r, i) => <span key={r}><span className="whitespace-nowrap">{r}{i < roles.length - 1 && ' |'}</span> </span>)}</p>
            </div>
          </div>

          <div>
            <h2 className={`${sideHeading} sr-only md:not-sr-only md:mb-3 md:flex`}><Briefcase className={sideIcon} aria-hidden="true" /> Contact</h2>
            <div className="grid justify-between min-[370px]:grid-cols-[auto_auto] text-sm text-zinc-300 md:block md:text-zinc-400">
              <SidebarLink href="tel:+639292862564" icon={Phone}>+63 929 286 2564</SidebarLink>
              <SidebarLink href={`mailto:${person.email}`} icon={Mail}>{person.email}</SidebarLink>
              <p className={row}><MapPin className="h-4 w-4 flex-shrink-0" aria-hidden="true" /> {person.location}</p>
              <SidebarLink href={person.linkedin} icon={Linkedin}><Short of="linkedin.com/in/jiv-tuban">LinkedIn</Short></SidebarLink>
              <SidebarLink href={person.github} icon={Github}><Short of="github.com/JivSTuban">GitHub</Short></SidebarLink>
              <SidebarLink href="https://farfolio.vercel.app" icon={Globe}>farfolio.vercel.app</SidebarLink>
              <SidebarLink href="/resume/Jiv_Tuban_Resume.pdf" icon={Download} download data-print="off">Download PDF</SidebarLink>
            </div>
          </div>
        </div>

        <div className="order-last space-y-7 bg-zinc-900 px-5 py-8 md:mt-7 md:p-0">
          <div>
            <h2 className={sideHeading}><Bike className={sideIcon} aria-hidden="true" /> Hobbies</h2>
            <ul className="grid list-inside list-disc grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-zinc-400 md:grid-cols-1">
              {['Cycling', 'Coding', 'Scripting', 'Sprinting', 'Walking', 'Automation', 'Weight Lifting'].map((h) => <li key={h}>{h}</li>)}
            </ul>
          </div>

          <div>
            <h2 className={sideHeading}><Star className={sideIcon} aria-hidden="true" /> Skills</h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-400">
              {skills.map((s) => (
                <div key={s.group}>
                  <h3 className="mb-1 font-medium text-white">{s.group}</h3>
                  <p>{s.items.join(', ')}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="space-y-10 bg-gray-100 px-5 py-8 md:p-8">
        <section>
          <h2 className="cv-heading"><User className={icon} aria-hidden="true" /> About Me</h2>
          <p className="text-pretty text-[15px] leading-relaxed text-gray-600 sm:text-base">{about}</p>
        </section>

        <section>
          <h2 className="cv-heading"><Code2 className={icon} aria-hidden="true" /> Experience</h2>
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
          <h2 className="cv-heading"><Trophy className={icon} aria-hidden="true" /> Awards & Competitions</h2>
          <h3 className="cv-title">{award.title} | {award.team}</h3>
          <p className="mt-1 text-sm text-gray-500">{award.when}</p>
          <Bullets items={award.bullets} />
          <StackTags items={award.stack} />
        </section>

        <section>
          <h2 className="cv-heading"><GraduationCap className={icon} aria-hidden="true" /> Education</h2>
          <h3 className="cv-title">{education.degree}</h3>
          <p className="mt-1 text-base text-gray-600">{education.school}</p>
          <p className="mt-1 text-sm text-gray-500">Graduated {education.graduated} · {education.place}</p>
          <p className="mt-3 text-pretty text-[15px] leading-relaxed sm:text-base text-gray-600">Relevant coursework: {education.coursework}</p>
        </section>

        <Certifications />
      </div>
    </div>
  )
}
