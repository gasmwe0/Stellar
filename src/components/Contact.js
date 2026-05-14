import React from 'react';
import { Phone, MapPin, Clock, Camera, Globe, MessageCircle } from 'lucide-react';

const hours = [
  { day: 'Monday – Friday', time: '9:30 AM – 7:00 PM' },
  { day: 'Saturday', time: '9:00 AM – 6:00 PM' },
  { day: 'Sunday', time: '10:00 AM – 5:00 PM' },
];

export default function Contact({ navigate }) {
  return (
    <section id="contact" className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, #e04d90, transparent)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-10 md:mb-14 reveal">
          <p className="font-script text-blush-400 text-2xl md:text-3xl mb-2">Find Us</p>
          <div className="divider-gold" />
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Contact &amp; Location
          </h2>
          <p className="font-sans text-gray-500 max-w-xl mx-auto text-base md:text-lg">
            We'd love to hear from you. Stop by, call, or reach out on social media.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left: Contact info */}
          <div className="reveal space-y-4 md:space-y-6">
            {/* Phone */}
            <a
              href="tel:5082793221"
              className="flex items-center gap-4 md:gap-5 p-5 md:p-6 bg-blush-50 rounded-3xl border border-blush-100 hover:border-blush-300 hover:shadow-luxury transition-all duration-300 group"
            >
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-gradient-to-br from-blush-400 to-blush-600 flex items-center justify-center shadow-glow flex-shrink-0 group-hover:scale-110 transition-transform">
                <Phone size={20} className="text-white" />
              </div>
              <div>
                <p className="font-sans text-xs font-semibold text-blush-400 uppercase tracking-widest mb-1">Call Us</p>
                <p className="font-serif text-lg md:text-xl font-bold text-gray-900">(508) 279-3221</p>
                <p className="font-sans text-gray-400 text-xs md:text-sm">We're happy to answer your questions</p>
              </div>
            </a>

            {/* Address */}
            <a
              href="https://maps.google.com/?q=47+Broad+St,+Bridgewater,+MA+02324"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 md:gap-5 p-5 md:p-6 bg-amber-50/60 rounded-3xl border border-amber-100 hover:border-blush-200 hover:shadow-luxury transition-all duration-300 group"
            >
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <MapPin size={20} className="text-white" />
              </div>
              <div>
                <p className="font-sans text-xs font-semibold text-gold-600 uppercase tracking-widest mb-1">Visit Us</p>
                <p className="font-serif text-lg md:text-xl font-bold text-gray-900">47 Broad St</p>
                <p className="font-sans text-gray-400 text-xs md:text-sm">Bridgewater, MA 02324 · Walk-ins welcome</p>
              </div>
            </a>

            {/* Hours */}
            <div className="p-5 md:p-6 bg-gray-50 rounded-3xl border border-gray-100">
              <div className="flex items-center gap-3 mb-4 md:mb-5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blush-300 to-blush-500 flex items-center justify-center">
                  <Clock size={18} className="text-white" />
                </div>
                <p className="font-serif text-base md:text-lg font-bold text-gray-900">Business Hours</p>
              </div>
              <div className="space-y-2.5 md:space-y-3">
                {hours.map((h) => (
                  <div key={h.day} className="flex items-center justify-between">
                    <p className="font-sans text-gray-500 text-sm">{h.day}</p>
                    <p className="font-sans font-semibold text-gray-800 text-sm">{h.time}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Social */}
            <div className="p-5 md:p-6 bg-blush-50/60 rounded-3xl border border-blush-100">
              <p className="font-serif text-base md:text-lg font-bold text-gray-900 mb-4">Connect With Us</p>
              <div className="flex flex-wrap gap-3">
                {[
                  { icon: <Camera size={18} />, label: 'Instagram', color: 'from-pink-500 to-purple-600', href: '#' },
                  { icon: <Globe size={18} />, label: 'Facebook', color: 'from-blue-500 to-blue-700', href: '#' },
                  { icon: <MessageCircle size={18} />, label: 'Text Us', color: 'from-green-500 to-teal-600', href: 'sms:5082793221' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className={`flex items-center gap-2 bg-gradient-to-r ${s.color} text-white rounded-2xl px-4 py-2.5 text-sm font-sans font-medium shadow-sm hover:shadow-luxury hover:-translate-y-0.5 transition-all duration-300`}
                  >
                    {s.icon}
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Map */}
          <div className="reveal" style={{ transitionDelay: '0.2s' }}>
            <div className="rounded-3xl overflow-hidden shadow-luxury border border-gray-100">
              <iframe
                title="Stellar Nails & Spa — 47 Broad St, Bridgewater MA"
                src="https://maps.google.com/maps?q=47+Broad+St,+Bridgewater,+MA+02324&output=embed&z=16"
                width="100%"
                height="420"
                style={{ border: 0, display: 'block' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Address badge below map */}
            <div className="mt-3 flex items-center gap-3 px-5 py-3.5 bg-blush-50 rounded-2xl border border-blush-100">
              <MapPin size={16} className="text-blush-500 flex-shrink-0" />
              <p className="font-sans text-sm text-gray-700">
                <span className="font-semibold">Stellar Nails &amp; Spa</span>
                <span className="text-gray-400 mx-1">·</span>
                47 Broad St, Bridgewater, MA 02324
              </p>
            </div>

            {/* Quick CTA */}
            <div className="mt-3 flex flex-col sm:flex-row gap-3">
              <a
                href="tel:5082793221"
                className="btn-luxury flex-1 text-center"
              >
                Call (508) 279-3221
              </a>
              <button
                onClick={() => navigate('booking')}
                className="btn-luxury-outline flex-1 text-center"
              >
                Book Online
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
