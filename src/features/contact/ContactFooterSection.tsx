'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowUp,
  Check,
  Copy,
  Github,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { motion, useReducedMotion, useScroll } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolio';
import { DashedDivider, SectionBadge } from '@/shared/components/ui';
import { useCopyToClipboard, useWibClock } from '@/shared/hooks';
import { sectionReveal } from '@/shared/motion';
import type { SocialLink } from '@/types/portfolio';
import { TerminalEasterEgg } from './TerminalEasterEgg';
import { ContactForm } from './ContactForm';
import { EMAIL_ADDRESS, EMAIL_HREF } from './contactInfo';

const FOOTER_NAV_LINKS = [
  { href: '/', label: { en: 'HOME', id: 'BERANDA' } },
  { href: '/about', label: { en: 'ABOUT', id: 'TENTANG' } },
  { href: '/projects', label: { en: 'PROJECTS', id: 'PROYEK' } },
  { href: '/experience', label: { en: 'EXPERIENCE', id: 'PENGALAMAN' } },
  { href: '/contact', label: { en: 'CONTACT', id: 'KONTAK' } },
];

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
      return <Instagram className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />;
  }
}

export function ContactFooterSection() {
  const { language, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const { copied, copy } = useCopyToClipboard(2000);
  const wibClock = useWibClock();
  const [terminalOpen, setTerminalOpen] = useState(false);

  const sectionTitle =
    language === 'en' ? 'Get in touch' : 'Hubungi saya';

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-[1360px] px-6 pb-16 pt-24 sm:px-10 lg:px-12"
    >
      <motion.div
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionReveal}
      >
        <SectionBadge
          id="contact-heading"
          indexLabel={portfolioData.uiCopy.contact.sectionIndex}
          title={sectionTitle}
        />

        <div className="mt-8 grid grid-cols-1 items-start gap-8 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <p className="max-w-lg text-sm leading-relaxed text-[var(--ink-body)] sm:text-base">
              {t(portfolioData.uiCopy.contact.subheading)}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[var(--ink-muted)]">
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
              <span>{wibClock}</span>
            </div>

            {/* Sharp-bordered email copy box */}
            <div className="flex w-full max-w-md items-center justify-between gap-2 rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-1.5 pl-4">
              <a
                href={EMAIL_HREF}
                className="truncate font-mono text-xs text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)] sm:text-sm"
              >
                {EMAIL_ADDRESS}
              </a>
              <button
                type="button"
                onClick={() => copy(EMAIL_ADDRESS)}
                aria-label={
                  copied
                    ? t(portfolioData.uiCopy.contact.copiedEmailLabel)
                    : t(portfolioData.uiCopy.contact.copyEmailLabel)
                }
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-3 text-[var(--bg-canvas)] transition-colors duration-150 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#121110]"
              >
                {copied ? (
                  <Check className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <div className="bingkai-piksel bg-[var(--bg-surface)] p-5 sm:p-6 md:col-span-7">
            <ContactForm />
          </div>
        </div>

        <DashedDivider className="my-10" />

        {/* Footer navigation & social icon buttons */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {FOOTER_NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] transition-colors duration-150 hover:text-[var(--ink-primary)]"
              >
                {t(link.label)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {portfolioData.socials.map((social) => {
              const isExternal = social.href.startsWith('http');
              return (
                <a
                  key={social.id}
                  href={social.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  aria-label={`${social.label}: ${social.handle}`}
                  className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-body)] transition-colors duration-150 hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                >
                  <SocialIcon id={social.id} />
                </a>
              );
            })}
          </div>
        </div>

        <DashedDivider className="my-8" />

        {/* Bottom row: copyright + interactive terminal trigger + back-to-top */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] text-[var(--ink-muted)]">
            © 2026 {portfolioData.identity.fullName}. {t(portfolioData.uiCopy.footer.rights)}
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setTerminalOpen(true)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-[2px] px-2 font-mono text-[11px] text-[var(--ink-muted)] transition-colors duration-150 hover:text-[var(--accent)]"
            >
              <span>Built with React &amp; Motion</span>
              <span
                aria-hidden="true"
                className="kursor-terminal font-semibold text-[var(--accent)]"
              >
                _
              </span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label={language === 'en' ? 'Back to top' : 'Kembali ke atas'}
              className="glass relative inline-flex h-12 w-12 min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full text-[var(--ink-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <svg
                viewBox="0 0 48 48"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
              >
                <circle
                  cx="24"
                  cy="24"
                  r="21"
                  fill="none"
                  stroke="var(--border-hairline)"
                  strokeWidth="1.5"
                />
                <motion.circle
                  cx="24"
                  cy="24"
                  r="21"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  pathLength={1}
                  style={{ pathLength: scrollYProgress }}
                />
              </svg>
              <ArrowUp className="relative z-10 h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.div>

      <TerminalEasterEgg
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />
    </footer>
  );
}