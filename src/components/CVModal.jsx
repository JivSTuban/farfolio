import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import CV from './CV.jsx';
import PhoneCV from './PhoneCV.jsx';

// The CV opens over the page as a dialog. On a phone it fills the screen and the portfolio icon closes it;
// from md up the close button stays in the corner while the CV scrolls.
// Escape and a backdrop click close it; focus moves in on open and back on close.
// eslint-disable-next-line react/prop-types
export default function CVModal({ onClose }) {
  const panelRef = useRef(null);
  const goHome = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    onClose();
  };

  useEffect(() => {
    const trigger = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') return onClose();
      if (e.key !== 'Tab') return;
      const items = [...panelRef.current.querySelectorAll('a[href], button, summary')].filter((el) => el.checkVisibility());
      const [first, last] = [items[0], items[items.length - 1]];
      const at = document.activeElement;
      if (e.shiftKey && (at === first || at === panelRef.current)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      trigger?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 md:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}>
      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Curriculum vitae"
        className="relative h-full w-full max-w-[1500px] overflow-hidden bg-white focus-visible:outline-none md:h-[95dvh] md:w-[92%] md:rounded-2xl md:bg-gray-100 xl:w-[85%]">
        <div className="scrollbar-hide h-full overflow-y-auto overscroll-none">
          <div className="md:hidden"><PhoneCV onHome={goHome} /></div>
          <div className="hidden md:contents">
            {/* The button is 44px to the finger and looks 36px. */}
            <button type="button" onClick={onClose} aria-label="Close CV" className="group absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-200 shadow-md transition-[background-color,transform] duration-150 group-hover:bg-gray-300 group-active:scale-95">
                <X className="h-5 w-5 text-zinc-800" aria-hidden="true" />
              </span>
            </button>
            <CV />
          </div>
        </div>
      </div>
    </div>
  );
}
