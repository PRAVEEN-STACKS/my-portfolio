import { type FormEvent, useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Phone,
} from 'lucide-react';
import { content } from '../data/content';
import { Reveal, SectionLabel } from './ui';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const [status, setStatus] = useState<FormStatus>('idle');
  const [error, setError] = useState('');
  const [showMailtoFallback, setShowMailtoFallback] = useState(false);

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

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Portfolio enquiry from ${name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `${message.trim()}\n\nReply to: ${email.trim()}`
    );
    return `mailto:${content.profile.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your name (at least 2 characters).');
      setStatus('error');
      return;
    }

    if (!EMAIL_RE.test(trimmedEmail)) {
      setError('Please enter a valid email address so I can reply.');
      setStatus('error');
      return;
    }

    if (trimmedMessage.length < 10) {
      setError('Please write a short message (at least 10 characters).');
      setStatus('error');
      return;
    }

    setError('');
    setShowMailtoFallback(false);

    const serviceId =
      (import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined) ||
      'service_3no5gxt';
    const templateId =
      (import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined) ||
      'template_23iv34s';
    const publicKey =
      (import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined) ||
      'lZDEetoHNoRi5Ipfr';

    // Honeypot check: quietly succeed without sending if bot fills hidden field
    if (website.trim().length > 0) {
      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
      setWebsite('');
      return;
    }

    if (!serviceId || !templateId || !publicKey) {
      setError(
        'EmailJS is not configured yet. Add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in Vercel, or use your email app below.'
      );
      setShowMailtoFallback(true);
      setStatus('error');
      return;
    }

    setStatus('submitting');

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: trimmedName,
          from_email: trimmedEmail,
          reply_to: trimmedEmail,
          to_name: content.profile.fullName,
          message: trimmedMessage,
        },
        { publicKey }
      );

      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
      setWebsite('');
    } catch (err) {
      console.error('EmailJS send failed:', err);
      setError(
        'Could not send your message right now. Please try again or use your email app below.'
      );
      setShowMailtoFallback(true);
      setStatus('error');
    }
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
              PHONE
            </span>
            <a
              href={`tel:${content.profile.phone.replace(/\s+/g, '')}`}
              className="mt-2 inline-flex items-center gap-2 text-lg text-cream hover:text-fire transition-colors"
            >
              <Phone className="h-4 w-4 text-fire" aria-hidden="true" />
              <span>{content.profile.phone}</span>
            </a>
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

        {/* Right: EmailJS Contact Form */}
        <Reveal className="lg:col-span-7" delay={0.12}>
          {status === 'success' ? (
            <div className="rounded-3xl border border-emerald-400/25 bg-ink-2 p-8 sm:p-10 space-y-5">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-emerald-300">
                  Message delivered
                </p>
                <h3 className="mt-2 font-display text-3xl sm:text-4xl uppercase text-cream">
                  Thanks for reaching out.
                </h3>
                <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                  Your message has been sent directly to my inbox. I&apos;ll get
                  back to you as soon as possible.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="btn-ghost font-mono text-xs uppercase tracking-[0.14em]"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-8">
              {/* Hidden honeypot field against spam bots */}
              <div
                className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                aria-hidden="true"
              >
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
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
                      if (status === 'error') {
                        setError('');
                        setStatus('idle');
                      }
                    }}
                    placeholder="Jane Doe"
                    required
                    disabled={status === 'submitting'}
                    className="w-full border-b border-cream/20 bg-transparent py-3 text-base sm:text-lg text-cream placeholder:text-cream/25 focus:border-fire focus:outline-none transition-colors disabled:opacity-50"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-2"
                  >
                    Your email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === 'error') {
                        setError('');
                        setStatus('idle');
                      }
                    }}
                    placeholder="jane@example.com"
                    required
                    disabled={status === 'submitting'}
                    className="w-full border-b border-cream/20 bg-transparent py-3 text-base sm:text-lg text-cream placeholder:text-cream/25 focus:border-fire focus:outline-none transition-colors disabled:opacity-50"
                  />
                </div>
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
                    if (status === 'error') {
                      setError('');
                      setStatus('idle');
                    }
                  }}
                  placeholder="Tell me about your project, hackathon team, or opportunity..."
                  required
                  disabled={status === 'submitting'}
                  className="w-full resize-none border-b border-cream/20 bg-transparent py-3 text-base sm:text-lg text-cream placeholder:text-cream/25 focus:border-fire focus:outline-none transition-colors disabled:opacity-50"
                />
              </div>

              {error && (
                <div role="alert" className="space-y-2">
                  <p className="font-mono text-xs text-fire tracking-wide">
                    {error}
                  </p>
                  {showMailtoFallback && (
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-cream/85 underline underline-offset-4 hover:text-fire transition-colors"
                    >
                      <span>Open in email app instead</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <p className="text-xs text-muted">
                  Sent securely straight to my inbox — no email app required.
                </p>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn-primary !px-7 !py-3 font-mono text-xs uppercase tracking-[0.16em] shrink-0 disabled:opacity-60 disabled:cursor-wait"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send message</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
