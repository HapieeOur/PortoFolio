'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Layers, LayoutGrid } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolio';
import { SectionBadge, SharpButton } from '@/shared/components/ui';
import { cn } from '@/shared/lib/utils';
import {
  navPillSpring,
  sectionReveal,
  staggerContainer,
  staggerItem,
} from '@/shared/motion';
import type { ProjectItem } from '@/types/portfolio';
import { HangingClothesline } from './HangingClothesline';
import { ProjectGridCard } from './ProjectGridCard';
import { ProjectModal } from './ProjectModal';

type FilterKey = 'all' | 'backend' | 'mobile' | 'web-ai';
type ViewMode = 'hanging' | 'grid';

const FILTER_OPTIONS: {
  key: FilterKey;
  label: { en: string; id: string };
}[] = [
  { key: 'all', label: { en: 'All', id: 'Semua' } },
  { key: 'backend', label: { en: 'Backend', id: 'Backend' } },
  { key: 'mobile', label: { en: 'Mobile', id: 'Mobile' } },
  { key: 'web-ai', label: { en: 'Web & AI', id: 'Web & AI' } },
];

export function AllProjectsPage() {
  const { language, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('hanging');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects = useMemo(() => {
    return portfolioData.projects.filter((project) => {
      if (activeFilter === 'all') return true;
      if (activeFilter === 'backend')
        return project.categories.includes('backend');
      if (activeFilter === 'mobile')
        return project.categories.includes('mobile');
      return (
        project.categories.includes('web') ||
        project.categories.includes('ai-tools')
      );
    });
  }, [activeFilter]);

  const totalProjects = portfolioData.projects.length;

  return (
    <section
      aria-labelledby="all-projects-heading"
      className="mx-auto max-w-[1360px] px-6 pb-24 pt-28 sm:px-10 lg:px-12 lg:pt-32"
    >
      <motion.div
        initial={shouldReduceMotion ? false : 'hidden'}
        animate="visible"
        variants={sectionReveal}
      >
        <SharpButton href="/" variant="ghost" size="sm" className="-ml-2">
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>
            {language === 'en' ? 'Back to portfolio' : 'Kembali ke portofolio'}
          </span>
        </SharpButton>

        <div className="mt-6">
          <SectionBadge
            id="all-projects-heading"
            indexLabel={language === 'en' ? 'INDEX' : 'ARSIP'}
            title={language === 'en' ? 'All projects' : 'Semua proyek'}
            rightSlot={
              <div
                role="group"
                aria-label={language === 'en' ? 'View mode' : 'Mode tampilan'}
                className="inline-flex items-center rounded-[3px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('hanging')}
                  aria-pressed={viewMode === 'hanging'}
                  className={cn(
                    'inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[2px] px-3 font-mono text-[11px] uppercase tracking-wider transition-colors duration-150',
                    viewMode === 'hanging'
                      ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  )}
                >
                  <Layers className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Hanging</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-pressed={viewMode === 'grid'}
                  className={cn(
                    'inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[2px] px-3 font-mono text-[11px] uppercase tracking-wider transition-colors duration-150',
                    viewMode === 'grid'
                      ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  )}
                >
                  <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Grid</span>
                </button>
              </div>
            }
          />

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            {language === 'en'
              ? 'Every project in the archive: production systems, client work, mobile apps, and experimental labs. Drag the line or open a card to inspect the problem, architecture, and stack.'
              : 'Seluruh proyek dalam arsip: sistem produksi, pekerjaan klien, aplikasi mobile, dan eksperimen lab. Geser tali atau buka kartu untuk melihat masalah, arsitektur, dan stack-nya.'}
          </p>

          {/* Category Filter */}
          <div
            role="tablist"
            aria-label={
              language === 'en' ? 'Project categories' : 'Kategori proyek'
            }
            className="mt-7 flex flex-wrap items-center gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option.key)}
                  className={cn(
                    'relative inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[3px] border px-4 font-mono text-xs uppercase tracking-wider transition-colors duration-200',
                    isSelected
                      ? 'border-[var(--ink-primary)] text-[var(--bg-canvas)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                  )}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId={shouldReduceMotion ? undefined : 'allProjectsFilter'}
                      transition={navPillSpring}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[2px] bg-[var(--ink-primary)]"
                    />
                  ) : null}
                  <span className="relative z-10">{t(option.label)}</span>
                </button>
              );
            })}
          </div>

          <p
            aria-live="polite"
            className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
          >
            {language === 'en'
              ? `${filteredProjects.length} of ${totalProjects} projects`
              : `${filteredProjects.length} dari ${totalProjects} proyek`}
          </p>

          {/* Clothesline (default) or Grid view */}
          <AnimatePresence mode="wait" initial={false}>
            {viewMode === 'hanging' ? (
              <motion.div
                key="hanging"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <HangingClothesline
                  projects={filteredProjects}
                  onSelectProject={setSelectedProject}
                />
              </motion.div>
            ) : (
              <motion.div
                key="grid"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.div
                  key={activeFilter}
                  variants={staggerContainer}
                  initial={shouldReduceMotion ? false : 'hidden'}
                  animate="visible"
                  className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
                >
                  {filteredProjects.map((project) => (
                    <motion.div
                      key={project.id}
                      variants={staggerItem}
                      className="h-full"
                    >
                      <ProjectGridCard
                        project={project}
                        onSelect={() => setSelectedProject(project)}
                      />
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {filteredProjects.length === 0 ? (
            <div className="mt-8 bingkai-piksel bg-[var(--bg-surface)] p-8 text-center font-mono text-xs text-[var(--ink-muted)]">
              {language === 'en'
                ? 'No projects match this filter.'
                : 'Tidak ada proyek yang sesuai filter ini.'}
            </div>
          ) : null}
        </div>

        {/* Page Footer Links */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[var(--border-strong)] pt-6">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)] transition-colors hover:text-[var(--accent)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>{language === 'en' ? 'HOME' : 'BERANDA'}</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)] transition-colors hover:text-[var(--accent)]"
          >
            <span>{language === 'en' ? 'GET IN TOUCH' : 'HUBUNGI SAYA'}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      </motion.div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
