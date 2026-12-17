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

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-[1040px] px-6 py-24"
    >
      <motion.div
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionReveal}
      >
        <SectionBadge
          id="experience-heading"
          indexLabel={portfolioData.uiCopy.experience.sectionIndex}
          title={sectionTitle}
        />

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
          {t(portfolioData.uiCopy.experience.subheading)}
        </p>

        <div className="relative mt-10 ml-1.5 border-l border-[var(--border-hairline)] pl-7 space-y-9">
          {portfolioData.experienceTimeline.map((item) => {
            const isPrimaryInternship = item.id === 'hummatech';

            return (
              <article key={item.id} className="relative">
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
                  {item.organization}
                </h3>

                <p className="mt-1 font-mono text-xs text-[var(--ink-muted)]">
                  {t(item.title)} · {item.location}
                </p>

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
      </motion.div>
    </section>
  );
}
