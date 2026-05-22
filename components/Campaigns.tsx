'use client'
import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { campaigns, type Campaign } from '@/data/campaigns'
import CampaignModal from '@/components/CampaignModal'

export default function Campaigns() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [selected, setSelected] = useState<Campaign | null>(null)

  return (
    <section id="campaigns" className="py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="text-xs tracking-[0.3em] text-[#00d4ff]/70 uppercase mb-4 font-medium">Work Showcase</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Campaigns</h2>
          <p className="text-gray-500 text-sm mt-3">Click any card to see the full case study</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {campaigns.map((c, i) => (
            <motion.button
              key={c.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => setSelected(c)}
              className="text-left rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 hover:border-white/[0.15] hover:bg-white/[0.05] transition-all duration-300 group cursor-pointer"
            >
              {/* Accent dot */}
              <div
                className="w-10 h-10 rounded-full mb-5 flex items-center justify-center"
                style={{ background: `${c.accent}20`, border: `1px solid ${c.accent}30` }}
              >
                <div className="w-3 h-3 rounded-full" style={{ background: c.accent }} />
              </div>

              <p className="text-xs text-gray-600 mb-2 tracking-wide">
                {c.brand} · {c.year}
              </p>
              <h3 className="text-white font-semibold text-base mb-2 leading-snug">{c.title}</h3>
              <p className="text-sm font-medium mb-4" style={{ color: c.accent }}>
                {c.keyResult}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {c.tags.slice(0, 3).map(tag => (
                  <span
                    key={tag}
                    className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.05] text-gray-500 border border-white/[0.07]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <span
                className="text-sm font-medium group-hover:translate-x-1 inline-flex items-center gap-1 transition-transform duration-200"
                style={{ color: c.accent }}
              >
                View Case Study →
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <CampaignModal campaign={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
