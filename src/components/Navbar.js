import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ navigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'navbar-scrolled' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-3">
        {/* Logo */}
        <button onClick={() => scrollTo('#home')} className="flex items-center gap-2 group flex-shrink-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-blush-400 to-blush-600 flex items-center justify-center shadow-glow">
            <Sparkles size={14} className="text-white" />
          </div>
          <div className="text-left">
            <p className={`font-serif font-bold text-base sm:text-lg leading-tight transition-colors duration-300 ${scrolled ? 'text-blush-800' : 'text-white'}`}>
              Stellar Nails
            </p>
            <p className={`text-xs tracking-widest font-sans font-light transition-colors duration-300 ${scrolled ? 'text-blush-400' : 'text-blush-200'}`}>
              &amp; SPA
            </p>
          </div>
        </button>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <li key={link.label}>
              <button
                onClick={() => scrollTo(link.href)}
                className={`text-sm font-sans font-medium tracking-wide transition-colors duration-200 relative group ${scrolled ? 'text-gray-600 hover:text-blush-500' : 'text-white/90 hover:text-white'}`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blush-400 rounded transition-all duration-300 group-hover:w-full" />
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop: Book Now */}
        <button
          onClick={() => navigate('booking')}
          className="hidden md:block btn-luxury text-sm py-2.5 px-6 flex-shrink-0"
        >
          Book Now
        </button>

        {/* Mobile: hamburger only */}
        <button
          className={`md:hidden p-2.5 rounded-xl transition-colors flex-shrink-0 ${scrolled ? 'text-blush-600' : 'text-white'}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden glass border-t border-blush-100 animate-fade-in shadow-lg">
          <ul className="px-5 pt-3 pb-2 flex flex-col">
            {navLinks.map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => scrollTo(link.href)}
                  className="text-gray-700 font-sans font-medium text-base hover:text-blush-500 transition-colors w-full text-left py-3 border-b border-gray-100 last:border-0"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="px-5 pb-4 pt-2">
            <button
              onClick={() => { setMenuOpen(false); navigate('booking'); }}
              className="btn-luxury w-full text-center py-3"
            >
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
