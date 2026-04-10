'use client'

import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { featuredCoffees } from '@/lib/data'
import { fadeUp } from '@/lib/utils'
import TextReveal from '@/components/ui/TextReveal'
import MagneticButton from '@/components/ui/MagneticButton'
import CoffeeCard from '@/components/coffee/CoffeeCard'

export default function FeaturedCoffees() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="bg-kavka-white py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div>
            <motion.p
              className="font-cormorant italic text-kavka-orange text-lg mb-4"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            >
              Nasze kawy
            </motion.p>
            <TextReveal
              text="Wybrane ziarna"
              className="text-heading font-grotesk text-kavka-black"
              as="h2"
              delay={0.1}
            />
          </div>

          <motion.p
            className="font-grotesk text-kavka-black/50 text-base max-w-xs leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Tylko kawy z wynikiem SCA powyżej 84 punktów — każda z własną historią i charakterem.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredCoffees.map((coffee, i) => (
            <motion.div
              key={coffee.id}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              custom={i}
            >
              <CoffeeCard coffee={coffee} featured />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="mt-16 flex justify-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
        >
          <MagneticButton href="/kawy" variant="outline">
            Zobacz wszystkie kawy
            <span aria-hidden="true">→</span>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  )
}
