import { type FormEvent, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
} from 'lucide-react';
import { content } from '../data/content';
import { Reveal, SectionLabel } from './ui';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content.profile.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = content.profile.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedMessage) {
      setError('Please enter both your name and a short message before sending.');
      return;
    }

    setError('');
    const subject = encodeURIComponent(
      `Portfolio enquiry from ${trimmedName}`
    );
    const body = encodeURIComponent(trimmedMessage);
    window.location.href = `mailto:${content.profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="relative mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 pt-20 pb-20 sm:pt-28 sm:pb-28"
    >
      <SectionLabel left="09 / CONTACT" right="LET'S MAKE IT HAPPEN" />

      {/* Top Availability Pill + Heading */}
      <Reveal className="mt-12">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-cream/15 bg-ink-2 px-4 py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-cream/85">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span>{content.profile.availability}</span>
        </div>

        <h2 className="mt-7 leading-[0.88]">
          <span className="block font-display text-[clamp(3.6rem,9.5vw,7.4rem)] uppercase text-cream">
            LET&apos;S BUILD
          </span>
          <span className="block font-serif italic text-[clamp(3.8rem,10vw,7.8rem)] text-fire -mt-1 sm:-mt-2">
            something.
          </span>
        </h2>
      </Reveal>

      {/* Two Columns: Details & Form */}
      <div className="mt-14 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left: Contact Details */}
        <Reveal className="lg:col-span-5 space-y-8" delay={0.05}>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
            Contact details
          </p>

          <div>
            <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
              EMAIL
            </span>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${content.profile.email}`}
                className="text-lg sm:text-xl font-medium text-cream hover:text-fire transition-colors break-all"
              >
                {content.profile.email}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-all cursor-pointer ${
                  copied
                    ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-300'
                    : 'border-cream/20 bg-ink-2 text-cream/85 hover:border-fire hover:text-fire'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3" aria-hidden="true" />
                    <span>COPIED ✓</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>COPY</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div>
            <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
              LOCATION
            </span>
            <p className="mt-2 text-lg text-cream">{content.profile.city}</p>
          </div>

          <div>
            <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-3">
              CONNECT
            </span>
            <div className="flex items-center gap-3">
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
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 bg-ink-2 text-cream/80 transition-all duration-300 hover:border-fire hover:bg-fire hover:text-cream hover:-translate-y-0.5"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Right: Mailto Form */}
        <Reveal className="lg:col-span-7" delay={0.12}>
          <form onSubmit={handleSubmit} noValidate className="space-y-8">
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-2"
              >
                Your name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Jane Doe"
                required
                className="w-full border-b border-cream/20 bg-transparent py-3 text-base sm:text-lg text-cream placeholder:text-cream/25 focus:border-fire focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Tell me about your project, hackathon team, or opportunity..."
                required
                className="w-full resize-none border-b border-cream/20 bg-transparent py-3 text-base sm:text-lg text-cream placeholder:text-cream/25 focus:border-fire focus:outline-none transition-colors"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="font-mono text-xs text-fire tracking-wide"
              >
                {error}
              </p>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <p className="text-xs text-muted">
                Opens your email app with the message ready to send.
              </p>
              <button
                type="submit"
                className="btn-primary !px-7 !py-3 font-mono text-xs uppercase tracking-[0.16em] shrink-0"
              >
                <span>Send message</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
