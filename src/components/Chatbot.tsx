import { type FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Send, X } from 'lucide-react';
import { content } from '../data/content';

interface ChatMessage {
  id: number;
  sender: 'bot' | 'user';
  text: string;
  link?: {
    label: string;
    href: string;
    external?: boolean;
  };
}

function getBotReply(rawInput: string): Omit<ChatMessage, 'id' | 'sender'> {
  const q = rawInput.toLowerCase().trim();

  // Check for specific project name matches first
  const matchedProject = content.projects.find(
    (p) =>
      q.includes(p.name.toLowerCase()) ||
      q.includes(p.id.toLowerCase().replace('-', ' '))
  );
  if (matchedProject) {
    return {
      text: `${matchedProject.name} (${matchedProject.badge}) — ${matchedProject.description}`,
      link: { label: 'Open Projects', href: '#projects' },
    };
  }

  if (
    q.includes('experience') ||
    q.includes('intern') ||
    q.includes('softrate') ||
    q.includes('work')
  ) {
    return {
      text: 'Cyber Security Intern at Softrate Technologies Private Limited (Jun 2026, Chennai). Developed a phishing email analysis application examining content, sender identity, and URLs with NLP-based entity recognition, pattern matching, and weighted risk scoring.',
      link: { label: 'View Journey', href: '#journey' },
    };
  }

  if (
    q.includes('activity') ||
    q.includes('activities') ||
    q.includes('hackathon') ||
    q.includes('volunteer') ||
    q.includes('sih') ||
    q.includes('quizaria') ||
    q.includes('ieee')
  ) {
    const summary = content.activities
      .map((a) => `${a.title} (${a.organization})`)
      .join('; ');
    return {
      text: `Activities: ${summary}. Volunteer: Event Co-ordinator at Quizaria (Sep 2025) and Intemstellar, IEEE TEMS Technical Symposium (2026).`,
      link: { label: 'View Activities', href: '#achievements' },
    };
  }

  if (q.includes('project') || q.includes('built') || q.includes('freight') || q.includes('phishing')) {
    const list = content.projects.map((p) => p.name).join(' and ');
    return {
      text: `Resume projects: ${list}. Ask about either one for details!`,
      link: { label: 'Jump to Projects', href: '#projects' },
    };
  }

  if (
    q.includes('skill') ||
    q.includes('tech') ||
    q.includes('stack') ||
    q.includes('language') ||
    q.includes('tool')
  ) {
    return {
      text: 'Languages: Python, Java, SQL. Frameworks & Libraries: React.js, Tailwind CSS, Pandas, FastAPI. Database Concepts: DML, triggers, grants, views. Tools & Platforms: Git, GitHub, Linux.',
      link: { label: 'Explore Skills', href: '#skills' },
    };
  }

  if (
    q.includes('study') ||
    q.includes('college') ||
    q.includes('cgpa') ||
    q.includes('education') ||
    q.includes('degree')
  ) {
    const primary = content.education[0];
    return {
      text: `${primary.degree} at ${primary.college} (${primary.years}) — ${primary.score}.`,
      link: { label: 'View Journey', href: '#journey' },
    };
  }

  if (
    q.includes('contact') ||
    q.includes('email') ||
    q.includes('phone') ||
    q.includes('hire') ||
    q.includes('reach') ||
    q.includes('mail')
  ) {
    return {
      text: `Reach ${content.profile.fullName} at ${content.profile.email} or ${content.profile.phone} (${content.profile.city}).`,
      link: {
        label: 'Write an email',
        href: `mailto:${content.profile.email}`,
        external: true,
      },
    };
  }

  if (
    q.includes('who') ||
    q.includes('about') ||
    q === 'hi' ||
    q === 'hello' ||
    q === 'hey' ||
    q.includes('intro')
  ) {
    return {
      text: `${content.profile.fullName} — ${content.about.paragraph}`,
      link: { label: 'Read About', href: '#about' },
    };
  }

  return { text: content.chatbot.fallback };
}

