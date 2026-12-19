'use client';

import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolio';
import { PixelTag, SectionBadge } from '@/shared/components/ui';
import { cn } from '@/shared/lib/utils';
import { sectionReveal } from '@/shared/motion';

export function ExperienceSection() {
  const { language, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const sectionTitle =
    language === 'en' ? 'Experience & Education' : 'Pengalaman & Pendidikan';
  const entriesLabel =
    language === 'en' ? '3 entries' : '3 entri';

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-[1360px] px-6 py-24 sm:px-10 lg:px-12"
    >
      <motion.div
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionReveal}
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <SectionBadge
              id="experience-heading"
              indexLabel={portfolioData.uiCopy.experience.sectionIndex}
              title={sectionTitle}
            />

            <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              {t(portfolioData.uiCopy.experience.subheading)}
            </p>

            <div className="mt-6 space-y-2.5">
              <div className="flex items-center justify-between font-silk text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                <span>{entriesLabel}</span>
                <span>{portfolioData.experienceTimeline.length}</span>
              </div>

              {portfolioData.experienceTimeline.map((item) => {
                const isPrimaryInternship = item.id === 'hummatech';

                return (
                  <a
                    key={item.id}
                    href={`#exp-${item.id}`}
                    className="bingkai-piksel flex min-h-[44px] items-start justify-between gap-3 bg-[var(--bg-surface)] p-3.5 transition-colors duration-150 hover:[--bingkai:var(--color-line-strong)] hover:bg-[var(--bg-inset)]"
                  >
                    <div className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className={cn(
                          'mt-1.5 h-2 w-2 shrink-0',
                          isPrimaryInternship
                            ? 'bg-[var(--accent)]'
                            : 'bg-[var(--border-strong)]'
                        )}
                      />
                      <div>
                        <p className="font-pixel text-sm leading-snug text-[var(--ink-primary)]">
                          {item.organization}
                        </p>
                        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                          {item.period}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="relative ml-1.5 border-l border-[var(--border-hairline)] pl-7 space-y-10">
              {portfolioData.experienceTimeline.map((item) => {
                const isPrimaryInternship = item.id === 'hummatech';

                return (
                  <article
                    key={item.id}
                    id={`exp-${item.id}`}
                    className="relative scroll-mt-28"
                  >
                    {/* Square node on the 1px left vertical rail */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute -left-[33px] top-1.5 h-2.5 w-2.5',
                        isPrimaryInternship
                          ? 'bg-[var(--accent)]'
                          : 'bg-[var(--border-strong)]'
                      )}
                    />

                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                        {item.period}
                      </span>
                      <PixelTag accent={isPrimaryInternship}>
                        {t(item.kindTag)}
                      </PixelTag>
                    </div>

                    <h3 className="mt-2.5 font-pixel text-xl tracking-tight text-[var(--ink-primary)] sm:text-2xl">
                      {t(item.title)}
                    </h3>

                    <p className="mt-1 font-mono text-xs text-[var(--ink-muted)]">
                      {item.organization} · {item.location}
                    </p>

                    {item.kindTag.en === 'EDUCATION' ? (
                      <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                        {language === 'en' ? 'Graduating 2027' : 'Lulus 2027'} ·{' '}
                        {t(portfolioData.identity.availability)}
                      </p>
                    ) : null}

                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-body)]">
                      {t(item.summary)}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {item.highlights[language].map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-body)]"
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              'mt-2 h-1.5 w-1.5 shrink-0',
                              isPrimaryInternship
                                ? 'bg-[var(--accent)]'
                                : 'bg-[var(--border-strong)]'
                            )}
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <PixelTag key={tag}>{tag}</PixelTag>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}