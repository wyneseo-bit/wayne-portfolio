export interface Campaign {
  id: string
  title: string
  brand: string
  year: string
  keyResult: string
  description: string
  metrics: { label: string; value: string }[]
  tags: string[]
  accent: string
}

export const campaigns: Campaign[] = [
  {
    id: 'base-sea-launch',
    title: 'Base SEA Ecosystem Launch',
    brand: 'Coinbase / Base',
    year: '2024',
    keyResult: '10× builder growth in SEA',
    description:
      'Led the Base ecosystem expansion across Southeast Asia — coordinating KOL activations, hackathons, and builder onboarding programs to accelerate regional adoption of the Base L2 network. Established strategic partnerships with local Web3 communities, DeFi protocols, and university builder clubs.',
    metrics: [
      { label: 'Builders Onboarded', value: '500+' },
      { label: 'KOL Partners', value: '40+' },
      { label: 'Events Hosted', value: '12' },
      { label: 'Countries Reached', value: '6' },
    ],
    tags: ['Base', 'L2', 'Ecosystem', 'SEA', 'KOLs', 'Coinbase'],
    accent: '#1652f0',
  },
  {
    id: 'campaign-2',
    title: '[Campaign Title]',
    brand: '[Brand / Protocol]',
    year: '2023',
    keyResult: '[Key metric — e.g. 2.4M impressions]',
    description:
      '[Replace with your campaign description. What was the goal? What did you execute? What was the outcome and why did it matter?]',
    metrics: [
      { label: '[Metric]', value: '[Value]' },
      { label: '[Metric]', value: '[Value]' },
      { label: '[Metric]', value: '[Value]' },
      { label: '[Metric]', value: '[Value]' },
    ],
    tags: ['Web3', 'Growth', 'Community'],
    accent: '#7c3aed',
  },
  {
    id: 'campaign-3',
    title: '[Campaign Title]',
    brand: '[Brand / Protocol]',
    year: '2023',
    keyResult: '[Key metric]',
    description:
      '[Replace with your campaign description.]',
    metrics: [
      { label: '[Metric]', value: '[Value]' },
      { label: '[Metric]', value: '[Value]' },
      { label: '[Metric]', value: '[Value]' },
      { label: '[Metric]', value: '[Value]' },
    ],
    tags: ['AI', 'Marketing', 'Content'],
    accent: '#00d4ff',
  },
]
