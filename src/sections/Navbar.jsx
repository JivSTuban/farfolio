/* eslint-disable react/prop-types */
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks } from '../constants/index.js';

const NavItems = ({ onClick }) => (
  <ul className="nav-ul">
    {navLinks.map((item) => (
      <li key={item.id} className="nav-li">
        <a href={item.href} onClick={onClick} className="nav-li_a block">{item.name}</a>
      </li>
    ))}
  </ul>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const Icon = isOpen ? X : Menu;

  return (
    // Solid background: the old 90% black let page text show through behind the links.
    <header className="fixed top-0 left-0 right-0 z-40 bg-black-100 border-b border-black-300">
      <div className="c-space mx-auto flex h-16 max-w-7xl items-center justify-between md:h-20">
        <a href="#home" className="flex min-h-11 items-center gap-2 text-xl font-semibold text-white">
          <img src="/assets/jiv.webp" alt="" width="32" height="32" className="h-8 w-8 rounded-full" />
          Jiv Tuban
        </a>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="-mr-2.5 flex h-11 w-11 items-center justify-center text-white sm:hidden"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-nav">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </button>
        <nav className="hidden sm:block" aria-label="Primary"><NavItems /></nav>
      </div>

      {/* inert keeps the collapsed links out of the tab order */}
      <div id="mobile-nav" inert={isOpen ? undefined : ''} className={`nav-sidebar ${isOpen ? 'max-h-screen border-b border-black-300' : 'max-h-0'}`}>
        <nav className="p-5" aria-label="Mobile"><NavItems onClick={() => setIsOpen(false)} /></nav>
      </div>
    </header>
  );
};

export default Navbar;
