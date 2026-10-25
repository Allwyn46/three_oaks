import React, { useState, useRef } from 'react';
import { LenisProvider } from './hooks/useLenis';
import { useStudioAnimations } from './hooks/useStudioAnimations';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { ClientMarquee } from './components/sections/ClientMarquee';
import { WorkSection } from './components/sections/WorkSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { PlansSection } from './components/sections/PlansSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { FaqSection } from './components/sections/FaqSection';
import { CtaSection } from './components/sections/CtaSection';
import { BookCallModal } from './components/ui/BookCallModal';

const StudioAppContent: React.FC = () => {
  const [isBookCallOpen, setIsBookCallOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Activate GSAP scroll-triggered restrained animations
  useStudioAnimations(containerRef);

  return (
    <div
      ref={containerRef}
      className="bg-black font-sans text-on-surface antialiased selection:bg-primary-container selection:text-text-primary min-h-screen flex flex-col justify-between"
    >
      {/* Fixed Navigation Header */}
      <Navbar onBookCallClick={() => setIsBookCallOpen(true)} />

      {/* Main Content Area */}
      <main className="w-full pt-20 bg-black flex-grow">
        <div className="flex flex-col w-full bg-black text-on-surface">
          {/* 1. Hero Section */}
          <HeroSection onBookCallClick={() => setIsBookCallOpen(true)} />

          {/* 2. Logo Strip / Brands Marquee */}
          <ClientMarquee />

          {/* 3. Works Section */}
          <WorkSection onProjectClick={() => setIsBookCallOpen(true)} />

          {/* 4. Services Section */}
          <ServicesSection />

          {/* 5. Plans Section */}
          <PlansSection onSelectPlan={() => setIsBookCallOpen(true)} />

          {/* 6. Testimonials Section */}
          <TestimonialsSection />

          {/* 7. FAQs Section */}
          <FaqSection onBookCallClick={() => setIsBookCallOpen(true)} />

          {/* 8. Final CTA: Let's Meet! */}
          <CtaSection onBookCallClick={() => setIsBookCallOpen(true)} />
        </div>
      </main>

      {/* Giant Wordmark Studio Footer */}
      <Footer />

      {/* Interactive Front-end Book a Call Modal */}
      <BookCallModal isOpen={isBookCallOpen} onClose={() => setIsBookCallOpen(false)} />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LenisProvider>
      <StudioAppContent />
    </LenisProvider>
  );
};

export default App;
