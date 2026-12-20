import type { Metadata } from 'next';
import AIChatClient from './AIChatClient';

export const metadata: Metadata = {
  title: 'Nova — AI Assistant',
  description:
    'Chat with the YAWD Technologies AI assistant — ask about our website development, IT services in Gurgaon, projects, and pricing.',
  alternates: {
    canonical: '/ai-chat',
  },
};

export default function AIChatPage() {
  return <AIChatClient />;
}
