export interface ExperienceItem {
  period: string
  company: string
  role: string
  description: string
  tags: string[]
  current?: boolean
}

export const experience: ExperienceItem[] = [
  {
    period: '2023 – Present',
    company: 'Coinbase / Base',
    role: 'Growth & Ecosystem Lead – SEA',
    description:
      'Leading ecosystem growth across Southeast Asia for Base, Coinbase\'s Layer 2 network. Driving KOL partnerships, builder onboarding, community expansion, and regional go-to-market strategy.',
    tags: ['Base', 'L2', 'KOL Relations', 'Ecosystem Growth', 'SEA', 'GTM'],
    current: true,
  },
  {
    period: '2022 – 2023',
    company: '[Company Name]',
    role: '[Role Title]',
    description: '[Description — replace with your actual experience, impact, and responsibilities.]',
    tags: ['Web3', 'Growth', 'Marketing'],
  },
  {
    period: '2021 – 2022',
    company: '[Company Name]',
    role: '[Role Title]',
    description: '[Description — replace with your actual experience, impact, and responsibilities.]',
    tags: ['Crypto', 'Community', 'Content'],
  },
  {
    period: '2020 – 2021',
    company: '[Company Name]',
    role: '[Role Title]',
    description: '[Description — replace with your actual experience, impact, and responsibilities.]',
    tags: ['Social Media', 'Brand', 'Strategy'],
  },
]
