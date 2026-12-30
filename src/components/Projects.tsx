import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowUpRight, Check, Github, Lock } from 'lucide-react';
import { content, type Project } from '../data/content';
import { Reveal, SectionLabel } from './ui';
import { CaseStudyModal } from './CaseStudyModal';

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

function ProjectCard({
  project,
  index,
  total,
  isDesktop,
  onOpenCaseStudy,
}: {
  project: Project;
  index: number;
  total: number;
  isDesktop: boolean;
  onOpenCaseStudy: (project: Project, btn: HTMLButtonElement) => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start end', 'end start'],
  });

  // Slightly shrink and dim card as subsequent cards stack over it on desktop
  const scale = useTransform(
    scrollYProgress,
    [0.45, 1],
    [1, index === total - 1 ? 1 : 0.94]
  );
  const shadeOpacity = useTransform(
    scrollYProgress,
    [0.45, 1],
    [0, index === total - 1 ? 0 : 0.42]
  );

  const stickyTop = 96 + index * 24;

  return (
    <div
      ref={wrapRef}
      className={isDesktop ? 'sticky mb-12 last:mb-0' : 'mb-8 last:mb-0'}
      style={isDesktop ? { top: `${stickyTop}px`, zIndex: index + 1 } : undefined}
    >
      <motion.article
        style={
          isDesktop && !shouldReduceMotion ? { scale, transformOrigin: 'top center' } : undefined
        }
        className="relative overflow-hidden rounded-[2rem] border border-cream/10 bg-ink-2 shadow-[0_-10px_50px_rgba(0,0,0,0.55)]"
      >
        {/* Progressive darkening scrim when covered */}
        {isDesktop && !shouldReduceMotion && (
          <motion.div
            style={{ opacity: shadeOpacity }}
            className="pointer-events-none absolute inset-0 z-20 bg-ink"
            aria-hidden="true"
          />
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 p-6 sm:p-8 lg:p-10 items-stretch">
          {/* Structured GitHub Highlights Panel (No stock images) */}
          <div className="order-2 lg:order-2 lg:col-span-6 flex">
            <div className="flex w-full flex-col overflow-hidden rounded-2xl border border-cream/15 bg-ink shadow-[0_24px_55px_rgba(0,0,0,0.65)]">
              <div className="flex items-center justify-between border-b border-cream/10 bg-[#0d0a0a] px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#e0222d]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#e6af41]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#48be6e]" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  {project.demoTitle}
                </span>
                <span className="w-10" aria-hidden="true" />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-fire mb-4">
                    Key highlights · From resume
                  </p>
                  <ul className="space-y-3">
                    {project.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm leading-relaxed text-cream/85"
                      >
                        <span className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-fire/20 text-fire">
                          <Check className="h-2.5 w-2.5" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {project.caseStudy.architecture && (
                  <div className="mt-6 border-t border-cream/10 pt-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2.5">
                      Repository modules
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.caseStudy.architecture.slice(0, 4).map((mod) => {
                        const fileLabel = mod.split('—')[0].trim();
                        return (
                          <span
                            key={fileLabel}
                            className="rounded-md border border-cream/10 bg-ink-2 px-2.5 py-1 font-mono text-[10px] text-cream/75"
                          >
                            {fileLabel}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Project Details Column */}
          <div className="order-1 lg:order-1 lg:col-span-6 flex flex-col items-start justify-center">
            <div className="flex w-full items-center justify-between gap-3">
              <span className="inline-flex items-center rounded-full bg-fire px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-cream">
                {project.badge}
              </span>
              <span className="font-mono text-xs tracking-[0.2em] text-muted">
                {project.index} / 0{total}
              </span>
            </div>

            <h3 className="mt-5 font-display text-[clamp(2rem,8.5vw,3.75rem)] uppercase leading-[0.92] text-cream break-words">
              {project.name}
            </h3>

            <p className="mt-2 font-serif italic text-2xl sm:text-[1.7rem] text-fire leading-snug">
              {project.subtitle}
            </p>

            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-muted max-w-xl">
              {project.description}
            </p>

            {/* Tech Chips */}
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-cream/15 bg-ink/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-cream/85"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={(e) => onOpenCaseStudy(project, e.currentTarget)}
                className="btn-primary font-mono text-xs uppercase tracking-[0.14em]"
              >
                <span>Case study</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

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
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function Projects() {
  const isDesktop = useIsDesktop();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const openCaseStudy = (project: Project, btn: HTMLButtonElement) => {
    triggerRef.current = btn;
    setSelectedProject(project);
  };

  const handleNextProject = () => {
    if (!selectedProject) return;
    const idx = content.projects.findIndex((p) => p.id === selectedProject.id);
    const next = content.projects[(idx + 1) % content.projects.length];
    setSelectedProject(next);
  };

  return (
    <section
      id="projects"
      className="relative mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 py-24 sm:py-32"
    >
      <SectionLabel
        left="04 / SELECTED WORK"
        right="SCROLL THROUGH · OPEN A CASE STUDY"
      />

      <div className="mt-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <Reveal>
          <h2 className="font-display text-[clamp(3.2rem,8vw,6.2rem)] uppercase leading-[0.88] text-cream">
            <span className="block">SELECTED</span>
            <span className="block text-fire">WORK.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm sm:text-base text-muted">
            {content.projectsSubtitle}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="lg:text-right">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cream/75">
            {content.projectsMeta}
          </span>
        </Reveal>
      </div>

      {/* Stacking Project Cards */}
      <div className="mt-14 lg:pb-16">
        {content.projects.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={idx}
            total={content.projects.length}
            isDesktop={isDesktop}
            onOpenCaseStudy={openCaseStudy}
          />
        ))}
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNext={handleNextProject}
        returnFocusEl={triggerRef.current}
      />
    </section>
  );
}
