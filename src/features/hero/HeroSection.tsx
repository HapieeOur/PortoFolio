'use client';

import { useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolio';
import { SharpButton } from '@/shared/components/ui';
import { cn } from '@/shared/lib/utils';
import { BlurTextReveal, EDITORIAL_EASE } from '@/shared/motion';
import { HeroIdentityCard, type HeroCardVariant } from './HeroIdentityCard';

const CARD_VARIANTS = ['a', 'b', 'c'] as const;

export function HeroSection() {
  const { language, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 500], [0, -70]);
  const [cardVariant, setCardVariant] = useState<HeroCardVariant>('a');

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

  const previewLabel =
    language === 'en' ? 'Temporary preview' : 'Pratinjau sementara';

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
            className="lg:col-span-4"
          >
            <HeroIdentityCard variant={cardVariant} />

            {/* Temporary A/B/C preview switcher, remove once a design is picked */}
            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                {previewLabel}
              </span>
              <div
                role="group"
                aria-label="Card design preview"
                className="flex items-center gap-1"
              >
                {CARD_VARIANTS.map((variant) => (
                  <button
                    key={variant}
                    type="button"
                    onClick={() => setCardVariant(variant)}
                    aria-pressed={cardVariant === variant}
                    className={cn(
                      'inline-flex h-7 w-7 cursor-pointer items-center justify-center border font-mono text-[10px] uppercase transition-colors duration-150',
                      cardVariant === variant
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'border-[var(--border-hairline)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                    )}
                  >
                    {variant}
                  </button>
                ))}
              </div>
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