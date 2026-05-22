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
    id: 'base-sea-kol',
    title: 'Base SEA KOL & Ecosystem Program',
    brand: 'Coinbase / Base',
    year: '2025–2026',
    keyResult: '60+ Asian KOLs bridged into Base',
    description:
      'Led the full SEA KOL and ecosystem growth strategy for Base across Singapore, Malaysia, Vietnam and Thailand. Bridged 60+ Asian KOLs into the Base ecosystem, nurtured 80+ builders with hands-on support, and organised 6 partnership events with OKX, Chainlink, Nansen, Virtuals Protocol and PancakeSwap. Managed 2 accelerator partnerships ahead of Base launches in SEA.',
    metrics: [
      { label: 'Asian KOLs Onboarded', value: '60+' },
      { label: 'Base Builders Supported', value: '80+' },
      { label: 'Events Organised', value: '6' },
      { label: 'SEA Markets', value: '4' },
    ],
    tags: ['Base', 'KOL Strategy', 'SEA', 'Ecosystem', 'Events', 'Coinbase', 'L2'],
    accent: '#1652f0',
  },
  {
    id: 'gambit-x-growth',
    title: 'Gambit X Growth: 5K → 77K',
    brand: 'Ethlas / Gambit Finance',
    year: '2024–2025',
    keyResult: '5K → 77K+ followers organically',
    description:
      'Took full ownership of Gambit Finance\'s social presence and grew the X account from 5,000 to 77,000+ followers with zero paid follower acquisition. Built a KOL and ambassador flywheel that drove $250K+ in trading volume. Organised IRL activations with Razer, Token2049 and Coinbase, and ran Telegram ad campaigns that pushed Gambit to the Top 3 on DappRadar.',
    metrics: [
      { label: 'Twitter Followers', value: '77K+' },
      { label: 'Platform Volume', value: '$3M+' },
      { label: 'KOL Trading Volume', value: '$250K+' },
      { label: 'CPC Reduction', value: '50%' },
    ],
    tags: ['X Growth', 'KOL Programs', 'DeFi', 'Paid Ads', 'IRL Events', 'DappRadar'],
    accent: '#f59e0b',
  },
  {
    id: 'giants-nft-launch',
    title: 'Giants Protocol NFT Community & Launch',
    brand: '2MR Labs / Giants Protocol',
    year: '2022–2024',
    keyResult: '0 → 40K community, sold out in 2h',
    description:
      'Built the Giants Protocol NFT community entirely from scratch across X and Discord, growing to 40,000 members. Led the Ordinals launch campaign that sold out and minted out completely within 2 hours. Simultaneously co-led development of an RWA marketplace platform, overseeing website operations, content strategy and project timelines.',
    metrics: [
      { label: 'Community Size', value: '40K' },
      { label: 'Mint Duration', value: '2 hours' },
      { label: 'Launch Result', value: 'Sold Out' },
      { label: 'Platforms', value: 'X + Discord' },
    ],
    tags: ['NFTs', 'Ordinals', 'Community', 'Discord', 'RWA', 'Web3 Launch'],
    accent: '#7c3aed',
  },
]
