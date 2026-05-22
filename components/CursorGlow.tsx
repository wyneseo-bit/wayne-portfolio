'use client'
import { useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

const TEAL_SIZE = 650
const PURPLE_SIZE = 950

export default function CursorGlow() {
  const cursorX = useMotionValue(-1000)
  const cursorY = useMotionValue(-1000)

  // Teal orb — snappy, tracks close to cursor
  const tealX = useSpring(cursorX, { stiffness: 100, damping: 24, mass: 0.4 })
  const tealY = useSpring(cursorY, { stiffness: 100, damping: 24, mass: 0.4 })
  const tealLeft = useTransform(tealX, v => v - TEAL_SIZE / 2)
  const tealTop  = useTransform(tealY, v => v - TEAL_SIZE / 2)

  // Purple orb — heavy drag, lingers far behind
  const purpleX = useSpring(cursorX, { stiffness: 22, damping: 16, mass: 2 })
  const purpleY = useSpring(cursorY, { stiffness: 22, damping: 16, mass: 2 })
  const purpleLeft = useTransform(purpleX, v => v - PURPLE_SIZE / 2)
  const purpleTop  = useTransform(purpleY, v => v - PURPLE_SIZE / 2)

  useEffect(() => {
    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [cursorX, cursorY])

  return (
    // Only renders on devices with a mouse (not touch)
    <div className="fixed inset-0 z-[1] pointer-events-none overflow-hidden hidden md:block">
      {/* Teal — fast, precise */}
      <motion.div
        style={{
          x: tealLeft,
          y: tealTop,
          width: TEAL_SIZE,
          height: TEAL_SIZE,
          background:
            'radial-gradient(circle, rgba(0,212,255,0.10) 0%, rgba(0,212,255,0.03) 45%, transparent 70%)',
        }}
        className="absolute rounded-full will-change-transform"
      />

      {/* Purple — slow, trailing ghost */}
      <motion.div
        style={{
          x: purpleLeft,
          y: purpleTop,
          width: PURPLE_SIZE,
          height: PURPLE_SIZE,
          background:
            'radial-gradient(circle, rgba(124,58,237,0.07) 0%, rgba(124,58,237,0.02) 45%, transparent 70%)',
        }}
        className="absolute rounded-full will-change-transform"
      />
    </div>
  )
}
