import type { Metadata } from 'next';
import { ContactFooterSection } from '@/features/contact/ContactFooterSection';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Achmad Miftakhul Hafi (Vyee) by email, GitHub, WhatsApp, or Instagram.',
};

export default function ContactPage() {
  return <ContactFooterSection />;
}
