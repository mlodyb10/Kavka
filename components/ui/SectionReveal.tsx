'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { easings } from '@/lib/utils'

interface SectionRevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
  stagger?: number
  once?: boolean
}

export default function SectionReveal({
  children,
  className = '',
  delay = 0,
  stagger = 0.1,
  once = true,
}: SectionRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once, amount: 0.1 })
  const reducedMotion = useReducedMotion()

  return (
    <div ref={ref} className={className}>
      {Array.isArray(children)
        ? children.map((child, i) => (
            <motion.div
              key={i}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
              animate={
                isInView
                  ? { opacity: 1, y: 0 }
                  : reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 24 }
              }
              transition={{
                duration: 0.6,
                delay: delay + i * stagger,
                ease: easings.outStrong,
              }}
            >
              {child}
            </motion.div>
          ))
        : (
          <motion.div
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={
              isInView
                ? { opacity: 1, y: 0 }
                : reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 24 }
            }
            transition={{
              duration: 0.6,
              delay,
              ease: easings.outStrong,
            }}
          >
            {children}
          </motion.div>
        )}
    </div>
  )
}
