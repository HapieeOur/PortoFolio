'use client';

import { useId, useMemo, useState, type FormEvent } from 'react';
import { Check, Copy, Send } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useCopyToClipboard } from '@/shared/hooks';
import { EMAIL_ADDRESS, EMAIL_HREF } from './contactInfo';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClasses =
  'mt-1.5 w-full rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-inset)] px-3 py-2.5 font-mono text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-subtle)] transition-colors duration-150 focus:border-[var(--accent)] focus:outline-none';

export interface ContactFormProps {
  className?: string;
}

export function ContactForm({ className }: ContactFormProps) {
  const { language } = useLanguage();
  const { copied, copy } = useCopyToClipboard(2000);
  const fieldId = useId();
  const nameId = `${fieldId}-name`;
  const emailId = `${fieldId}-email`;
  const messageId = `${fieldId}-message`;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [composed, setComposed] = useState(false);

  const copyText = useMemo(() => {
    const en = {
      formTitle: 'Send a message',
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
    };
    const id = {
      formTitle: 'Kirim pesan',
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
    };
    return language === 'en' ? en : id;
  }, [language]);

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
    <div className={className}>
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
                htmlFor={nameId}
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
              >
                {copyText.nameLabel}
              </label>
              <input
                id={nameId}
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
                htmlFor={emailId}
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
              >
                {copyText.emailLabel}
              </label>
              <input
                id={emailId}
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
              htmlFor={messageId}
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
            >
              {copyText.messageLabel}
            </label>
            <textarea
              id={messageId}
              name="message"
              rows={5}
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
            className="bingkai-piksel inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[var(--ink-primary)] px-4 font-silk text-xs tracking-[0.04em] text-[var(--bg-canvas)] transition-colors duration-150 hover:[--bingkai:var(--accent)] hover:bg-[var(--accent)] hover:text-[#121110]"
          >
            <span>{copyText.submit}</span>
            <Send className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </form>
      )}
    </div>
  );
}
