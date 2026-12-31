import React from 'react';
import { ArrowUpRight, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { MEDIA, PROFILE } from '../data/profileData';

export default function FooterSection() {
  return (
    <footer
      id="contact"
      aria-label="Contact & Footer"
      className="relative h-screen min-h-[640px] bg-brand-darkest flex flex-col justify-between overflow-hidden z-40"
    >
      {/* Top Status Bar */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 pt-24 md:pt-28 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs sm:text-sm md:text-base font-bold uppercase tracking-[0.3em] text-white/75">
          {PROFILE.fullName} &mdash; {PROFILE.title}
        </p>
        <a
          href={PROFILE.emailHref}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-brand-orange hover:text-white transition-colors duration-300"
        >
          <span>Start a Conversation</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* Video Knockout Text Mask */}
      <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
        <div className="relative w-full h-full flex items-center justify-center mix-blend-screen isolate">
          {/* Background Video playing inside the letters */}
          <video
            src={MEDIA.footerVideo}
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />

          {/* Black multiply mask with giant white knockout text */}
          <div className="relative z-10 w-full h-full flex items-center justify-center bg-black mix-blend-multiply px-4">
            <a
              href={PROFILE.emailHref}
              aria-label={`Email ${PROFILE.fullName} at ${PROFILE.email}`}
              className="text-[12vw] font-black tracking-tighter leading-none text-white hover:text-brand-orange transition-colors duration-500 select-none text-center"
            >
              LET&apos;S TALK.
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Responsive Contact Links */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 pb-8 pt-6 border-t border-white/15">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/80">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-7">
            <span className="inline-flex items-center gap-2 text-white/90">
              <MapPin className="w-4 h-4 text-brand-orange shrink-0" />
              <span>{PROFILE.location}</span>
            </span>

            <a
              href={PROFILE.phoneHref}
              className="inline-flex items-center gap-2 hover:text-brand-orange transition-colors duration-300"
            >
              <Phone className="w-4 h-4 text-brand-orange shrink-0" />
              <span>{PROFILE.phone}</span>
            </a>

            <a
              href={PROFILE.emailHref}
              className="inline-flex items-center gap-2 hover:text-brand-orange transition-colors duration-300"
            >
              <Mail className="w-4 h-4 text-brand-orange shrink-0" />
              <span>{PROFILE.email}</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-brand-orange transition-colors duration-300"
            >
              <Linkedin className="w-4 h-4 text-brand-orange shrink-0" />
              <span>{PROFILE.linkedinLabel}</span>
            </a>
          </div>

          <p className="text-xs uppercase tracking-[0.25em] text-white/60">
            &copy; {new Date().getFullYear()} {PROFILE.fullName}
          </p>
        </div>
      </div>
    </footer>
  );
}
