'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { experience } from '@/data/experience'

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" className="py-32 px-6" ref={ref}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="text-xs tracking-[0.3em] text-[#00d4ff]/70 uppercase mb-4 font-medium">Work History</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Experience</h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-[31px] top-2 bottom-2 w-px bg-gradient-to-b from-[#00d4ff]/40 via-[#7c3aed]/20 to-transparent" />

          <div className="space-y-8">
            {experience.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                className="relative pl-16"
              >
                {/* Timeline dot */}
                <div
                  className={`absolute left-[24px] top-5 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                    item.current
                      ? 'bg-[#00d4ff] border-[#00d4ff] shadow-[0_0_14px_rgba(0,212,255,0.7)]'
                      : 'bg-[#0a0a0a] border-white/20'
                  }`}
                />

                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 hover:border-white/[0.14] hover:bg-white/[0.04] transition-all duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-white font-semibold text-base">{item.company}</h3>
                        {item.current && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#00d4ff]/10 text-[#00d4ff] border border-[#00d4ff]/20 font-medium">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-[#00d4ff]/80 text-sm font-medium">{item.role}</p>
                    </div>
                    <span className="text-xs text-gray-600 whitespace-nowrap mt-0.5">{item.period}</span>
                  </div>

                  <p className="text-gray-500 text-sm leading-relaxed mt-3 mb-4">{item.description}</p>

                  {/* Bullet points */}
                  <ul className="space-y-1.5 mb-4">
                    {item.bullets.map((b, j) => (
                      <li key={j} className="flex gap-2 text-sm text-gray-400 leading-relaxed">
                        <span className="text-[#00d4ff]/50 mt-1.5 flex-shrink-0">▸</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map(tag => (
                      <span
                        key={tag}
                        className="text-[11px] px-2.5 py-1 rounded-full bg-white/[0.05] text-gray-500 border border-white/[0.07]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
