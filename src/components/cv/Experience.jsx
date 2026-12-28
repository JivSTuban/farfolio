/* eslint-disable react/prop-types */
import Bullets from './Bullets';

// One job in the CV. No card or pills: a logo, the title, the company, one meta line,
// then the bullets. The parent separates entries with a hairline (divide-y).
const Experience = ({ title, company, date, location, description, logo }) => (
  <article className="py-7 first:pt-0 last:pb-0">
    <div className="flex items-start gap-4">
      <img src={logo} alt="" width="48" height="48" className="h-12 w-12 flex-shrink-0 rounded-lg border border-gray-200 bg-white object-contain p-1" />
      <div className="min-w-0">
        <h3 className="cv-title">{title}</h3>
        <p className="text-base text-zinc-700">{company}</p>
        <p className="mt-0.5 text-sm text-zinc-500"><span className="block sm:inline">{date}</span><span className="hidden sm:inline"> · </span><span className="block sm:inline">{location}</span></p>
      </div>
    </div>
    <Bullets items={description} className="sm:pl-16" />
  </article>
);

export default Experience;
