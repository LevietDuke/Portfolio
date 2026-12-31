import React, { useState } from 'react';
import { ArrowUpRight, Expand } from 'lucide-react';
import { FEATURED_WORK } from '../data/profileData';

export default function PortfolioSection({ onOpenLightbox }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [gallerySelection, setGallerySelection] = useState({});

  return (
    <section
      id="experience"
      aria-label="Featured Work & Engineering Milestones"
      className="relative min-h-screen bg-[#111111] py-24 md:py-32 px-6 md:px-12 lg:px-20 z-30 flex flex-col justify-center"
    >
      <div className="w-full max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm md:text-lg font-bold uppercase tracking-[0.3em] text-brand-orange mb-3">
              Featured Work
            </p>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-tight text-white">
              Flagship Engineering Impact.
            </h2>
          </div>
          <p className="text-base md:text-lg text-slate-400 max-w-md">
            Hover or select any milestone to explore WEBER FDS systems, Cleco assembly power tools,
            and Apple NPI camera module engineering breakthroughs.
          </p>
        </div>

        {/* Interactive Responsive Accordion */}
        <div
          className="flex flex-col md:flex-row gap-3 md:gap-4 h-[78vh] md:h-[64vh] w-full"
          role="list"
          aria-label="Featured engineering projects"
        >
          {FEATURED_WORK.map((item, idx) => {
            const isActive = activeIndex === idx;
            const hasGallery = item.gallery && item.gallery.length > 0;
            const selectedPhotoIdx = gallerySelection[item.id] ?? 0;
            const displayImage = hasGallery ? item.gallery[selectedPhotoIdx].src : item.image;

            return (
              <div
                key={item.id}
                role="listitem"
                tabIndex={0}
                aria-expanded={isActive}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                className={`group relative overflow-hidden rounded-3xl cursor-pointer border transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                  isActive
                    ? 'flex-[4] md:flex-[5] border-brand-orange/60 shadow-[0_20px_60px_rgba(0,0,0,0.65)]'
                    : 'flex-[1] border-white/10 hover:border-white/25'
                }`}
              >
                {/* Project Image */}
                <img
                  src={displayImage}
                  alt={item.title}
                  loading="lazy"
                  className={`absolute inset-0 w-full h-full object-cover ${
                    item.imagePosition || 'object-center'
                  } transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] pointer-events-none ${
                    isActive ? 'opacity-100 blur-none scale-105' : 'opacity-50 blur-sm scale-100'
                  }`}
                />

                {/* Dark Overlay & Readability Scrim */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] pointer-events-none ${
                    isActive
                      ? 'bg-gradient-to-t from-black/95 via-black/45 to-black/20'
                      : 'bg-black/65'
                  }`}
                />

                {/* Inactive Compact Label */}
                <div
                  className={`absolute inset-0 p-4 md:p-6 flex md:flex-col items-center justify-between transition-opacity duration-500 ${
                    isActive ? 'opacity-0 pointer-events-none' : 'opacity-100'
                  }`}
                >
                  <span className="text-xs md:text-sm font-black tracking-widest text-brand-orange">
                    {item.index}
                  </span>
                  <span className="text-sm md:text-base font-bold uppercase tracking-widest text-white/90 whitespace-normal md:whitespace-nowrap md:[writing-mode:vertical-rl] md:rotate-180">
                    {item.shortTitle}
                  </span>
                  <span className="hidden md:block w-2 h-2 rounded-full bg-white/40" />
                </div>

                {/* Active Expanded Content */}
                <div
                  className={`relative z-10 h-full p-5 sm:p-7 md:p-9 flex flex-col justify-between transition-all duration-500 ${
                    isActive
                      ? 'opacity-100 translate-y-0 delay-100'
                      : 'opacity-0 translate-y-4 pointer-events-none'
                  }`}
                >
                  {/* Top Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-orange/90 text-white text-xs font-bold uppercase tracking-widest whitespace-normal md:whitespace-nowrap">
                      <span>{item.index}</span>
                      <span>&bull;</span>
                      <span>{item.category}</span>
                    </span>

                    <div className="flex items-center gap-2">
                      {hasGallery && onOpenLightbox && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenLightbox(
                              item.gallery.map((g) => ({
                                src: g.src,
                                title: item.shortTitle,
                                caption: g.caption,
                              })),
                              selectedPhotoIdx
                            );
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/55 hover:bg-brand-orange backdrop-blur-md border border-white/25 text-white text-xs font-bold uppercase tracking-wider transition-colors"
                        >
                          <Expand className="w-3.5 h-3.5" />
                          <span>
                            {item.gallery.length > 1
                              ? `Photos (${item.gallery.length})`
                              : 'Full Photo'}
                          </span>
                        </button>
                      )}
                      <span className="text-xs font-semibold uppercase tracking-widest text-white/80 bg-black/45 backdrop-blur-md px-3 py-1 rounded-full border border-white/15 whitespace-normal md:whitespace-nowrap">
                        {item.period}
                      </span>
                    </div>
                  </div>

                  {/* Bottom Details */}
                  <div className="max-w-2xl">
                    {/* Interactive photo switcher when multiple project photos exist (e.g. WEBER FDS 4.1 & 4.2) */}
                    {hasGallery && item.gallery.length > 1 && (
                      <div className="mb-3 flex items-center gap-2">
                        {item.gallery.map((photo, pIdx) => (
                          <button
                            key={photo.src}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setGallerySelection((prev) => ({ ...prev, [item.id]: pIdx }));
                            }}
                            aria-label={`Preview photo ${pIdx + 1}`}
                            className={`relative h-12 w-16 rounded-xl overflow-hidden border-2 transition-all ${
                              selectedPhotoIdx === pIdx
                                ? 'border-brand-orange scale-105 shadow-lg'
                                : 'border-white/30 opacity-70 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={photo.src}
                              alt={photo.caption}
                              className="w-full h-full object-cover object-top"
                            />
                          </button>
                        ))}
                      </div>
                    )}

                    <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-brand-orange mb-2 whitespace-normal md:whitespace-nowrap">
                      {item.organization}
                    </p>
                    <h3 className="text-xl sm:text-2xl md:text-4xl font-black tracking-tight leading-tight text-white whitespace-normal">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-slate-200/95 leading-relaxed line-clamp-3 md:line-clamp-none">
                      {item.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {item.metrics.map((metric) => (
                        <span
                          key={metric}
                          className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 backdrop-blur-md border border-white/20 text-white whitespace-normal md:whitespace-nowrap"
                        >
                          {metric}
                        </span>
                      ))}
                      <a
                        href="#career-timeline"
                        onClick={(e) => e.stopPropagation()}
                        className="ml-auto inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-brand-orange hover:text-white transition-colors"
                      >
                        Full Details
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
