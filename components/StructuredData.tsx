import { siteConfig } from '@/config/site';

export default function StructuredData() {
  const sameAs = [
    siteConfig.socials.github.url,
    siteConfig.socials.linkedin.url,
    siteConfig.socials.twitter.url,
  ].filter(Boolean);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ProfessionalService', 'LocalBusiness'],
        '@id': `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        alternateName: ['YAWD', 'yawdtechnologies', 'You Ask We Deliver'],
        slogan: siteConfig.tagline,
        description: siteConfig.description,
        url: siteConfig.url,
        logo: {
          '@type': 'ImageObject',
          url: `${siteConfig.url}/images/yawd-logo.png`,
        },
        image: `${siteConfig.url}/opengraph-image`,
        email: siteConfig.email,
        telephone: `+91-${siteConfig.phoneRaw}`,
        founder: {
          '@id': `${siteConfig.url}/#founder`,
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: siteConfig.location.streetAddress,
          addressLocality: siteConfig.location.addressLocality,
          addressRegion: siteConfig.location.addressRegion,
          postalCode: siteConfig.location.postalCode,
          addressCountry: siteConfig.location.addressCountry,
        },
        areaServed: siteConfig.location.areaServed.map((area) => ({
          '@type': 'Place',
          name: area,
        })),
        sameAs,
        knowsAbout: [
          'Website Development',
          'Web Design',
          'IT Services',
          'Custom Software Development',
          'SaaS Development',
          'CRM Development',
          'Mobile App Development',
          'AI Automation and Chatbots',
          'Next.js',
          'React',
          'React Native',
          'TypeScript',
          'Node.js',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'IT & Software Engineering Services',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Website Design & Development in Gurgaon',
                description:
                  'Custom business websites, Next.js web apps, landing pages, and WordPress websites for businesses in Sector 50, Gurgaon, Delhi NCR, and globally.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Custom SaaS & CRM Engineering',
                description:
                  'Production CRM platforms, Twilio/WhatsApp automation, booking portals, and internal business dashboards.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Mobile App Development',
                description:
                  'Cross-platform iOS and Android mobile applications built with React Native.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'AI Integration & Business Automation',
                description:
                  'Custom AI chatbots, LLM workflows, and intelligent customer support assistants.',
              },
            },
          ],
        },
      },
      {
        '@type': 'Person',
        '@id': `${siteConfig.url}/#founder`,
        name: siteConfig.founder,
        jobTitle: 'Founder & CEO',
        worksFor: {
          '@id': `${siteConfig.url}/#organization`,
        },
        url: `${siteConfig.url}/about`,
        email: siteConfig.email,
        sameAs,
        knowsAbout: [
          'Full-Stack Software Engineering',
          'Next.js & React',
          'AI Product Engineering',
          'SaaS & CRM Architecture',
          'React Native Mobile Apps',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        alternateName: 'YAWD Technologies — You Ask, We Deliver',
        description: siteConfig.description,
        publisher: {
          '@id': `${siteConfig.url}/#organization`,
        },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteConfig.url}/#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is YAWD Technologies?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'YAWD Technologies (You Ask, We Deliver) is a software engineering, website development, mobile app, and AI automation company based in Sector 50, Gurugram (Gurgaon), India, founded by Chirag Rawat.',
            },
          },
          {
            '@type': 'Question',
            name: 'Does YAWD Technologies provide website making and IT services in Sector 50, Gurgaon?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. YAWD Technologies is based in Sector 50, Gurugram (Gurgaon), Haryana and builds custom websites, e-commerce platforms, CRM software, mobile apps, and AI chatbots for local businesses in Gurgaon, Delhi NCR, across India, and worldwide.',
            },
          },
          {
            '@type': 'Question',
            name: 'Who is the founder of YAWD Technologies?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'YAWD Technologies was founded by Chirag Rawat, a full-stack software and AI engineer specializing in Next.js, React, React Native, Node.js, and custom CRM/SaaS platforms.',
            },
          },
          {
            '@type': 'Question',
            name: 'How can I contact YAWD Technologies?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `You can reach YAWD Technologies by email at ${siteConfig.email}, by phone or WhatsApp at ${siteConfig.phone}, or through the contact form at ${siteConfig.url}/contact.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

