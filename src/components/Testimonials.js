import React, { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Sarah M.',
    role: 'Regular Client',
    rating: 5,
    text: "Absolutely love this place! The VIP Honey Milk Pedicure is out of this world. My feet feel like silk after every visit. The staff is incredibly professional and the atmosphere is so calming and luxurious.",
    initials: 'SM',
    color: 'from-blush-400 to-blush-600',
  },
  {
    id: 2,
    name: 'Jessica L.',
    role: 'Nail Art Enthusiast',
    rating: 5,
    text: "I've been to many nail salons but Stellar Nails is on a completely different level. My gel manicure lasted 3 weeks without chipping! The nail art they created was exactly what I had in mind. 10/10!",
    initials: 'JL',
    color: 'from-pink-400 to-rose-500',
  },
  {
    id: 3,
    name: 'Amanda K.',
    role: 'Bride-to-Be',
    rating: 5,
    text: "Got my bridal nails done here and WOW. The team went above and beyond — they stayed late to make sure everything was perfect. The eyelash extensions were stunning too. I cried happy tears!",
    initials: 'AK',
    color: 'from-gold-400 to-gold-600',
  },
  {
    id: 4,
    name: 'Rachel T.',
    role: 'Monthly Member',
    rating: 5,
    text: "The Volcano Pedicure is my guilty pleasure — the hot stone massage combined with the volcanic mud treatment is heavenly. This salon truly understands what luxury means. I've been coming for 2 years!",
    initials: 'RT',
    color: 'from-purple-400 to-violet-500',
  },
  {
    id: 5,
    name: 'Nicole B.',
    role: 'First-Time Visitor',
    rating: 5,
    text: "Walked in skeptical, walked out obsessed! The hygiene standards are impeccable — everything is sterilized before your eyes. My Gel X nails look like they belong on a magazine cover. Already booked next month!",
    initials: 'NB',
    color: 'from-teal-400 to-emerald-500',
  },
  {
    id: 6,
    name: 'Priya S.',
    role: 'Loyal Customer',
    rating: 5,
    text: "The whole experience is therapeutic. From the warm welcome to the paraffin wax treatment, every moment feels indulgent. The staff remembers your preferences — it feels like a second home.",
    initials: 'PS',
    color: 'from-blue-400 to-indigo-500',
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={13}
          className={i <= rating ? 'text-gold-400 fill-gold-400' : 'text-gray-200 fill-gray-200'}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isAuto, setIsAuto] = useState(true);
  const [perView, setPerView] = useState(3);
  const containerRef = useRef(null);

  // Responsive: 1 on mobile, 2 on tablet, 3 on desktop
  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setPerView(1);
      else if (window.innerWidth < 1024) setPerView(2);
      else setPerView(3);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const maxIndex = Math.max(0, reviews.length - perView);

  useEffect(() => {
    if (!isAuto) return;
    const t = setInterval(() => {
      setCurrent((c) => (c >= maxIndex ? 0 : c + 1));
    }, 4500);
    return () => clearInterval(t);
  }, [isAuto, maxIndex]);

  // Touch/swipe support
  const touchStartX = useRef(null);
  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 40) {
      setIsAuto(false);
      if (dx > 0) setCurrent((c) => Math.min(maxIndex, c + 1));
      else setCurrent((c) => Math.max(0, c - 1));
    }
    touchStartX.current = null;
  };

  const prev = () => { setIsAuto(false); setCurrent((c) => Math.max(0, c - 1)); };
  const next = () => { setIsAuto(false); setCurrent((c) => Math.min(maxIndex, c + 1)); };

  const cardWidthPct = 100 / perView;
  const gapPx = 24;

  return (
    <section id="testimonials" className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-luxury-gradient" />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 30% 50%, rgba(224, 77, 144, 0.15) 0%, transparent 60%),
            radial-gradient(ellipse at 70% 50%, rgba(212, 160, 23, 0.08) 0%, transparent 60%)
          `,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-10 md:mb-14 reveal">
          <p className="font-script text-blush-300 text-2xl md:text-3xl mb-2">Kind Words</p>
          <div className="divider-gold" />
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-4">
            Client Love
          </h2>
          <p className="font-sans text-white/50 max-w-xl mx-auto text-base md:text-lg">
            Don't take our word for it — here's what our amazing clients have to say.
          </p>
          <div className="flex items-center justify-center gap-1 mt-4">
            {[1,2,3,4,5].map(i => (
              <Star key={i} size={18} className="text-gold-400 fill-gold-400" />
            ))}
            <span className="text-white/70 font-sans text-sm ml-2">5.0 · Google Reviews</span>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative reveal">
          <div
            ref={containerRef}
            className="overflow-hidden"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                gap: `${gapPx}px`,
                transform: `translateX(calc(-${current * cardWidthPct}% - ${current * gapPx}px))`,
              }}
            >
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="glass-dark rounded-3xl p-5 md:p-7 border border-white/10 flex-shrink-0 flex flex-col"
                  style={{ width: `calc(${cardWidthPct}% - ${gapPx * (perView - 1) / perView}px)` }}
                >
                  <Quote size={24} className="text-blush-400/40 mb-3 flex-shrink-0" />

                  <p className="font-sans text-white/75 leading-relaxed text-sm mb-5 flex-1 line-clamp-4">
                    "{review.text}"
                  </p>

                  <StarRating rating={review.rating} />

                  <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/10">
                    <div
                      className={`w-10 h-10 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white font-sans font-bold text-sm shadow-glow flex-shrink-0`}
                    >
                      {review.initials}
                    </div>
                    <div>
                      <p className="font-sans font-semibold text-white text-sm">{review.name}</p>
                      <p className="font-sans text-white/40 text-xs">{review.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              disabled={current === 0}
              className="w-10 h-10 rounded-full glass-dark border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-blush-400 transition-all disabled:opacity-30"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-2">
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setIsAuto(false); setCurrent(i); }}
                  className={`rounded-full transition-all duration-300 ${
                    current === i ? 'w-6 h-2.5 bg-blush-400' : 'w-2.5 h-2.5 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              disabled={current >= maxIndex}
              className="w-10 h-10 rounded-full glass-dark border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-blush-400 transition-all disabled:opacity-30"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
