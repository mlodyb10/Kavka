'use client'

import { useRef, useEffect } from 'react'
import { useInView, useMotionValue, useSpring, animate } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface NumberCounterProps {
  value: number
  suffix?: string
  className?: string
  duration?: number
}

export default function NumberCounter({
  value,
  suffix = '',
  className = '',
  duration = 2,
}: NumberCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const reducedMotion = useReducedMotion()
  const motionValue = useMotionValue(0)

  useEffect(() => {
    if (!isInView) return

    if (reducedMotion) {
      if (ref.current) ref.current.textContent = `${value}${suffix}`
      return
    }

    const controls = animate(motionValue, value, {
      duration,
      ease: 'easeOut',
      onUpdate: (latest) => {
        if (ref.current) {
          ref.current.textContent = `${Math.round(latest)}${suffix}`
        }
      },
    })

    return () => controls.stop()
  }, [isInView, value, suffix, duration, motionValue, reducedMotion])

  return (
    <span ref={ref} className={className}>
      0{suffix}
    </span>
  )
}
