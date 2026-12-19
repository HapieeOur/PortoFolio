import type { Metadata } from 'next';
import { AllProjectsPage } from '@/features/projects/AllProjectsPage';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'All projects by Achmad Miftakhul Hafi (Vyee): production backends, mobile apps, network automation, and AI tooling.',
};

export default function ProjectsPage() {
  return <AllProjectsPage />;
}
