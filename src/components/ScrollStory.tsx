import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { content } from '../data/content';

export function ScrollStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = latest < 0.34 ? 0 : latest < 0.67 ? 1 : 2;
    if (idx !== activeIndex) setActiveIndex(idx);
  });

  const barScale = useTransform(scrollYProgress, [0, 1], [0.05, 1]);
  const step = content.storySteps[activeIndex];

  return (
    <section
      ref={sectionRef}
      aria-label="Think, Build, Ship workflow"
      className="relative h-[240vh] sm:h-[280vh] w-full bg-ink"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-5 sm:px-8">
        {/* Soft crimson background atmosphere */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[520px] w-[520px] sm:h-[760px] sm:w-[760px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(224,34,45,0.16) 0%, rgba(6,5,5,0) 70%)',
          }}
          aria-hidden="true"
        />

        {/* Faint large rotating ring outline */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[340px] w-[340px] sm:h-[580px] sm:w-[580px] lg:h-[700px] lg:w-[700px]"
          aria-hidden="true"
        >
          <div className="h-full w-full rounded-full border border-dashed border-cream/[0.08] animate-slow-spin" />
        </div>

        {/* Center Step Word */}
        <div className="relative z-20 flex flex-col items-center text-center max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.p
              key={`label-${step.id}`}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="font-mono text-[11px] uppercase tracking-[0.26em] text-cream/80 mb-2 sm:mb-3"
            >
              {step.label}
            </motion.p>
          </AnimatePresence>

          <div className="overflow-hidden py-1">
            <AnimatePresence mode="wait">
              <motion.h2
                key={`word-${step.id}`}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: '55%' }
                }
                animate={{ opacity: 1, y: '0%' }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0, y: 0 }
                    : { opacity: 0, y: '-55%' }
                }
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[clamp(4.8rem,19vw,16.5rem)] uppercase leading-[0.86] tracking-[-0.02em] text-gradient-fire select-none"
              >
                {step.word}
                <span className="text-fire">.</span>
              </motion.h2>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={`line-${step.id}`}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="mt-4 sm:mt-6 max-w-xl text-sm sm:text-base md:text-lg leading-relaxed text-cream/85 px-2"
            >
              {step.line}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Bottom Progress Rail */}
        <div className="absolute bottom-8 sm:bottom-10 inset-x-0 z-20 mx-auto w-full max-w-[680px] px-6">
          <div className="flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] mb-3">
            {content.storySteps.map((s, idx) => (
              <span
                key={s.id}
                className={`transition-colors duration-300 ${
                  idx === activeIndex ? 'text-cream' : 'text-muted/60'
                }`}
              >
                <span className={idx === activeIndex ? 'text-fire mr-1.5' : 'mr-1.5'}>
                  {s.index}
                </span>
                {s.word}
              </span>
            ))}
          </div>
          <div className="h-[2px] w-full overflow-hidden rounded-full bg-cream/10">
            <motion.div
              className="h-full w-full origin-left bg-fire"
              style={{ scaleX: barScale }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
