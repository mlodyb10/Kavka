'use client'

import { motion } from 'framer-motion'
import TextReveal from '@/components/ui/TextReveal'
import MagneticButton from '@/components/ui/MagneticButton'
import SectionReveal from '@/components/ui/SectionReveal'

export default function CtaSection() {
  return (
    <section className="relative bg-kavka-brown py-40 overflow-hidden">
      {/* Animated orbs — mirrors Hero */}
      <motion.div
        className="absolute top-[-10%] left-[5%] w-96 h-96 rounded-full bg-kavka-orange/15 blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[-10%] right-[8%] w-80 h-80 rounded-full bg-kavka-orange/10 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.p
          className="font-cormorant italic text-kavka-orange text-xl md:text-2xl mb-8"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          Specialty coffee roastery · Warszawa
        </motion.p>

        <div className="text-kavka-white">
          <TextReveal
            text="Zacznij swoją"
            className="text-display font-grotesk font-bold"
            as="h2"
            delay={0.2}
            stagger={0.1}
          />
          <TextReveal
            text="kawową podróż."
            className="text-display font-grotesk font-bold text-kavka-orange"
            as="h2"
            delay={0.5}
            stagger={0.1}
          />
        </div>

        <SectionReveal delay={0.8} className="mt-6">
          <p className="font-grotesk text-kavka-white/50 text-lg leading-relaxed max-w-xl mx-auto">
            Dołącz do społeczności ludzi, którzy traktują kawę poważnie. Odkryj smaki, które zmienią Twoje pojęcie o tym napoju.
          </p>
        </SectionReveal>

        <motion.div
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 1, ease: [0.23, 1, 0.32, 1] }}
        >
          <MagneticButton href="/kawy" variant="secondary">
            Odkryj kawy
            <span aria-hidden="true">→</span>
          </MagneticButton>
          <MagneticButton
            href="mailto:kawa@kavka.pl"
            variant="outline"
            className="border-kavka-white/40 text-kavka-white hover:bg-kavka-white hover:text-kavka-black"
          >
            Napisz do nas
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  )
}
