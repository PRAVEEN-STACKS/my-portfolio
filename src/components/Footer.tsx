import { ArrowUp } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { content } from '../data/content';

export function Footer() {
  const shouldReduceMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="relative w-full overflow-hidden border-t border-cream/10 bg-ink pt-14 sm:pt-16">
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        <p>
          &copy; {content.profile.year} {content.profile.fullName} · Built with
          React + Three.js
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 text-cream/80 transition-colors hover:text-fire cursor-pointer self-start sm:self-auto"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Massive cropped display name spanning footer width */}
      <div
        className="pointer-events-none select-none overflow-hidden px-2 -mb-[0.16em]"
        aria-hidden="true"
      >
        <p className="text-center font-display text-[clamp(4.2rem,20vw,20rem)] uppercase leading-[0.82] tracking-[-0.02em] text-cream/10 whitespace-nowrap">
          {content.profile.fullName}
        </p>
      </div>
    </footer>
  );
}
