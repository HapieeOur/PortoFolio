'use client';

import { useMemo, useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolio';
import { SectionBadge, SharpButton } from '@/shared/components/ui';
import { sectionReveal } from '@/shared/motion';
import type { ProjectItem } from '@/types/portfolio';
import { HangingClothesline } from './HangingClothesline';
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
  const totalProjects = portfolioData.projects.length;

  const sectionTitle =
    language === 'en' ? 'Featured projects' : 'Proyek unggulan';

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
                <Layers
                  className="h-3.5 w-3.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>
                  {language === 'en'
                    ? `All ${totalProjects} projects`
                    : `Semua ${totalProjects} proyek`}
                </span>
                <ArrowUpRight
                  className="h-3 w-3"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </SharpButton>
            }
          />

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            {t(portfolioData.uiCopy.projects.subheading)}
          </p>

          <HangingClothesline
            projects={featuredProjects}
            onSelectProject={setSelectedProject}
          />

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[var(--border-strong)] pt-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              {language === 'en'
                ? `Showing ${featuredProjects.length} of ${totalProjects} projects`
                : `Menampilkan ${featuredProjects.length} dari ${totalProjects} proyek`}
            </p>
            <a
              href="/projects"
              className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)]"
            >
              <span>
                {language === 'en' ? 'Browse the full archive' : 'Buka seluruh arsip'}
              </span>
              <ArrowUpRight
                className="h-3.5 w-3.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>
          </div>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}