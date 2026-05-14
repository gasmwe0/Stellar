import React, { useState } from 'react';
import { X, ZoomIn, Camera } from 'lucide-react';

const galleryItems = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=500&q=80',
    fallback: 'from-pink-100 to-rose-200',
    label: 'Classic French Tips',
    tag: 'Manicure',
    height: 'tall',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=500&q=80',
    fallback: 'from-yellow-50 to-amber-100',
    label: 'Gold Glitter Gel',
    tag: 'Gel Nails',
    height: 'short',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1604654894574-66cce57e2f4c?auto=format&fit=crop&w=500&q=80',
    fallback: 'from-pink-100 to-pink-200',
    label: 'Floral Nail Art',
    tag: 'Nail Art',
    height: 'mid',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=500&q=80',
    fallback: 'from-blue-50 to-indigo-100',
    label: 'Luxury Pedicure',
    tag: 'Pedicure',
    height: 'tall',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=500&q=80',
    fallback: 'from-rose-50 to-pink-100',
    label: 'Pink Perfection',
    tag: 'Manicure',
    height: 'short',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1583577612013-4dde0f5da41e?auto=format&fit=crop&w=500&q=80',
    fallback: 'from-nude-50 to-nude-100',
    label: 'Nude Ombre',
    tag: 'Gel Nails',
    height: 'mid',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1542840410-049d75009c5c?auto=format&fit=crop&w=500&q=80',
    fallback: 'from-gray-100 to-gray-200',
    label: 'Matte Black Luxury',
    tag: 'Gel Nails',
    height: 'tall',
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=500&q=80',
    fallback: 'from-violet-100 to-purple-200',
    label: 'Spa Experience',
    tag: 'Pedicure',
    height: 'short',
  },
  {
    id: 9,
    src: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=500&q=80',
    fallback: 'from-red-50 to-rose-100',
    label: 'Red Glamour',
    tag: 'Classic',
    height: 'mid',
  },
  {
    id: 10,
    src: 'https://images.unsplash.com/photo-1560869713-da86a9ec0744?auto=format&fit=crop&w=500&q=80',
    fallback: 'from-green-50 to-emerald-100',
    label: 'Spring Collection',
    tag: 'Nail Art',
    height: 'tall',
  },
  {
    id: 11,
    src: 'https://images.unsplash.com/photo-1617722915396-1e7e6a3cc7d3?auto=format&fit=crop&w=500&q=80',
    fallback: 'from-sky-50 to-blue-100',
    label: 'Crystal Ombre',
    tag: 'Premium',
    height: 'short',
  },
  {
    id: 12,
    src: 'https://images.unsplash.com/photo-1470259078422-826894b933aa?auto=format&fit=crop&w=500&q=80',
    fallback: 'from-cyan-50 to-teal-100',
    label: 'Spa Relaxation',
    tag: 'Pedicure',
    height: 'mid',
  },
];

const tagColors = {
  Manicure: 'bg-blush-100 text-blush-600',
  'Gel Nails': 'bg-gold-300/20 text-gold-700',
  'Nail Art': 'bg-purple-100 text-purple-600',
  Premium: 'bg-blue-100 text-blue-600',
  Pedicure: 'bg-pink-100 text-pink-600',
  Classic: 'bg-red-100 text-red-600',
};

const heights = { tall: '260px', mid: '200px', short: '160px' };

function GalleryCard({ item, onClick }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className="gallery-item break-inside-avoid cursor-pointer relative group mb-4"
      onClick={() => onClick(item)}
    >
      <div
        className="relative rounded-2xl overflow-hidden shadow-sm hover:shadow-luxury transition-shadow duration-300 border border-white/80"
        style={{ height: heights[item.height] }}
      >
        {!imgFailed ? (
          <img
            src={item.src}
            alt={item.label}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${item.fallback} flex items-center justify-center`}>
            <p className="font-serif text-gray-500 font-semibold text-sm text-center px-3">{item.label}</p>
          </div>
        )}

        {/* Hover overlay */}
        <div className="gallery-overlay absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent flex flex-col items-center justify-end p-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-full bg-white/90 mb-2 shadow">
            <ZoomIn size={16} className="text-blush-600" />
          </div>
          <span className={`text-xs font-sans font-semibold px-3 py-1 rounded-full ${tagColors[item.tag] || 'bg-white/80 text-gray-700'}`}>
            {item.tag}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Gallery({ navigate }) {
  const [lightbox, setLightbox] = useState(null);
  const [lightboxFailed, setLightboxFailed] = useState(false);

  const openLightbox = (item) => {
    setLightboxFailed(false);
    setLightbox(item);
  };

  return (
    <section id="gallery" className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-10 md:mb-14 reveal">
          <p className="font-script text-blush-400 text-2xl md:text-3xl mb-2">Our Work</p>
          <div className="divider-gold" />
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Beauty Gallery
          </h2>
          <p className="font-sans text-gray-500 max-w-xl mx-auto text-base md:text-lg">
            Browse our portfolio of stunning nail art and spa services crafted by our expert technicians.
          </p>
          <div className="flex items-center justify-center gap-2 mt-4 text-blush-400">
            <Camera size={16} />
            <span className="text-sm font-sans">@stellarnailsspa</span>
          </div>
        </div>

        {/* Masonry grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 reveal">
          {galleryItems.map((item) => (
            <GalleryCard key={item.id} item={item} onClick={openLightbox} />
          ))}
        </div>

        {/* Lightbox */}
        {lightbox && (
          <div
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
            onClick={() => setLightbox(null)}
          >
            <div
              className="bg-white rounded-3xl overflow-hidden max-w-sm w-full shadow-luxury animate-scale-in relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image */}
              <div className="relative w-full aspect-square">
                {!lightboxFailed ? (
                  <img
                    src={lightbox.src}
                    alt={lightbox.label}
                    onError={() => setLightboxFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className={`w-full h-full bg-gradient-to-br ${lightbox.fallback} flex items-center justify-center`}>
                    <p className="font-serif text-gray-500 text-lg font-semibold">{lightbox.label}</p>
                  </div>
                )}
                <button
                  onClick={() => setLightbox(null)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-colors"
                >
                  <X size={16} />
                </button>
                <span className={`absolute bottom-3 left-3 text-xs font-sans font-semibold px-3 py-1 rounded-full ${tagColors[lightbox.tag] || 'bg-white/80 text-gray-700'}`}>
                  {lightbox.tag}
                </span>
              </div>
              {/* Info */}
              <div className="p-5">
                <h3 className="font-serif text-lg font-bold text-gray-900 mb-3">{lightbox.label}</h3>
                <button
                  onClick={() => {
                    setLightbox(null);
                    navigate('booking');
                  }}
                  className="btn-luxury w-full text-center"
                >
                  Book This Style
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Instagram CTA */}
        <div className="mt-10 md:mt-14 text-center reveal">
          <div className="inline-flex items-center gap-3 glass rounded-2xl px-6 md:px-8 py-4 border border-blush-100 shadow-sm">
            <Camera size={22} className="text-blush-500 flex-shrink-0" />
            <div className="text-left">
              <p className="font-sans font-semibold text-gray-800 text-sm">Follow us on Instagram</p>
              <p className="font-sans text-gray-400 text-xs">@stellarnailsspa · Daily nail inspiration</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
