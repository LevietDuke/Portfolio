import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/profileData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <nav
        aria-label="Primary navigation"
        className={`fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] md:w-[calc(100%-3rem)] max-w-7xl rounded-full px-5 md:px-8 py-3 md:py-4 transition-all duration-500 ${
          scrolled
            ? 'bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_12px_40px_rgba(0,0,0,0.35)]'
            : 'bg-transparent border border-transparent drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]'
        }`}
      >
        <div className="flex items-center">
          {/* Logo */}
          <a
            href="#about"
            className="mr-auto text-2xl md:text-3xl font-black tracking-tighter leading-none select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-md"
            aria-label={`${PROFILE.fullName} — Home`}
          >
            <span className="text-white">{PROFILE.brandFirst}</span>
            <span className="text-white/70 ml-1.5">{PROFILE.brandSecond}</span>
          </a>

          {/* Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center gap-8 mr-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-xs font-bold uppercase tracking-[0.25em] text-white/90 hover:text-brand-orange transition-colors duration-300 focus:outline-none focus-visible:text-brand-orange"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Menu Trigger Icon */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="fullscreen-nav-menu"
            className="p-2 rounded-full text-white hover:text-brand-orange hover:bg-white/10 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
          >
            <Menu className="w-6 h-6" strokeWidth={2.25} />
          </button>
        </div>
      </nav>

      {/* Full-Screen Dark Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="fullscreen-nav-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Full screen navigation"
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] bg-brand-darkest text-white flex flex-col justify-between p-6 md:p-12 overflow-y-auto"
          >
            {/* Overlay Top Bar */}
            <div className="w-full max-w-7xl mx-auto flex items-center justify-between">
              <a
                href="#about"
                onClick={() => setMenuOpen(false)}
                className="text-2xl md:text-3xl font-black tracking-tighter leading-none"
              >
                <span className="text-white">{PROFILE.brandFirst}</span>
                <span className="text-white/70 ml-1.5">{PROFILE.brandSecond}</span>
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-3 rounded-full border border-white/20 text-white hover:bg-brand-orange hover:border-brand-orange transition-colors duration-300"
              >
                <X className="w-6 h-6" strokeWidth={2.25} />
              </button>
            </div>

            {/* Slide-In Vertical Links */}
            <div className="w-full max-w-7xl mx-auto my-auto py-10">
              <ul className="flex flex-col gap-4 md:gap-6">
                {NAV_LINKS.map((link, idx) => (
                  <li key={link.href} className="overflow-hidden">
                    <motion.a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      initial={{ y: '-100%', opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: '-100%', opacity: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.12 + idx * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={{ scale: 1.04, x: 14 }}
                      className="inline-flex items-baseline gap-4 md:gap-6 text-4xl md:text-6xl font-black tracking-tighter uppercase text-white hover:text-brand-orange transition-colors duration-300 origin-left"
                    >
                      <span className="text-sm md:text-base font-bold tracking-widest text-brand-orange">
                        0{idx + 1}
                      </span>
                      <span>{link.label}</span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Overlay Footer Contact Bar */}
            <div className="w-full max-w-7xl mx-auto pt-6 border-t border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm text-white/80">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-brand-orange" />
                  {PROFILE.location}
                </span>
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-brand-orange transition-colors"
                >
                  <Phone className="w-4 h-4 text-brand-orange" />
                  {PROFILE.phone}
                </a>
                <a
                  href={PROFILE.emailHref}
                  className="inline-flex items-center gap-2 hover:text-brand-orange transition-colors"
                >
                  <Mail className="w-4 h-4 text-brand-orange" />
                  {PROFILE.email}
                </a>
              </div>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-widest text-xs text-white hover:text-brand-orange transition-colors"
              >
                LinkedIn Profile
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
