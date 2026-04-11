'use client'

import { motion } from 'framer-motion'
import { easings } from '@/lib/utils'

interface TastingProfileProps {
  acidity: 1 | 2 | 3 | 4 | 5
  body: 1 | 2 | 3 | 4 | 5
  sweetness: 1 | 2 | 3 | 4 | 5
}

const attributes = [
  { key: 'acidity', label: 'Kwasowość' },
  { key: 'body', label: 'Body' },
  { key: 'sweetness', label: 'Słodycz' },
] as const

export default function TastingProfile({ acidity, body, sweetness }: TastingProfileProps) {
  const values = { acidity, body, sweetness }

  return (
    <div className="flex flex-col gap-5">
      {attributes.map(({ key, label }, i) => {
        const value = values[key]
        const pct = (value / 5) * 100

        return (
          <div key={key}>
            <div className="flex items-center justify-between mb-2">
              <span className="font-grotesk text-xs uppercase tracking-widest text-kavka-black/40">
                {label}
              </span>
              <span className="font-grotesk text-xs font-semibold text-kavka-black">
                {value}/5
              </span>
            </div>
            <div className="relative h-px bg-kavka-black/10 w-full">
              <motion.div
                className="absolute left-0 top-0 h-px bg-kavka-orange"
                initial={{ width: 0 }}
                whileInView={{ width: `${pct}%` }}
                viewport={{ once: true }}
                transition={{
                  duration: 1,
                  delay: i * 0.15,
                  ease: easings.outStrong,
                }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