export function Chatbot() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, sender: 'bot', text: content.chatbot.welcome },
  ]);

  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextIdRef = useRef(2);
  const shouldReduceMotion = useReducedMotion();

  // Appear after scrolling past 70% of the first screen
  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.7);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    endRef.current?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  }, [messages, typing, open, shouldReduceMotion]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const id = window.setTimeout(() => inputRef.current?.focus(), 120);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.clearTimeout(id);
    };
  }, [open]);

  const sendQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || typing) return;

    const userMsg: ChatMessage = {
      id: nextIdRef.current++,
      sender: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    const delay = shouldReduceMotion ? 120 : 650;
    window.setTimeout(() => {
      const reply = getBotReply(trimmed);
      setMessages((prev) => [
        ...prev,
        { id: nextIdRef.current++, sender: 'bot', ...reply },
      ]);
      setTyping(false);
    }, delay);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuestion(input);
  };

  const handleAnchorClick = (href: string) => {
    if (!href.startsWith('#')) return;
    const target = document.getElementById(href.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
    setOpen(false);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <AnimatePresence>
        {(visible || open) && !open && (
          <motion.button
            type="button"
            onClick={() => setOpen(true)}
            initial={
              shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              shouldReduceMotion ? { opacity: 0, y: 0 } : { opacity: 0, y: 16 }
            }
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full border border-cream/15 bg-ink-2/95 pl-2 pr-4 py-2 text-xs font-mono uppercase tracking-[0.14em] text-cream shadow-[0_14px_38px_rgba(0,0,0,0.7)] backdrop-blur-md transition-all hover:border-fire hover:-translate-y-0.5 cursor-pointer"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-fire text-[10px] font-bold text-cream">
              AI
            </span>
            <span>Ask {content.profile.aiName}</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="false"
            aria-label={`Ask ${content.profile.aiName}`}
            initial={
              shouldReduceMotion
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 24, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0, y: 0, scale: 1 }
                : { opacity: 0, y: 20, scale: 0.96 }
            }
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-[65] flex h-[480px] max-h-[calc(100dvh-5.5rem)] w-[calc(100vw-2rem)] sm:w-[380px] flex-col overflow-hidden rounded-3xl border border-cream/15 bg-ink-2 shadow-[0_28px_80px_rgba(0,0,0,0.85)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-cream/10 bg-ink/80 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-fire font-mono text-[10px] font-bold text-cream">
                  AI
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-cream leading-none">
                    {content.profile.aiName}
                  </p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted leading-none">
                    Local guide · No API key
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close chat"
                onClick={() => setOpen(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-cream/15 text-cream/80 transition-colors hover:border-fire hover:text-fire cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-fire text-cream rounded-br-sm'
                        : 'border border-cream/10 bg-ink text-cream/90 rounded-bl-sm'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.link &&
                      (msg.link.external ? (
                        <a
                          href={msg.link.href}
                          className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-fire hover:underline"
                        >
                          {msg.link.label}
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : (
                        <a
                          href={msg.link.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleAnchorClick(msg.link!.href);
                          }}
                          className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-fire hover:underline"
                        >
                          {msg.link.label}
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ))}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {typing && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-cream/10 bg-ink px-4 py-3">
                    {[0, 0.16, 0.32].map((d, i) => (
                      <span
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-fire animate-dot-bounce"
                        style={{ animationDelay: `${d}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Quick Reply Chips */}
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar border-t border-cream/10 px-4 py-2.5 bg-ink/40">
              {content.chatbot.quickReplies.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendQuestion(chip)}
                  className="shrink-0 rounded-full border border-cream/15 bg-ink-2 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-cream/80 transition-colors hover:border-fire hover:text-fire cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-cream/10 bg-ink/80 p-3"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills..."
                aria-label="Ask a question"
                className="flex-1 rounded-full border border-cream/15 bg-ink-2 px-4 py-2 text-xs text-cream placeholder:text-muted/70 focus:border-fire focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send question"
                disabled={!input.trim() || typing}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-fire text-cream transition-all hover:bg-[#ef2c37] disabled:opacity-40 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
