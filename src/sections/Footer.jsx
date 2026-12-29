import { Github, Linkedin } from 'lucide-react';
import { person } from '../data/profile.js';

const Footer = () => (
  <footer className="border-t border-black-300">
    <div className="c-space mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-5 gap-y-3 py-6 text-white-600">
      <a href={`mailto:${person.email}`} className="flex min-h-11 items-center hover:text-white transition-colors">{person.email}</a>
      <div className="flex gap-3">
        <a href={person.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="social-icon"><Github className="h-5 w-5 text-white" aria-hidden="true" /></a>
        <a href={person.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="social-icon"><Linkedin className="h-5 w-5 text-white" aria-hidden="true" /></a>
      </div>
      <p>© {new Date().getFullYear()} {person.name} · <a href="/credits.txt" className="inline-flex min-h-11 items-center hover:text-white transition-colors">3D credits</a></p>
    </div>
  </footer>
);

export default Footer;
