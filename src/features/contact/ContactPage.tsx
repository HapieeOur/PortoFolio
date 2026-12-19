'use client';

import { ArrowUpRight, Github, Mail, MapPin, MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolio';
import { SectionBadge } from '@/shared/components/ui';
import { useWibClock } from '@/shared/hooks';
import { sectionReveal } from '@/shared/motion';
import { ContactForm } from './ContactForm';
import { EMAIL_ADDRESS, EMAIL_HREF } from './contactInfo';

const WHATSAPP = portfolioData.socials.find((social) => social.id === 'whatsapp');
const GITHUB = portfolioData.socials.find((social) => social.id === 'github');

export function ContactPage() {
  const { language, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const wibClock = useWibClock();

  const isEn = language === 'en';
  const title = isEn ? 'Get in touch' : 'Hubungi saya';

  const beforeItems = [
    {
      label: isEn ? 'What I take on' : 'Yang saya terima',
      value: isEn
        ? 'Laravel backends and APIs, Flutter mobile apps, network automation, and AI tooling.'
        : 'Backend dan API Laravel, aplikasi mobile Flutter, otomasi jaringan, dan tooling AI.',
    },
    {
      label: isEn ? 'Reply time' : 'Waktu balas',
      value: isEn
        ? 'I read every message and reply by email.'
        : 'Semua pesan saya baca dan saya balas lewat email.',
    },
    {
      label: isEn ? 'What helps' : 'Yang membantu',
      value: isEn
        ? 'Your goal, a deadline, a budget range, and any links or screenshots.'
        : 'Tujuan, deadline, kisaran budget, serta link atau screenshot.',
    },
  ];

  const whatsappHref = WHATSAPP
    ? `${WHATSAPP.href}?text=${encodeURIComponent(
        isEn
          ? 'Hi Vyee, I found your portfolio and want to talk about a project.'
          : 'Halo Vyee, saya lihat portofolio kamu dan mau diskusi soal proyek.'
      )}`
    : null;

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
          title={title}
        />

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-body)] sm:text-base">
          {t(portfolioData.uiCopy.contact.subheading)}
        </p>

        <div className="mt-9 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="bingkai-piksel bg-[var(--bg-surface)] p-5 sm:p-6 lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="space-y-5 lg:col-span-5">
            {/* Before contacting */}
            <div className="bingkai-piksel bg-[var(--bg-surface)] p-5 sm:p-6">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                {isEn ? 'Before contacting' : 'Sebelum menghubungi'}
              </h3>
              <dl className="mt-4 space-y-3.5">
                {beforeItems.map((item) => (
                  <div key={item.label}>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-[var(--ink-body)]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Direct contact, shown once */}
            <div className="bingkai-piksel bg-[var(--bg-surface)] p-5 sm:p-6">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                {isEn ? 'Direct contact' : 'Kontak langsung'}
              </h3>

              <a
                href={EMAIL_HREF}
                className="mt-4 flex min-h-[44px] items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3 font-mono text-sm text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)]"
              >
                <span className="inline-flex items-center gap-2 truncate">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" strokeWidth={1.75} aria-hidden="true" />
                  <span className="truncate">{EMAIL_ADDRESS}</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              </a>

              <div className="mt-3 flex flex-wrap gap-2">
                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bingkai-piksel inline-flex min-h-[44px] items-center gap-2 bg-[var(--bg-inset)] px-3.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-primary)] transition-colors hover:[--bingkai:var(--accent)] hover:text-[var(--accent)]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                ) : null}

                {GITHUB ? (
                  <a
                    href={GITHUB.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bingkai-piksel inline-flex min-h-[44px] items-center gap-2 bg-[var(--bg-inset)] px-3.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-primary)] transition-colors hover:[--bingkai:var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Github className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                ) : null}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[var(--border-hairline)] pt-4 font-mono text-[11px] text-[var(--ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.75} aria-hidden="true" />
                  <span>{portfolioData.identity.location}</span>
                </span>
                <span aria-hidden="true" className="text-[var(--ink-subtle)]">·</span>
                <span className="tabular-nums">{wibClock ?? 'WIB · GMT+7'}</span>
              </div>
            </div>
          </aside>
        </div>
      </motion.div>
    </section>
  );
}
