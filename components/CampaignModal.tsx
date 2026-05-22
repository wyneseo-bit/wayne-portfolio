'use client'
import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Campaign } from '@/data/campaigns'

interface Props {
  campaign: Campaign | null
  onClose: () => void
}

export default function CampaignModal({ campaign, onClose }: Props) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  return (
    <AnimatePresence>
      {campaign && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
          />
          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 24 }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="pointer-events-auto w-full max-w-2xl rounded-2xl border border-white/10 bg-[#111111] overflow-hidden"
            >
              {/* Header */}
              <div
                className="p-8 relative overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${campaign.accent}12, transparent)` }}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-[2px]"
                  style={{ background: `linear-gradient(90deg, ${campaign.accent}, transparent)` }}
                />
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p
                      className="text-xs tracking-[0.25em] uppercase font-medium mb-2"
                      style={{ color: campaign.accent }}
                    >
                      {campaign.brand} · {campaign.year}
                    </p>
                    <h3 className="text-2xl font-bold text-white mb-2">{campaign.title}</h3>
                    <p className="text-gray-400 text-sm">
                      Key result:{' '}
                      <span className="text-white font-medium">{campaign.keyResult}</span>
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="text-gray-600 hover:text-white transition-colors text-2xl leading-none flex-shrink-0 mt-1"
                    aria-label="Close"
                  >
                    ×
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="p-8">
                <p className="text-gray-400 leading-relaxed mb-8">{campaign.description}</p>

                {/* Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                  {campaign.metrics.map(({ label, value }) => (
                    <div
                      key={label}
                      className="rounded-xl bg-white/[0.04] border border-white/[0.07] p-4 text-center"
                    >
                      <div className="text-xl font-bold text-white">{value}</div>
                      <div className="text-xs text-gray-500 mt-1 leading-tight">{label}</div>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {campaign.tags.map(tag => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full border border-white/10 text-gray-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
