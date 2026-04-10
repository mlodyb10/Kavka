'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import CoffeeCard from '@/components/coffee/CoffeeCard'
import type { Coffee } from '@/lib/types'

const filters = ['Wszystkie', 'Naturalna', 'Myta', 'Honey', 'Anaerobowa'] as const
type Filter = typeof filters[number]

interface FilterBarProps {
  coffees: Coffee[]
}

export default function FilterBar({ coffees }: FilterBarProps) {
  const [active, setActive] = useState<Filter>('Wszystkie')

  const filtered = active === 'Wszystkie'
    ? coffees
    : coffees.filter(c => c.process === active || (active === 'Myta' && c.process === 'Myta'))

  return (
    <div>
      {/* Filter pills */}
      <div className="flex flex-wrap gap-3 mb-12">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={cn(
              'font-grotesk text-sm font-medium uppercase tracking-widest px-5 py-2.5 transition-all duration-200 border',
              active === f
                ? 'bg-kavka-orange text-kavka-white border-kavka-orange'
                : 'bg-transparent text-kavka-white/60 border-kavka-white/20 hover:border-kavka-white/60 hover:text-kavka-white',
            )}
          >
            {f}
          </button>
        ))}
        <span className="font-grotesk text-xs text-kavka-white/30 self-center ml-2 uppercase tracking-widest">
          {filtered.length} {filtered.length === 1 ? 'kawa' : filtered.length < 5 ? 'kawy' : 'kaw'}
        </span>
      </div>

      {/* Coffee grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        layout
      >
        {filtered.map((coffee, i) => (
          <motion.div
            key={coffee.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.4, delay: i * 0.05, ease: [0.23, 1, 0.32, 1] }}
          >
            <CoffeeCard coffee={coffee} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
