'use client';

import { ArrowUpRight, Github, Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolio';
import { SectionBadge } from '@/shared/components/ui';
import { useWibClock } from '@/shared/hooks';
import { sectionReveal } from '@/shared/motion';
import type { SocialLink } from '@/types/portfolio';
import { ContactForm } from './ContactForm';
import { EMAIL_ADDRESS, EMAIL_HREF } from './contactInfo';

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

export function ContactPage() {
  const { language, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const wibClock = useWibClock();

  const title = language === 'en' ? 'Get in touch' : 'Hubungi saya';
  const directLabel = language === 'en' ? 'Direct contact' : 'Kontak langsung';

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

          <aside className="lg:col-span-5">
            <div className="bingkai-piksel bg-[var(--bg-surface)] p-5 sm:p-6">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                {directLabel}
              </h3>

              <a
                href={EMAIL_HREF}
                className="mt-4 flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4 font-mono text-sm text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)]"
              >
                <span className="truncate">{EMAIL_ADDRESS}</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[var(--accent)]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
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
                        <span className="uppercase tracking-[0.08em]">
                          {social.label}
                        </span>
                        <span className="ml-auto text-[var(--ink-muted)]">
                          {social.handle}
                        </span>
                      </a>
                    </li>
                  ))}
              </ul>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[var(--border-hairline)] pt-4 font-mono text-[11px] text-[var(--ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin
                    className="h-3.5 w-3.5 text-[var(--accent)]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{portfolioData.identity.location}</span>
                </span>
                <span aria-hidden="true" className="text-[var(--ink-subtle)]">
                  ·
                </span>
                <span className="tabular-nums">{wibClock ?? 'WIB · GMT+7'}</span>
              </div>
            </div>
          </aside>
        </div>
      </motion.div>
    </section>
  );
}
