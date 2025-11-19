export const siteConfig = {
  name: 'BetaVersion.io',
  description: 'A modern, enterprise-grade Next.js application built with TypeScript and Tailwind CSS',
  url: process.env.NEXT_PUBLIC_BASE_URL || 'https://betaversion.io',
  ogImage: '/opengraph-image.png',
  links: {
    twitter: 'https://twitter.com/betaversion',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
  },
  keywords: [
    'Next.js',
    'React',
    'TypeScript',
    'Tailwind CSS',
    'Web Development',
    'Enterprise',
    'Full Stack',
  ],
  authors: [
    {
      name: 'BetaVersion.io Team',
      url: 'https://betaversion.io',
    },
  ],
};

export type SiteConfig = typeof siteConfig;
