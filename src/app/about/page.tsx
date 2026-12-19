import type { Metadata } from 'next';
import { AboutSection } from '@/features/about/AboutSection';
import { ContactFooterSection } from '@/features/contact/ContactFooterSection';
import { DashedDivider } from '@/shared/components/ui';

export const metadata: Metadata = {
  title: 'About',
  description:
    'About Achmad Miftakhul Hafi (Vyee), Software Engineering student and Backend Developer Intern at Hummatech.',
};

export default function AboutPage() {
  return (
    <>
      <AboutSection />
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
        <DashedDivider />
      </div>
      <ContactFooterSection />
    </>
  );
}
