import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import CV from './CV.jsx';

// The CV opens over the page as a dialog. The close button sits outside the scroller and the scroller
// does not bounce, so the two cannot come apart on iOS.
// Escape and a backdrop click close it; focus moves in on open and back on close.
// eslint-disable-next-line react/prop-types
export default function CVModal({ onClose }) {
  const panelRef = useRef(null);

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-2 sm:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}>
      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Curriculum vitae"
        className="relative h-full w-full max-w-[1500px] overflow-hidden rounded-2xl bg-gray-100 focus-visible:outline-none sm:h-[95dvh] sm:w-[92%] xl:w-[85%]">
        {/* The button is 44px to the finger and looks 36px. */}
        <button type="button" onClick={onClose} aria-label="Close CV" className="group absolute right-1 top-1 z-10 flex h-11 w-11 items-center justify-center rounded-full sm:right-3 sm:top-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-200 shadow-md transition-[background-color,transform] duration-150 group-hover:bg-gray-300 group-active:scale-95">
            <X className="h-5 w-5 text-zinc-800" aria-hidden="true" />
          </span>
        </button>
        <div className="scrollbar-hide h-full overflow-y-auto overscroll-none">
          <CV />
        </div>
      </div>
    </div>
  );
}
