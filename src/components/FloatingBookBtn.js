import React, { useState, useEffect } from 'react';
import { CalendarPlus } from 'lucide-react';

export default function FloatingBookBtn({ navigate }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (!visible) return null;
  return (
    <button
      onClick={() => navigate('booking')}
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 inline-flex flex-row items-center gap-2 animate-scale-in whitespace-nowrap rounded-full font-sans font-semibold text-sm text-white"
      style={{
        padding: '12px 20px',
        background: 'linear-gradient(135deg, #e04d90, #ce2f74)',
        boxShadow: '0 8px 30px rgba(224, 77, 144, 0.4)',
      }}
    >
      <CalendarPlus size={17} />
      <span>Book Now</span>
    </button>
  );
}
