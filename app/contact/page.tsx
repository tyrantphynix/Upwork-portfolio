import type { Metadata } from 'next';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: 'Contact Us — Sector 50, Gurgaon',
  description:
    'Contact YAWD Technologies in Sector 50, Gurugram (Gurgaon) — hello@yawdtechnologies.com or +91 96435 65156 — for website development, mobile apps, CRM & AI IT services.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
