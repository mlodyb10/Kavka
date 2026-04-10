'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import MagneticButton from '@/components/ui/MagneticButton'
import { cn } from '@/lib/utils'

const links = [
  { href: '/', label: 'Start' },
  { href: '/kawy', label: 'Kawy' },
  { href: '/o-nas', label: 'O nas' },
  { href: '/blog', label: 'Blog' },
]

export default function Navigation() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <>
      <motion.header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-kavka-white/90 backdrop-blur-md border-b border-kavka-black/10 py-3'
            : 'bg-transparent py-6',
        )}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="font-grotesk font-bold text-2xl tracking-tight text-kavka-black hover:text-kavka-orange transition-colors duration-200"
          >
            KAVKA
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Główna nawigacja">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  'font-grotesk text-sm font-medium tracking-wide transition-colors duration-200 relative group',
                  pathname === href
                    ? 'text-kavka-orange'
                    : 'text-kavka-black hover:text-kavka-orange',
                )}
              >
                {label}
                <span
                  className={cn(
                    'absolute -bottom-1 left-0 h-px bg-kavka-orange transition-all duration-300',
                    pathname === href ? 'w-full' : 'w-0 group-hover:w-full',
                  )}
                />
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:block">
            <MagneticButton href="/kawy" variant="primary" className="text-sm px-5 py-3">
              Zamów kawę
            </MagneticButton>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Zamknij menu' : 'Otwórz menu'}
            aria-expanded={menuOpen}
          >
            <span className={cn('w-6 h-px bg-kavka-black transition-all duration-300', menuOpen && 'rotate-45 translate-y-2')} />
            <span className={cn('w-6 h-px bg-kavka-black transition-all duration-300', menuOpen && 'opacity-0')} />
            <span className={cn('w-6 h-px bg-kavka-black transition-all duration-300', menuOpen && '-rotate-45 -translate-y-2')} />
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-kavka-white flex flex-col items-center justify-center gap-8"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
          >
            {links.map(({ href, label }, i) => (
              <motion.div
                key={href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.07, ease: [0.23, 1, 0.32, 1] }}
              >
                <Link
                  href={href}
                  className="font-grotesk font-bold text-4xl text-kavka-black hover:text-kavka-orange transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <MagneticButton href="/kawy" variant="primary" className="mt-4">
                Zamów kawę
              </MagneticButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
