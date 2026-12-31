import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import PortfolioSection from './components/PortfolioSection';
import CredentialsSection from './components/CredentialsSection';
import FooterSection from './components/FooterSection';
import ImageLightbox from './components/ImageLightbox';

export default function App() {
  const [lightbox, setLightbox] = useState({ items: [], index: null });

  const openLightbox = (items, index = 0) => {
    setLightbox({ items, index });
  };

  const closeLightbox = () => {
    setLightbox({ items: [], index: null });
  };

  const navigateLightbox = (nextIndex) => {
    setLightbox((prev) => ({ ...prev, index: nextIndex }));
  };

  return (
    <div className="relative min-h-screen bg-brand-darker text-white font-sans">
      {/* Global Fixed Background Grid Pattern Overlay */}
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-grid-pattern opacity-10 pointer-events-none z-[5]"
      />

      {/* Responsive Floating Pill Navbar + Fullscreen Overlay */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        <HeroSection />
        <ServicesSection />
        <PortfolioSection onOpenLightbox={openLightbox} />
        <CredentialsSection onOpenLightbox={openLightbox} />
      </main>

      {/* Knockout Video Mask Footer */}
      <FooterSection />

      {/* Interactive Photo & Certificate Lightbox */}
      <ImageLightbox
        items={lightbox.items}
        currentIndex={lightbox.index}
        onClose={closeLightbox}
        onNavigate={navigateLightbox}
      />
    </div>
  );
}
