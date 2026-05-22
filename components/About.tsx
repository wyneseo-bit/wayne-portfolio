'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'

const stats = [
  { value: '77K+', label: 'Twitter Followers Grown' },
  { value: '60+', label: 'Asian KOLs Onboarded' },
  { value: '80+', label: 'Base Builders Supported' },
  { value: '6', label: 'Events Organised' },
]

const socials = [
  { label: 'Twitter / X', href: 'https://x.com/wyneseoo' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/wyne95/' },
  { label: 'Telegram', href: 'https://t.me/Wayne795' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Avatar placeholder */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="flex justify-center"
        >
          <div className="relative w-72 h-72">
            {/* Glow behind photo */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#00d4ff]/20 to-[#7c3aed]/20 blur-2xl scale-110" />
            {/* Photo */}
            <div className="relative w-full h-full rounded-3xl overflow-hidden border border-white/10">
              <Image
                src="/wayne.jpg"
                alt="Wayne Choo"
                fill
                className="object-cover object-top"
                priority
              />
              {/* Subtle gradient overlay at bottom */}
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0a0a0a]/40 to-transparent" />
            </div>
          </div>
        </motion.div>

        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
        >
          <p className="text-xs tracking-[0.3em] text-[#00d4ff]/70 uppercase mb-4 font-medium">About Me</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
            Dev-turned-growth. Code, culture & data.
          </h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            I blend code, culture & data to scale Web3 products across SEA. Started as a frontend developer,
            moved into Web3 community building, and now specialise in KOL strategy, ecosystem growth, and
            AI-powered growth ops — based between Malaysia and Singapore.
          </p>
          <p className="text-gray-400 leading-relaxed mb-8">
            Most recently at Coinbase / Base as SEA Growth Analyst — bridging 60+ Asian KOLs, supporting 80+
            builders, and building AI workflow tools with Claude & GPT to automate regional reporting. Always
            looking for the next ecosystem to grow.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            {stats.map(({ value, label }) => (
              <div key={label} className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4">
                <div className="text-2xl font-bold text-[#00d4ff]">{value}</div>
                <div className="text-xs text-gray-500 mt-1">{label}</div>
              </div>
            ))}
          </div>

          {/* Social links */}
          <div className="flex flex-wrap gap-2">
            {socials.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm px-4 py-2 rounded-full border border-white/10 text-gray-400 hover:border-[#00d4ff]/40 hover:text-[#00d4ff] transition-all duration-200"
              >
                {label}
              </a>
            ))}
            <a
              href="mailto:wyne95@gmail.com"
              className="text-sm px-4 py-2 rounded-full border border-white/10 text-gray-400 hover:border-[#00d4ff]/40 hover:text-[#00d4ff] transition-all duration-200"
            >
              Email
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
