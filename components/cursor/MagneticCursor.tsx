'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useSpring } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export default function MagneticCursor() {
  const reducedMotion = useReducedMotion()
  const [isVisible, setIsVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)

  const rawX = useRef(0)
  const rawY = useRef(0)

  const dotX = useSpring(0, { stiffness: 1000, damping: 50, mass: 0.1 })
  const dotY = useSpring(0, { stiffness: 1000, damping: 50, mass: 0.1 })
  const ringX = useSpring(0, { stiffness: 200, damping: 30, mass: 0.5 })
  const ringY = useSpring(0, { stiffness: 200, damping: 30, mass: 0.5 })

  useEffect(() => {
    if (reducedMotion) return

    const isTouchDevice = !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (isTouchDevice) return

    const handleMouseMove = (e: MouseEvent) => {
      rawX.current = e.clientX
      rawY.current = e.clientY

      dotX.set(e.clientX)
      dotY.set(e.clientY)
      ringX.set(e.clientX)
      ringY.set(e.clientY)

      if (!isVisible) setIsVisible(true)
    }

    const handleMouseEnter = () => setIsVisible(true)
    const handleMouseLeave = () => setIsVisible(false)

    const handleHoverStart = () => setIsHovering(true)
    const handleHoverEnd = () => setIsHovering(false)

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseenter', handleMouseEnter)
    document.addEventListener('mouseleave', handleMouseLeave)

    const addHoverListeners = () => {
      document.querySelectorAll('a, button, [data-magnetic]').forEach(el => {
        el.addEventListener('mouseenter', handleHoverStart)
        el.addEventListener('mouseleave', handleHoverEnd)
      })
    }

    addHoverListeners()
    const observer = new MutationObserver(addHoverListeners)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseenter', handleMouseEnter)
      document.removeEventListener('mouseleave', handleMouseLeave)
      observer.disconnect()
    }
  }, [reducedMotion, dotX, dotY, ringX, ringY, isVisible])

  if (reducedMotion) return null

  return (
    <>
      {/* Dot — fast follower */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-kavka-orange pointer-events-none z-[9998]"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ opacity: { duration: 0.2 } }}
      />

      {/* Ring — slow follower */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-kavka-black/40 pointer-events-none z-[9997]"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isVisible ? 1 : 0,
          width: isHovering ? 48 : 28,
          height: isHovering ? 48 : 28,
        }}
        transition={{
          opacity: { duration: 0.2 },
          width: { duration: 0.3, ease: [0.23, 1, 0.32, 1] },
          height: { duration: 0.3, ease: [0.23, 1, 0.32, 1] },
        }}
      />
    </>
  )
}
