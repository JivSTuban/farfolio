import { useEffect } from 'react';
import { X } from 'lucide-react';
import CV from './components/cv/CV.jsx';
import PhoneCV from './components/cv/PhoneCV.jsx';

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

// Jiv's CV, open. On a phone it is the page itself and the portfolio icon leads back to the site. From 768px up it is
// his card on a dark ground, with the round close button always in reach.
export default function Resume() {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && close(e);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <main className="resume">
      <div className="md:hidden"><PhoneCV onHome={close} /></div>
      <div className="mx-auto hidden md:block max-w-[1500px] md:w-[92%] md:py-[2.5dvh] xl:w-[85%] print:w-full print:p-0">
        {/* The button is 44px to the finger and looks 36px. */}
        <div className="sticky top-2 z-10 h-0 print:hidden">
          <a href="/" onClick={close} aria-label="Close CV" className="group absolute right-1 top-1 flex h-11 w-11 items-center justify-center rounded-full sm:right-3 sm:top-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-200 shadow-md transition-[background-color,transform] duration-150 group-hover:bg-gray-300 group-active:scale-95">
              <X className="h-5 w-5 text-zinc-800" aria-hidden="true" />
            </span>
          </a>
        </div>
        <div className="overflow-hidden rounded-2xl print:rounded-none">
          <CV />
        </div>
      </div>
    </main>
  );
}
