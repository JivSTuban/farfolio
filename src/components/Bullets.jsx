/* eslint-disable react/prop-types */
// The CV's bullet list. The dot sits in a box one text line high, so it stays on the first line's middle at any size.
const Bullets = ({ items, className = '' }) => (
  <ul className={`mt-4 space-y-2.5 text-[15px] leading-relaxed text-gray-600 sm:text-base ${className}`}>
    {items.map((item, i) => (
      <li key={i} className="flex items-start gap-3">
        <span className="flex h-[1.625em] flex-shrink-0 items-center" aria-hidden="true"><span className="h-1.5 w-1.5 rounded-full bg-black-500" /></span>
        <span className="min-w-0 text-pretty">{item}</span>
      </li>
    ))}
  </ul>
);

export default Bullets;
