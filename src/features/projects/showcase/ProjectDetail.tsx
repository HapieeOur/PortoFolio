'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { PixelTag } from '@/shared/components/ui';
import { cn } from '@/shared/lib/utils';
import { ProjectVisual } from '../ProjectVisual';
import type { ShowcaseProject } from './types';

export type DetailStage = 'entering' | 'open' | 'closing';

export interface ProjectDetailProps {
  project: ShowcaseProject;
  stage: DetailStage;
  mediaRef: RefObject<HTMLDivElement | null>;
  onClose: () => void;
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
  closed: { opacity: 0, transition: { duration: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
  },
  closed: { opacity: 0, y: -12, transition: { duration: 0.2 } },
};

export function ProjectDetail({
  project,
  stage,
  mediaRef,
  onClose,
}: ProjectDetailProps) {
  const { language, t } = useLanguage();
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const isEn = language === 'en';

  useEffect(() => {
    if (stage !== 'open') return;
    closeRef.current?.focus();
  }, [stage]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  const contentState = stage === 'open' ? 'visible' : stage === 'closing' ? 'closed' : 'hidden';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-50 overflow-y-auto bg-[var(--bg-canvas)] lg:overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: stage === 'entering' ? 0.4 : 1 }}
        transition={{ duration: 0.4 }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 68% 42%, var(--accent-soft) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-[1360px] px-6 pb-10 pt-24 sm:px-10 lg:grid lg:h-dvh lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-10">
        {/* Left: editorial detail */}
        <div className="flex min-h-0 flex-col lg:col-span-5 lg:h-full">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={contentState}
            className="thin-scrollbar min-h-0 flex-1 lg:overflow-y-auto lg:pr-3"
          >
            <motion.div variants={itemVariants} className="flex items-center gap-3">
              <span className="bingkai-piksel bg-[var(--ink-primary)] px-2 py-1 font-silk text-[10px] tracking-[0.04em] text-[var(--bg-canvas)]">
                {project.index}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                <span aria-hidden="true" className="inline-block h-1.5 w-1.5 bg-[var(--accent)]" />
                {project.status} · {t(project.statusLabel)}
              </span>
              <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                {project.year}
              </span>
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="mt-5 font-pixel text-4xl leading-[1.02] tracking-tight text-[var(--ink-primary)] sm:text-5xl"
            >
              {project.title}
            </motion.h2>

            <motion.section variants={itemVariants} className="mt-6">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                {isEn ? 'Problem' : 'Masalah'}
              </h3>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-[var(--ink-body)] sm:text-base">
                {t(project.problem)}
              </p>
            </motion.section>

            <motion.section variants={itemVariants} className="mt-6">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                {isEn ? 'What I built' : 'Yang kubuat'}
              </h3>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-[var(--ink-body)] sm:text-base">
                {t(project.built)}
              </p>
            </motion.section>

            <motion.section variants={itemVariants} className="mt-6">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                {isEn ? 'My role' : 'Peranku'}
              </h3>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-primary)]">
                {t(project.role)}
              </p>
            </motion.section>

            {project.results.length > 0 ? (
              <motion.section variants={itemVariants} className="mt-6">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  {isEn ? 'Results' : 'Hasil'}
                </h3>
                <dl className="mt-3 grid grid-cols-2 gap-2.5">
                  {project.results.map((result) => (
                    <div
                      key={result.value + result.label.en}
                      className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3"
                    >
                      <dd className="font-pixel text-lg leading-tight text-[var(--ink-primary)]">
                        {result.value}
                      </dd>
                      <dt className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                        {t(result.label)}
                      </dt>
                    </div>
                  ))}
                </dl>
              </motion.section>
            ) : null}

            <motion.section variants={itemVariants} className="mt-6">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                {isEn ? 'Stack' : 'Teknologi'}
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((item) => (
                  <PixelTag key={item} cornerHighlight>
                    {item}
                  </PixelTag>
                ))}
              </div>
            </motion.section>

            {project.links.length > 0 ? (
              <motion.section variants={itemVariants} className="mt-6">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  {isEn ? 'Links' : 'Tautan'}
                </h3>
                <div className="mt-3 flex flex-col gap-2">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-[44px] items-center gap-3 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 font-mono text-xs text-[var(--ink-body)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--ink-primary)]"
                    >
                      {link.kind === 'repo' ? (
                        <Github className="h-4 w-4 text-[var(--ink-muted)] transition-colors group-hover:text-[var(--accent)]" strokeWidth={1.75} aria-hidden="true" />
                      ) : (
                        <ExternalLink className="h-4 w-4 text-[var(--ink-muted)] transition-colors group-hover:text-[var(--accent)]" strokeWidth={1.75} aria-hidden="true" />
                      )}
                      <span className="uppercase tracking-[0.1em]">{link.label}</span>
                      <span className="ml-auto truncate text-[var(--ink-muted)]">
                        {link.href.replace(/^https?:\/\//, '')}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--ink-subtle)]" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </motion.section>
            ) : null}

            <div className="h-6" />
          </motion.div>

          <motion.div
            animate={{ opacity: stage === 'open' ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            className="sticky bottom-0 mt-4 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] pt-4"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="bingkai-piksel inline-flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 border border-[var(--border-strong)] bg-transparent px-4 font-silk text-xs tracking-[0.04em] text-[var(--ink-primary)] transition-colors duration-150 hover:[--bingkai:var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] sm:w-auto sm:justify-center"
            >
              <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>CLOSE</span>
            </button>
          </motion.div>
        </div>

        {/* Right: media + snap gallery */}
        <div className="mt-10 min-h-0 lg:col-span-7 lg:mt-0 lg:h-full lg:overflow-y-auto">
          <motion.div
            ref={mediaRef}
            initial={false}
            animate={{ opacity: stage === 'closing' ? [1, 1, 0] : 1 }}
            transition={{ duration: 0.8, times: [0, 0.62, 1] }}
            className="relative w-full overflow-hidden border border-[#D4CCB8] bg-[#f4efe3] p-2 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]"
          >
            {project.images[0] ? (
              <img
                src={project.images[0]}
                alt={`${project.title} screenshot`}
                className="w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[16/10] items-center justify-center bg-[var(--bg-canvas)] p-4 sm:p-8">
                <div className="w-full max-w-[520px]">
                  <ProjectVisual visualKey={project.visualKey} />
                </div>
              </div>
            )}

            <div className="flex items-center justify-between gap-2 px-1 pt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[#6B665D]">
              <span>
                {project.index} / {project.status}
              </span>
              <span>{project.title}</span>
            </div>
          </motion.div>

          {project.images.length > 1 ? (
            <div className="mt-4 max-h-[52vh] snap-y snap-mandatory space-y-4 overflow-y-auto pb-8">
              {project.images.slice(1).map((image) => (
                <motion.img
                  key={image}
                  src={image}
                  alt={`${project.title} detail`}
                  loading="lazy"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    'w-full snap-start border border-[#D4CCB8] p-1.5',
                    'bg-[#f4efe3] object-cover shadow-[0_24px_48px_-32px_rgba(0,0,0,0.8)]'
                  )}
                />
              ))}
            </div>
          ) : (
            <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
              {isEn ? 'More screenshots coming soon' : 'Screenshot tambahan segera'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
