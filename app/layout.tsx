import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CursorGlow from '@/components/CursorGlow';
import Preloader from '@/components/Preloader';
import SmoothScroll from '@/components/SmoothScroll';
import FloatingChatbot from '@/components/FloatingChatbot';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: {
    default: 'YAWD Technologies — You Ask, We Deliver',
    template: '%s | YAWD Technologies',
  },
  description:
    'YAWD Technologies (You Ask, We Deliver) — Full-stack software, web, mobile, and AI-integrated product engineering for modern businesses.',
  keywords: ['YAWD Technologies', 'You Ask We Deliver', 'Software Development', 'Web Development', 'Mobile Apps', 'React', 'Next.js', 'AI Integration'],
  authors: [{ name: 'YAWD Technologies', url: siteConfig.mailto }],
  icons: {
    icon: '/images/yawd-logo.png',
    shortcut: '/images/yawd-logo.png',
    apple: '/images/yawd-logo.png',
  },
  openGraph: {
    title: 'YAWD Technologies — You Ask, We Deliver',
    description: 'Building scalable web, mobile & AI applications for modern businesses.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://prod.spline.design" crossOrigin="anonymous" />
        <link
          rel="preload"
          href="https://prod.spline.design/PKsi7Y4gBsQxp387/scene.splinecode"
          as="fetch"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=DM+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;700&family=Syne:wght@700;800&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('portfolio_theme');
                  if (saved === 'light' || saved === 'dark') {
                    document.documentElement.setAttribute('data-theme', saved);
                  } else {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        <Preloader />
        <SmoothScroll>
          <CursorGlow />
          <Navbar />
          <main style={{ paddingTop: 'var(--nav-height)' }}>{children}</main>
          <Footer />
          <FloatingChatbot />
        </SmoothScroll>
      </body>
    </html>
  );
}
