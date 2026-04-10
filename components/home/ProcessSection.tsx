'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { roastingSteps } from '@/lib/data'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import TextReveal from '@/components/ui/TextReveal'

gsap.registerPlugin(ScrollTrigger)

export default function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useGSAP(() => {
    if (reducedMotion || !containerRef.current) return

    // Steps stagger entrance
    gsap.fromTo(
      '.process-step',
      { opacity: 0, x: -40 },
      {
        opacity: 1,
        x: 0,
        stagger: 0.2,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.process-steps',
          start: 'top 72%',
          once: true,
        },
      },
    )

    // Step number parallax
    gsap.utils.toArray<HTMLElement>('.step-number').forEach((el) => {
      gsap.to(el, {
        yPercent: -25,
        ease: 'none',
        scrollTrigger: {
          trigger: el.closest('.process-step'),
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      })
    })

    // Separator lines clip-path reveal
    gsap.fromTo(
      '.step-line',
      { clipPath: 'inset(0 100% 0 0)' },
      {
        clipPath: 'inset(0 0% 0 0)',
        stagger: 0.2,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.process-steps',
          start: 'top 72%',
          once: true,
        },
      },
    )

    // Left progress bar
    gsap.fromTo(
      '.process-progress',
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 60%',
          end: 'bottom 40%',
          scrub: 1,
        },
      },
    )
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="bg-kavka-black text-kavka-white py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-20">
          <p className="font-cormorant italic text-kavka-orange text-lg mb-4">
            Nasz proces
          </p>
          <TextReveal
            text="Jak palimy kawę"
            className="text-heading font-grotesk text-kavka-white"
            as="h2"
            delay={0.1}
          />
        </div>

        {/* Steps */}
        <div className="flex gap-10">
          {/* Progress bar */}
          <div className="hidden md:flex flex-col items-center">
            <div className="relative w-px bg-kavka-white/10 flex-1 origin-top">
              <div
                className="process-progress absolute inset-0 bg-kavka-orange origin-top"
                style={{ transform: 'scaleY(0)' }}
              />
            </div>
          </div>

          <div className="process-steps flex-1 flex flex-col">
            {roastingSteps.map((step, i) => (
              <div
                key={step.number}
                className="process-step opacity-0 relative pb-16 last:pb-0"
                style={reducedMotion ? { opacity: 1 } : {}}
              >
                {/* Separator line */}
                {i > 0 && (
                  <div
                    className="step-line h-px bg-kavka-white/10 mb-16"
                    style={{ clipPath: 'inset(0 100% 0 0)' }}
                  />
                )}

                <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6 md:gap-16 items-start">
                  {/* Large step number */}
                  <div className="step-number font-cormorant font-bold text-kavka-orange/15 leading-none select-none"
                    style={{ fontSize: 'clamp(3.5rem, 10vw, 10rem)' }}
                  >
                    {step.number}
                  </div>

                  {/* Content */}
                  <div className="md:pt-4">
                    <h3 className="font-grotesk font-bold text-kavka-white text-2xl md:text-3xl mb-4">
                      {step.title}
                    </h3>
                    <p className="font-grotesk text-kavka-white/50 text-base leading-relaxed max-w-xl">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
