import { useEffect, useRef } from 'react';
import { Download, X } from 'lucide-react';
import CV from './CV.jsx';

// The CV as a dialog: full screen on a phone, a window from sm up. The bar sits outside the
// scroller and the scroller does not bounce, so nothing can slide away from the CV on iOS.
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900 sm:bg-black/70"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}>
      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Curriculum vitae"
        className="flex h-dvh w-full max-w-[1200px] flex-col overflow-hidden bg-zinc-900 focus-visible:outline-none sm:h-[94dvh] sm:w-[92%] sm:rounded-2xl">
        <div className="flex h-14 flex-shrink-0 items-center justify-between border-b border-zinc-800 pl-5 pr-2 text-white">
          <a href="/resume/Jiv_Tuban_Resume.pdf" download className="flex min-h-11 items-center gap-2 text-sm font-medium hover:text-zinc-300">
            <Download className="h-4 w-4" aria-hidden="true" /> Download PDF
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close CV"
            className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-zinc-800 active:scale-95 transition-[background-color,transform] duration-150">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-none">
          <CV />
        </div>
      </div>
    </div>
  );
}
