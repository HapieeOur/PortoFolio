'use client';

import Link from 'next/link';
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolio';
import { SharpButton } from '@/shared/components/ui';
import { useWibClock } from '@/shared/hooks';
import { cn } from '@/shared/lib/utils';
import { BlurTextReveal, EDITORIAL_EASE } from '@/shared/motion';

const QUICK_JUMP_LINKS = [
  { href: '/projects', label: '01 PROJECTS' },
  { href: '/about', label: '02 ABOUT' },
  { href: '/experience', label: '03 EXPERIENCE' },
  { href: '/contact', label: '04 CONTACT' },
] as const;

export function HeroSection() {
  const { language, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 500], [0, -70]);
  const wibClock = useWibClock();

  const eyebrowLabel =
    language === 'en'
      ? 'BACKEND × MOBILE × MACHINE LEARNING'
      : 'BACKEND × MOBILE × MACHINE LEARNING';

  const viewProjectsLabel =
    language === 'en' ? 'VIEW PROJECTS' : 'LIHAT PROYEK';
  const getInTouchLabel =
    language === 'en' ? 'GET IN TOUCH' : 'HUBUNGI SAYA';
  const scrollLabel =
    language === 'en' ? 'SCROLL TO EXPLORE' : 'GULIR KE BAWAH';

  const statusLabel = language === 'en' ? 'AVAILABILITY' : 'KETERSEDIAAN';
  const locationTimeLabel =
    language === 'en' ? 'LOCATION & TIME' : 'LOKASI & WAKTU';
  const focusLabel = language === 'en' ? 'CORE FOCUS' : 'FOKUS UTAMA';
  const stackLabel = language === 'en' ? 'PRIMARY STACK' : 'STACK UTAMA';
  const quickJumpLabel = language === 'en' ? 'QUICK JUMP' : 'NAVIGASI CEPAT';

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh items-center justify-center px-6 pt-24 pb-20 sm:px-10 lg:px-12"
    >
      <motion.div
        style={shouldReduceMotion ? undefined : { y: parallaxY }}
        className="relative mx-auto w-full max-w-[1360px]"
      >
        {/* 4 tiny decorative pixel squares flanking negative space */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 left-0 h-2 w-2 bg-[var(--accent)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 right-4 h-2 w-2 bg-[var(--border-strong)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 left-6 h-2 w-2 bg-[var(--border-strong)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 right-0 h-2 w-2 bg-[var(--ink-primary)]"
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end xl:gap-14">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
            className="flex flex-col items-start lg:col-span-8"
          >
            <div className="mb-6 inline-flex items-center gap-2.5 font-silk text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 shrink-0 bg-[var(--accent)]"
              />
              <span>{eyebrowLabel}</span>
            </div>

            <BlurTextReveal
              as="h1"
              mode="char"
              text={portfolioData.identity.fullName}
              className="font-hero text-[length:var(--text-hero)] leading-[0.92] tracking-[0.01em] text-[var(--ink-primary)]"
            />

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--ink-body)] sm:text-lg">
              {t(portfolioData.identity.tagline)}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <SharpButton href="/projects" variant="primary" size="md">
                <span>{viewProjectsLabel}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </SharpButton>

              <SharpButton href="/contact" variant="outline" size="md">
                <span>{getInTouchLabel}</span>
              </SharpButton>
            </div>
          </motion.div>

          <motion.aside
            aria-label={language === 'en' ? 'Developer specification panel' : 'Panel spesifikasi pengembang'}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
            className="bingkai-piksel bg-[var(--bg-surface)] p-5 sm:p-6 lg:col-span-4"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
              <div className="space-y-1">
                <p className="font-silk text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  {statusLabel}
                </p>
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-2 shrink-0 bg-[var(--accent)]"
                  />
                  <span className="font-mono text-xs font-medium text-[var(--ink-primary)]">
                    {t(portfolioData.identity.availability)}
                  </span>
                </div>
              </div>
              <span className="bingkai-piksel bg-[var(--bg-inset)] px-2 py-1 font-silk text-[10px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                @{portfolioData.identity.handle}
              </span>
            </div>

            <dl className="mt-4 space-y-3.5 border-b border-[var(--border-hairline)] pb-4">
              <div>
                <dt className="font-silk text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  {locationTimeLabel}
                </dt>
                <dd className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[var(--ink-body)]">
                  <span className="inline-flex items-center gap-1.5 text-[var(--ink-primary)]">
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{portfolioData.identity.location}</span>
                  </span>
                  <span aria-hidden="true" className="text-[var(--ink-subtle)]">
                    ·
                  </span>
                  <span>{wibClock}</span>
                </dd>
              </div>

              <div>
                <dt className="font-silk text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  {focusLabel}
                </dt>
                <dd className="mt-1 font-mono text-xs text-[var(--ink-primary)]">
                  Backend · Mobile · Machine Learning
                </dd>
              </div>

              <div>
                <dt className="font-silk text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  {stackLabel}
                </dt>
                <dd className="mt-1 font-mono text-xs text-[var(--ink-body)]">
                  Laravel 13 · Flutter · Python 3 · PostgreSQL
                </dd>
              </div>
            </dl>

            <div className="mt-4">
              <p className="mb-2.5 font-silk text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                {quickJumpLabel}
              </p>
              <nav aria-label={quickJumpLabel} className="grid grid-cols-2 gap-2">
                {QUICK_JUMP_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="bingkai-piksel flex min-h-[44px] items-center justify-between gap-2 bg-[var(--bg-inset)] px-3 font-silk text-[11px] tracking-[0.04em] text-[var(--ink-body)] transition-colors duration-150 hover:[--bingkai:var(--accent)] hover:text-[var(--ink-primary)]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </nav>
            </div>
          </motion.aside>
        </div>
      </motion.div>

      <a
        href="#skills"
        className="absolute bottom-7 left-1/2 flex min-h-[44px] -translate-x-1/2 items-center gap-2 px-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)] transition-colors duration-200 hover:text-[var(--ink-primary)]"
      >
        <span>{scrollLabel}</span>
        <span
          aria-hidden="true"
          className={cn('inline-flex items-center', !shouldReduceMotion && 'animate-bounce')}
        >
          <ArrowDown className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.75} />
        </span>
      </a>
    </section>
  );
}