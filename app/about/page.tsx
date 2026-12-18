import type { Metadata } from 'next';
import AboutClient from './AboutClient';

export const metadata: Metadata = {
  title: 'About Us — Founded by Chirag Rawat',
  description:
    'Learn about YAWD Technologies (You Ask, We Deliver), founded by Chirag Rawat in Sector 50, Gurugram (Gurgaon), India — building websites, mobile apps, CRM platforms & AI solutions.',
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
