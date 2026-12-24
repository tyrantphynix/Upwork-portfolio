import { siteConfig } from '@/config/site';

export interface ProjectEntry {
  id: string;
  name: string;
  status: string;
  summary: string;
  speciality?: string;
  liveUrl?: string;
  integrations?: string[];
  highlights?: string[];
  features: string[];
  stack: string[];
  link: string;
  faqs?: { q: string; a: string }[];
}

export const KNOWLEDGE_BASE = {
  company: {
    name: siteConfig.name,
    tagline: siteConfig.tagline,
    founder: siteConfig.founder,
    location: siteConfig.location.display,
    email: siteConfig.email,
    phone: siteConfig.phone,
    whatsappUrl: siteConfig.whatsappUrl,
    websiteUrl: siteConfig.url,
    turnaround: 'Full-stack web apps & SaaS MVPs: 3–6 weeks. Websites & redesigns: 1–3 weeks.',
    billing: '50/50 milestone schedule (50% upfront deposit, 50% on production sign-off). 100% source code & IP transfer on completion.',
    budgetINR: '₹50k – ₹1.5L (starter sites/MVPs), ₹1.5L – ₹4L (custom SaaS/CRM/apps), ₹4L+ (enterprise systems)',
    budgetUSD: '$2k – $5k (starter/MVP), $5k – $10k (custom SaaS/CRM/apps), $10k+ (enterprise)',
  },
  services: [
    'Website Design & Development (Next.js, React, WordPress & CMS)',
    'Custom SaaS & CRM Engineering (dashboards, Twilio/WhatsApp & webhook automation)',
    'Mobile App Development (React Native for iOS & Android)',
    'AI Automation & Chatbots (custom assistants, LLM workflows & scheduling copilots)',
    'Backend APIs, Database Architecture & Security Audits',
  ],
  stack: {
    languages: ['JavaScript', 'TypeScript', 'Python'],
    frontend: ['React', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'Lenis', 'Three.js / Spline'],
    mobile: ['React Native (iOS & Android)'],
    backend: ['Node.js', 'Express', 'REST APIs'],
    databases: ['MongoDB', 'PostgreSQL', 'Prisma ORM'],
    integrations: ['Twilio', 'Grasshopper', 'Webhooks', 'JWT Auth', 'OAuth2', 'LLMs & AI APIs'],
  },
  projects: [
    {
      id: 'yau-crm',
      name: 'YAU CRM',
      status: 'In Production',
      summary: 'A full-featured CRM platform built with deep Twilio / Grasshopper telephony integration for sales and service teams.',
      features: [
        'Inbound call & SMS routing via webhooks',
        'Grasshopper number management',
        'Contact pipeline CRM dashboard',
        'Automated follow-up sequences',
        'Role-based access control (RBAC)',
        'Real-time activity feed',
      ],
      stack: ['Next.js', 'Express', 'MongoDB', 'Twilio SDK', 'TypeScript', 'Webhooks'],
      link: '/projects#yau-crm',
    },
    {
      id: 'leakassure',
      name: 'LeakAssure',
      status: 'Live',
      summary: 'A complete SaaS web platform for professional leak detection services, connecting customers, technicians, and affiliates.',
      features: [
        'Online booking portal',
        'Real-time job status tracking',
        'Customer account portal',
        'Affiliate / commission referral management system',
        'Admin operations dashboard',
        'Gmail OAuth2 email alerts',
      ],
      stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'REST API', 'OAuth2'],
      link: '/projects#leakassure',
    },
    {
      id: 'hair-cabillo',
      name: 'Hair Cabillo',
      status: 'In Development',
      summary: 'A modern beauty and hair care web application combining appointment booking with e-commerce.',
      features: [
        'Appointment booking & scheduling system',
        'Product catalog & checkout',
        'Customer profiles & order history',
        'Mobile-first responsive design',
        'Admin inventory control',
        'SEO optimization',
      ],
      stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind CSS'],
      link: '/projects#hair-cabillo',
    },
    {
      id: 'zerobot',
      name: 'ZeroBot',
      status: 'Active Development',
      summary: 'An intelligent AI suite integrated with modern LLMs for conversational assistance and automated workflows.',
      features: [
        'Real-time AI chat assistant',
        'Contextual repository search',
        'Automated task execution',
        'Multi-modal support',
      ],
      stack: ['Next.js', 'TypeScript', 'Node.js', 'LLM APIs'],
      link: '/projects',
    },
    {
      id: 'qumed',
      name: 'Qu-med Disposable',
      status: 'In Production',
      liveUrl: 'https://qumed.in/',
      summary:
        'A React & Vite B2B marketing website and digital product catalogue replacing Qu-med Disposable’s legacy WordPress site (qumed.in). Built for an ISO 13485:2016 certified sterile medical disposables manufacturer established in 2012 in Gurugram, Haryana.',
      speciality:
        'Scroll-driven 2D SVG medical syringe and full-page translucent fluid tube overlay terminating in a 3-way stopcock valve, aligned live to DOM coordinates via binary-search arc-length tracking with zero WebGL overhead in production.',
      features: [
        '5 client-side routes: Home, Products, About, Certificates, Contact',
        'Scroll-reactive 2D vector medical syringe depressing plunger and draining cyan saline fluid in Hero',
        'Desktop-only continuous SVG tubing overlay terminating in a 3-way stopcock valve',
        '26 medical disposable SKUs across 5 filterable categories (Infusion, Anesthesia, Urology, Surgery Suction, Critical Care) with 95 spec rows',
        'Portal-rendered ProductSpecModal with thumbnail galleries, mobile swipeable spec tables, Escape close, and bulk enquiry CTAs',
        'Multi-angle carousels on QU-VAC SUC (4 angles) and QU-TUBI (3 angles) with 3D tilt hover',
        '7 regulatory certificates (CE Marking, ISO 13485:2016, IQNET, GeM OEM, MSME Udyam, FDA Haryana, IEC)',
        'Autoplaying looping plant tour video (plant-tour.mp4) and preserved legacy WordPress PDF catalogue path',
        'Zero-flash inline dark splash + ECG heartbeat preloader with eager GPU decoding for 29 images',
        'Web3Forms bulk enquiry form with honeypot botcheck and embedded Google Maps plant location',
        'SEO suite: robots.txt, sitemap.xml, Open Graph, Twitter cards, canonical URL, MedicalBusiness JSON-LD schema',
      ],
      integrations: [
        'Web3Forms API',
        'Formspree (optional via env)',
        'Google Maps Embed',
        'Google Fonts (Sora, Inter, JetBrains Mono)',
        'Google Search Console',
      ],
      highlights: [
        '26 SKUs & 95 technical spec rows across 5 clinical categories with 31 local product images',
        '7 regulatory compliance credentials surfaced (ISO 13485:2016, CE, IQNET, GeM OEM, MSME, FDA Haryana, IEC)',
        'Zero-backend static SPA with 0ms inline splash and GPU-predecoded image warmup',
        'Preserved legacy WordPress PDF catalogue URL (/wp-content/uploads/2024/05/QUMED_CATALOUGE.pdf)',
        'Full mobile responsiveness: tube hides <= 768px, watermark syringe hero, stacked swipeable spec tables',
      ],
      stack: [
        'React 19',
        'React Router DOM 7',
        'Vite 8',
        'CSS Modules',
        'GSAP 3 + ScrollTrigger',
        'Custom 2D SVG Animation',
        'Phosphor Icons React',
        'react-parallax-tilt',
      ],
      link: '/projects#qumed',
      faqs: [
        {
          q: 'Does Qu-med Disposable include e-commerce, payments, or an admin dashboard?',
          a: 'No. It is a fast static B2B catalogue with no cart, login, or database; products and certificates live in structured JSON files and bulk enquiries route via Web3Forms.',
        },
        {
          q: 'How is the syringe and fluid tube animation built?',
          a: 'Using pure 2D SVG (MedicalSyringe2D + TubeOverlay + StopcockSvg) synchronized with scroll via binary-search arc-length mapping and ResizeObserver, achieving smooth 60fps with zero WebGL overhead.',
        },
      ],
    },
  ] satisfies ProjectEntry[],
};

