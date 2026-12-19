'use client';

import { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolio';
import { SectionBadge, SharpButton } from '@/shared/components/ui';
import { sectionReveal, staggerContainer, staggerItem } from '@/shared/motion';
import type { ProjectItem } from '@/types/portfolio';
import { showcaseProjects } from './showcase/data';
import { ProjectMedia } from './showcase/ProjectMedia';
import { ProjectModal } from './ProjectModal';

export function ProjectsSection() {
  const { language, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const featuredProjects = useMemo(
    () => portfolioData.projects.filter((project) => project.featured),
    []
  );

  const isEn = language === 'en';
  const sectionTitle = isEn ? 'Featured projects' : 'Proyek pilihan';

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="overflow-x-clip py-24"
    >
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
        <motion.div
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={sectionReveal}
        >
          <SectionBadge
            id="projects-heading"
            indexLabel={portfolioData.uiCopy.projects.sectionIndex}
            title={sectionTitle}
            rightSlot={
              <SharpButton href="/projects" variant="outline" size="sm">
                <span>{isEn ? 'All projects' : 'Semua proyek'}</span>
                <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
              </SharpButton>
            }
          />

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            {isEn
              ? 'Three recent builds. Each card opens the full case with stack, links, and screenshots.'
              : 'Tiga proyek terbaru. Tiap kartu membuka detail lengkap dengan stack, link, dan screenshot.'}
          </p>

          <motion.div
            variants={staggerContainer}
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {featuredProjects.map((project) => {
              const media = showcaseProjects.find(
                (item) => item.slug === project.id
              );
              if (!media) return null;
              const result = project.metrics[0];

              return (
                <motion.article
                  key={project.id}
                  variants={staggerItem}
                  className="group flex h-full flex-col bingkai-piksel bg-[var(--bg-surface)]"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`${isEn ? 'Open' : 'Buka'} ${project.title}`}
                    className="block w-full cursor-pointer overflow-hidden border-b border-[var(--border-hairline)] text-left focus-visible:outline-none"
                  >
                    <div className="transition-transform duration-700 ease-[var(--ease-spring)] group-hover:scale-[1.03]">
                      <ProjectMedia project={media} />
                    </div>
                  </button>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-pixel text-lg tracking-tight text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent)]">
                        {project.title}
                      </h3>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                        {project.year}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--ink-body)]">
                      {t(project.problem)}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-body)]">
                      {project.highlights[language][0]}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                      <span className="inline-flex items-baseline gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--accent)]">
                        <span className="font-pixel text-sm">{result.value}</span>
                        <span className="text-[var(--ink-muted)]">{t(result.label)}</span>
                      </span>

                      <div className="flex items-center gap-1.5">
                        {project.links?.repo ? (
                          <a
                            href={project.links.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} repository`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-[var(--border-hairline)] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                          >
                            <Github className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                          </a>
                        ) : null}
                        {project.links?.demo ? (
                          <a
                            href={project.links.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} live demo`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-[var(--border-hairline)] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
