import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { ArrowUpRight, Github } from 'lucide-react';
import { content } from '../data/content';
import { Reveal, SectionLabel } from './ui';

interface ParsedWord {
  text: string;
  highlight: boolean;
}

function parseHighlightWords(sentence: string): ParsedWord[] {
  const tokens = sentence.split(/\s+/);
  let inside = false;
  return tokens.map((token) => {
    const starts = token.startsWith('*');
    const ends = token.endsWith('*') || token.endsWith('*,') || token.endsWith('*.');
    const highlight = inside || starts;
    if (starts && !ends) inside = true;
    else if (ends) inside = false;
    return {
      text: token.replace(/\*/g, ''),
      highlight,
    };
  });
}

function RevealWord({
  word,
  progress,
  range,
}: {
  word: ParsedWord;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const shouldReduceMotion = useReducedMotion();
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <motion.span
      style={shouldReduceMotion ? { opacity: 1 } : { opacity }}
      className={`inline-block mr-[0.26em] transition-colors ${
        word.highlight
          ? 'font-serif italic font-normal text-fire tracking-[-0.01em] text-[1.12em]'
          : 'font-sans font-medium text-cream'
      }`}
    >
      {word.text}
    </motion.span>
  );
}

export function About() {
  const sentenceRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: sentenceRef,
    offset: ['start 0.85', 'end 0.42'],
  });

  const words = parseHighlightWords(content.about.sentence);

  return (
    <section
      id="about"
      className="relative mx-auto w-full max-w-[1360px] px-4 sm:px-8 lg:px-12 py-16 sm:py-24 lg:py-32"
    >
      <SectionLabel left="01 / ABOUT ME" right="THE PERSON BEHIND THE WORK" />

      <Reveal className="mt-8 sm:mt-10">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-muted">
          About me
        </p>
      </Reveal>

      {/* Scroll-reveal big sentence */}
      <p
        ref={sentenceRef}
        className="mt-6 max-w-5xl text-[clamp(2.1rem,5.2vw,3.75rem)] leading-[1.12] tracking-[-0.025em]"
      >
        {words.map((word, idx) => {
          const start = idx / words.length;
          const end = start + 1 / words.length;
          return (
            <RevealWord
              key={`${word.text}-${idx}`}
              word={word}
              progress={scrollYProgress}
              range={[start, Math.min(1, end)]}
            />
          );
        })}
      </p>

      {/* Two-column bio + info grid */}
      <div className="mt-14 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <Reveal className="lg:col-span-6" delay={0.05}>
          <p className="text-base sm:text-lg leading-relaxed text-muted max-w-xl">
            {content.about.paragraph}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="btn-primary font-mono text-xs uppercase tracking-[0.14em]"
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={content.profile.socials.github}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-ghost font-mono text-xs uppercase tracking-[0.14em]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-6" delay={0.12}>
          <div className="grid grid-cols-1 sm:grid-cols-2 rounded-3xl border border-cream/10 bg-ink-2 overflow-hidden">
            {content.about.infoGrid.map((item, idx) => (
              <div
                key={item.label}
                className={`p-5 sm:p-7 transition-colors duration-300 hover:bg-cream/[0.02] ${
                  idx % 2 === 0 ? 'sm:border-r sm:border-cream/10' : ''
                } ${idx < 3 ? 'border-b border-cream/10' : ''} ${
                  idx === 2 ? 'sm:border-b-0' : ''
                }`}
              >
                <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  {item.label}
                </span>
                <span className="mt-2.5 block text-base sm:text-lg font-medium text-cream">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