export const KNOWLEDGE_BASE_PROMPT = `
Company Profile:
- Name: ${KNOWLEDGE_BASE.company.name} ("${KNOWLEDGE_BASE.company.tagline}")
- Founder & CEO: ${KNOWLEDGE_BASE.company.founder}
- Location: ${KNOWLEDGE_BASE.company.location} (serving Gurgaon, Delhi NCR, India & worldwide)
- Turnaround: ${KNOWLEDGE_BASE.company.turnaround}
- Billing & Ownership: ${KNOWLEDGE_BASE.company.billing}
- Typical Budget Ranges (INR): ${KNOWLEDGE_BASE.company.budgetINR}
- Typical Budget Ranges (USD): ${KNOWLEDGE_BASE.company.budgetUSD}
- Email: ${KNOWLEDGE_BASE.company.email}
- Phone / WhatsApp: ${KNOWLEDGE_BASE.company.phone} (${KNOWLEDGE_BASE.company.whatsappUrl})

Services:
${KNOWLEDGE_BASE.services.map((s) => `- ${s}`).join('\n')}

Tech Stack:
- Languages: ${KNOWLEDGE_BASE.stack.languages.join(', ')}
- Frontend: ${KNOWLEDGE_BASE.stack.frontend.join(', ')}
- Mobile: ${KNOWLEDGE_BASE.stack.mobile.join(', ')}
- Backend: ${KNOWLEDGE_BASE.stack.backend.join(', ')}
- Databases: ${KNOWLEDGE_BASE.stack.databases.join(', ')}
- Integrations: ${KNOWLEDGE_BASE.stack.integrations.join(', ')}

Projects:
${KNOWLEDGE_BASE.projects
  .map(
    (p, i) =>
      `${i + 1}. **${p.name}** (${p.status}${p.liveUrl ? `, Live: ${p.liveUrl}` : ''}): ${p.summary}${p.speciality ? ` Speciality: ${p.speciality}` : ''} Features: ${p.features.join('; ')}.${p.integrations?.length ? ` Integrations: ${p.integrations.join(', ')}.` : ''}${p.highlights?.length ? ` Highlights: ${p.highlights.join('; ')}.` : ''} Stack: ${p.stack.join(', ')}. Link: ${p.link}${p.faqs?.length ? ` Q&A: ${p.faqs.map((f) => `Q: ${f.q} A: ${f.a}`).join(' ')}` : ''}`
  )
  .join('\n')}
`.trim();

