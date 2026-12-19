'use client';

import { useMemo, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolio';
import { SectionBadge } from '@/shared/components/ui';
import { useCopyToClipboard, useWibClock } from '@/shared/hooks';
import { sectionReveal } from '@/shared/motion';
import type { SocialLink } from '@/types/portfolio';
import { EMAIL_ADDRESS, EMAIL_HREF } from './contactInfo';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function SocialIcon({ id }: { id: SocialLink['id'] }) {
  switch (id) {
    case 'email':
      return <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />;
    case 'github':
      return <Github className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />;
    case 'whatsapp':
      return (
        <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
      );
    case 'instagram':
      return (
        <Instagram className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
      );
  }
}

const inputClasses =
  'mt-1.5 w-full rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-inset)] px-3 py-2.5 font-mono text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-subtle)] transition-colors duration-150 focus:border-[var(--accent)] focus:outline-none';

export function ContactPage() {
  const { language, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const { copied, copy } = useCopyToClipboard(2000);
  const wibClock = useWibClock();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [composed, setComposed] = useState(false);

  const copyText = useMemo(() => {
    const en = {
      title: 'Get in touch',
      subtitle: t(portfolioData.uiCopy.contact.subheading),
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@example.com',
      messageLabel: 'Message',
      messagePlaceholder: 'What do you want to build or discuss?',
      submit: 'Compose email',
      errorRequired: 'Please fill in your name, email, and message.',
      errorEmail: 'That email address does not look valid.',
      composedTitle: 'Your email app should be open',
      composedBody:
        'The message is prefilled. If nothing opened, copy the address below and send it manually.',
      reset: 'Write another message',
      direct: 'Direct contact',
      formTitle: 'Send a message',
    };
    const id = {
      title: 'Hubungi saya',
      subtitle: t(portfolioData.uiCopy.contact.subheading),
      nameLabel: 'Nama',
      namePlaceholder: 'Nama kamu',
      emailLabel: 'Email',
      emailPlaceholder: 'kamu@contoh.com',
      messageLabel: 'Pesan',
      messagePlaceholder: 'Apa yang ingin kamu bangun atau diskusikan?',
      submit: 'Susun email',
      errorRequired: 'Isi nama, email, dan pesan dulu ya.',
      errorEmail: 'Alamat email itu sepertinya tidak valid.',
      composedTitle: 'Aplikasi email kamu seharusnya sudah terbuka',
      composedBody:
        'Pesannya sudah terisi otomatis. Kalau tidak terbuka, salin alamat di bawah dan kirim manual.',
      reset: 'Tulis pesan lain',
      direct: 'Kontak langsung',
      formTitle: 'Kirim pesan',
    };
    return language === 'en' ? en : id;
  }, [language, t]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(copyText.errorRequired);
      return;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError(copyText.errorEmail);
      return;
    }

    setError(null);
    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `${message.trim()}\n\nFrom: ${name.trim()} <${email.trim()}>`
    );
    window.location.href = `${EMAIL_HREF}?subject=${subject}&body=${body}`;
    setComposed(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setError(null);
    setComposed(false);
  };

  return (
    <section
      aria-labelledby="contact-heading"
      className="mx-auto max-w-[1360px] px-6 pb-20 pt-28 sm:px-10 lg:px-12 lg:pt-32"
    >
      <motion.div
        initial={shouldReduceMotion ? false : 'hidden'}
        animate="visible"
        variants={sectionReveal}
      >
        <SectionBadge
          id="contact-heading"
          indexLabel={portfolioData.uiCopy.contact.sectionIndex}
          title={copyText.title}
        />

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-body)] sm:text-base">
          {copyText.subtitle}
        </p>

        <div className="mt-9 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Form */}
          <div className="bingkai-piksel bg-[var(--bg-surface)] p-5 sm:p-6 lg:col-span-7">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              {copyText.formTitle}
            </h3>

            {composed ? (
              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3 rounded-[2px] border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4">
                  <span
                    aria-hidden="true"
                    className="mt-1 inline-block h-2 w-2 shrink-0 bg-[var(--accent)]"
                  />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)]">
                      {copyText.composedTitle}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-body)]">
                      {copyText.composedBody}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="bingkai-piksel inline-flex min-h-[44px] items-center justify-center bg-[var(--ink-primary)] px-4 font-silk text-xs tracking-[0.04em] text-[var(--bg-canvas)] transition-colors hover:[--bingkai:var(--accent)] hover:bg-[var(--accent)] hover:text-[#121110]"
                  >
                    {copyText.reset}
                  </button>
                  <button
                    type="button"
                    onClick={() => copy(EMAIL_ADDRESS)}
                    className="bingkai-piksel inline-flex min-h-[44px] items-center justify-center gap-2 bg-[var(--bg-inset)] px-4 font-mono text-xs text-[var(--ink-primary)] transition-colors hover:[--bingkai:var(--accent)] hover:text-[var(--accent)]"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    )}
                    <span>{EMAIL_ADDRESS}</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
                    >
                      {copyText.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder={copyText.namePlaceholder}
                      className={inputClasses}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
                    >
                      {copyText.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder={copyText.emailPlaceholder}
                      className={inputClasses}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
                  >
                    {copyText.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder={copyText.messagePlaceholder}
                    className={`${inputClasses} resize-y`}
                  />
                </div>

                {error ? (
                  <p
                    role="alert"
                    className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--accent)]"
                  >
                    {error}
                  </p>
                ) : null}

                <button
                  type="submit"
                  className="bingkai-piksel inline-flex min-h-[44px] w-full items-center justify-between gap-2 bg-[var(--ink-primary)] px-4 font-silk text-xs tracking-[0.04em] text-[var(--bg-canvas)] transition-colors duration-150 hover:[--bingkai:var(--accent)] hover:bg-[var(--accent)] hover:text-[#121110] sm:w-auto sm:justify-center"
                >
                  <span>{copyText.submit}</span>
                  <Send className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </form>
            )}
          </div>

          {/* Direct contact */}
          <aside className="lg:col-span-5">
            <div className="bingkai-piksel bg-[var(--bg-surface)] p-5 sm:p-6">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                {copyText.direct}
              </h3>

              <a
                href={EMAIL_HREF}
                className="mt-4 flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4 font-mono text-sm text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)]"
              >
                <span className="truncate">{EMAIL_ADDRESS}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={1.75} aria-hidden="true" />
              </a>

              <ul className="mt-4 space-y-1">
                {portfolioData.socials
                  .filter((social) => social.id !== 'email')
                  .map((social) => (
                    <li key={social.id}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-[44px] items-center gap-3 rounded-[2px] px-1 font-mono text-xs text-[var(--ink-body)] transition-colors hover:text-[var(--ink-primary)]"
                      >
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-inset)] text-[var(--ink-muted)]">
                          <SocialIcon id={social.id} />
                        </span>
                        <span className="uppercase tracking-[0.08em]">{social.label}</span>
                        <span className="ml-auto text-[var(--ink-muted)]">{social.handle}</span>
                      </a>
                    </li>
                  ))}
              </ul>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[var(--border-hairline)] pt-4 font-mono text-[11px] text-[var(--ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.75} aria-hidden="true" />
                  <span>{portfolioData.identity.location}</span>
                </span>
                <span aria-hidden="true" className="text-[var(--ink-subtle)]">·</span>
                <span>{wibClock}</span>
              </div>
            </div>
          </aside>
        </div>
      </motion.div>
    </section>
  );
}
