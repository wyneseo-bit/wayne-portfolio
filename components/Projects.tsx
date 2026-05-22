'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { projects } from '@/data/projects'

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="text-xs tracking-[0.3em] text-[#00d4ff]/70 uppercase mb-4 font-medium">Building</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Projects</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 hover:border-white/[0.15] hover:bg-white/[0.04] transition-all duration-300 group flex flex-col"
            >
              <div
                className="w-9 h-9 rounded-lg mb-5 flex items-center justify-center"
                style={{ background: `${p.accent}18`, border: `1px solid ${p.accent}25` }}
              >
                <div className="w-2.5 h-2.5 rounded-sm" style={{ background: p.accent }} />
              </div>

              <h3 className="text-white font-semibold text-base mb-2">{p.name}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-5 flex-1">{p.description}</p>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {p.tags.map(tag => (
                  <span
                    key={tag}
                    className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.05] text-gray-500 border border-white/[0.07]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-gray-600 hover:text-white transition-colors duration-200"
                  >
                    GitHub →
                  </a>
                )}
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs hover:opacity-70 transition-opacity duration-200 font-medium"
                    style={{ color: p.accent }}
                  >
                    Live →
                  </a>
                )}
                {!p.github && !p.live && (
                  <span className="text-xs text-gray-700">In progress</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
