export const siteConfig = {
  name: 'YAWD Technologies',
  shortName: 'yawdtechnologies',
  tagline: 'You Ask, We Deliver',
  title: 'YAWD Technologies — Software, Web & AI Solutions in Gurgaon | You Ask, We Deliver',
  description:
    'YAWD Technologies is a software engineering, website development, and AI automation company in Sector 50, Gurugram (Gurgaon), India, founded by Chirag Rawat. Custom websites, SaaS, mobile apps & CRM systems.',
  url: 'https://www.yawdtechnologies.com',
  founder: 'Chirag Rawat',
  email: process.env.NEXT_PUBLIC_YAWD_CONTACT_EMAIL || 'help@yawdtechnologies.com',
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '+91 96435 65156',
  phoneRaw: '9643565156',
  location: {
    streetAddress: 'Sector 50',
    addressLocality: 'Gurugram',
    cityAlias: 'Gurgaon',
    addressRegion: 'Haryana',
    postalCode: '122018',
    addressCountry: 'IN',
    display: 'Sector 50, Gurugram (Gurgaon), Haryana, India',
    areaServed: ['Sector 50, Gurugram', 'Gurgaon', 'Gurugram', 'Delhi NCR', 'India', 'Worldwide'],
  },
  keywords: [
    'YAWD Technologies',
    'You Ask We Deliver',
    'Chirag Rawat',
    'IT services in Gurgaon',
    'IT services Sector 50 Gurgaon',
    'website maker in Gurgaon',
    'web development company in Gurgaon',
    'software company in Sector 50 Gurugram',
    'app development Gurgaon',
    'AI automation company India',
    'custom CRM development',
    'Next.js React development agency India',
  ],
  get tel() {
    return `tel:+91${this.phoneRaw}`;
  },
  get whatsappUrl() {
    return `https://wa.me/91${this.phoneRaw}`;
  },
  get mailto() {
    return `mailto:${this.email}`;
  },
  socials: {
    github: {
      label: 'GitHub',
      url: process.env.NEXT_PUBLIC_GITHUB_URL || 'https://github.com/tyrantphynix',
      get displayValue() {
        return this.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
      },
    },
    linkedin: {
      label: 'LinkedIn',
      url: process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://www.linkedin.com/in/chirag-rawat-061a3a1b1',
      get displayValue() {
        return this.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
      },
    },
    twitter: {
      label: 'Twitter / X',
      url: process.env.NEXT_PUBLIC_TWITTER_URL || '',
      get displayValue() {
        if (!this.url) return 'Twitter / X';
        const cleaned = this.url.replace(/^https?:\/\/(www\.)?(twitter|x)\.com\/?/, '');
        if (cleaned) {
          return `@${cleaned.replace(/\/$/, '')}`;
        }
        return 'Twitter / X';
      },
    },
  },
};
