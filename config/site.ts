export const siteConfig = {
  name: 'YAWD Technologies',
  shortName: 'yawdtechnologies',
  tagline: 'You Ask, We Deliver',
  title: 'YAWD Technologies — You Ask, We Deliver',
  founder: 'Chirag Rawat',
  email: process.env.NEXT_PUBLIC_YAWD_CONTACT_EMAIL || 'help@yawdtechnologies.com',
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '+91 96435 65156',
  phoneRaw: '9643565156',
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
