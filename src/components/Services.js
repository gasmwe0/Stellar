import React, { useState, useMemo } from 'react';
import { ChevronRight, Clock } from 'lucide-react';
import { services, categories } from '../data/servicesData';

const BADGE_STYLES = {
  Popular: 'bg-blush-100 text-blush-600 border-blush-200',
  Luxury:  'bg-amber-50 text-amber-700 border-amber-200',
  Premium: 'bg-purple-50 text-purple-600 border-purple-200',
  VIP:     'bg-gradient-to-r from-amber-50 to-yellow-50 text-amber-700 border-amber-200',
  Trending:'bg-emerald-50 text-emerald-600 border-emerald-200',
};

function ServiceCard({ service, navigate }) {
  return (
    <div className="service-card bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-5 border border-gray-100 hover:border-blush-200 shadow-sm flex flex-col">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-serif text-gray-900 font-semibold text-base leading-snug">{service.name}</h3>
          {service.variant && <p className="text-xs text-gray-400 font-sans mt-0.5">{service.variant}</p>}
        </div>
        {service.badge && (
          <span className={`text-xs font-sans font-bold px-2 py-0.5 rounded-full border flex-shrink-0 ${BADGE_STYLES[service.badge]}`}>
            {service.badge}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-50">
        {service.time ? (
          <div className="flex items-center gap-1 text-gray-400 text-xs font-sans">
            <Clock size={11} />
            <span>{service.time}</span>
          </div>
        ) : <div />}
        <span className="font-serif font-bold text-blush-600 text-base">{service.price}</span>
      </div>

      <button
        onClick={() => navigate('booking', service.id)}
        className="mt-3 w-full py-2 rounded-xl text-xs font-sans font-bold text-blush-500 border border-blush-200 hover:bg-blush-500 hover:text-white hover:border-blush-500 transition-all duration-300 flex items-center justify-center gap-1"
      >
        Book This <ChevronRight size={12} />
      </button>
    </div>
  );
}

export default function Services({ navigate }) {
  const [activeTab, setActiveTab] = useState('pedicure');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (q) {
      // search across ALL categories
      return services.filter((s) =>
        s.name.toLowerCase().includes(q) || s.variant.toLowerCase().includes(q)
      );
    }
    return services.filter((s) => s.cat === activeTab);
  }, [activeTab, search]);

  return (
    <section id="services" className="py-16 md:py-24 bg-blush-gradient relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-blush-300/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-10 md:mb-14 reveal">
          <p className="font-script text-blush-400 text-2xl md:text-3xl mb-2">What We Offer</p>
          <div className="divider-gold" />
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="font-sans text-gray-500 max-w-xl mx-auto text-base md:text-lg">
            From relaxing spa pedicures to stunning nail art — every service designed with you in mind.
          </p>
        </div>

        {/* Search — redesigned */}
        <div className="max-w-md mx-auto mb-6 reveal">
          <div className="relative flex items-center bg-white rounded-2xl border border-blush-200 shadow-sm focus-within:border-blush-400 focus-within:shadow-glow transition-all duration-300 overflow-hidden">
            <span className="pl-4 pr-2 text-blush-400 flex-shrink-0">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
              </svg>
            </span>
            <input
              type="text"
              placeholder="Search services..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 py-3 pr-4 bg-transparent text-sm font-sans text-gray-700 placeholder-gray-400 focus:outline-none"
            />
            {search && (
              <button onClick={() => setSearch('')} className="pr-4 text-gray-400 hover:text-gray-600 flex-shrink-0 text-lg leading-none">×</button>
            )}
          </div>
        </div>

        {/* Category tabs — horizontal scroll on mobile */}
        <div className="mb-8 reveal">
          <div
            className="flex gap-2 overflow-x-auto pb-2 justify-start md:justify-center"
            style={{ scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch', flexWrap: 'nowrap' }}
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full font-sans font-semibold text-xs transition-all duration-300 border whitespace-nowrap flex-shrink-0 ${
                  activeTab === cat.id
                    ? 'tab-active border-transparent shadow-glow'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-blush-300 hover:text-blush-500'
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
          {filtered.map((s) => (
            <ServiceCard key={s.id} service={s} navigate={navigate} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-4xl mb-4">💅</p>
            <p className="font-serif text-gray-400 text-xl">No services found</p>
            <p className="font-sans text-gray-300 text-sm mt-1">Try a different keyword</p>
          </div>
        )}

        <div className="text-center mt-10 md:mt-16 reveal">
          <p className="font-sans text-gray-500 mb-4 text-sm">Not sure which service is right for you?</p>
          <a href="tel:5082793221" className="btn-luxury-outline inline-flex items-center gap-2">
            Call Us: (508) 279-3221
          </a>
        </div>
      </div>
    </section>
  );
}
