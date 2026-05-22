'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const socials = [
  { label: 'Twitter / X', href: 'https://x.com/wyneseoo' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/wyne95/' },
  { label: 'Telegram', href: 'https://t.me/Wayne795' },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" className="py-40 px-6 relative overflow-hidden" ref={ref}>
      {/* Purple glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#7c3aed]/8 rounded-full blur-[120px] pointer-events-none" />
      {/* Teal accent */}
      <div className="absolute bottom-0 right-1/3 w-[300px] h-[300px] bg-[#00d4ff]/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="relative z-10 max-w-3xl mx-auto text-center"
      >
        <p className="text-xs tracking-[0.3em] text-[#00d4ff]/70 uppercase mb-4 font-medium">Get In Touch</p>
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
          Let&apos;s work{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#7c3aed]">
            together.
          </span>
        </h2>
        <p className="text-gray-500 text-base mb-12 max-w-md mx-auto">
          Open to ecosystem roles, advisory, campaigns, KOL strategy, and interesting conversations.
        </p>

        <motion.a
          href="mailto:wyne95@gmail.com"
          whileHover={{ scale: 1.02 }}
          className="inline-block text-xl md:text-2xl font-semibold text-white hover:text-[#00d4ff] transition-colors duration-300 border-b border-white/20 hover:border-[#00d4ff]/50 pb-1 mb-14"
        >
          wyne95@gmail.com
        </motion.a>

        <div className="flex justify-center gap-8 mb-20">
          {socials.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-600 hover:text-white transition-colors duration-200"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="border-t border-white/[0.06] pt-8">
          <p className="text-gray-700 text-xs">© 2026 Wayne Choo. All rights reserved.</p>
        </div>
      </motion.div>
    </section>
  )
}
