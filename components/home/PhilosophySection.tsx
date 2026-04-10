'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import TextReveal from '@/components/ui/TextReveal'
import SectionReveal from '@/components/ui/SectionReveal'
import MagneticButton from '@/components/ui/MagneticButton'

gsap.registerPlugin(ScrollTrigger)

export default function PhilosophySection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const diamondRef = useRef<HTMLDivElement>(null)
  const ruleRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(ruleRef, { once: true, margin: '-100px' })
  const reducedMotion = useReducedMotion()

  useGSAP(() => {
    if (reducedMotion || !diamondRef.current || !containerRef.current) return

    gsap.to(diamondRef.current, {
      yPercent: 15,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2,
      },
    })
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="relative bg-kavka-white py-32 md:py-48 overflow-hidden">
      {/* Decorative background diamond */}
      <div
        ref={diamondRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none"
        aria-hidden="true"
      >
        <span
          className="font-cormorant font-bold text-kavka-cream leading-none"
          style={{ fontSize: 'clamp(20rem, 40vw, 55rem)' }}
        >
          ◆
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Eyebrow */}
        <motion.p
          className="font-cormorant italic text-kavka-orange text-xl mb-10"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          Nasza filozofia
        </motion.p>

        {/* Quote */}
        <div className="mb-6" style={{ fontSize: 'clamp(3.5rem, 8vw, 8rem)', lineHeight: 0.95, letterSpacing: '-0.02em' }}>
          <TextReveal
            text="Każda filiżanka"
            className="font-cormorant font-bold text-kavka-black"
            as="h2"
            delay={0.1}
            stagger={0.12}
          />
        </div>
        <div className="mb-16" style={{ fontSize: 'clamp(3.5rem, 8vw, 8rem)', lineHeight: 0.95, letterSpacing: '-0.02em' }}>
          <TextReveal
            text="to podróż."
            className="font-cormorant font-bold text-kavka-orange"
            as="h2"
            delay={0.4}
            stagger={0.12}
          />
        </div>

        {/* Orange rule */}
        <div ref={ruleRef} className="mb-16 overflow-hidden">
          <motion.div
            className="h-px bg-kavka-orange origin-left"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
          />
        </div>

        {/* Prose */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 mb-16">
          <SectionReveal delay={0.1}>
            <p className="font-grotesk text-kavka-black/70 text-lg leading-relaxed">
              Pracujemy wyłącznie z kawami, które mają swoją historię — konkretną farmę, konkretnego farmera, konkretny moment zbioru. Każde ziarno jest śledzone od krzewu po filiżankę, bo wierzymy, że transparentność jest fundamentem jakości.
            </p>
          </SectionReveal>
          <SectionReveal delay={0.25}>
            <p className="font-grotesk text-kavka-black/70 text-lg leading-relaxed">
              Palimy małymi partiami, celowo. Nie dlatego, że nie możemy więcej — ale dlatego, że każda partia zasługuje na pełną uwagę. To jedyna droga, by wydobyć z kawy to, co najlepsze, i dostarczyć Ci smak w szczytowym momencie świeżości.
            </p>
          </SectionReveal>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
        >
          <MagneticButton href="/o-nas" variant="outline">
            Nasza historia →
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  )
}
