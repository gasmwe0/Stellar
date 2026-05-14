import React, { useState, useEffect } from 'react';
import { ChevronDown, Star } from 'lucide-react';

export default function Hero({ navigate }) {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 100); return () => clearTimeout(t); }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0" style={{
        backgroundImage: `
          radial-gradient(ellipse at 20% 20%, rgba(224, 77, 144, 0.25) 0%, transparent 60%),
          radial-gradient(ellipse at 80% 80%, rgba(212, 160, 23, 0.15) 0%, transparent 60%),
          linear-gradient(135deg, #0f0510 0%, #1e0818 40%, #140b1c 100%)
        `,
      }} />

      {/* Orbs */}
      <div className="orb w-96 h-96 top-10 -left-32" style={{ background: 'radial-gradient(circle, rgba(224,77,144,0.3) 0%, transparent 70%)' }} />
      <div className="orb w-80 h-80 bottom-20 -right-20" style={{ background: 'radial-gradient(circle, rgba(212,160,23,0.2) 0%, transparent 70%)' }} />

      {/* Floating decorative circles — hidden on small screens */}
      <div className="hidden sm:block absolute top-32 right-16 animate-float">
        <div className="w-16 h-16 rounded-full border border-blush-400/30 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blush-400/40 to-blush-600/20" />
        </div>
      </div>
      <div className="hidden sm:block absolute bottom-48 left-16 animate-float" style={{ animationDelay: '2s' }}>
        <div className="w-12 h-12 rounded-full border border-gold-400/40 flex items-center justify-center">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-gold-400/40 to-gold-600/20" />
        </div>
      </div>

      {/* Content — pt-28 on mobile to clear fixed navbar, sm:pt-0 uses flex centering */}
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center pt-28 sm:pt-8 pb-8">
        {/* Badge */}
        <div className={`inline-flex items-center gap-2 glass-dark text-blush-200 text-xs font-sans font-medium tracking-widest uppercase px-4 sm:px-5 py-2 rounded-full mb-6 border border-blush-400/20 transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <Star size={11} className="text-gold-400 fill-gold-400 flex-shrink-0" />
          <span>Premium Nail &amp; Spa Experience</span>
          <Star size={11} className="text-gold-400 fill-gold-400 flex-shrink-0" />
        </div>

        {/* Script */}
        <p className={`font-script text-blush-300 text-3xl sm:text-4xl mb-3 transition-all duration-1000 delay-100 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          Welcome to
        </p>

        {/* Headline */}
        <h1
          className={`font-serif font-bold text-white leading-tight mb-3 transition-all duration-1000 delay-200 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ fontSize: 'clamp(2.4rem, 8vw, 6rem)', lineHeight: 1.05 }}
        >
          Stellar Nails
          <span className="block text-gold-shimmer">&amp; Spa</span>
        </h1>

        {/* Sub */}
        <p className={`text-white/60 font-sans font-light text-base sm:text-lg md:text-xl max-w-2xl mx-auto mt-5 mb-8 leading-relaxed transition-all duration-1000 delay-300 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          Luxury Nails. Relaxing Experience. Perfect Beauty.
          <span className="block mt-2 text-white/40 text-sm sm:text-base">
            Premium nail art, spa pedicures, and beauty services — crafted for the modern woman.
          </span>
        </p>

        {/* CTAs */}
        <div className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-1000 delay-500 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <button onClick={() => navigate('booking')} className="btn-luxury text-base px-10 py-4 w-full sm:w-auto">
            Book Appointment
          </button>
          <button
            onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-base px-10 py-4 rounded-full font-sans font-semibold tracking-wide border border-white/30 text-white hover:bg-white/10 transition-all duration-300 w-full sm:w-auto"
          >
            Explore Services
          </button>
        </div>

        {/* Stats */}
        <div className={`mt-12 flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 delay-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {[
            { value: '5★', label: 'Google Rating' },
            { value: '1,000+', label: 'Happy Clients' },
            { value: '10+', label: 'Years Experience' },
          ].map((stat) => (
            <div key={stat.label} className="glass-dark rounded-2xl px-8 py-3.5 text-center border border-white/10">
              <p className="font-serif text-2xl font-bold text-gold-400">{stat.value}</p>
              <p className="text-white/50 text-xs font-sans tracking-wide mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/40 hover:text-white/80 transition-colors animate-bounce"
      >
        <ChevronDown size={28} />
      </button>
    </section>
  );
}
