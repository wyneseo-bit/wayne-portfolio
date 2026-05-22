export interface ExperienceItem {
  period: string
  company: string
  role: string
  description: string
  bullets: string[]
  tags: string[]
  current?: boolean
}

export const experience: ExperienceItem[] = [
  {
    period: 'Nov 2025 – May 2026',
    company: 'Coinbase / Base',
    role: 'SEA Growth Analyst',
    description:
      'Acted as SEA regional coordinator between the APAC Lead and country leads across SG, MY, VN & TH.',
    bullets: [
      'Managed 2 accelerator partnerships (NewCampus & Cradle Malaysia) ahead of Base launches',
      'Led SEA KOL strategy — onboarding ambassadors and bridging 60+ Asian KOLs into the Base ecosystem',
      'Nurtured relationships with 80+ Base builders and founders across SEA with hands-on support',
      'Organised 6 events across SG & MY with OKX, Chainlink, Nansen, Virtuals Protocol & PancakeSwap',
      'Built AI tools using Claude & GPT — APAC dashboard tracking MAU, DEX vol & MATU, plus automated weekly KPI reports for 4 SEA markets',
    ],
    tags: ['Base', 'KOL Strategy', 'Ecosystem Growth', 'SEA', 'Events', 'AI Tools', 'Coinbase'],
    current: true,
  },
  {
    period: 'Mar 2024 – Apr 2025',
    company: 'Ethlas / Gambit Finance',
    role: 'Marketing & Social Media Manager',
    description:
      'Led all marketing, social, and growth functions for Gambit Finance — a Web3 gaming and DeFi platform.',
    bullets: [
      'Scaled X account from 5K to 77K+ followers organically, contributing to $3M+ in platform volume',
      'Managed top-tier KOLs and ambassador programs, delivering $250K+ in trading volume via targeted campaigns',
      'Organised IRL activations with Razer, Token2049 and Coinbase; cut CPC by 50% through optimised ad spend',
      'Boosted DappRadar rankings to Top 3 through community events, Telegram ads and tournaments',
    ],
    tags: ['Social Growth', 'KOL Management', 'X / Twitter', 'DeFi', 'Paid Ads', 'IRL Events', 'Gaming'],
  },
  {
    period: 'Aug 2022 – May 2024',
    company: '2MR Labs / Giants Protocol',
    role: 'Project Manager & Community Lead',
    description:
      'Built and scaled the Giants Protocol NFT community from scratch while co-leading platform development.',
    bullets: [
      'Built NFT community from 0 to 40K across X and Discord; led sell-out Ordinals launch minted out in 2 hours',
      'Co-led development of an RWA marketplace platform and oversaw website ops, timelines and content',
    ],
    tags: ['NFTs', 'Community Building', 'Ordinals', 'RWA', 'Discord', 'Project Management'],
  },
  {
    period: 'Feb 2018 – Aug 2022',
    company: 'Caveman Group',
    role: 'Senior Frontend Developer',
    description:
      'Built and maintained client-facing web products across multiple industries before transitioning into Web3 growth.',
    bullets: [
      'Built custom WordPress & Laravel solutions; delivered responsive UIs optimised for performance and SEO',
    ],
    tags: ['WordPress', 'Laravel', 'Frontend', 'UI/UX', 'SEO'],
  },
]
