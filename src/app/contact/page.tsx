import type { Metadata } from 'next';
import { ContactPage } from '@/features/contact/ContactPage';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Achmad Miftakhul Hafi (Vyee) by email, GitHub, WhatsApp, or Instagram.',
};

export default function ContactRoute() {
  return <ContactPage />;
}
