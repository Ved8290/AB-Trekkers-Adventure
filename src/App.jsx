import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ExperiencesPage from './pages/ExperiencesPage';
import DestinationsPage from './pages/DestinationsPage';
import DestinationDetailPage from './pages/DestinationDetailPage';
import UpcomingTreksPage from './pages/UpcomingTreksPage';
import GalleryPage from './pages/GalleryPage';
import SafetyPage from './pages/SafetyPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [booking, setBooking] = useState({ open: false, trek: '' });

  const openBooking = (trek = '') => setBooking({ open: true, trek });
  const closeBooking = () => setBooking({ open: false, trek: '' });

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar onOpenBooking={openBooking} />
      <main>
        <Routes>
          <Route path="/" element={<HomePage onOpenBooking={openBooking} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/experiences" element={<ExperiencesPage onOpenBooking={openBooking} />} />
          <Route path="/destinations" element={<DestinationsPage />} />
          <Route path="/treks/:slug" element={<DestinationDetailPage onOpenBooking={openBooking} />} />
          <Route path="/upcoming-treks" element={<UpcomingTreksPage onOpenBooking={openBooking} />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/safety" element={<SafetyPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage onOpenBooking={openBooking} />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <BookingModal isOpen={booking.open} initialTrek={booking.trek} onClose={closeBooking} />
    </BrowserRouter>
  );
}
