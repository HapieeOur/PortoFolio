import type { Metadata } from 'next';
import { SiteFooter } from '@/features/contact/SiteFooter';
import { ExperienceSection } from '@/features/experience/ExperienceSection';
import { pageMetadata } from '@/shared/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Experience',
  description:
    'Internship and independent work of Achmad Miftakhul Hafi (Vyee): backend development at Hummatech, ML experiments, and PromptForge.',
  path: '/experience',
});

export default function ExperiencePage() {
  return (
    <>
      <ExperienceSection />
      <SiteFooter />
    </>
  );
}
