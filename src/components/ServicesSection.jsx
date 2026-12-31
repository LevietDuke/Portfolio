import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CORE_EXPERTISE_CARDS } from '../data/profileData';

function StackingCard({ card, index, scrollYProgress }) {
  // Card slide-up and 3D depth scale-down ranges
  const yRanges = [
    { input: [0.0, 0.16], output: ['30%', '0%'] },
    { input: [0.22, 0.52], output: ['120%', '0%'] },
    { input: [0.55, 0.85], output: ['120%', '0%'] },
  ];

  const scaleRanges = [
    { input: [0.22, 0.52, 0.85], output: [1, 0.95, 0.9] },
    { input: [0.55, 0.85], output: [1, 0.95] },
    { input: [0.55, 1], output: [1, 1] },
  ];

  const opacityRanges = [
    { input: [0.0, 0.1], output: [0.85, 1] },
    { input: [0.2, 0.28], output: [0, 1] },
    { input: [0.52, 0.6], output: [0, 1] },
  ];

  const y = useTransform(scrollYProgress, yRanges[index].input, yRanges[index].output);
  const scale = useTransform(scrollYProgress, scaleRanges[index].input, scaleRanges[index].output);
  const opacity = useTransform(
    scrollYProgress,
    opacityRanges[index].input,
    opacityRanges[index].output
  );

  const isOrangeCard = card.bgClass === 'bg-brand-orange';

  return (
    <motion.article
      style={{
        y,
        scale,
        opacity,
        top: `${index * 40}px`,
        zIndex: index + 1,
      }}
      className={`absolute inset-x-0 h-[calc(100%-80px)] rounded-3xl ${card.bgClass} border border-white/15 shadow-[0_25px_70px_rgba(0,0,0,0.45)] overflow-hidden will-change-transform origin-top`}
    >
      {/* Background Video */}
      <video
        src={card.video}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
      />

      {/* Contrast scrim */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 pointer-events-none ${
          isOrangeCard
            ? 'bg-gradient-to-br from-brand-orange/70 via-brand-orange/40 to-brand-darkest/60'
            : 'bg-gradient-to-br from-black/30 via-transparent to-black/55'
        }`}
      />

      {/* Card Body */}
      <div className="relative z-10 h-full p-6 sm:p-8 md:p-10 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-4 mb-4">
            <span
              className={`text-xs md:text-sm font-bold uppercase tracking-[0.3em] ${
                isOrangeCard ? 'text-white/90' : 'text-brand-orange'
              }`}
            >
              {card.subtitle}
            </span>
            <span className="text-2xl md:text-3xl font-black tracking-tighter text-white/35">
              {card.number}
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight leading-tight text-white">
            {card.title}
          </h3>

          <p
            className={`mt-4 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl ${
              isOrangeCard ? 'text-white/95' : 'text-slate-200'
            }`}
          >
            {card.description}
          </p>
        </div>

        {/* Highlights Pills */}
        <div className="flex flex-wrap gap-2 pt-4">
          {card.highlights.map((tag) => (
            <span
              key={tag}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border ${
                isOrangeCard
                  ? 'bg-brand-darkest/30 border-white/25 text-white'
                  : 'bg-white/10 border-white/15 text-white/90'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function ServicesSection() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Subtle dark transition veil as user scrolls through Services toward dark Portfolio
  const bgOpacity = useTransform(scrollYProgress, [0, 0.25, 0.9, 1], [0, 0.72, 0.92, 1]);

  return (
    <section
      id="expertise"
      ref={containerRef}
      aria-label="Core Expertise"
      className="relative h-[300vh] -mt-[100vh] z-20"
    >
      <div className="sticky top-0 h-screen w-full flex items-center px-6 md:px-12 lg:px-20 overflow-hidden">
        {/* Smooth backdrop transition layer */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: bgOpacity }}
          className="absolute inset-0 bg-gradient-to-b from-brand-darker via-[#240d09] to-[#111111] pointer-events-none"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-14">
          {/* Left Static Column */}
          <div className="w-full md:w-5/12 space-y-4 md:space-y-6 pt-16 md:pt-0">
            <p className="text-sm md:text-lg font-bold uppercase tracking-[0.3em] text-brand-orange">
              Engineering Pillars
            </p>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-tight text-white">
              Our Core Expertise.
            </h2>
            <p className="text-base md:text-lg text-slate-200/90 leading-relaxed max-w-md">
              Bridging executive project management with hands-on industrial automation, precision
              fastening integration, and rigorous semiconductor &amp; camera module quality control.
            </p>

            {/* Key Metrics Strip */}
            <div className="hidden sm:grid grid-cols-3 gap-4 pt-4 border-t border-white/15 max-w-md">
              <div>
                <div className="text-2xl font-black text-white">PMP&reg;</div>
                <div className="text-xs uppercase tracking-widest text-slate-400 mt-0.5">
                  Certified PM
                </div>
              </div>
              <div>
                <div className="text-2xl font-black text-brand-orange">WEBER</div>
                <div className="text-xs uppercase tracking-widest text-slate-400 mt-0.5">
                  FDS &amp; Cleco
                </div>
              </div>
              <div>
                <div className="text-2xl font-black text-white">795</div>
                <div className="text-xs uppercase tracking-widest text-slate-400 mt-0.5">
                  TOEIC R&amp;L
                </div>
              </div>
            </div>
          </div>

          {/* Right Stacking Cards Wrapper */}
          <div className="w-full md:w-7/12 relative h-[54vh] md:h-[60vh]">
            {CORE_EXPERTISE_CARDS.map((card, index) => (
              <StackingCard
                key={card.id}
                card={card}
                index={index}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
