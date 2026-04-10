'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { stats } from '@/lib/data'
import { fadeUp } from '@/lib/utils'
import NumberCounter from '@/components/ui/NumberCounter'
import TextReveal from '@/components/ui/TextReveal'

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="bg-kavka-cream py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
          <TextReveal
            text="Liczby mówią same za siebie"
            className="text-heading font-grotesk text-kavka-black"
            as="h2"
          />
        </div>

        <div ref={ref} className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              custom={i}
              className="flex flex-col items-center text-center px-6 py-10 border-r border-kavka-black/10 last:border-r-0 [&:nth-child(2)]:border-r-kavka-black/10 max-md:[&:nth-child(2)]:border-r-0 max-md:[&:nth-child(3)]:border-t max-md:[&:nth-child(4)]:border-t"
            >
              {/* Decorative line */}
              <motion.div
                className="w-6 h-px bg-kavka-orange mb-6"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              />

              <div className="font-grotesk font-bold text-kavka-black" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', lineHeight: 1 }}>
                <NumberCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  duration={2.2}
                  className="text-kavka-orange"
                />
              </div>

              <p className="font-grotesk text-xs text-kavka-black/50 uppercase tracking-widest mt-3 max-w-[120px]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
