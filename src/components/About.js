import React from 'react';
import { Sparkles, Shield, Heart, Award } from 'lucide-react';

const pillars = [
  {
    icon: <Sparkles size={22} className="text-blush-500" />,
    title: 'Premium Products',
    desc: 'We use only top-tier, skin-safe nail polishes, gels, and spa products from trusted luxury brands.',
  },
  {
    icon: <Shield size={22} className="text-blush-500" />,
    title: 'Strict Hygiene',
    desc: 'Every tool is sterilized between clients. Our salon maintains hospital-grade sanitation standards.',
  },
  {
    icon: <Heart size={22} className="text-blush-500" />,
    title: 'Relaxing Atmosphere',
    desc: 'From soothing music to plush chairs — every detail is crafted for maximum comfort and relaxation.',
  },
  {
    icon: <Award size={22} className="text-blush-500" />,
    title: 'Expert Technicians',
    desc: 'Our licensed nail artists bring years of experience and a passion for perfecting every detail.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, #e04d90 0%, transparent 70%)' }} />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, #d4a017 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image collage */}
          <div className="reveal relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-3xl overflow-hidden aspect-[4/5] bg-gradient-to-br from-blush-100 to-blush-200 flex items-center justify-center shadow-luxury">
                  <div className="text-center p-8">
                    <div className="text-7xl mb-4">💅</div>
                    <p className="font-serif text-blush-700 font-semibold text-lg">Nail Art</p>
                  </div>
                </div>
                <div className="rounded-3xl overflow-hidden aspect-square bg-gradient-to-br from-nude-100 to-nude-200 flex items-center justify-center shadow-luxury">
                  <div className="text-center p-6">
                    <div className="text-5xl mb-2">🌸</div>
                    <p className="font-serif text-nude-700 font-semibold">Spa Care</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-3xl overflow-hidden aspect-square bg-gradient-to-br from-gold-300/30 to-gold-400/20 flex items-center justify-center shadow-luxury border border-gold-300/30">
                  <div className="text-center p-6">
                    <div className="text-5xl mb-2">✨</div>
                    <p className="font-serif text-gold-600 font-semibold">Premium</p>
                  </div>
                </div>
                <div className="rounded-3xl overflow-hidden aspect-[4/5] bg-gradient-to-br from-blush-200 to-blush-300 flex items-center justify-center shadow-luxury">
                  <div className="text-center p-8">
                    <div className="text-7xl mb-4">🛁</div>
                    <p className="font-serif text-blush-800 font-semibold text-lg">Luxury Spa</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass rounded-2xl px-6 py-3 shadow-luxury border border-blush-100 whitespace-nowrap">
              <p className="font-sans text-sm font-medium text-blush-700 flex items-center gap-2">
                <span className="text-gold-500">★★★★★</span>
                Trusted by 1,000+ clients
              </p>
            </div>
          </div>

          {/* Right: Content */}
          <div className="reveal" style={{ transitionDelay: '0.2s' }}>
            <p className="font-script text-blush-400 text-3xl mb-2">Our Story</p>
            <div className="divider-gold" style={{ margin: '0 0 1.5rem 0' }} />
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
              Where Luxury Meets
              <span className="block text-blush-500">Artistry</span>
            </h2>
            <p className="font-sans text-gray-500 leading-relaxed mb-5 text-lg">
              Nestled in the heart of the city at 47 Broad St, Stellar Nails &amp; Spa is more than a
              nail salon — it's a sanctuary. We believe every visit should feel like an escape, where
              stress melts away and you emerge radiant.
            </p>
            <p className="font-sans text-gray-500 leading-relaxed mb-8">
              Our team of highly trained nail artists and spa specialists combine modern techniques
              with the finest products to deliver results that are truly breathtaking. From classic
              manicures to extravagant spa pedicures, every service is performed with precision,
              care, and an eye for perfection.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {pillars.map((p) => (
                <div
                  key={p.title}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-blush-50/60 hover:bg-blush-100/60 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                    {p.icon}
                  </div>
                  <div>
                    <p className="font-sans font-semibold text-gray-800 text-sm mb-0.5">{p.title}</p>
                    <p className="font-sans text-gray-500 text-xs leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-luxury"
            >
              Explore Our Services
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
