import { Suspense } from 'react';
import { ContactClient } from './contact-client';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Contact Aeroin EduTech | Space Technology Programs',
  description:
    'Have questions about our space technology programs? Contact Aeroin EduTech by email, phone or WhatsApp.',
  path: '/contact',
  keywords: [
    'contact Aeroin EduTech',
    'aerospace education Chennai',
  ],
});

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F5F6F2]" />}>
      <ContactClient />
    </Suspense>
  );
}
