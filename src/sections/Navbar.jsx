import { useEffect, useRef, useState } from 'react';
import { navLinks } from '../constants/index.js';

// A dark pill, so it reads the same over every scene colour.
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [current, setCurrent] = useState('');
  const ref = useRef(null);

  // The link of the scene in the middle of the screen is lit.
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) setCurrent((c) => (isIntersecting ? `#${target.id}` : c === `#${target.id}` ? '' : c));
    }, { rootMargin: '-50% 0px -50% 0px' });
    for (const l of navLinks) io.observe(document.querySelector(l.href));
    return () => io.disconnect();
  }, []);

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

  const link = 'flex min-h-12 items-center rounded-full px-4 font-medium transition-colors hover:text-white';

  const to = (href) => ({ href, 'aria-current': current === href ? 'location' : undefined, className: `${link} ${current === href ? 'bg-white/15 text-white' : 'text-white/80'}` });

  return (
    <header ref={ref} className="fixed left-3 top-3 z-40 rounded-[1.75rem] bg-ink p-1.5 text-white shadow-[0_8px_24px_-6px_rgb(0_0_0/0.45)] sm:left-8 sm:top-5">
      <div className="flex items-center">
        <a href="#home" onClick={() => setIsOpen(false)} className="flex min-h-12 items-center gap-2.5 rounded-full pl-1 pr-3 font-semibold">
          <img src="/assets/jiv-s.webp" alt="" width="36" height="36" className="h-9 w-9 rounded-full" />
          Jiv Tuban
        </a>
        <nav className="hidden md:flex" aria-label="Primary">
          {navLinks.map((l) => <a key={l.href} {...to(l.href)}>{l.name}</a>)}
        </nav>
        <a href="#contact" onClick={() => setIsOpen(false)} className="ml-1 hidden min-h-12 items-center rounded-full bg-sun px-5 font-medium text-ink md:flex">Contact</a>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="min-h-12 rounded-full bg-white/15 px-4 font-medium md:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-nav">
          {isOpen ? 'Close' : 'Menu'}
        </button>
      </div>
      {isOpen && (
        <nav id="mobile-nav" className="flex flex-col pb-1 pt-2 text-xl md:hidden" aria-label="Mobile">
          {[...navLinks, { name: 'Contact', href: '#contact' }].map((l) => (
            <a key={l.href} {...to(l.href)} onClick={() => setIsOpen(false)}>{l.name}</a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
