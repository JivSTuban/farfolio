import { ScrollText } from 'lucide-react';
import Bullets from './Bullets';
import { certifications } from '../data/profile';

const Certifications = () => (
  <section>
    <h2 className="cv-heading">
      <ScrollText className="h-6 w-6 flex-shrink-0 lg:h-7 lg:w-7" aria-hidden="true" /> Certifications
    </h2>
    <Bullets
      items={certifications.map((cert) => (
        <>
          {cert.url ? (
            <a href={cert.url} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline underline-offset-2">{cert.title}</a>
          ) : cert.title} - {cert.company}
        </>
      ))}
    />
  </section>
);

export default Certifications;
