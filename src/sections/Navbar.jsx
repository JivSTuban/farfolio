import { useEffect, useRef, useState } from 'react';
import { navLinks } from '../constants/index.js';

// A dark pill, so it reads the same over every scene colour.
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === 'Escape' && setIsOpen(false);
    const onDown = (e) => !ref.current.contains(e.target) && setIsOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [isOpen]);

  const link = 'flex min-h-11 items-center rounded-full px-4 font-medium text-white/80 transition-colors hover:text-white';

  return (
    <header ref={ref} className="fixed left-3 top-3 z-40 rounded-[1.75rem] bg-ink p-1.5 text-white shadow-[0_8px_24px_-6px_rgb(0_0_0/0.45)] sm:left-8 sm:top-5">
      <div className="flex items-center">
        <a href="#home" onClick={() => setIsOpen(false)} className="flex min-h-11 items-center gap-2.5 rounded-full pl-1 pr-3 font-semibold">
          <img src="/assets/jiv-s.webp" alt="" width="36" height="36" className="h-9 w-9 rounded-full" />
          Jiv Tuban
        </a>
        <nav className="hidden md:flex" aria-label="Primary">
          {navLinks.map((l) => <a key={l.href} href={l.href} className={link}>{l.name}</a>)}
        </nav>
        <a href="#contact" onClick={() => setIsOpen(false)} className="ml-1 hidden min-h-11 items-center rounded-full bg-sun px-5 font-medium text-ink md:flex">Contact</a>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="min-h-11 rounded-full bg-white/15 px-4 font-medium md:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-nav">
          {isOpen ? 'Close' : 'Menu'}
        </button>
      </div>
      {isOpen && (
        <nav id="mobile-nav" className="flex flex-col pb-1 pt-2 text-xl md:hidden" aria-label="Mobile">
          {[...navLinks, { name: 'Contact', href: '#contact' }].map((l) => (
            <a key={l.href} href={l.href} onClick={() => setIsOpen(false)} className={link}>{l.name}</a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
