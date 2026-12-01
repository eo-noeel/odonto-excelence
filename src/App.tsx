import { MotionConfig } from 'motion/react';
import { useState } from 'react';
import { AboutClinicSection } from './components/AboutClinicSection';
import { BookingModal } from './components/BookingModal';
import { ComfortCollageSection } from './components/ComfortCollageSection';
import { ExperienceCarouselSection } from './components/ExperienceCarouselSection';
import { HeroSection } from './components/HeroSection';
import { LocationAndFooterSection } from './components/LocationAndFooterSection';
import { MarqueeStrip } from './components/MarqueeStrip';
import { Navbar } from './components/Navbar';
import { ProceduresBentoSection } from './components/ProceduresBentoSection';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedObjective, setSelectedObjective] = useState<string | undefined>(undefined);

  const openBooking = (objective?: string) => {
    setSelectedObjective(objective);
    setBookingOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#0F172A]">
        <Navbar onBookClick={() => openBooking()} />
        <main>
          <HeroSection onBookClick={() => openBooking()} />
          <MarqueeStrip />
          <AboutClinicSection />
          <ProceduresBentoSection onBookProcedure={(title) => openBooking(title)} />
          <MarqueeStrip />
          <ComfortCollageSection onBookClick={() => openBooking()} />
          <ExperienceCarouselSection onBookClick={() => openBooking()} />
          <LocationAndFooterSection onBookClick={() => openBooking()} />
        </main>
        <BookingModal
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          initialObjective={selectedObjective}
        />
      </div>
    </MotionConfig>
  );
}
