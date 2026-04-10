'use client'

import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { easings } from '@/lib/utils'

interface TextRevealProps {
  text: string
  className?: string
  delay?: number
  stagger?: number
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span'
  once?: boolean
}

export default function TextReveal({
  text,
  className = '',
  delay = 0,
  stagger = 0.08,
  as: Tag = 'h2',
  once = true,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref as React.RefObject<Element>, { once, margin: '-80px' })
  const reducedMotion = useReducedMotion()

  const words = text.split(' ')

  return (
    <Tag
      ref={ref as React.RefObject<HTMLHeadingElement & HTMLParagraphElement & HTMLSpanElement>}
      className={`${className} overflow-hidden`}
      aria-label={text}
    >
      <span className="flex flex-wrap gap-x-[0.25em]" aria-hidden="true">
        {words.map((word, i) => (
          <span key={i} className="overflow-hidden inline-block">
            <motion.span
              className="inline-block"
              initial={reducedMotion ? { opacity: 0 } : { y: '105%', opacity: 0 }}
              animate={
                isInView
                  ? reducedMotion
                    ? { opacity: 1 }
                    : { y: '0%', opacity: 1 }
                  : reducedMotion
                  ? { opacity: 0 }
                  : { y: '105%', opacity: 0 }
              }
              transition={{
                duration: 0.8,
                delay: delay + i * stagger,
                ease: easings.outStrong,
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </span>
    </Tag>
  )
}
