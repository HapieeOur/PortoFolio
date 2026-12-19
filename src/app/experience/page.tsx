import type { Metadata } from 'next';
import { ContactFooterSection } from '@/features/contact/ContactFooterSection';
import { ExperienceSection } from '@/features/experience/ExperienceSection';
import { DashedDivider } from '@/shared/components/ui';

export const metadata: Metadata = {
  title: 'Experience',
  description:
    'Work experience, internships, and milestones of Achmad Miftakhul Hafi (Vyee).',
};

export default function ExperiencePage() {
  return (
    <>
      <ExperienceSection />
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
        <DashedDivider />
      </div>
      <ContactFooterSection />
    </>
  );
}
