import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
} from 'lucide-react';
import { content } from '../data/content';
import { Portrait } from './Portrait';

function formatLocalTime(timezone: string, tzShort: string): string {
  try {
    const formatted = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: timezone,
    }).format(new Date());
    return `${formatted} ${tzShort}`;
  } catch {
    return `12:00 ${tzShort}`;
  }
}

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [timeStr, setTimeStr] = useState(() =>
    formatLocalTime(content.profile.timezone, content.profile.timezoneShort)
  );

  useEffect(() => {
    const tick = () =>
      setTimeStr(
        formatLocalTime(content.profile.timezone, content.profile.timezoneShort)
      );
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  const letters = content.profile.heroWord.split('');

  return (
    <section
      id="top"
      className="relative min-h-screen w-full overflow-hidden bg-ink pt-24 pb-10 sm:pt-28 sm:pb-12 flex flex-col justify-between"
    >
      {/* Ambient red radial glow behind portrait */}
      <div
        className="pointer-events-none absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 h-[540px] w-[540px] sm:h-[760px] sm:w-[760px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(224,34,45,0.28) 0%, rgba(160,18,26,0.12) 40%, rgba(6,5,5,0) 72%)',
        }}
        aria-hidden="true"
      />

      {/* Giant background word behind portrait */}
      <div
        className="pointer-events-none absolute inset-x-0 top-[20%] sm:top-[16%] md:top-[15%] z-0 flex items-center justify-center overflow-hidden select-none"
        aria-hidden="true"
      >
        <div className="flex items-center justify-center whitespace-nowrap font-display text-[21vw] sm:text-[20vw] lg:text-[19vw] uppercase leading-[0.82] tracking-[-0.02em]">
          {letters.map((char, idx) => (
            <motion.span
              key={`${char}-${idx}`}
              className="inline-block text-gradient-hero"
              initial={
                shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 70 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: shouldReduceMotion ? 0 : 0.05 * idx,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {char}
            </motion.span>
          ))}
        </div>
      </div>

      {/* Top corner mono labels under navbar */}
      <div className="relative z-20 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 flex items-start justify-between gap-4 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-cream/65">
        <div className="flex flex-col gap-1">
          <span>{content.profile.cornerRoleLine1}</span>
          <span className="text-muted">{content.profile.cornerRoleLine2}</span>
        </div>
        <div className="flex flex-col items-end gap-1 text-right">
          <span>
            PORTFOLIO {content.profile.year}{' '}
            <span className="text-fire" aria-hidden="true">
              ✦
            </span>
          </span>
          <span className="text-muted">
            {content.profile.city.toUpperCase()} · {timeStr}
          </span>
        </div>
      </div>

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 pt-6 pb-8 lg:py-0">
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-4 min-h-[560px] lg:min-h-[620px]">
          {/* Centered Portrait Slot (Desktop: layered behind text; Mobile: ordered between name and stats) */}
          <div
            id="portrait-slot"
            className="order-2 lg:order-none lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 z-10 mx-auto w-full max-w-[360px] sm:max-w-[440px] lg:max-w-[540px] h-[360px] sm:h-[460px] lg:h-[620px]"
          >
            <Portrait
              src={content.profile.photoPath}
              alt={`${content.profile.fullName} — portrait`}
            />
          </div>

          {/* Left Column: Greeting, Stacked Name, Role, Tagline, CTAs */}
          <motion.div
            className="order-1 lg:order-none lg:col-span-5 relative z-20 flex flex-col items-start lg:mt-16"
            initial={
              shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="font-script text-4xl sm:text-5xl text-cream/95 -mb-2 sm:-mb-3 ml-0.5 drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
              Hello, I&apos;m
            </span>
            <h1 className="font-display text-[clamp(3.8rem,11vw,7.2rem)] uppercase leading-[0.86] tracking-[-0.015em] text-cream drop-shadow-[0_6px_28px_rgba(0,0,0,0.65)]">
              <span className="block">{content.profile.firstName}</span>
              <span className="block">{content.profile.lastName}</span>
            </h1>

            <p className="mt-4 font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-fire">
              {content.profile.role}
            </p>

            <p className="mt-3 max-w-sm text-sm sm:text-[15px] leading-relaxed text-muted">
              {content.profile.tagline}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="btn-primary font-mono text-xs uppercase tracking-[0.14em]"
              >
                <span>View projects</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="btn-ghost font-mono text-xs uppercase tracking-[0.14em]"
              >
                <span>Hire me</span>
              </button>
            </div>
          </motion.div>

          {/* Spacer on desktop for portrait center */}
          <div className="hidden lg:block lg:col-span-3" aria-hidden="true" />

          {/* Right Column: Lead line + 3 heroStats */}
          <motion.div
            className="order-3 lg:order-none lg:col-span-4 relative z-20 flex flex-col items-start lg:items-end lg:mt-20"
            initial={
              shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="w-full max-w-[300px]">
              <div className="flex items-start gap-3 pb-6 border-b border-cream/10">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cream/20 bg-ink-2/80 text-fire">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="text-sm leading-snug text-cream/85">
                  {content.profile.rightColumnLead}
                </p>
              </div>

              <div className="divide-y divide-cream/10">
                {content.heroStats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-4 py-4"
                  >
                    <span className="font-display text-4xl sm:text-5xl leading-none text-fire tracking-tight whitespace-nowrap">
                      {stat.value}
                    </span>
                    <span className="font-mono text-[10px] uppercase leading-[1.45] tracking-[0.16em] text-muted text-right whitespace-pre-line">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar: Scroll Indicator + Social Icon Buttons */}
      <div className="relative z-20 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 flex items-end justify-between gap-4">
        <div className="hidden sm:block w-[160px]" aria-hidden="true" />

        <button
          type="button"
          onClick={() => scrollTo('about')}
          className="group mx-auto flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-muted transition-colors hover:text-cream cursor-pointer"
        >
          <span>Scroll</span>
          <motion.span
            animate={
              shouldReduceMotion ? undefined : { y: [0, 5, 0] }
            }
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-cream/15 group-hover:border-fire group-hover:text-fire transition-colors"
          >
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.span>
        </button>

        <div className="flex items-center gap-2 sm:w-[160px] sm:justify-end">
          {[
            {
              href: content.profile.socials.linkedin,
              label: 'LinkedIn',
              Icon: Linkedin,
            },
            {
              href: content.profile.socials.github,
              label: 'GitHub',
              Icon: Github,
            },
            {
              href: content.profile.socials.instagram,
              label: 'Instagram',
              Icon: Instagram,
            },
            {
              href: content.profile.socials.email,
              label: 'Email',
              Icon: Mail,
            },
          ].map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
              aria-label={label}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cream/15 bg-ink-2/70 text-cream/75 transition-all duration-300 hover:border-fire hover:bg-fire hover:text-cream hover:-translate-y-0.5"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