function normalizeQuery(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const INSTANT_ANSWERS: Record<string, string> = {
  'what projects has yawd built': `Here are the featured projects built by **YAWD Technologies**:

- **YAU CRM** *(In Production)* — Full-featured CRM with Twilio & Grasshopper call/SMS routing, pipelines, and automated follow-ups. [View YAU CRM](/projects#yau-crm)
- **LeakAssure** *(Live)* — Complete SaaS platform for leak detection services with booking, tracking, and affiliate commissions. [View LeakAssure](/projects#leakassure)
- **Hair Cabillo** *(In Development)* — Beauty & hair care booking + e-commerce web app with admin inventory. [View Hair Cabillo](/projects#hair-cabillo)
- **ZeroBot** *(Active Development)* — Intelligent AI assistant suite with contextual search and task automation. [Explore Projects](/projects)
- **Qu-med Disposable** *(In Production)* — B2B medical device catalogue for an ISO 13485 manufacturer in Gurugram with scroll-driven syringe/tube SVG storytelling, 26 SKUs & 7 certificates. [View Qu-med](/projects#qumed) · [qumed.in](https://qumed.in/)

Ask me about any project if you'd like the full feature breakdown or tech stack!`,

  'tell me about qu med disposable': `**Qu-med Disposable** *(In Production)* is a modern B2B medical device website & digital catalogue built for an ISO 13485:2016 certified manufacturer in Gurugram ([qumed.in](https://qumed.in/)):

- **What Makes It Special:** Scroll-driven 2D SVG medical syringe depressing its plunger and draining cyan saline fluid into a full-page translucent tube ending at a 3-way stopcock valve (zero WebGL overhead).
- **Catalogue:** **26 SKUs** & **95 technical spec rows** across 5 categories with interactive spec modals and multi-angle product carousels.
- **Compliance:** **7 regulatory credentials** (CE Marking, ISO 13485:2016, IQNET, GeM OEM, MSME, FDA Haryana, IEC) + preserved legacy WordPress PDF catalogue URL.
- **Integrations:** \`Web3Forms API\`, \`Google Maps Embed\`, \`Google Fonts\`, \`Google Search Console\`.
- **Stack:** \`React 19\`, \`Vite 8\`, \`React Router 7\`, \`GSAP 3 + ScrollTrigger\`, \`CSS Modules\`, \`Custom 2D SVG\`.

[View Qu-med on Projects](/projects#qumed) · [Visit qumed.in](https://qumed.in/) or ask me for deeper technical details!`,

  'tell me about qumed': `**Qu-med Disposable** *(In Production)* is a modern B2B medical device website & digital catalogue built for an ISO 13485:2016 certified manufacturer in Gurugram ([qumed.in](https://qumed.in/)). It features a scroll-driven 2D SVG syringe & fluid-tube animation, **26 SKUs (95 spec rows)**, **7 regulatory certificates**, Web3Forms bulk enquiry forms, and MedicalBusiness SEO schema.

[View Qu-med on Projects](/projects#qumed) · [Visit qumed.in](https://qumed.in/)`,

  'what services do you offer': `**YAWD Technologies** offers end-to-end IT & software engineering services from Sector 50, Gurugram (Gurgaon) and remotely worldwide:

- **Website Design & Development** — Business websites, Next.js/React web apps, landing pages & WordPress/CMS.
- **Custom SaaS & CRM Systems** — Dashboards, lead pipelines, Twilio/WhatsApp & webhook integrations.
- **Mobile App Development** — Cross-platform iOS & Android apps with React Native.
- **AI Automation & Chatbots** — Custom AI assistants, LLM workflows & smart scheduling tools.
- **Backend APIs & Security Audits** — Node.js, PostgreSQL, MongoDB, REST APIs & hardening.

Browse everything on our [Services page](/services) or [Contact us](/contact) for a quote.`,

  'tell me about yau crm': `**YAU CRM** *(In Production)* is a full-featured Customer Relationship Management platform built with deep telephony integration:

- **Call & SMS Routing:** Inbound/outbound handling via Twilio & Grasshopper webhooks.
- **Pipeline Dashboard:** Visual lead & contact pipeline tracking.
- **Automation:** Automated follow-up sequences and real-time activity feed.
- **Security:** Role-based access control (RBAC).
- **Stack:** \`Next.js\`, \`Express\`, \`MongoDB\`, \`Twilio SDK\`, \`TypeScript\`, \`Webhooks\`.

[View YAU CRM on Projects](/projects#yau-crm) or [Request a similar build](/contact).`,

  'tell me about leakassure': `**LeakAssure** *(Live)* is a complete SaaS web platform for professional leak detection services:

- **Booking & Tracking:** Online booking portal with real-time job status tracking.
- **Affiliate System:** Built-in referral & commission management.
- **Customer & Admin Portals:** Separate dashboards for clients and operations.
- **Alerts:** Automated Gmail OAuth2 email notifications.
- **Stack:** \`React\`, \`Node.js\`, \`Express\`, \`PostgreSQL\`, \`REST API\`, \`OAuth2\`.

[View LeakAssure on Projects](/projects#leakassure) or [Start a SaaS project](/contact).`,

  'what tech stack do you use': `We use a modern, production-grade full-stack ecosystem:

- **Frontend:** React, Next.js, TypeScript, Tailwind CSS, Framer Motion, GSAP, Three.js / Spline
- **Mobile:** React Native (iOS & Android)
- **Backend & APIs:** Node.js, Express, Python, REST APIs, Webhooks
- **Databases:** PostgreSQL, MongoDB, Prisma ORM
- **Integrations & AI:** Twilio, Grasshopper, OAuth2, JWT, custom LLM & AI workflows

Need advice on the best stack for your idea? Tell me what you're building!`,

  'how can we hire yawd technologies': `Working with **YAWD Technologies** is simple:

- **Email:** [${siteConfig.email}](${siteConfig.mailto})
- **Phone / WhatsApp:** [${siteConfig.phone}](${siteConfig.whatsappUrl})
- **Inquiry Form:** [Open Contact Page](/contact)

**Typical timelines & billing:**
- Websites/redesigns: **1–3 weeks** · Full-stack apps/SaaS: **3–6 weeks**
- **50/50 milestone schedule** with **100% source code & IP ownership** upon completion.

Just type **"send an inquiry"** right here if you'd like to submit a quick project request directly from chat!`,
};

/**
 * Returns an instant 0-token cached answer for exact/common quick-prompt queries.
 * Returns null for free-form questions so they go to the live AI model.
 */
export function getInstantAnswer(text: string): string | null {
  const norm = normalizeQuery(text);
  return INSTANT_ANSWERS[norm] ?? null;
}

/**
 * Detects if the user wants to send an inquiry / quote / book a call inside chat.
 */
export function isInquiryIntent(text: string): boolean {
  const norm = normalizeQuery(text);
  return (
    /\b(send|submit|make|file)\b.*\b(inquiry|enquiry|message|request)\b/.test(norm) ||
    /\b(book a call|get a quote|request a quote|start a project|contact form|hire you|hire yawd)\b/.test(norm)
  );
}

