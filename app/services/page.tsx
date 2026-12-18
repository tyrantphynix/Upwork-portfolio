import type { Metadata } from 'next';
import ServicesClient from './ServicesClient';

export const metadata: Metadata = {
  title: 'IT Services & Website Development in Gurgaon',
  description:
    'Custom website design & development, mobile apps, SaaS, CRM platforms & AI automation in Sector 50, Gurugram (Gurgaon), Delhi NCR & India by YAWD Technologies.',
  alternates: {
    canonical: '/services',
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}
