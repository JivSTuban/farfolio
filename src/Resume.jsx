import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import CV from './components/cv/CV.jsx';

// Coming from the site, closing goes back to the same spot; a shared link goes to the top of the site.
const cameFromSite = () => {
  if (!document.referrer || window.history.length < 2) return false;
  const { origin, pathname } = new URL(document.referrer);
  return origin === window.location.origin && pathname === '/';
};

const close = (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  if (cameFromSite()) window.history.back();
  else window.location.assign('/');
};

// Jiv's CV, open: his card on a dark ground. From md up the round close button stays in reach. On a phone it
// scrolls away with the header, so it never covers text, and a shared link has none.
export default function Resume() {
  const [fromSite, setFromSite] = useState(false);
  useEffect(() => setFromSite(cameFromSite()), []);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && close(e);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <main className="resume mx-auto max-w-[1500px] p-2 sm:w-[92%] sm:px-0 sm:py-[2.5dvh] xl:w-[85%] print:w-full print:p-0">
      {/* The button is 44px to the finger and looks 36px. */}
      <div className="relative z-10 h-0 md:sticky md:top-2 print:hidden">
        <a href="/" onClick={close} aria-label="Close CV" className={`group absolute right-1 top-1 h-11 w-11 items-center justify-center rounded-full md:right-3 md:top-3 md:flex ${fromSite ? 'flex' : 'hidden'}`}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-200 shadow-md transition-[background-color,transform] duration-150 group-hover:bg-gray-300 group-active:scale-95">
            <X className="h-5 w-5 text-zinc-800" aria-hidden="true" />
          </span>
        </a>
      </div>
      <div className="overflow-hidden rounded-2xl print:rounded-none">
        <CV />
      </div>
    </main>
  );
}
