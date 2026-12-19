'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Download, Github, TerminalSquare } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolio';
import { SectionBadge } from '@/shared/components/ui';
import { sectionReveal } from '@/shared/motion';

export function AboutSection() {
  const { language, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [imageFailed, setImageFailed] = useState(false);

  const isEn = language === 'en';
  const paragraphs = portfolioData.aboutParagraphs[language];

  const school = portfolioData.experienceTimeline.find(
    (item) => item.id === 'smkn1-sukorejo'
  );
  const sshProject = portfolioData.projects.find(
    (project) => project.id === 'fiber'
  );
  const github = portfolioData.socials.find((social) => social.id === 'github');

  const quickFacts = [
    {
      label: isEn ? 'Location' : 'Lokasi',
      value: portfolioData.identity.location,
    },
    {
      label: isEn ? 'School' : 'Sekolah',
      value: school
        ? `${school.organization} · ${school.period}`
        : '[TODO: sekolah]',
    },
    {
      label: isEn ? 'Availability' : 'Ketersediaan',
      value: t(portfolioData.identity.availability),
    },
    {
      label: isEn ? 'Languages' : 'Bahasa',
      value: 'Indonesian, English',
    },
  ];

  const sshRows = sshProject
    ? [
        {
          label: isEn ? 'Problem' : 'Masalah',
          value: t(sshProject.problem),
        },
        {
          label: isEn ? 'How it works' : 'Cara kerja',
          value: t(sshProject.architecture),
        },
        {
          label: isEn ? 'Why read-only' : 'Kenapa read-only',
          value: isEn
            ? 'It only runs show commands, so it cannot change OLT configuration by accident.'
            : 'Bot hanya menjalankan perintah show, jadi tidak bisa mengubah konfigurasi OLT secara tidak sengaja.',
        },
      ]
    : [];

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
          <div className="md:col-span-7">
            <div className="space-y-5">
              {paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed text-[var(--ink-body)]">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Quick facts */}
            <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-3 border-y border-[var(--border-hairline)] py-5 sm:grid-cols-2">
              {quickFacts.map((fact) => (
                <div key={fact.label} className="flex flex-col gap-1">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    {fact.label}
                  </dt>
                  <dd className="font-mono text-xs text-[var(--ink-primary)]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {portfolioData.cvUrl ? (
                <a
                  href={portfolioData.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bingkai-piksel inline-flex min-h-[44px] items-center gap-2 bg-[var(--ink-primary)] px-4 font-silk text-xs tracking-[0.04em] text-[var(--bg-canvas)] transition-colors hover:[--bingkai:var(--accent)] hover:bg-[var(--accent)] hover:text-[#121110]"
                >
                  <Download className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>{isEn ? 'Download CV' : 'Unduh CV'}</span>
                </a>
              ) : null}

              {github ? (
                <a
                  href={github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bingkai-piksel inline-flex min-h-[44px] items-center gap-2 bg-transparent px-4 font-mono text-xs text-[var(--ink-primary)] transition-colors hover:[--bingkai:var(--accent)] hover:text-[var(--accent)]"
                >
                  <Github className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>github.com/{github.handle}</span>
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>

          {/* Portrait */}
          <div className="md:col-span-5">
            <div className="relative aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-surface)] md:ml-auto">
              {!imageFailed ? (
                <Image
                  src={portfolioData.portraitPath}
                  alt={t(portfolioData.uiCopy.about.portraitAlt)}
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  onError={() => setImageFailed(true)}
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-between p-5">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                    <span>PORTRAIT · 4:5</span>
                    <span aria-hidden="true" className="h-1.5 w-1.5 bg-[var(--accent)]" />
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

        {/* Field tool story */}
        {sshProject ? (
          <div className="mt-14 bingkai-piksel bg-[var(--bg-surface)] p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
              <div className="flex items-center gap-2.5">
                <TerminalSquare
                  className="h-4 w-4 text-[var(--accent)]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <h3 className="font-pixel text-lg tracking-tight text-[var(--ink-primary)]">
                  {isEn ? 'A tool for field technicians' : 'Alat untuk teknisi lapangan'}
                </h3>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                {sshProject.title}
              </span>
            </div>

            <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {sshRows.map((row) => (
                <div key={row.label}>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                    {row.label}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-[var(--ink-body)]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
      </motion.div>
    </section>
  );
}
