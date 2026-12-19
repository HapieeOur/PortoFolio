'use client';

import { useMemo, useState, type FormEvent } from 'react';
import { AlertTriangle, Check, Loader2, Send } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { EMAIL_ADDRESS } from './contactInfo';

type Status = 'idle' | 'sending' | 'success' | 'error';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClasses =
  'mt-1.5 w-full rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-inset)] px-3 py-2.5 font-mono text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-subtle)] transition-colors duration-150 focus:border-[var(--accent)] focus:outline-none';

export interface ContactFormProps {
  className?: string;
}

export function ContactForm({ className }: ContactFormProps) {
  const { language } = useLanguage();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('');
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState('');
  const [company, setCompany] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>('idle');

  const copy = useMemo(() => {
    const en = {
      title: 'Send a message',
      name: 'Name',
      namePlaceholder: 'Your name',
      email: 'Email',
      emailPlaceholder: 'you@example.com',
      projectType: 'Project type',
      projectTypes: [
        'Backend / API',
        'Mobile app (Flutter)',
        'Network automation',
        'AI tooling',
        'Other',
      ],
      projectTypePlaceholder: 'Choose one',
      budget: 'Budget (optional)',
      budgetPlaceholder: 'e.g. Rp 5–15 juta',
      message: 'Message',
      messagePlaceholder: 'What do you want to build? Goal, deadline, and any links help.',
      submit: 'Send message',
      sending: 'Sending…',
      successTitle: 'Message sent',
      successBody: 'Thanks. I read every message and reply by email.',
      reset: 'Send another',
      errorRequired: 'Fill in your name, email, and message (at least 10 characters).',
      errorEmail: 'That email address does not look valid.',
      errorSend: 'The message could not be sent. Try again or email me directly.',
      errorNotConfigured:
        'The form is not connected yet. Email me directly instead.',
    };
    const id = {
      title: 'Kirim pesan',
      name: 'Nama',
      namePlaceholder: 'Nama kamu',
      email: 'Email',
      emailPlaceholder: 'kamu@contoh.com',
      projectType: 'Jenis proyek',
      projectTypes: [
        'Backend / API',
        'Aplikasi mobile (Flutter)',
        'Otomasi jaringan',
        'Tooling AI',
        'Lainnya',
      ],
      projectTypePlaceholder: 'Pilih satu',
      budget: 'Budget (opsional)',
      budgetPlaceholder: 'misal Rp 5–15 juta',
      message: 'Pesan',
      messagePlaceholder: 'Apa yang mau kamu bangun? Tujuan, deadline, dan link membantu.',
      submit: 'Kirim pesan',
      sending: 'Mengirim…',
      successTitle: 'Pesan terkirim',
      successBody: 'Terima kasih. Semua pesan saya baca dan saya balas lewat email.',
      reset: 'Kirim pesan lain',
      errorRequired: 'Isi nama, email, dan pesan (minimal 10 karakter).',
      errorEmail: 'Alamat email itu sepertinya tidak valid.',
      errorSend: 'Pesan gagal dikirim. Coba lagi atau email saya langsung.',
      errorNotConfigured:
        'Form ini belum tersambung. Kirim lewat email langsung saja.',
    };
    return language === 'en' ? en : id;
  }, [language]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || message.trim().length < 10) {
      setError(copy.errorRequired);
      setStatus('error');
      return;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError(copy.errorEmail);
      setStatus('error');
      return;
    }

    setError(null);
    setStatus('sending');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          projectType,
          budget,
          message,
          company,
        }),
      });

      if (response.ok) {
        setStatus('success');
        return;
      }

      const data = (await response.json().catch(() => null)) as
        | { error?: string }
        | null;
      setError(
        data?.error === 'not_configured'
          ? copy.errorNotConfigured
          : copy.errorSend
      );
      setStatus('error');
    } catch {
      setError(copy.errorSend);
      setStatus('error');
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setProjectType('');
    setBudget('');
    setMessage('');
    setError(null);
    setStatus('idle');
  };

  return (
    <div className={className}>
      <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
        {copy.title}
      </h3>

      {status === 'success' ? (
        <div className="mt-5 space-y-4">
          <div className="flex items-start gap-3 rounded-[2px] border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={2} aria-hidden="true" />
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)]">
                {copy.successTitle}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-body)]">
                {copy.successBody}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={resetForm}
            className="bingkai-piksel inline-flex min-h-[44px] items-center justify-center bg-[var(--ink-primary)] px-4 font-silk text-xs tracking-[0.04em] text-[var(--bg-canvas)] transition-colors hover:[--bingkai:var(--accent)] hover:bg-[var(--accent)] hover:text-[#121110]"
          >
            {copy.reset}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
              >
                {copy.name}
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={copy.namePlaceholder}
                className={inputClasses}
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
              >
                {copy.email}
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={copy.emailPlaceholder}
                className={inputClasses}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-type"
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
              >
                {copy.projectType}
              </label>
              <select
                id="contact-type"
                name="projectType"
                value={projectType}
                onChange={(event) => setProjectType(event.target.value)}
                className={inputClasses}
              >
                <option value="">{copy.projectTypePlaceholder}</option>
                {copy.projectTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="contact-budget"
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
              >
                {copy.budget}
              </label>
              <input
                id="contact-budget"
                name="budget"
                type="text"
                value={budget}
                onChange={(event) => setBudget(event.target.value)}
                placeholder={copy.budgetPlaceholder}
                className={inputClasses}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
            >
              {copy.message}
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder={copy.messagePlaceholder}
              className={`${inputClasses} resize-y`}
            />
          </div>

          {/* Honeypot: hidden from people, tempting for bots */}
          <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="contact-company">Company</label>
            <input
              id="contact-company"
              name="company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={company}
              onChange={(event) => setCompany(event.target.value)}
            />
          </div>

          {error ? (
            <p
              role="alert"
              className="flex items-start gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--accent)]"
            >
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{error}</span>
            </p>
          ) : null}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="bingkai-piksel inline-flex min-h-[44px] items-center justify-center gap-2 bg-[var(--ink-primary)] px-4 font-silk text-xs tracking-[0.04em] text-[var(--bg-canvas)] transition-colors duration-150 hover:[--bingkai:var(--accent)] hover:bg-[var(--accent)] hover:text-[#121110] disabled:cursor-wait disabled:opacity-60"
            >
              {status === 'sending' ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Send className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              )}
              <span>{status === 'sending' ? copy.sending : copy.submit}</span>
            </button>

            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              {EMAIL_ADDRESS}
            </span>
          </div>
        </form>
      )}
    </div>
  );
}
