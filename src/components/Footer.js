import React from 'react';
import { Sparkles, Phone, MapPin, Camera, Globe, Heart } from 'lucide-react';

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Book Now', href: '#booking' },
  { label: 'Contact', href: '#contact' },
];

const serviceLinks = [
  'Spa Pedicures',
  'Gel Manicures',
  'Acrylic Nails',
  'Nail Art',
  'Waxing',
  'Eyelash Extensions',
];

export default function Footer({ navigate }) {
  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-luxury-gradient text-white relative overflow-hidden">
      {/* Top gradient line */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-blush-400/40 to-transparent" />

      {/* Background orbs */}
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, #e04d90, transparent)' }} />
      <div className="absolute top-0 right-0 w-60 h-60 rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, #d4a017, transparent)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blush-400 to-blush-600 flex items-center justify-center shadow-glow">
                <Sparkles size={18} className="text-white" />
              </div>
              <div>
                <p className="font-serif font-bold text-lg leading-tight text-white">Stellar Nails</p>
                <p className="text-xs text-blush-300 tracking-widest font-sans">& SPA</p>
              </div>
            </div>
            <p className="font-sans text-white/50 text-sm leading-relaxed mb-5">
              Your premier luxury nail & spa destination. Where every visit is an experience in beauty and relaxation.
            </p>
            <div className="flex gap-3">
              <button className="w-9 h-9 rounded-full bg-white/10 hover:bg-blush-500 border border-white/10 hover:border-blush-400 flex items-center justify-center transition-all duration-300">
                <Camera size={16} className="text-white" />
              </button>
              <button className="w-9 h-9 rounded-full bg-white/10 hover:bg-blue-600 border border-white/10 hover:border-blue-400 flex items-center justify-center transition-all duration-300">
                <Globe size={16} className="text-white" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-semibold text-white text-base mb-5 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-blush-400 rounded" />
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="font-sans text-white/50 text-sm hover:text-blush-300 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif font-semibold text-white text-base mb-5 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-gold-400 rounded" />
              Our Services
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => scrollTo('#services')}
                    className="font-sans text-white/50 text-sm hover:text-blush-300 transition-colors"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-semibold text-white text-base mb-5 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-blush-400 rounded" />
              Contact Us
            </h4>
            <div className="space-y-4">
              <a
                href="tel:5082793221"
                className="flex items-center gap-3 group"
              >
                <div className="w-8 h-8 rounded-xl bg-blush-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-blush-500/40 transition-colors">
                  <Phone size={14} className="text-blush-400" />
                </div>
                <span className="font-sans text-white/60 text-sm group-hover:text-white transition-colors">
                  (508) 279-3221
                </span>
              </a>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-gold-400/20 flex items-center justify-center flex-shrink-0">
                  <MapPin size={14} className="text-gold-400" />
                </div>
                <span className="font-sans text-white/60 text-sm">47 Broad St</span>
              </div>
              <div className="pt-2">
                <p className="font-sans text-white/30 text-xs mb-2 uppercase tracking-widest">Hours</p>
                <p className="font-sans text-white/50 text-xs">Mon–Fri: 9:30AM – 7:00PM</p>
                <p className="font-sans text-white/50 text-xs">Sat: 9:00AM – 6:00PM</p>
                <p className="font-sans text-white/50 text-xs">Sun: 10:00AM – 5:00PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Book CTA strip */}
        <div className="glass-dark rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 border border-white/10 mb-10">
          <div>
            <p className="font-serif text-white text-lg font-bold">Ready for a luxury experience?</p>
            <p className="font-sans text-white/40 text-sm">Book your appointment today</p>
          </div>
          <button
            onClick={() => navigate('booking')}
            className="btn-luxury whitespace-nowrap"
          >
            Book Appointment
          </button>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-sans text-white/30 text-xs">
            © {new Date().getFullYear()} Stellar Nails &amp; Spa. All rights reserved.
          </p>
          <p className="font-sans text-white/30 text-xs flex items-center gap-1">
            Made with <Heart size={11} className="text-blush-400 fill-blush-400" /> for our amazing clients
          </p>
        </div>
      </div>
    </footer>
  );
}
