import type { Project } from '../data/projects'

export const SITE = 'https://amritpodder.dev'
export const DEFAULT_IMAGE = '/og-image.jpg'
export const DEFAULT_IMAGE_ALT = 'Amrit Podder, Full Stack Developer in Bengaluru — portrait with name and title'

export interface Seo {
  title: string
  description: string
  path: string
  image?: string
  imageAlt?: string
  type?: string
  noindex?: boolean
}

// Single source for page meta: used by useSeo at runtime and by the prerender step in vite.config.ts.
export const PAGES = {
  home: {
    title: 'Amrit Podder — Full Stack Developer, 11+ Years Experience',
    description: '11+ years shipping high-converting web and mobile experiences for Unilever, Infosys and Wipro. React, React Native, Next.js, Shopify, WordPress — plus AI-built experiments in the Labs.',
    path: '/',
    type: 'profile',
  },
  about: {
    title: 'About — Amrit Podder, Full Stack Developer with 11+ Years Experience',
    description: 'From Notepad to AI agents: 11+ years building for web and mobile, from frontend lead to full stack. Career timeline, skills, toolkit and how I work with design and product teams.',
    path: '/about',
    type: 'profile',
  },
  work: {
    title: 'Work — Case Studies | Amrit Podder',
    description: '28 case studies across Shopify e-commerce, headless builds, WordPress, enterprise platforms and WebAR for Unilever, Wipro, Infosys Finacle, 7-Eleven and more.',
    path: '/work',
  },
  football: {
    title: 'Football — Mia San Mia | Amrit Podder',
    description: 'Beyond the screen: my love for FC Bayern München and the beautiful game.',
    path: '/football',
  },
  contact: {
    title: 'Contact — Hire Amrit Podder',
    description: 'Got a project, role or idea? Reach out to Amrit Podder, Full Stack Developer in Bengaluru, for web and mobile work — React, React Native, Next.js and Shopify.',
    path: '/contact',
  },
  notFound: {
    title: 'Page not found | Amrit Podder',
    description: 'This page does not exist. Head back to the homepage.',
    path: '/404',
    noindex: true,
  },
} satisfies Record<string, Seo>

export const projectSeo = (p: Project): Seo => ({
  title: `${p.title} — ${p.category} Case Study | Amrit Podder`,
  description: p.desc,
  path: `/work/${p.slug}`,
  type: 'article',
  image: p.coverImage,
  imageAlt: `${p.title} for ${p.client}`,
})

export const absUrl = (path: string) => (path.startsWith('http') ? path : SITE + path)
