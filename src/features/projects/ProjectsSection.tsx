import { useMemo, useState } from 'react';
import { ArrowUpRight, Layers, LayoutGrid } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolio';
import { PixelTag, SectionBadge, SharpCard } from '@/shared/components/ui';
import { cn } from '@/shared/lib/utils';
import {
  EDITORIAL_EASE,
  navPillSpring,
  sectionReveal,
} from '@/shared/motion';
import type { ProjectItem } from '@/types/portfolio';
import { ProjectModal } from './ProjectModal';
import { ProjectVisual } from './ProjectVisual';

type FilterKey = 'all' | 'backend' | 'mobile' | 'web-ai';
type ViewMode = 'grid' | 'deck';

const FILTER_OPTIONS: {
  key: FilterKey;
  label: { en: string; id: string };
}[] = [
  { key: 'all', label: { en: 'All', id: 'Semua' } },
  { key: 'backend', label: { en: 'Backend', id: 'Backend' } },
  { key: 'mobile', label: { en: 'Mobile', id: 'Mobile' } },
  { key: 'web-ai', label: { en: 'Web & AI', id: 'Web & AI' } },
];

const DECK_ANGLES = [-2.5, 1.8, -1.4, 2.2, -1.8, 1.5] as const;

export function ProjectsSection() {
  const { language, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    return portfolioData.projects.filter((project) => {
      if (activeFilter === 'all') return true;
      if (activeFilter === 'backend') return project.categories.includes('backend');
      if (activeFilter === 'mobile') return project.categories.includes('mobile');
      return (
        project.categories.includes('web') ||
        project.categories.includes('ai-tools')
      );
    });
  }, [activeFilter]);

  const sectionTitle =
    language === 'en' ? 'Featured projects' : 'Proyek unggulan';

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-[1040px] px-6 py-24"
    >
      <motion.div
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionReveal}
      >
        <SectionBadge
          id="projects-heading"
          indexLabel={portfolioData.uiCopy.projects.sectionIndex}
          title={sectionTitle}
          rightSlot={
            <div
              role="group"
              aria-label={language === 'en' ? 'View mode' : 'Mode tampilan'}
              className="inline-flex items-center rounded-[3px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-0.5"
            >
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
              <button
                type="button"
                onClick={() => setViewMode('deck')}
                aria-pressed={viewMode === 'deck'}
                className={cn(
                  'inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[2px] px-3 font-mono text-[11px] uppercase tracking-wider transition-colors duration-150',
                  viewMode === 'deck'
                    ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                )}
              >
                <Layers className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>Deck</span>
              </button>
            </div>
          }
        />

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
          {t(portfolioData.uiCopy.projects.subheading)}
        </p>

        {/* Category Filter */}
        <div
          role="tablist"
          aria-label={language === 'en' ? 'Project categories' : 'Kategori proyek'}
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
                    layoutId={shouldReduceMotion ? undefined : 'projFilter'}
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

        {/* Grid or Deck View */}
        {viewMode === 'grid' ? (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectGridCard
                key={project.id}
                project={project}
                onSelect={() => setSelectedProject(project)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 overflow-x-auto pb-8 pt-4">
            <div className="relative flex min-w-max items-stretch gap-4 px-4">
              {/* Clothesline wire */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-3 border-t border-dashed border-[var(--border-strong)]"
              />
              {filteredProjects.map((project, index) => {
                const angle = shouldReduceMotion
                  ? 0
                  : DECK_ANGLES[index % DECK_ANGLES.length];

                return (
                  <motion.div
                    key={project.id}
                    data-kursor="lewati"
                    initial={shouldReduceMotion ? false : { rotate: angle }}
                    animate={shouldReduceMotion ? undefined : { rotate: angle }}
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : {
                            rotate: 0,
                            y: -10,
                            scale: 1.02,
                            zIndex: 20,
                            transition: { duration: 0.25, ease: EDITORIAL_EASE },
                          }
                    }
                    className="relative w-[280px] shrink-0 pt-3 sm:w-[300px]"
                  >
                    {/* Pin square on the clothesline */}
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 left-1/2 z-10 h-2.5 w-2.5 -translate-x-1/2 bg-[var(--accent)]"
                    />
                    <ProjectGridCard
                      project={project}
                      onSelect={() => setSelectedProject(project)}
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </motion.div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

interface ProjectGridCardProps {
  project: ProjectItem;
  onSelect: () => void;
}

function ProjectGridCard({ project, onSelect }: ProjectGridCardProps) {
  const { t } = useLanguage();

  return (
    <SharpCard
      as="article"
      interactive
      className="group flex h-full flex-col overflow-hidden"
    >
      <button
        type="button"
        onClick={onSelect}
        className="flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-none"
      >
        <div className="overflow-hidden border-b border-[var(--border-hairline)]">
          <ProjectVisual
            visualKey={project.visualKey}
            className="border-b-0 transition-transform duration-700 ease-[var(--ease-spring)] group-hover:scale-[1.04]"
          />
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-pixel text-lg tracking-tight text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent)]">
              {project.title}
            </h3>
            <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 bg-[var(--accent)]"
              />
              {project.statusCode}
            </span>
          </div>

          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[var(--ink-body)]">
            {t(project.summary)}
          </p>

          <div className="mt-auto flex items-end justify-between gap-2 pt-5">
            <div className="flex flex-wrap gap-1.5">
              {project.tech.slice(0, 3).map((item) => (
                <PixelTag key={item}>{item}</PixelTag>
              ))}
            </div>
            <span className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[3px] border border-[var(--border-hairline)] bg-[var(--bg-inset)] text-[var(--ink-muted)] transition-colors duration-200 group-hover:border-[var(--accent-border)] group-hover:text-[var(--accent)]">
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </span>
          </div>
        </div>
      </button>
    </SharpCard>
  );
}
