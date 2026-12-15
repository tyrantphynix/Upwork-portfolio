import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about YAWD Technologies (You Ask, We Deliver) — building web, mobile & AI-integrated products for modern businesses.',
};

import AboutClient from './AboutClient';

export default function AboutPage() {
  return <AboutClient />;
}
