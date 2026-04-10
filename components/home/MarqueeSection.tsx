'use client'

import { useReducedMotion } from '@/hooks/useReducedMotion'

const row1Items = [
  'Etiopia', 'Kenia', 'Kolumbia', 'Gwatemala', 'Brazylia',
  'Single Origin', 'Specialty Coffee', 'Małe Partie', 'Farm to Cup',
  'Naturalna', 'Honey', 'Myta', 'Anaerobowa', '84+ SCA',
]

const row2Items = [
  'Yirgacheffe', 'Nyeri', 'Huila', 'Antigua', 'Cerrado',
  'First Crack', 'Terroir', 'Freshly Roasted', 'Direct Trade',
  'Jasne Palenie', 'Cupping', 'Q Grader', 'Pour Over', 'Espresso',
]

function MarqueeRow({ items, direction }: { items: string[]; direction: 'left' | 'right' }) {
  const doubled = [...items, ...items]
  const cls = direction === 'left' ? 'marquee-left' : 'marquee-right'

  return (
    <div className="overflow-hidden py-3 border-y border-kavka-white/5">
      <div className={`flex whitespace-nowrap ${cls}`} aria-hidden="true">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-4 px-4">
            <span className="font-grotesk text-sm font-medium text-kavka-white/70 uppercase tracking-widest">
              {item}
            </span>
            <span className="text-kavka-orange text-xs">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default function MarqueeSection() {
  const reducedMotion = useReducedMotion()

  return (
    <section
      className={`bg-kavka-black py-2 ${reducedMotion ? '[&_.marquee-left]:animation-play-state-paused [&_.marquee-right]:animation-play-state-paused' : ''}`}
      aria-label="Obszary pochodzenia i metody"
    >
      <style>{reducedMotion ? `.marquee-left, .marquee-right { animation-play-state: paused; }` : ''}</style>
      <MarqueeRow items={row1Items} direction="left" />
      <MarqueeRow items={row2Items} direction="right" />
    </section>
  )
}
