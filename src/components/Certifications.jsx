import { ScrollText } from 'lucide-react';
import { more, top } from '../data/certifications.js';

/* eslint-disable react/prop-types */
const List = ({ items }) => (
  <ul className="space-y-2 text-sm sm:text-base text-gray-600">
    {items.map((cert) => (
      <li key={cert.title}>
        {cert.url ? (
          <a href={cert.url} target="_blank" rel="noopener noreferrer" className="text-zinc-900 underline decoration-zinc-400 underline-offset-4 hover:decoration-zinc-900">
            {cert.title}
          </a>
        ) : <span className="text-zinc-900">{cert.title}</span>}, {cert.company}
      </li>
    ))}
  </ul>
);

const Certifications = () => (
  <section>
    <h2 className="mb-3 md:mb-4 flex items-center gap-2 text-xl md:text-2xl font-bold text-zinc-800">
      <ScrollText className="h-5 w-5 md:h-6 md:w-6" aria-hidden="true" /> Certifications
    </h2>
    <List items={top} />
    <details className="mt-3">
      <summary className="min-h-11 flex w-fit items-center cursor-pointer font-medium text-zinc-900 underline underline-offset-4">All certifications</summary>
      <List items={more} />
    </details>
  </section>
);

export default Certifications;
