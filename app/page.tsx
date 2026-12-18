import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import HomeClient from './HomeClient';

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return <HomeClient />;
}

