import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { content } from '../data/content';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6 pointer-events-none">
        <nav
          aria-label="Primary"
          className={`pointer-events-auto mx-auto flex max-w-[1200px] items-center justify-between rounded-full border border-cream/10 bg-ink-2/80 px-4 py-2 sm:px-5 sm:py-2.5 backdrop-blur-md transition-shadow duration-300 ${
            scrolled
              ? 'shadow-[0_14px_40px_rgba(0,0,0,0.65)]'
              : 'shadow-[0_8px_28px_rgba(0,0,0,0.45)]'
          }`}
        >
          {/* Logo Initials */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({
                top: 0,
                behavior: shouldReduceMotion ? 'auto' : 'smooth',
              });
            }}
            className="font-display text-2xl leading-none tracking-wide text-cream transition-colors hover:text-fire"
            aria-label={`${content.profile.fullName} — back to top`}
          >
            {content.profile.initials}
          </a>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-7 lg:gap-9">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className={`relative flex flex-col items-center font-mono text-[11px] uppercase tracking-[0.2em] transition-colors duration-200 ${
                      isActive ? 'text-fire' : 'text-cream/75 hover:text-cream'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span
                      className={`mt-1 h-1 w-1 rounded-full bg-fire transition-all duration-300 ${
                        isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                      }`}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="btn-primary !px-4 !py-2 !text-xs uppercase tracking-[0.14em] font-mono hidden sm:inline-flex"
            >
              <span>Hire me</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-cream/15 bg-ink/60 text-cream transition-colors hover:border-fire hover:text-fire"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Full-screen Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex flex-col justify-between bg-ink px-6 py-6"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-3xl text-cream">
                {content.profile.initials}
              </span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-fire hover:text-fire"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="my-auto flex flex-col gap-3">
              {NAV_LINKS.map((link, idx) => (
                <motion.button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  initial={
                    shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.35 }}
                  className={`group flex items-baseline gap-4 text-left font-display text-5xl sm:text-6xl uppercase tracking-tight transition-colors ${
                    activeId === link.id
                      ? 'text-fire'
                      : 'text-cream hover:text-fire'
                  }`}
                >
                  <span className="font-mono text-xs text-fire tracking-[0.2em]">
                    0{idx + 1}
                  </span>
                  <span>{link.label}</span>
                </motion.button>
              ))}
            </nav>

            <div className="flex flex-col gap-4 border-t border-cream/10 pt-5">
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="btn-primary w-full !py-3.5 text-sm font-mono uppercase tracking-[0.16em]"
              >
                <span>Hire me</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted text-center">
                {content.profile.city} · {content.profile.email}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
