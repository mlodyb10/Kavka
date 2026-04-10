import type { Metadata } from 'next'
import { coffees } from '@/lib/data'
import FilterBar from '@/components/coffee/FilterBar'
import TextReveal from '@/components/ui/TextReveal'

export const metadata: Metadata = {
  title: 'Nasze kawy — Kavka Coffee',
  description: 'Odkryj naszą selekcję kaw specialty z 8 krajów świata. Etiopie, Kenia, Kolumbia i więcej — każda z własnym charakterem.',
}

export default function KawyPage() {
  return (
    <>
      {/* Page header */}
      <div className="bg-kavka-black pt-40 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <p className="font-cormorant italic text-kavka-orange text-lg mb-4">
            Selekcja
          </p>
          <TextReveal
            text="Nasze kawy"
            className="text-display font-grotesk text-kavka-white"
            as="h1"
            delay={0.1}
          />
          <p className="font-grotesk text-kavka-white/40 text-base mt-6 max-w-lg leading-relaxed">
            {coffees.length} wyjątkowych ziaren z {new Set(coffees.map(c => c.origin)).size} krajów — wszystkie ze zbiorem SCA powyżej 84 punktów.
          </p>
        </div>
      </div>

      {/* Catalog */}
      <div className="bg-kavka-black min-h-screen pb-32">
        <div className="max-w-7xl mx-auto px-6 pt-16">
          <FilterBar coffees={coffees} />
        </div>
      </div>
    </>
  )
}
