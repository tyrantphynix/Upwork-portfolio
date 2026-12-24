import type { Metadata } from 'next';
import ProjectsClient from './ProjectsClient';

export const metadata: Metadata = {
  title: 'Projects — Web, CRM & AI Platforms',
  description:
    'Explore software & web projects built by YAWD Technologies (founded by Chirag Rawat): YAU CRM, LeakAssure, Hair Cabillo, ZeroBot & Qu-med Disposable (qumed.in).',
  alternates: {
    canonical: '/projects',
  },
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
