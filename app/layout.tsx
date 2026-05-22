import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import CursorGlow from '@/components/CursorGlow'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Wayne Choo — Growth · Web3 · AI',
  description: 'Grow Web3 Ecosystems. Ex-Coinbase, Base SEA. KOL & Builder Relations. AI Tooling.',
  openGraph: {
    title: 'Wayne Choo',
    description: 'Growth Marketing · Web3 · AI',
    url: 'https://waynechoo.com',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-[#0a0a0a] text-gray-100 antialiased`}>
        <CursorGlow />
        {children}
      </body>
    </html>
  )
}
