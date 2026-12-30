import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Check } from 'lucide-react';
import { content } from '../data/content';
import { SectionLabel } from './ui';

function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return isDesktop;
}

export function Journey() {
  const isDesktop = useIsDesktop();
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollDistance, setScrollDistance] = useState(1400);

  useEffect(() => {
    if (!isDesktop) return;
    const measure = () => {
      if (!trackRef.current) return;
      const overflow =
        trackRef.current.scrollWidth - window.innerWidth + 128;
      setScrollDistance(Math.max(400, overflow));
    };
    measure();
    window.addEventListener('resize', measure);
    const id = window.setTimeout(measure, 300);
    return () => {
      window.removeEventListener('resize', measure);
      window.clearTimeout(id);
    };
  }, [isDesktop]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -scrollDistance]);

  return (
    <section
      id="journey"
      aria-label="Education and experience timeline"
      className="relative px-3 sm:px-5 lg:px-6 my-16 sm:my-24"
    >
      <div
        ref={sectionRef}
        className={`relative rounded-[2rem] bg-paper text-ink ${
          isDesktop && !shouldReduceMotion ? 'h-[280vh]' : 'py-16 sm:py-20'
        }`}
      >
        <div
          className={
            isDesktop && !shouldReduceMotion
              ? 'sticky top-0 flex h-screen flex-col justify-center overflow-hidden rounded-[2rem] py-10'
              : 'flex flex-col'
          }
        >
          <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <SectionLabel
              left="08 / JOURNEY"
              right="EDUCATION · LEADERSHIP · CREATOR"
              variant="light"
            />
            <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <h2 className="font-display text-[clamp(2.6rem,6vw,4.8rem)] uppercase leading-[0.9] text-ink">
                EDUCATION &amp; <span className="text-fire">EXPERIENCE.</span>
              </h2>
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-ink/55">
                {isDesktop && !shouldReduceMotion
                  ? 'SCROLL DOWN TO PAN →'
                  : 'SWIPE TO EXPLORE →'}
              </span>
            </div>
          </div>

          {/* Horizontal track */}
          <div
            className={`mt-10 sm:mt-12 ${
              isDesktop && !shouldReduceMotion
                ? 'overflow-visible pl-6 lg:pl-12 xl:pl-[max(3rem,calc((100vw-1360px)/2+3rem))]'
                : 'overflow-x-auto no-scrollbar snap-x snap-mandatory px-5 sm:px-8'
            }`}
          >
            <motion.div
              ref={trackRef}
              style={
                isDesktop && !shouldReduceMotion ? { x } : undefined
              }
              className="flex w-max items-stretch gap-5 sm:gap-6 pr-6 lg:pr-16"
            >
              {content.journeyItems.map((item) => (
                <article
                  key={item.index}
                  className="relative flex w-[84vw] max-w-[360px] sm:w-[390px] lg:w-[420px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl bg-ink p-6 sm:p-8 text-cream shadow-[0_20px_50px_rgba(6,5,5,0.22)] min-h-[320px] sm:min-h-[370px]"
                >
                  {/* Decorative corner index number */}
                  <span
                    className="pointer-events-none absolute -bottom-5 right-4 font-display text-[7.5rem] sm:text-[8.5rem] leading-none text-cream/[0.06] select-none"
                    aria-hidden="true"
                  >
                    {item.index}
                  </span>

                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-full bg-fire px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-cream">
                      {item.category}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                      {item.years}
                    </span>
                  </div>

                  <div className="relative z-10 mt-10">
                    <h3 className="font-display text-3xl sm:text-[2.15rem] uppercase leading-[0.95] text-cream">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 font-mono text-xs uppercase tracking-[0.16em] text-fire">
                      {item.place}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-muted pr-6">
                      {item.detail}
                    </p>
                  </div>
                </article>
              ))}

              {/* Activities Summary Card (Strictly from resume — Paper style with ink border) */}
              <article className="relative flex w-[84vw] max-w-[360px] sm:w-[390px] lg:w-[420px] shrink-0 snap-start flex-col justify-between rounded-3xl border-2 border-ink/25 bg-paper p-6 sm:p-8 text-ink min-h-[320px] sm:min-h-[370px]">
                <div>
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/75">
                    <span className="h-1.5 w-1.5 rounded-full bg-fire" aria-hidden="true" />
                    ACTIVITIES
                  </span>
                  <h3 className="mt-3 font-display text-3xl sm:text-[2.15rem] uppercase leading-none text-ink">
                    EVENTS &amp; HACKATHONS.
                  </h3>
                </div>

                <ul className="mt-6 space-y-3">
                  {content.activities.map((activity) => (
                    <li
                      key={activity.index}
                      className="flex items-start gap-3 text-sm font-medium leading-snug text-ink/85"
                    >
                      <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-fire text-cream">
                        <Check className="h-2.5 w-2.5" aria-hidden="true" />
                      </span>
                      <span>{activity.title}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
