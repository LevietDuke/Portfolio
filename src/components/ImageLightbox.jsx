import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function ImageLightbox({ items, currentIndex, onClose, onNavigate }) {
  const isOpen = Array.isArray(items) && items.length > 0 && currentIndex !== null;
  const activeItem = isOpen ? items[currentIndex] : null;
  const hasMultiple = isOpen && items.length > 1;

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % items.length);
      }
      if (hasMultiple && e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, hasMultiple, currentIndex, items, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && activeItem && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title || 'Image preview'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl flex items-center justify-between gap-4 mb-4"
          >
            <div className="min-w-0">
              {activeItem.title && (
                <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-brand-orange truncate">
                  {activeItem.title}
                </p>
              )}
              {activeItem.caption && (
                <p className="text-sm sm:text-base text-white/90 mt-0.5 line-clamp-2">
                  {activeItem.caption}
                </p>
              )}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {hasMultiple && (
                <span className="text-xs font-bold uppercase tracking-widest text-white/60">
                  {currentIndex + 1} / {items.length}
                </span>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="p-2.5 rounded-full bg-white/10 border border-white/20 text-white hover:bg-brand-orange hover:border-brand-orange transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Image Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl flex items-center justify-center"
          >
            {hasMultiple && (
              <button
                type="button"
                onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
                aria-label="Previous image"
                className="absolute left-2 sm:left-4 z-10 p-3 rounded-full bg-black/60 border border-white/20 text-white hover:bg-brand-orange hover:border-brand-orange transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <motion.img
              key={activeItem.src}
              src={activeItem.src}
              alt={activeItem.caption || activeItem.title || 'Preview'}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="max-h-[76vh] max-w-full w-auto object-contain rounded-2xl border border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.75)] bg-[#111]"
            />

            {hasMultiple && (
              <button
                type="button"
                onClick={() => onNavigate((currentIndex + 1) % items.length)}
                aria-label="Next image"
                className="absolute right-2 sm:right-4 z-10 p-3 rounded-full bg-black/60 border border-white/20 text-white hover:bg-brand-orange hover:border-brand-orange transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Thumbnails Strip when multiple */}
          {hasMultiple && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-4 flex items-center gap-3 overflow-x-auto max-w-full py-1"
            >
              {items.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => onNavigate(idx)}
                  className={`relative h-14 w-20 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                    idx === currentIndex
                      ? 'border-brand-orange scale-105 opacity-100'
                      : 'border-white/20 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.title || `Photo ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
