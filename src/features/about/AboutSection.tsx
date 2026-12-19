'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolio';
import { SectionBadge } from '@/shared/components/ui';
import { sectionReveal } from '@/shared/motion';

export function AboutSection() {
  const { language, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [imageFailed, setImageFailed] = useState(false);

  const paragraphs = portfolioData.aboutParagraphs[language];
  const primaryInternship = portfolioData.experienceTimeline[0];
  const roleLabel = language === 'en' ? 'PRIMARY ROLE' : 'PERAN UTAMA';
  const internshipLabel =
    language === 'en' ? 'CURRENT INTERNSHIP' : 'MAGANG SAAT INI';
  const metaLine =
    language === 'en'
      ? 'EAST JAVA, INDONESIA · OPEN FOR FREELANCE · EN / ID'
      : 'JAWA TIMUR, INDONESIA · TERBUKA UNTUK FREELANCE · EN / ID';

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-[1360px] px-6 py-24 sm:px-10 lg:px-12"
    >
      <motion.div
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionReveal}
      >
        <SectionBadge
          id="about-heading"
          indexLabel={portfolioData.uiCopy.about.sectionIndex}
          title={t(portfolioData.uiCopy.about.heading)}
        />

        <div className="mt-10 grid grid-cols-1 items-start gap-10 md:grid-cols-12 lg:gap-14">
          {/* Left: 2 calm bilingual paragraphs + highlight strip + mono meta line */}
          <div className="space-y-5 md:col-span-7">
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-[var(--ink-body)]"
              >
                {paragraph}
              </p>
            ))}

            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              <div className="bingkai-piksel bg-[var(--bg-surface)] p-4">
                <p className="font-silk text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  {roleLabel}
                </p>
                <p className="mt-1.5 font-mono text-xs leading-relaxed text-[var(--ink-primary)]">
                  {t(portfolioData.identity.role)}
                </p>
              </div>

              {primaryInternship ? (
                <div className="bingkai-piksel bg-[var(--bg-surface)] p-4">
                  <p className="font-silk text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    {internshipLabel}
                  </p>
                  <p className="mt-1.5 font-mono text-xs leading-relaxed text-[var(--ink-primary)]">
                    {primaryInternship.organization}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)]">
                    {primaryInternship.period}
                  </p>
                </div>
              ) : null}
            </div>

            <div className="pt-2">
              <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 shrink-0 bg-[var(--accent)]"
                />
                <span>{metaLine}</span>
              </p>
            </div>
          </div>

          {/* Right: Sharp 4:5 rectangular Portrait Frame */}
          <div className="md:col-span-5">
            <div className="relative aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-surface)] md:ml-auto">
              {!imageFailed ? (
                <img
                  src={portfolioData.portraitPath}
                  alt={t(portfolioData.uiCopy.about.portraitAlt)}
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-between p-5">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                    <span>PORTRAIT · 4:5</span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 bg-[var(--accent)]"
                    />
                  </div>

                  <div className="flex flex-col items-center justify-center gap-4 py-6">
                    <div
                      aria-hidden="true"
                      className="flex h-24 w-24 items-center justify-center rounded-full border border-dashed border-[var(--border-strong)] bg-[var(--bg-inset)]"
                    >
                      <span className="font-pixel text-xl text-[var(--ink-muted)]">
                        {portfolioData.identity.monogram}
                      </span>
                    </div>
                    <span className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-inset)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                      DROP /public/avatar.jpg
                    </span>
                  </div>

                  <div className="border-t border-[var(--border-hairline)] pt-3 font-mono text-[11px] text-[var(--ink-muted)]">
                    {portfolioData.identity.fullName} · @{portfolioData.identity.handle}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}