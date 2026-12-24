import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { content } from '../data/content';
import { Reveal, SectionLabel } from './ui';

export function HowIWork() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 py-24 sm:py-32">
      <SectionLabel
        left="05 / HOW I WORK"
        right="EDUCATION · PROCESS · PHILOSOPHY"
      />

      {/* Part A: Education Timeline + Skill Cloud */}
      <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <h3 className="font-mono text-xs uppercase tracking-[0.24em] text-muted mb-7">
            Education
          </h3>
          <div className="relative pl-7 border-l border-fire/35 space-y-8">
            {content.education.map((edu, idx) => (
              <div key={idx} className="relative">
                <span
                  className="absolute -left-[33px] top-1.5 h-3 w-3 rounded-full border-2 border-fire bg-ink"
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-fire">
                  {edu.years}
                </span>
                <h4 className="mt-1.5 text-lg sm:text-xl font-medium text-cream">
                  {edu.degree}
                </h4>
                <p className="mt-1 text-sm text-muted">{edu.college}</p>
                <p className="mt-1 font-mono text-xs text-cream/70">
                  {edu.score}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={0.08}>
          <h3 className="font-mono text-xs uppercase tracking-[0.24em] text-muted mb-7">
            Skills
          </h3>
          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            {content.skillCloud.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-cream/15 bg-ink-2/70 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cream/85 transition-all duration-250 hover:border-fire hover:bg-fire/10 hover:text-fire hover:-translate-y-0.5 cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Part B: 5-Step Work Process with Animated Connecting Line */}
      <div className="mt-24 sm:mt-28">
        <Reveal>
          <h3 className="font-mono text-xs uppercase tracking-[0.24em] text-muted mb-10">
            Work process
          </h3>
        </Reveal>

        <div className="relative">
          {/* Connecting horizontal line (desktop) */}
          <div
            className="hidden lg:block absolute top-[26px] left-0 right-0 h-px bg-cream/10 overflow-hidden"
            aria-hidden="true"
          >
            <motion.div
              className="h-full w-full origin-left bg-fire"
              initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
            {content.processSteps.map((step, idx) => (
              <motion.div
                key={step.index}
                initial={
                  shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: shouldReduceMotion ? 0 : idx * 0.08,
                }}
                className="relative"
              >
                <div className="inline-flex items-center justify-center bg-ink pr-3 relative z-10">
                  <span className="font-display text-4xl sm:text-5xl leading-none text-fire">
                    {step.index}
                  </span>
                </div>
                <h4 className="mt-4 font-display text-2xl uppercase tracking-wide text-cream">
                  {step.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Part C: Philosophy Quote */}
      <Reveal className="mt-28 sm:mt-32 border-t border-cream/10 pt-20 sm:pt-24">
        <div className="max-w-4xl">
          <span
            className="block font-serif text-7xl sm:text-8xl leading-[0.6] text-fire select-none mb-2"
            aria-hidden="true"
          >
            &ldquo;
          </span>
          <blockquote className="font-serif italic text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.15] text-cream">
            {content.quote.text}
          </blockquote>
          <p className="mt-6 font-script text-4xl sm:text-5xl text-fire">
            {content.quote.signature}
          </p>
        </div>
      </Reveal>

      {/* Part D: CTA Block */}
      <Reveal className="mt-24 sm:mt-28 rounded-[2rem] border border-cream/10 bg-ink-2 p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8 relative overflow-hidden">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(224,34,45,0.22) 0%, rgba(6,5,5,0) 70%)',
          }}
          aria-hidden="true"
        />
        <div className="relative z-10">
          <h3 className="font-display text-[clamp(2.5rem,6vw,4.8rem)] uppercase leading-[0.9] text-cream">
            <span className="block">LET&apos;S CREATE</span>
            <span className="block text-fire">SOMETHING GREAT TOGETHER.</span>
          </h3>
        </div>
        <div className="relative z-10 shrink-0">
          <a
            href="#contact"
            className="btn-primary !px-7 !py-3.5 font-mono text-xs uppercase tracking-[0.16em]"
          >
            <span>Start a conversation</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
