import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { content } from '../data/content';
import { Reveal, SectionLabel } from './ui';

export function Skills() {
  // Open the Languages row (index 0) by default
  const [openIdx, setOpenIdx] = useState<number>(0);
  const shouldReduceMotion = useReducedMotion();

  const renderRibbonItems = (prefix: string) =>
    content.ribbonSkills.map((skill, idx) => (
      <span
        key={`${prefix}-${idx}`}
        className="inline-flex items-center gap-7 sm:gap-10 pr-7 sm:pr-10 shrink-0"
      >
        <span className="font-display text-2xl sm:text-4xl md:text-5xl uppercase tracking-[0.04em] whitespace-nowrap">
          {skill}
        </span>
        <span className="text-base sm:text-xl leading-none" aria-hidden="true">
          ✦
        </span>
      </span>
    ));

  return (
    <section
      id="skills"
      className="relative w-full overflow-hidden py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <SectionLabel
          left="06 / SKILLS"
          right="LANGUAGES · FRAMEWORKS · DATABASES · TOOLS"
        />

        <div className="mt-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <Reveal>
            <h2 className="font-display text-[clamp(3.2rem,8vw,6.2rem)] uppercase leading-[0.88] text-cream">
              <span className="block">WHAT I</span>
              <span className="block text-gradient-fire">CAN DO.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-sm sm:text-base text-muted lg:text-right">
              Four areas from my resume. Open a row to see the tools inside.
            </p>
          </Reveal>
        </div>

        {/* 4-row Accordion */}
        <div className="mt-14 border-t border-cream/10">
          {content.skillGroups.map((group, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={group.index}
                className="border-b border-cream/10 transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`skill-panel-${group.index}`}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="group flex w-full items-center justify-between gap-4 py-6 sm:py-8 text-left cursor-pointer"
                >
                  <div className="flex items-baseline gap-5 sm:gap-10 min-w-0">
                    <span className="font-mono text-xs tracking-[0.2em] text-fire shrink-0">
                      {group.index}
                    </span>
                    <span
                      className={`font-display text-2xl sm:text-5xl md:text-6xl uppercase leading-[0.96] transition-colors duration-300 break-words ${
                        isOpen
                          ? 'text-fire'
                          : 'text-cream group-hover:text-fire'
                      }`}
                    >
                      {group.name}
                    </span>
                  </div>

                  <span
                    className={`inline-flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? 'border-fire bg-fire/10 text-fire rotate-180'
                        : 'border-cream/20 text-cream group-hover:border-fire group-hover:text-fire'
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDown className="h-5 w-5" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`skill-panel-${group.index}`}
                      role="region"
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1, height: 'auto' }
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0, height: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pt-1 grid grid-cols-1 md:grid-cols-12 gap-6 items-start pl-0 sm:pl-[68px]">
                        <p className="md:col-span-5 text-sm sm:text-base leading-relaxed text-muted">
                          {group.description}
                        </p>
                        <div className="md:col-span-7 flex flex-wrap gap-2">
                          {group.tools.map((tool) => (
                            <span
                              key={tool}
                              className="rounded-full border border-cream/15 bg-ink-2 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-cream/90 transition-colors hover:border-fire hover:text-fire"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Crossing X Marquee Ribbons */}
      <div
        className="pause-on-hover relative mt-24 sm:mt-28 py-16 sm:py-20 select-none"
        aria-hidden="true"
      >
        {/* Ribbon 1: Fire bg, ink text, -3deg, scrolling left */}
        <div className="relative z-10 -mx-8 -rotate-3 bg-fire py-3.5 sm:py-4 text-ink shadow-[0_16px_45px_rgba(224,34,45,0.28)]">
          <div className="flex w-max animate-marquee-left-fast">
            <div className="flex items-center shrink-0">
              {renderRibbonItems('r1a')}
            </div>
            <div className="flex items-center shrink-0">
              {renderRibbonItems('r1b')}
            </div>
          </div>
        </div>

        {/* Ribbon 2: Ink-2 bg, cream outlined text, +2deg, scrolling right, overlapping */}
        <div className="relative z-20 -mx-8 -mt-8 sm:-mt-10 rotate-2 border-y border-cream/15 bg-ink-2 py-3.5 sm:py-4 text-stroke-cream shadow-[0_18px_50px_rgba(0,0,0,0.7)]">
          <div className="flex w-max animate-marquee-right">
            <div className="flex items-center shrink-0">
              {renderRibbonItems('r2a')}
            </div>
            <div className="flex items-center shrink-0">
              {renderRibbonItems('r2b')}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
