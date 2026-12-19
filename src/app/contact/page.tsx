import type { Metadata } from 'next';
import { ContactPage } from '@/features/contact/ContactPage';
import { SiteFooter } from '@/features/contact/SiteFooter';
import { pageMetadata } from '@/shared/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Contact',
  description:
    'Contact Achmad Miftakhul Hafi (Vyee) for backend, Flutter mobile, and automation work by email, GitHub, or WhatsApp.',
  path: '/contact',
});

export default function ContactRoute() {
  return (
    <>
      <ContactPage />
      <SiteFooter />
    </>
  );
}
