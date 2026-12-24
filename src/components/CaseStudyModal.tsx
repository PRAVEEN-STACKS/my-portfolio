import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Github,
  Lock,
  X,
} from 'lucide-react';
import type { Project } from '../data/content';
import { useModalAccessibility } from './ui';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onNext: () => void;
  returnFocusEl?: HTMLElement | null;
}

export function CaseStudyModal({
  project,
  onClose,
  onNext,
  returnFocusEl,
}: CaseStudyModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const modalRef = useModalAccessibility(
    project !== null,
    onClose,
    returnFocusEl
  );

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[75] flex items-center justify-center bg-ink/88 p-3 sm:p-6 backdrop-blur-lg"
          onClick={onClose}
        >
          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} case study`}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            initial={
              shouldReduceMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 48, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0, y: 0 }
                : { opacity: 0, y: 28, scale: 0.98 }
            }
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-[2rem] border border-cream/15 bg-ink-2 p-6 sm:p-9 lg:p-10 shadow-[0_32px_96px_rgba(0,0,0,0.9)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-cream/10 pb-6">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                    {project.caseStudy.pathLabel}
                  </span>
                  <span className="rounded-full bg-fire px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-cream">
                    {project.badge}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-4xl sm:text-6xl uppercase leading-[0.88] text-cream">
                  {project.name}
                </h3>
                <p className="mt-2 font-serif italic text-2xl sm:text-3xl text-fire">
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                aria-label="Close case study"
                onClick={onClose}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-fire hover:text-fire cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Summary Strip (No stock image) */}
            <div className="mt-6 rounded-2xl border border-cream/10 bg-ink/80 p-5 sm:p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-fire mb-2">
                Repository overview
              </p>
              <p className="text-sm sm:text-[15px] leading-relaxed text-cream/85">
                {project.description}
              </p>
            </div>

            {/* Two-Column Case Study Breakdown */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.22em] text-fire mb-2.5">
                    The problem
                  </h4>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-cream/85">
                    {project.caseStudy.problem}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.22em] text-fire mb-2.5">
                    What it does
                  </h4>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-muted">
                    {project.caseStudy.whatIBuilt}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.22em] text-fire mb-2.5">
                    My role
                  </h4>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-cream/85">
                    {project.caseStudy.role}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.22em] text-fire mb-3">
                    Tech stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-cream/15 bg-ink/70 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-cream"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {project.caseStudy.architecture && (
                  <div className="rounded-2xl border border-cream/10 bg-ink/70 p-5 sm:p-6">
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.22em] text-fire mb-3.5">
                      Architecture &amp; files
                    </h4>
                    <ul className="space-y-2.5">
                      {project.caseStudy.architecture.map((line, idx) => (
                        <li
                          key={idx}
                          className="font-mono text-[11px] leading-relaxed text-cream/80"
                        >
                          {line}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="rounded-2xl border border-cream/10 bg-ink/70 p-5 sm:p-6">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.22em] text-fire mb-4">
                    Highlights
                  </h4>
                  <ul className="space-y-3">
                    {project.caseStudy.results.map((res, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm leading-relaxed text-cream/85"
                      >
                        <span className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-fire/20 text-fire">
                          <Check className="h-2.5 w-2.5" aria-hidden="true" />
                        </span>
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Footer Controls */}
            <div className="mt-9 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-cream/10 pt-6">
              <div className="flex flex-wrap items-center gap-3">
                {project.github === 'private' ? (
                  <button
                    type="button"
                    disabled
                    className="btn-ghost font-mono text-xs uppercase tracking-[0.14em]"
                  >
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Code private</span>
                  </button>
                ) : (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn-ghost font-mono text-xs uppercase tracking-[0.14em]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn-ghost font-mono text-xs uppercase tracking-[0.14em]"
                  >
                    <span>Live demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onNext}
                className="btn-primary font-mono text-xs uppercase tracking-[0.14em]"
              >
                <span>Next project</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
