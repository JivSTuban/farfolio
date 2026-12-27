import { person } from '../data/profile.js';

const link = 'flex min-h-11 items-center underline-offset-4 hover:underline';

const Footer = () => (
  <footer className="bg-ink text-white">
    <div className="wrap flex flex-wrap items-center gap-x-8 py-6 text-lg">
      <a href={`mailto:${person.email}`} className={`${link} w-full sm:mr-auto sm:w-auto`}>{person.email}</a>
      <a href={person.github} target="_blank" rel="noopener noreferrer" className={link}>GitHub</a>
      <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className={link}>LinkedIn</a>
      <a href="/credits.txt" className={link}>Credits</a>
    </div>
  </footer>
);

export default Footer;
