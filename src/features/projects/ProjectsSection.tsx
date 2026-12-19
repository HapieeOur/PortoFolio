'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Layers } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolio';
import { SectionBadge, SharpButton } from '@/shared/components/ui';
import { sectionReveal, staggerContainer, staggerItem } from '@/shared/motion';
import type { ProjectItem } from '@/types/portfolio';
import { ProjectGridCard } from './ProjectGridCard';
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

          <motion.div
            variants={staggerContainer}
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {featuredProjects.map((project) => (
              <motion.div key={project.id} variants={staggerItem} className="h-full">
                <ProjectGridCard
                  project={project}
                  onSelect={() => setSelectedProject(project)}
                />
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[var(--border-strong)] pt-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              {language === 'en'
                ? `${featuredProjects.length} featured · ${totalProjects} total`
                : `${featuredProjects.length} unggulan · ${totalProjects} total`}
            </p>
            <Link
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
            </Link>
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
