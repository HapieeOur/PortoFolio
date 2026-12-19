import { portfolioData } from '@/data/portfolio';
import type { ShowcaseProject } from './types';

// Tags beyond the stored categories, used by the grid filter.
const EXTRA_TAGS: Record<string, string[]> = {
  fiber: ['automation'],
  promptforge: ['ml'],
};

export const showcaseProjects: ShowcaseProject[] = portfolioData.projects.map(
  (project, index) => ({
    slug: project.id,
    index: String(index + 1).padStart(2, '0'),
    title: project.title,
    status: project.statusCode,
    statusLabel: project.status,
    role: project.role,
    description: project.summary,
    problem: project.problem,
    built: project.architecture,
    tags: [
      ...project.categories.filter(
        (category) => category === 'backend' || category === 'mobile'
      ),
      ...(EXTRA_TAGS[project.id] ?? []),
    ],
    results: project.metrics.map((metric) => ({
      value: metric.value,
      label: metric.label,
    })),
    stack: project.tech,
    links: [
      ...(project.links?.repo
        ? [{ kind: 'repo' as const, label: 'Repository', href: project.links.repo }]
        : []),
      ...(project.links?.demo
        ? [{ kind: 'demo' as const, label: 'Live demo', href: project.links.demo }]
        : []),
    ],
    images: project.images ?? [],
    visualKey: project.visualKey,
    year: project.year,
  })
);

export const showcaseCount = showcaseProjects.length;

export function getShowcaseProject(slug: string): ShowcaseProject | undefined {
  return showcaseProjects.find((project) => project.slug === slug);
}
