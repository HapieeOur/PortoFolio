import {
  OG_CONTENT_TYPE,
  OG_SIZE,
  renderOgImage,
} from '@/shared/og/renderOgImage';
import { getShowcaseProject } from '@/features/projects/showcase/data';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Project by Achmad Miftakhul Hafi (Vyee)';

interface ImageProps {
  params: Promise<{ slug: string }>;
}

export default async function Image({ params }: ImageProps) {
  const { slug } = await params;
  const project = getShowcaseProject(slug);

  return renderOgImage({
    page: project?.title ?? 'Project',
    subtitle: project
      ? `${project.status} · ${project.stack.slice(0, 3).join(' · ')}`
      : 'Backend, Mobile & Machine Learning Developer',
  });
}
