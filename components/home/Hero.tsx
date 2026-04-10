'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import MagneticButton from '@/components/ui/MagneticButton'
import TextReveal from '@/components/ui/TextReveal'
import { useReducedMotion } from '@/hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useGSAP(() => {
    if (reducedMotion || !bgRef.current || !containerRef.current) return

    gsap.to(bgRef.current, {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      },
    })
  }, { scope: containerRef })

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-end overflow-hidden bg-kavka-brown"
    >
      {/* Background texture layer */}
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 60% 40%, #2C1508 0%, #0B0B0B 100%)',
        }}
      />

      {/* Accent circle */}
      <motion.div
        className="absolute top-20 right-[10%] w-64 h-64 md:w-96 md:h-96 rounded-full bg-kavka-orange/20 blur-3xl"
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 md:pb-28 pt-32 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-end">
          {/* Left — headline */}
          <div>
            <motion.p
              className="font-cormorant text-kavka-orange italic text-lg md:text-xl mb-6 tracking-wide"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
            >
              Specialty Coffee Roastery
            </motion.p>

            <div className="text-kavka-white">
              <TextReveal
                text="Kawa która"
                className="text-display font-grotesk font-bold"
                delay={0.5}
                stagger={0.1}
                as="h1"
              />
              <TextReveal
                text="opowiada"
                className="text-display font-grotesk font-bold text-kavka-orange"
                delay={0.7}
                stagger={0.1}
                as="h1"
              />
              <TextReveal
                text="historię."
                className="text-display font-grotesk font-bold"
                delay={0.9}
                stagger={0.1}
                as="h1"
              />
            </div>

            <motion.p
              className="mt-8 text-kavka-white/60 font-grotesk text-base md:text-lg leading-relaxed max-w-md"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.3, ease: [0.23, 1, 0.32, 1] }}
            >
              Wybieramy ziarna z najlepszych farm świata. Palimy małymi partiami.
              Każda filiżanka to podróż do miejsca, skąd pochodzi.
            </motion.p>

            <motion.div
              className="mt-10 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.5, ease: [0.23, 1, 0.32, 1] }}
            >
              <MagneticButton href="/kawy" variant="secondary">
                Odkryj kawy
                <span aria-hidden="true">→</span>
              </MagneticButton>
              <MagneticButton href="/o-nas" variant="outline" className="border-kavka-white/40 text-kavka-white hover:bg-kavka-white hover:text-kavka-black">
                Nasza historia
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right — stats */}
          <div className="hidden md:flex flex-col gap-8 text-kavka-white">
            {[
              { value: '8+', label: 'krajów pochodzenia' },
              { value: '87+', label: 'śr. wynik SCA' },
              { value: '3+', label: 'lata doświadczenia' },
            ].map(({ value, label }, i) => (
              <motion.div
                key={label}
                className="flex items-baseline gap-4 border-b border-kavka-white/10 pb-6 last:border-0"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 1.2 + i * 0.15, ease: [0.23, 1, 0.32, 1] }}
              >
                <span className="font-grotesk font-bold text-5xl text-kavka-orange">{value}</span>
                <span className="font-grotesk text-sm text-kavka-white/50 uppercase tracking-widest">{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
      >
        <span className="font-grotesk text-xs text-kavka-white/40 uppercase tracking-widest">Scroll</span>
        <motion.div
          className="w-px h-12 bg-kavka-orange origin-top"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}
