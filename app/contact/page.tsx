import type { Metadata } from 'next';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with YAWD Technologies — help@yawdtechnologies.com or +91 96435 65156 — for software, web, mobile & AI projects.',
};

export default function ContactPage() {
  return <ContactClient />;
}
