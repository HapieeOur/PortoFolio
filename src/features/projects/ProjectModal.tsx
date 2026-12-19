'use client';

import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolio';
import { PixelTag, SharpButton, SharpModal } from '@/shared/components/ui';
import type { ProjectItem } from '@/types/portfolio';
import { ProjectVisual } from './ProjectVisual';

export interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { language, t } = useLanguage();
  const modalCopy = portfolioData.uiCopy.projects.modal;

  return (
    <SharpModal
      isOpen={project !== null}
      onClose={onClose}
      title={project?.title}
      className="max-w-3xl"
    >
      {project ? (
        <div className="space-y-6">
          <div className="overflow-hidden rounded-[3px] border border-[var(--border-hairline)]">
            <ProjectVisual visualKey={project.visualKey} className="border-b-0" />
          </div>

          {/* Meta strip */}
          <div className="grid grid-cols-1 gap-3 rounded-[3px] border border-[var(--border-hairline)] bg-[var(--bg-inset)] p-3.5 sm:grid-cols-3">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                {t(modalCopy.roleLabel)}
              </div>
              <div className="mt-1 text-xs font-medium text-[var(--ink-primary)]">
                {t(project.role)}
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                {t(modalCopy.statusLabel)}
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[var(--ink-primary)]">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 bg-[var(--accent)]"
                />
                <span>{t(project.status)}</span>
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                {t(modalCopy.yearLabel)}
              </div>
              <div className="mt-1 font-mono text-xs text-[var(--ink-primary)]">
                {project.year} · {project.statusCode}
              </div>
            </div>
          </div>

          {/* Problem */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              {t(modalCopy.problemHeading)}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-body)]">
              {t(project.problem)}
            </p>
          </div>

          {/* Architecture / Solution */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              {t(modalCopy.architectureHeading)}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-body)]">
              {t(project.architecture)}
            </p>
          </div>

          {/* Highlights */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              {t(modalCopy.highlightsHeading)}
            </h3>
            <ul className="mt-2.5 space-y-2">
              {project.highlights[language].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-body)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech stack */}
          <div className="border-t border-[var(--border-hairline)] pt-5">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              {t(modalCopy.stackHeading)}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <PixelTag key={tech} cornerHighlight>
                  {tech}
                </PixelTag>
              ))}
            </div>
          </div>

          {/* External links */}
          {project.links?.repo || project.links?.demo ? (
            <div className="flex flex-wrap gap-2 border-t border-[var(--border-hairline)] pt-5">
              {project.links.repo ? (
                <SharpButton
                  href={project.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="sm"
                >
                  <Github className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>{language === 'en' ? 'Repository' : 'Repositori'}</span>
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                </SharpButton>
              ) : null}
              {project.links.demo ? (
                <SharpButton
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="sm"
                >
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                </SharpButton>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}
    </SharpModal>
  );
}