/** Projects shown in "Featured Projects". Images live in /public/images/projects. */
export interface FeaturedProject {
  id: string
  title: string
  desc: string
  tools: string[]
  image: string
  alt: string
  credit: string
  href: string
}

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'portfolio', title: 'This Portfolio',
    desc: 'Full-stack portfolio with a live contact form, admin inbox and an AI chat assistant that answers questions about my work.',
    tools: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'Vercel Functions', 'Anthropic API'],
    image: '/images/projects/portfolio.svg', alt: 'Illustration of a personal portfolio website on a laptop',
    credit: 'Built by me', href: 'https://github.com/rohithvarma2000/Personal-Projects',
  },
  {
    id: 'pointersense', title: 'PointerSense Website',
    desc: 'Marketing site for a macOS menu bar app that explains selected text with AI.',
    tools: ['Next.js 15', 'React 19', 'TypeScript', 'GitHub Releases API'],
    image: '/images/projects/pointersense.jpg', alt: 'Screenshot of the PointerSense website',
    credit: 'Repo credited to Anuragh', href: 'https://github.com/rohithvarma2000/PointerSense-site',
  },
  {
    id: 'oliver', title: 'Oliver Website',
    desc: 'Landing site for an AI overlay app for macOS meetings.',
    tools: ['HTML', 'CSS', 'JavaScript', 'SVG', 'Vercel'],
    image: '/images/projects/oliver.jpg', alt: 'Preview image of the Oliver website',
    credit: 'Repo credited to Anuragh', href: 'https://github.com/rohithvarma2000/oliver-site',
  },
  {
    id: 'worksearch', title: 'WorkSearch Investor Deck',
    desc: 'One-page investor deck for an AI job-search workspace.',
    tools: ['HTML', 'CSS', 'JavaScript'],
    image: '/images/projects/worksearch.jpg', alt: 'Screenshot of the WorkSearch investor deck page',
    credit: 'Repo credited to Anuragh', href: 'https://github.com/rohithvarma2000/worksearch-investor-deck',
  },
  {
    id: 'naukri', title: 'Naukri Profile Automator',
    desc: 'macOS background service that keeps a Naukri profile active during set hours on weekdays.',
    tools: ['Python', 'Shell', 'macOS launchd', 'AppleScript'],
    image: '/images/projects/naukri.jpg', alt: 'First page of the Naukri automation user manual',
    credit: 'Repo credited to Anuragh', href: 'https://github.com/rohithvarma2000/naukri-profile-automator',
  },
]

export const skillTiles = [
  { name: 'Java', short: 'Jv', color: '#e76f00' }, { name: 'Spring Boot', short: 'SB', color: '#2f9e5f' },
  { name: 'Angular', short: 'Ng', color: '#dd0031' }, { name: 'React', short: 'Re', color: '#0891b2' },
  { name: 'TypeScript', short: 'TS', color: '#3178c6' }, { name: 'Kafka', short: 'Kf', color: '#3b3f55' },
  { name: 'PostgreSQL', short: 'Pg', color: '#336791' }, { name: 'MongoDB', short: 'Mg', color: '#13aa52' },
  { name: 'Docker', short: 'Dk', color: '#0db7ed' }, { name: 'Kubernetes', short: 'K8', color: '#326ce5' },
  { name: 'AWS', short: 'AWS', color: '#ec7211' }, { name: 'LLM / RAG', short: 'AI', color: '#8b5cf6' },
] as const

export const heroStats = [
  { value: '20+', label: 'Spring Batch Workflows' },
  { value: '60%', label: 'Better Concurrent Request Handling' },
  { value: '2', label: 'Certifications' },
] as const
