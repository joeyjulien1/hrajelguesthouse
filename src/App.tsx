import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MoodSection } from './components/MoodSection';
import { GuesthousesSection } from './components/GuesthousesSection';
import { BookingSection } from './components/BookingSection';
import { AboutSection } from './components/AboutSection';
import { HouseRulesSection } from './components/HouseRulesSection';
import { Footer } from './components/Footer';
import { ParallaxBanner } from './components/ParallaxBanner';
import { MobileBookBar } from './components/MobileBookBar';

export function App() {
  const [selectedGuesthouse, setSelectedGuesthouse] = useState('Guest House 1');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleCheckInChange = useCallback(
    (value: string) => {
      setCheckIn(value);
      if (checkOut && value && checkOut <= value) {
        setCheckOut('');
      }
    },
    [checkOut]
  );

  const handleBookFromCard = useCallback(
    (guesthouseName: string) => {
      setSelectedGuesthouse(guesthouseName);
      scrollToSection('booking');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen bg-[#F6F2EA] text-[#1C1B19]">
      <Navbar onNavigate={scrollToSection} />

      <main>
        {/* 1. Hero Section — Desktop full-bleed & dedicated art-directed Mobile composition */}
        <Hero
          selectedGuesthouse={selectedGuesthouse}
          onSelectGuesthouse={setSelectedGuesthouse}
          checkIn={checkIn}
          checkOut={checkOut}
          onCheckInChange={handleCheckInChange}
          onCheckOutChange={setCheckOut}
          onExplore={() => scrollToSection('guesthouses')}
          onBookStay={() => scrollToSection('booking')}
        />

        {/* 2. Mood Section — Immediately below Hero, native vertical cinema framing */}
        <MoodSection />

        {/* 3. Guesthouses Section — Four stationary independent 2-second slideshow cards */}
        <GuesthousesSection onSelectGuesthouse={handleBookFromCard} />

        {/* Full-bleed parallax photo band */}
        <ParallaxBanner onBook={() => scrollToSection('booking')} />

        {/* 4. Booking Experience — Guesthouse selector, date validation & WhatsApp redirect */}
        <BookingSection
          selectedGuesthouse={selectedGuesthouse}
          onSelectGuesthouse={setSelectedGuesthouse}
          checkIn={checkIn}
          checkOut={checkOut}
          onCheckInChange={handleCheckInChange}
          onCheckOutChange={setCheckOut}
        />

        {/* 5. About Section — Editorial parallax split layout */}
        <AboutSection />

        {/* 6. House Rules Section — Staggered editorial guidelines */}
        <HouseRulesSection />

      </main>

      {/* 8. Footer */}
      <Footer onNavigate={scrollToSection} />

      {/* Phone-only sticky booking bar */}
      <MobileBookBar onBook={() => scrollToSection('booking')} />
    </div>
  );
}

export default App;
