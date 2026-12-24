import { type ReactNode, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface SectionLabelProps {
  left: string;
  right: string;
  variant?: 'dark' | 'light';
  className?: string;
}

export function SectionLabel({
  left,
  right,
  variant = 'dark',
  className = '',
}: SectionLabelProps) {
  const isLight = variant === 'light';
  return (
    <div className={`w-full ${className}`}>
      <div className="flex items-center justify-between gap-4 pb-3 font-mono text-[11px] uppercase tracking-[0.22em]">
        <div
          className={`flex items-center gap-2.5 ${
            isLight ? 'text-ink/80' : 'text-cream/85'
          }`}
        >
          <span
            className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-fire"
            aria-hidden="true"
          />
          <span>{left}</span>
        </div>
        <span
          className={`hidden sm:inline ${
            isLight ? 'text-ink/55' : 'text-muted'
          }`}
        >
          {right}
        </span>
      </div>
      <div
        className={`h-px w-full ${isLight ? 'bg-ink/15' : 'bg-cream/10'}`}
        aria-hidden="true"
      />
    </div>
  );
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 28,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Simple accessible focus trap + Escape close + body scroll lock for modals.
 */
export function useModalAccessibility(
  isOpen: boolean,
  onClose: () => void,
  returnFocusEl?: HTMLElement | null
) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused =
      returnFocusEl ?? (document.activeElement as HTMLElement | null);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus the modal container or first focusable control
    const focusTimer = window.setTimeout(() => {
      const container = containerRef.current;
      if (!container) return;
      const focusable = container.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length > 0) {
        focusable[0].focus();
      } else {
        container.focus();
      }
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab') {
        const container = containerRef.current;
        if (!container) return;
        const focusable = Array.from(
          container.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input, textarea, [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, onClose, returnFocusEl]);

  return containerRef;
}
