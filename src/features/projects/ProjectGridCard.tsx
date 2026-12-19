'use client';

import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { PixelTag, SharpCard } from '@/shared/components/ui';
import type { ProjectItem } from '@/types/portfolio';
import { ProjectVisual } from './ProjectVisual';

export interface ProjectGridCardProps {
  project: ProjectItem;
  onSelect: () => void;
}

export function ProjectGridCard({ project, onSelect }: ProjectGridCardProps) {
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
              <ArrowUpRight
                className="h-4 w-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </button>
    </SharpCard>
  );
}