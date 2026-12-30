import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { content, type NumberStat } from '../data/content';
import { Reveal, SectionLabel } from './ui';

function AnimatedStatValue({ stat }: { stat: NumberStat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(
    stat.numericTarget !== undefined ? `0${stat.suffix ?? ''}` : stat.value
  );

  useEffect(() => {
    if (stat.numericTarget === undefined) {
      setDisplay(stat.value);
      return;
    }

    if (shouldReduceMotion) {
      setDisplay(stat.value);
      return;
    }

    if (!inView) return;

    const target = stat.numericTarget;
    const decimals = stat.decimals ?? 0;
    const prefix = stat.prefix ?? '';
    const suffix = stat.suffix ?? '';
    const duration = 1150;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = target * eased;
      setDisplay(
        `${prefix}${decimals > 0 ? val.toFixed(decimals) : Math.round(val)}${suffix}`
      );
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(stat.value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, shouldReduceMotion, stat]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}

export function Numbers() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
      <SectionLabel left="02 / THE NUMBERS" right="REAL RESULTS" />

      <Reveal className="mt-8 mb-10">
        <h2 className="font-mono text-xs uppercase tracking-[0.24em] text-muted">
          The numbers
        </h2>
      </Reveal>

      <div className="grid grid-cols-2 lg:grid-cols-5 border-y border-cream/10">
        {content.numbers.map((stat, idx) => (
          <motion.div
            key={stat.index}
            initial={
              shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.55,
              delay: shouldReduceMotion ? 0 : idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`group flex flex-col justify-between p-5 sm:p-7 lg:py-10 lg:px-6 transition-colors duration-300 hover:bg-ink-2/60 ${
              idx !== content.numbers.length - 1
                ? 'lg:border-r lg:border-cream/10'
                : ''
            } ${
              idx % 2 === 0 && idx !== 4 ? 'border-r border-cream/10 lg:border-r' : ''
            } ${idx < 4 ? 'border-b border-cream/10 lg:border-b-0' : ''} ${
              idx === 4 ? 'col-span-2 lg:col-span-1' : ''
            }`}
          >
            <span className="font-mono text-[11px] tracking-[0.2em] text-fire">
              {stat.index}
            </span>

            <div className="my-6 sm:my-8 font-display text-4xl sm:text-5xl xl:text-[3.4rem] uppercase leading-none text-cream group-hover:text-fire transition-colors duration-300">
              <AnimatedStatValue stat={stat} />
            </div>

            <p className="text-xs sm:text-[13px] leading-relaxed text-muted">
              {stat.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
