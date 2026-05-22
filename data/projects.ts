export interface Project {
  name: string
  description: string
  tags: string[]
  github?: string
  live?: string
  accent: string
}

export const projects: Project[] = [
  {
    name: 'Narrative Intelligence',
    description:
      'Real-time crypto narrative discovery tool. Scans Crypto Twitter, clusters emerging topics with AI, and scores KOL momentum to surface forming narratives before retail discovery.',
    tags: ['AI', 'Crypto', 'React', 'Python', 'Claude API'],
    accent: '#00d4ff',
  },
  {
    name: '[Project Name]',
    description:
      '[Short description — what it does, the problem it solves, and why you built it.]',
    tags: ['Web3', 'Growth'],
    accent: '#7c3aed',
  },
  {
    name: '[Project Name]',
    description:
      '[Short description — what it does, the problem it solves, and why you built it.]',
    tags: ['AI', 'Tools'],
    accent: '#10b981',
  },
]
