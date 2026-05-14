import React, { useEffect, useState } from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingBookBtn from './components/FloatingBookBtn';
import BookingPage from './pages/BookingPage';

export default function App() {
  const [page, setPage] = useState('home'); // 'home' | 'booking'
  const [bookingServiceId, setBookingServiceId] = useState(null);

  const navigate = (target, serviceId = null) => {
    setBookingServiceId(serviceId);
    setPage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Scroll-reveal observer for home page
  useEffect(() => {
    if (page !== 'home') return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.12 }
    );
    const timer = setTimeout(() => {
      document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    }, 100);
    return () => { clearTimeout(timer); observer.disconnect(); };
  }, [page]);

  if (page === 'booking') {
    return (
      <BookingPage
        preselectedServiceId={bookingServiceId}
        onBack={() => navigate('home')}
      />
    );
  }

  return (
    <div className="overflow-x-hidden">
      <Navbar navigate={navigate} />
      <Hero navigate={navigate} />
      <About />
      <Services navigate={navigate} />
      <Gallery navigate={navigate} />
      <Testimonials />
      <Contact navigate={navigate} />
      <Footer navigate={navigate} />
      <FloatingBookBtn navigate={navigate} />
    </div>
  );
}
