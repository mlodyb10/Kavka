'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { cn, formatPrice } from '@/lib/utils'
import type { Coffee } from '@/lib/types'

interface CoffeeCardProps {
  coffee: Coffee
  featured?: boolean
}

const originGradients: Record<string, string> = {
  'Etiopia':   'radial-gradient(ellipse at 30% 20%, #3B1F0A 0%, #1C0F08 60%, #0B0B0B 100%)',
  'Kenia':     'radial-gradient(ellipse at 30% 20%, #1A2E0A 0%, #0F1C08 60%, #0B0B0B 100%)',
  'Kolumbia':  'radial-gradient(ellipse at 30% 20%, #2C1A0A 0%, #1A0F08 60%, #0B0B0B 100%)',
  'Gwatemala': 'radial-gradient(ellipse at 30% 20%, #1A1A2E 0%, #0F0F1C 60%, #0B0B0B 100%)',
  'Brazylia':  'radial-gradient(ellipse at 30% 20%, #2E2A0A 0%, #1C180A 60%, #0B0B0B 100%)',
}

function RatingDots({ value, max = 5 }: { value: number; max?: number }) {
  return (
    <span className="flex gap-1">
      {Array.from({ length: max }).map((_, i) => (
        <span
          key={i}
          className={cn(
            'w-1.5 h-1.5 rounded-full',
            i < value ? 'bg-kavka-orange' : 'bg-kavka-black/20',
          )}
        />
      ))}
    </span>
  )
}

export default function CoffeeCard({ coffee, featured = false }: CoffeeCardProps) {
  const gradient = originGradients[coffee.origin] ?? 'radial-gradient(ellipse at 30% 20%, #2C1508 0%, #0B0B0B 100%)'

  return (
    <motion.article
      className="group relative flex flex-col bg-kavka-white"
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
    >
      <Link href={`/kawy/${coffee.slug}`} className="block" tabIndex={-1} aria-hidden="true">
        {/* Image / Gradient placeholder */}
        <div className={cn('relative overflow-hidden', featured ? 'aspect-[3/4]' : 'aspect-[4/3]')}>
          <div
            className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
            style={{ background: gradient }}
          />

          {/* Decorative grain on card */}
          <div className="absolute inset-0 opacity-20 mix-blend-overlay"
            style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }}
          />

          {/* Origin badge */}
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="bg-kavka-orange text-kavka-white font-grotesk text-xs font-semibold uppercase tracking-widest px-3 py-1">
              {coffee.origin}
            </span>
            <span className="bg-kavka-white/10 backdrop-blur-sm text-kavka-white font-grotesk text-xs uppercase tracking-widest px-2 py-1">
              {coffee.roast}
            </span>
          </div>

          {/* Out of stock overlay */}
          {!coffee.inStock && (
            <div className="absolute inset-0 bg-kavka-black/60 flex items-center justify-center">
              <span className="font-grotesk text-kavka-white/80 text-sm uppercase tracking-widest border border-kavka-white/40 px-4 py-2">
                Niedostępna
              </span>
            </div>
          )}

          {/* Hover overlay */}
          {coffee.inStock && (
            <div className="absolute inset-0 bg-kavka-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center">
              <span className="font-grotesk text-kavka-white text-sm uppercase tracking-widest border border-kavka-white/60 px-6 py-3">
                Zobacz →
              </span>
            </div>
          )}

          {/* Large origin text watermark */}
          <div className="absolute bottom-4 right-4 font-cormorant font-bold text-kavka-white/10 text-6xl leading-none select-none pointer-events-none">
            {coffee.region}
          </div>
        </div>
      </Link>

      {/* Card body */}
      <div className="p-5 flex flex-col gap-3 border border-t-0 border-kavka-black/10">
        <div>
          <p className="font-cormorant italic text-kavka-brown text-sm">{coffee.region} · {coffee.process}</p>
          <Link href={`/kawy/${coffee.slug}`}>
            <h3 className="font-grotesk font-bold text-kavka-black text-lg leading-tight mt-0.5 hover:text-kavka-orange transition-colors duration-200">
              {coffee.name}
            </h3>
          </Link>
        </div>

        {/* Flavor notes */}
        <div className="flex flex-wrap gap-1.5">
          {coffee.flavorNotes.slice(0, 3).map((note) => (
            <span
              key={note}
              className="font-grotesk text-xs text-kavka-black/60 border border-kavka-black/15 px-2 py-0.5"
            >
              {note}
            </span>
          ))}
        </div>

        {/* Ratings */}
        <div className="grid grid-cols-3 gap-2 text-xs font-grotesk text-kavka-black/50">
          <div className="flex flex-col gap-1">
            <span className="uppercase tracking-widest text-[10px]">Kwasowość</span>
            <RatingDots value={coffee.acidity} />
          </div>
          <div className="flex flex-col gap-1">
            <span className="uppercase tracking-widest text-[10px]">Body</span>
            <RatingDots value={coffee.body} />
          </div>
          <div className="flex flex-col gap-1">
            <span className="uppercase tracking-widest text-[10px]">Słodycz</span>
            <RatingDots value={coffee.sweetness} />
          </div>
        </div>

        {/* Price + altitude */}
        <div className="flex items-center justify-between pt-2 border-t border-kavka-black/10 mt-auto">
          <span className="font-grotesk font-bold text-kavka-black text-xl">
            {formatPrice(coffee.price)}
          </span>
          <span className="font-grotesk text-xs text-kavka-black/40 uppercase tracking-widest">
            {coffee.altitude}
          </span>
        </div>
      </div>
    </motion.article>
  )
}
