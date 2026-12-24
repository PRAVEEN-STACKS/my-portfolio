import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  X,
} from 'lucide-react';
import { content, type Achievement } from '../data/content';
import { Reveal, SectionLabel, useModalAccessibility } from './ui';

export function Achievements() {
  const [selected, setSelected] = useState<Achievement | null>(null);
  const [photoIdx, setPhotoIdx] = useState(0);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const closeModal = () => setSelected(null);
  const modalRef = useModalAccessibility(
    selected !== null,
    closeModal,
    triggerRef.current
  );

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setPhotoIdx((i) => (i + 1) % selected.photos.length);
      } else if (e.key === 'ArrowLeft') {
        setPhotoIdx(
          (i) => (i - 1 + selected.photos.length) % selected.photos.length
        );
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [selected]);

  const openAchievement = (item: Achievement, btn: HTMLButtonElement) => {
    triggerRef.current = btn;
    setPhotoIdx(0);
    setSelected(item);
  };

  return (
    <section
      id="achievements"
      className="relative mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 py-24 sm:py-32"
    >
      <SectionLabel left="03 / ACHIEVEMENTS" right="HACKATHONS · 2026" />

      <div className="mt-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <Reveal>
          <h2 className="font-display text-[clamp(3.2rem,8vw,6.2rem)] uppercase leading-[0.88] text-cream">
            <span className="block">TRACK</span>
            <span className="block text-fire">RECORD.</span>
          </h2>
          <p className="mt-4 max-w-lg text-sm sm:text-base text-muted">
            {content.achievementsSubtitle}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="lg:text-right">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            OPEN A CARD FOR PHOTOS &amp; CERTIFICATES
          </p>
        </Reveal>
      </div>

      {/* Bento-style Photo Cards Grid */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
        {content.achievements.map((item, idx) => {
          const isFirst = idx === 0;
          return (
            <Reveal
              key={item.id}
              delay={idx * 0.08}
              className={
                isFirst
                  ? 'md:col-span-2 lg:col-span-7'
                  : idx === 1
                  ? 'lg:col-span-5'
                  : 'md:col-span-2 lg:col-span-12'
              }
            >
              <button
                type="button"
                onClick={(e) => openAchievement(item, e.currentTarget)}
                className={`group relative w-full overflow-hidden rounded-3xl border border-cream/10 bg-ink-2 text-left transition-all duration-500 hover:border-fire/60 hover:-translate-y-1 cursor-pointer ${
                  isFirst
                    ? 'min-h-[380px] sm:min-h-[440px]'
                    : idx === 1
                    ? 'min-h-[380px] sm:min-h-[440px]'
                    : 'min-h-[280px] sm:min-h-[320px]'
                }`}
              >
                <img
                  src={item.photos[0].src}
                  alt={item.photos[0].alt}
                  width={1200}
                  height={750}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Dark bottom gradient overlay */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-ink via-ink/65 to-ink/15 transition-opacity duration-300 group-hover:via-ink/55"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex h-full min-h-[inherit] flex-col justify-between p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-full bg-fire px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-cream">
                      {item.rank}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-fire bg-ink/60 backdrop-blur-sm rounded-full px-3 py-1 border border-cream/10">
                      {item.date}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] uppercase leading-[0.94] text-cream group-hover:text-cream">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 max-w-xl text-sm text-cream/75">
                      {item.shortLine}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-cream/15">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-cream/80">
                        <MapPin className="h-3.5 w-3.5 text-fire" aria-hidden="true" />
                        {item.venue}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-cream group-hover:text-fire transition-colors">
                        {item.photos.length} PHOTOS
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            </Reveal>
          );
        })}
      </div>

      {/* Full-Screen Gallery Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/90 p-4 sm:p-6 backdrop-blur-lg"
            onClick={closeModal}
          >
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-label={`${selected.title} photo gallery`}
              tabIndex={-1}
              onClick={(e) => e.stopPropagation()}
              initial={
                shouldReduceMotion
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.94, y: 16 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0, scale: 1 }
                  : { opacity: 0, scale: 0.96, y: 10 }
              }
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex w-full max-w-5xl flex-col rounded-3xl border border-cream/15 bg-ink-2 p-5 sm:p-7 shadow-[0_32px_90px_rgba(0,0,0,0.85)] max-h-[92vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-cream/10">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span className="rounded-full bg-fire px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-cream">
                      {selected.rank}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                      {selected.date} · {selected.venue}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-4xl uppercase text-cream leading-none">
                    {selected.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close gallery"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-fire hover:text-fire cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Photo Viewer */}
              <div className="relative mt-5 overflow-hidden rounded-2xl border border-cream/10 bg-ink aspect-[16/10]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selected.photos[photoIdx].src + photoIdx}
                    src={selected.photos[photoIdx].src}
                    alt={selected.photos[photoIdx].alt}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>

                {selected.photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous photo"
                      onClick={() =>
                        setPhotoIdx(
                          (i) =>
                            (i - 1 + selected.photos.length) %
                            selected.photos.length
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 bg-ink/75 text-cream backdrop-blur-sm transition-colors hover:border-fire hover:bg-fire cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next photo"
                      onClick={() =>
                        setPhotoIdx((i) => (i + 1) % selected.photos.length)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 bg-ink/75 text-cream backdrop-blur-sm transition-colors hover:border-fire hover:bg-fire cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {/* Caption + Thumbnail Dots */}
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="font-serif italic text-lg sm:text-xl text-cream/90">
                  {selected.photos[photoIdx].caption}
                </p>

                <div className="flex items-center gap-2 shrink-0">
                  {selected.photos.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`View photo ${idx + 1}`}
                      onClick={() => setPhotoIdx(idx)}
                      className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === photoIdx
                          ? 'w-7 bg-fire'
                          : 'w-2.5 bg-cream/25 hover:bg-cream/55'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
