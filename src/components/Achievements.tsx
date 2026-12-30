import { content } from '../data/content';
import { Reveal, SectionLabel } from './ui';

export function Achievements() {
  return (
    <section
      id="achievements"
      className="relative mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 py-24 sm:py-32"
    >
      <SectionLabel
        left="03 / ACTIVITIES & VOLUNTEER"
        right="HACKATHONS · IDEATHONS · LEADERSHIP"
      />

      <div className="mt-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <Reveal>
          <h2 className="font-display text-[clamp(3.2rem,8vw,6.2rem)] uppercase leading-[0.88] text-cream">
            <span className="block">ACTIVITIES &amp;</span>
            <span className="block text-fire">VOLUNTEER.</span>
          </h2>
          <p className="mt-4 max-w-lg text-sm sm:text-base text-muted">
            {content.activitiesSubtitle}
          </p>
        </Reveal>
      </div>

      {/* Activities List (Strictly from resume — no stock images) */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {content.activities.map((item, idx) => (
          <Reveal
            key={item.index}
            delay={idx * 0.05}
            className={idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''}
          >
            <article className="group flex h-full min-h-[210px] flex-col justify-between rounded-3xl border border-cream/10 bg-ink-2 p-6 sm:p-8 transition-all duration-300 hover:border-fire/60 hover:-translate-y-1">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-full bg-fire px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-cream">
                  {item.badge}
                </span>
                <span className="font-mono text-xs tracking-[0.2em] text-muted">
                  {item.index}
                </span>
              </div>

              <div className="mt-8">
                <h3 className="font-display text-2xl sm:text-3xl uppercase leading-[0.98] text-cream group-hover:text-fire transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  {item.organization}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Volunteer Experience */}
      <div className="mt-14 pt-10 border-t border-cream/10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-fire mb-6">
            Volunteer Experience
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {content.volunteerExperience.map((vol, idx) => (
            <Reveal key={vol.index} delay={idx * 0.06}>
              <article className="flex h-full flex-col justify-between rounded-3xl border border-cream/10 bg-ink-2/70 p-6 sm:p-7 transition-colors hover:border-fire/45">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs tracking-[0.2em] text-fire">
                    {vol.index}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    {vol.period}
                  </span>
                </div>
                <div className="mt-5">
                  <h3 className="text-lg sm:text-xl font-medium text-cream">
                    {vol.role}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {vol.detail}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
