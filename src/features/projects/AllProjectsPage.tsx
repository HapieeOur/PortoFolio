import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolio';
import { SectionBadge, SharpButton } from '@/shared/components/ui';
import { cn } from '@/shared/lib/utils';
import { navPillSpring, sectionReveal } from '@/shared/motion';
import type { ProjectItem } from '@/types/portfolio';
import { ProjectGridCard } from './ProjectGridCard';
import { ProjectModal } from './ProjectModal';

type FilterKey = 'all' | 'backend' | 'mobile' | 'web-ai';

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
  const countLabel =
    language === 'en'
      ? `${totalProjects} PROJECTS`
      : `${totalProjects} PROYEK`;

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
        <SharpButton href="#hero" variant="ghost" size="sm" className="-ml-2">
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
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                {countLabel}
              </span>
            }
          />

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            {language === 'en'
              ? 'Every project in the archive: production systems, client work, mobile apps, and experimental labs. Select any card to inspect the problem, architecture, and stack.'
              : 'Seluruh proyek dalam arsip: sistem produksi, pekerjaan klien, aplikasi mobile, dan eksperimen lab. Pilih kartu mana pun untuk melihat masalah, arsitektur, dan stack-nya.'}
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

          {/* Archive Grid */}
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectGridCard
                key={project.id}
                project={project}
                onSelect={() => setSelectedProject(project)}
              />
            ))}
          </div>

          {filteredProjects.length === 0 ? (
            <div className="mt-5 bingkai-piksel bg-[var(--bg-surface)] p-8 text-center font-mono text-xs text-[var(--ink-muted)]">
              {language === 'en'
                ? 'No projects match this filter.'
                : 'Tidak ada proyek yang sesuai filter ini.'}
            </div>
          ) : null}
        </div>

        {/* Page Footer Links */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[var(--border-strong)] pt-6">
          <a
            href="#hero"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)] transition-colors hover:text-[var(--accent)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>{language === 'en' ? 'HOME' : 'BERANDA'}</span>
          </a>
          <a
            href="#projects"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)] transition-colors hover:text-[var(--accent)]"
          >
            <span>
              {language === 'en' ? 'FEATURED PROJECTS' : 'PROYEK UNGGULAN'}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </motion.div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
