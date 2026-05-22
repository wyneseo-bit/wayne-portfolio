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
    name: 'APAC Growth Dashboard',
    description:
      'Built at Coinbase / Base using Claude & GPT. A Vercel-deployed internal dashboard tracking MAU, DEX volume and MATU across 4 SEA markets — plus automated weekly KPI reports for country leads in SG, MY, VN & TH.',
    tags: ['Claude API', 'GPT', 'Vercel', 'AI Automation', 'Next.js', 'Coinbase'],
    accent: '#1652f0',
  },
  {
    name: 'Narrative Intelligence',
    description:
      'Real-time crypto narrative discovery tool. Scans Crypto Twitter, clusters emerging topics with AI, and scores KOL momentum to surface forming narratives before retail discovery. Built with React, Python, and the Claude API.',
    tags: ['Claude API', 'AI', 'Crypto', 'React', 'Python', 'Data'],
    accent: '#00d4ff',
  },
  {
    name: 'RWA Marketplace Platform',
    description:
      'Co-led development of a real-world asset (RWA) tokenisation marketplace at Giants Protocol. Oversaw end-to-end website operations, content, and project timelines from concept to launch.',
    tags: ['RWA', 'Web3', 'Project Management', 'DeFi', 'Tokenisation'],
    accent: '#7c3aed',
  },
]
