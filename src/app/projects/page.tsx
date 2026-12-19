import type { Metadata } from 'next';
import { ProjectsScene } from '@/features/projects/showcase/ProjectsScene';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'All projects by Achmad Miftakhul Hafi (Vyee): production backends, mobile apps, network automation, and AI tooling.',
};

export default function ProjectsPage() {
  return <ProjectsScene />;
}
