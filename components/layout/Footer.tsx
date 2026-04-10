'use client'

import Link from 'next/link'
import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

const footerLinks = [
  {
    heading: 'Nawigacja',
    links: [
      { href: '/', label: 'Start' },
      { href: '/kawy', label: 'Kawy' },
      { href: '/o-nas', label: 'O nas' },
      { href: '/blog', label: 'Blog' },
    ],
  },
  {
    heading: 'Kontakt',
    links: [
      { href: 'mailto:kawa@kavka.pl', label: 'kawa@kavka.pl' },
      { href: 'tel:+48123456789', label: '+48 123 456 789' },
    ],
  },
  {
    heading: 'Social',
    links: [
      { href: '#', label: 'Instagram' },
      { href: '#', label: 'Facebook' },
    ],
  },
]

const kavkaLetters = ['K', 'A', 'V', 'K', 'A']

export default function Footer() {
  const containerRef = useRef<HTMLElement>(null)
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([])

  useGSAP(() => {
    if (!containerRef.current) return

    gsap.fromTo(
      lettersRef.current.filter(Boolean),
      { yPercent: 110, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        stagger: 0.06,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          once: true,
        },
      },
    )
  }, { scope: containerRef })

  return (
    <footer
      ref={containerRef}
      className="bg-kavka-black text-kavka-white pt-20 pb-10"
      aria-label="Stopka strony"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Large brand name */}
        <div
          className="flex overflow-hidden mb-16 select-none"
          aria-label="Kavka"
          aria-hidden="true"
        >
          {kavkaLetters.map((letter, i) => (
            <span
              key={i}
              ref={el => { lettersRef.current[i] = el }}
              className="text-display font-grotesk font-bold text-kavka-white/10 leading-none inline-block"
              style={{ opacity: 0 }}
            >
              {letter}
            </span>
          ))}
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16 border-t border-kavka-white/10 pt-10">
          <div>
            <p className="font-grotesk font-bold text-xl mb-4 text-kavka-white">KAVKA</p>
            <p className="text-kavka-white/60 text-sm leading-relaxed font-grotesk">
              Specialty coffee roastery.<br />
              Palimy z pasją od 2021 roku.
            </p>
          </div>
          {footerLinks.map(({ heading, links }) => (
            <div key={heading}>
              <p className="font-grotesk text-xs font-semibold uppercase tracking-widest text-kavka-white/40 mb-4">
                {heading}
              </p>
              <ul className="space-y-2">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="font-grotesk text-sm text-kavka-white/70 hover:text-kavka-orange transition-colors duration-200"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-t border-kavka-white/10 pt-6">
          <p className="font-grotesk text-xs text-kavka-white/40">
            © {new Date().getFullYear()} Kavka Coffee. Wszelkie prawa zastrzeżone.
          </p>
          <p className="font-grotesk text-xs text-kavka-white/40">
            Kawa specialty z pasją ♦ Warszawa, Polska
          </p>
        </div>
      </div>
    </footer>
  )
}
