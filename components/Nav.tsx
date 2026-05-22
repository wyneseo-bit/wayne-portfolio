'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const links = ['About', 'Experience', 'Campaigns', 'Projects', 'Contact']

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/5' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="text-sm font-semibold tracking-widest text-white/60 uppercase">
          Wayne Choo
        </span>
        <div className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm text-gray-400 hover:text-[#00d4ff] transition-colors duration-200"
            >
              {link}
            </a>
          ))}
          <a
            href="mailto:wyne95@gmail.com"
            className="text-sm px-4 py-1.5 rounded-full border border-[#00d4ff]/40 text-[#00d4ff] hover:bg-[#00d4ff]/10 transition-all duration-200"
          >
            Hire Me
          </a>
        </div>
      </div>
    </motion.nav>
  )
}
