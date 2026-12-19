import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProjectsScene } from '@/features/projects/showcase/ProjectsScene';
import {
  getShowcaseProject,
  showcaseProjects,
} from '@/features/projects/showcase/data';
import { pageMetadata } from '@/shared/lib/seo';

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return showcaseProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getShowcaseProject(slug);
  if (!project) return { title: 'Project not found' };
  return pageMetadata({
    title: project.title,
    description: project.description.en,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getShowcaseProject(slug);
  if (!project) notFound();

  return <ProjectsScene initialSlug={slug} />;
}
