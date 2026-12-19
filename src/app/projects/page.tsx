import type { Metadata } from 'next';
import { ProjectsScene } from '@/features/projects/showcase/ProjectsScene';
import { SiteFooter } from '@/features/contact/SiteFooter';
import { pageMetadata } from '@/shared/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Projects',
  description:
    'All projects by Achmad Miftakhul Hafi (Vyee): production backends, mobile apps, network automation, and AI tooling.',
  path: '/projects',
});

export default function ProjectsPage() {
  return (
    <>
      <ProjectsScene />
      <SiteFooter />
    </>
  );
}
