import { content } from '../data/content';

export function MarqueeRibbon() {
  const items = content.marqueeItems;

  const renderGroup = (prefix: string) =>
    items.map((item, idx) => (
      <span
        key={`${prefix}-${idx}`}
        className="inline-flex items-center gap-8 sm:gap-12 pr-8 sm:pr-12 shrink-0"
      >
        <span className="font-display text-xl sm:text-2xl md:text-3xl uppercase tracking-[0.04em] text-cream/90 whitespace-nowrap">
          {item}
        </span>
        <span
          className="text-fire text-base sm:text-lg leading-none"
          aria-hidden="true"
        >
          ✦
        </span>
      </span>
    ));

  return (
    <div
      className="pause-on-hover relative w-full overflow-hidden border-y border-cream/10 bg-ink-2/45 py-4 sm:py-5"
      aria-label="Key achievements ribbon"
    >
      <div className="flex w-max animate-marquee-left">
        <div className="flex items-center shrink-0">{renderGroup('a')}</div>
        <div className="flex items-center shrink-0" aria-hidden="true">
          {renderGroup('b')}
        </div>
      </div>
    </div>
  );
}
