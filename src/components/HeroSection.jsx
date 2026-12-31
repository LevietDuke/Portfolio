import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { MEDIA, PROFILE } from '../data/profileData';

export default function HeroSection() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Global sticky wrapper exit animation (final 25%)
  const wrapperScale = useTransform(scrollYProgress, [0.75, 1], [1, 0.7]);
  const wrapperY = useTransform(scrollYProgress, [0.75, 1], ['0%', '-8%']);
  const wrapperRadius = useTransform(scrollYProgress, [0.75, 1], ['0px', '60px']);
  const wrapperOpacity = useTransform(scrollYProgress, [0.75, 1], [1, 0]);

  // Concentric circles scaling consecutively
  const circle1Scale = useTransform(scrollYProgress, [0, 0.48], [0.5, 5]);
  const circle2Scale = useTransform(scrollYProgress, [0.04, 0.48], [0.38, 4.4]);
  const circle2Opacity = useTransform(scrollYProgress, [0.3, 0.52], [1, 0]);
  const circle3Scale = useTransform(scrollYProgress, [0.08, 0.52], [0.26, 3.8]);
  const circle3Opacity = useTransform(scrollYProgress, [0.34, 0.56], [1, 0]);
  const circle4Scale = useTransform(scrollYProgress, [0.12, 0.56], [0.14, 3.2]);
  const circle4Opacity = useTransform(scrollYProgress, [0.38, 0.6], [1, 0]);

  // "B [O] X" giant typography fades out in first 5% of scroll
  const boxOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);
  const boxScale = useTransform(scrollYProgress, [0, 0.06], [1, 1.12]);

  // Content 1: fades in, slides y 50 -> 0 -> -50, fades out between 0.15 and 0.45
  const content1Opacity = useTransform(scrollYProgress, [0.15, 0.22, 0.38, 0.45], [0, 1, 1, 0]);
  const content1Y = useTransform(scrollYProgress, [0.15, 0.22, 0.38, 0.45], [50, 0, 0, -50]);

  // Content 2: fades in and slides up starting at 0.45 and stays visible
  const content2Opacity = useTransform(scrollYProgress, [0.45, 0.55], [0, 1]);
  const content2Y = useTransform(scrollYProgress, [0.45, 0.55], [50, 0]);
  const content2Pointer = useTransform(scrollYProgress, (v) => (v >= 0.44 ? 'auto' : 'none'));

  return (
    <section
      id="about"
      ref={containerRef}
      aria-label="Hero — DUC LE VIET"
      className="relative h-[400vh] z-10"
    >
      <motion.div
        style={{
          scale: wrapperScale,
          y: wrapperY,
          borderRadius: wrapperRadius,
          opacity: wrapperOpacity,
        }}
        className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-brand-darker will-change-transform shadow-[0_30px_90px_rgba(0,0,0,0.45)]"
      >
        {/* Background Video */}
        <video
          src={MEDIA.heroBgVideo}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
        />

        {/* Subtle radial vignette for text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(105,28,16,0.55)_100%)] pointer-events-none"
        />

        {/* Concentric Scaling Circles */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          {/* Circle 1 (Outermost): Brand Orange with embedded masked video */}
          <motion.div
            style={{ scale: circle1Scale }}
            className="absolute w-[50vmin] h-[50vmin] rounded-full bg-brand-orange overflow-hidden will-change-transform shadow-[0_0_90px_rgba(242,77,41,0.4)]"
          >
            <video
              src={MEDIA.heroCircleVideo}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover mix-blend-overlay opacity-50 pointer-events-none"
            />
          </motion.div>

          {/* Circle 2 */}
          <motion.div
            style={{ scale: circle2Scale, opacity: circle2Opacity }}
            className="absolute w-[42vmin] h-[42vmin] rounded-full bg-[#c93a1c] will-change-transform"
          />

          {/* Circle 3 */}
          <motion.div
            style={{ scale: circle3Scale, opacity: circle3Opacity }}
            className="absolute w-[34vmin] h-[34vmin] rounded-full bg-[#8c2510] will-change-transform"
          />

          {/* Circle 4 */}
          <motion.div
            style={{ scale: circle4Scale, opacity: circle4Opacity }}
            className="absolute w-[26vmin] h-[26vmin] rounded-full bg-[#521307] will-change-transform"
          />
        </div>

        {/* Giant "B [O] X" Typography Layer (fades out in first 5%) */}
        <motion.div
          style={{ opacity: boxOpacity, scale: boxScale }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 will-change-transform"
        >
          <span
            aria-hidden="true"
            className="absolute right-[50%] mr-[14vmin] text-[30vmin] font-black tracking-tighter leading-none text-white select-none drop-shadow-[0_12px_32px_rgba(0,0,0,0.28)]"
          >
            B
          </span>
          <span
            aria-hidden="true"
            className="absolute left-[50%] ml-[11vmin] text-[30vmin] font-black tracking-tighter leading-none text-white select-none drop-shadow-[0_12px_32px_rgba(0,0,0,0.28)]"
          >
            X
          </span>

          {/* Identity framing & scroll indicator */}
          <div className="absolute top-24 md:top-28 inset-x-0 text-center px-6">
            <p className="text-xs sm:text-sm md:text-base font-bold uppercase tracking-[0.3em] text-white/90">
              {PROFILE.fullName} &bull; {PROFILE.title}
            </p>
          </div>

          <div className="absolute bottom-8 md:bottom-12 inset-x-0 flex flex-col items-center gap-2 text-white/80">
            <span className="text-[11px] md:text-xs font-bold uppercase tracking-[0.35em]">
              Scroll to Explore
            </span>
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="w-5 h-5 text-white" />
            </motion.div>
          </div>
        </motion.div>

        {/* Content Reveal Sequence 1 (0.15 -> 0.45) */}
        <motion.div
          style={{ opacity: content1Opacity, y: content1Y }}
          className="relative z-30 max-w-5xl mx-auto px-6 text-center pointer-events-none will-change-transform"
        >
          <p className="text-sm md:text-lg font-bold uppercase tracking-[0.3em] text-white/80 mb-5">
            Engineering Beyond Limits
          </p>
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-tight text-white drop-shadow-[0_8px_30px_rgba(0,0,0,0.25)]">
            Think outside the box.
          </h2>
          <p className="mt-6 text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-medium">
            Delivering turnkey production line automation, WEBER FDS &amp; Cleco precision
            fastening architecture, and high-yield NPI engineering across Vietnam&apos;s flagship
            factories.
          </p>
        </motion.div>

        {/* Content Reveal Sequence 2 (0.45 -> end) */}
        <motion.div
          style={{
            opacity: content2Opacity,
            y: content2Y,
            pointerEvents: content2Pointer,
          }}
          className="absolute inset-0 z-30 flex items-center justify-center px-6 will-change-transform"
        >
          <div className="max-w-5xl mx-auto text-center">
            <p className="text-sm md:text-lg font-bold uppercase tracking-[0.3em] text-white/85 mb-4">
              {PROFILE.location} &bull; PMP&reg; Certified
            </p>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-tight text-white drop-shadow-[0_10px_35px_rgba(0,0,0,0.28)]">
              {PROFILE.fullName}
            </h1>
            <p className="mt-4 text-xl md:text-3xl font-bold tracking-tight text-white/95">
              {PROFILE.title}
            </p>
            <p className="mt-4 text-base md:text-lg text-white/85 max-w-2xl mx-auto">
              Elevating Brands. Defining Futures. — From WEBER FDS automation at VinFast and Cleco
              smart tooling to iPhone 15, 16 &amp; 17 front camera NPI at LG Innotek.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-brand-darkest font-bold uppercase tracking-widest text-sm shadow-[0_14px_40px_rgba(0,0,0,0.3)] hover:bg-brand-darkest hover:text-white border border-white/25 transition-all duration-300"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </a>
              <a
                href="#experience"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-black/25 backdrop-blur-md text-white font-bold uppercase tracking-widest text-sm border border-white/30 hover:bg-white/15 transition-all duration-300"
              >
                Featured Projects
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
