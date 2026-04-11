import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { coffees } from '@/lib/data'
import { formatPrice } from '@/lib/utils'
import TextReveal from '@/components/ui/TextReveal'
import SectionReveal from '@/components/ui/SectionReveal'
import MagneticButton from '@/components/ui/MagneticButton'
import CoffeeCard from '@/components/coffee/CoffeeCard'
import TastingProfile from '@/components/coffee/TastingProfile'
import CtaSection from '@/components/home/CtaSection'

export const dynamicParams = false

export function generateStaticParams() {
  return coffees.map((c) => ({ slug: c.slug }))
}

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const coffee = coffees.find((c) => c.slug === slug)
  if (!coffee) return {}
  return {
    title: `${coffee.name} — Kavka Coffee`,
    description: coffee.description,
  }
}

const originGradients: Record<string, string> = {
  'Etiopia':   'radial-gradient(ellipse at 30% 20%, #3B1F0A 0%, #1C0F08 60%, #0B0B0B 100%)',
  'Kenia':     'radial-gradient(ellipse at 30% 20%, #1A2E0A 0%, #0F1C08 60%, #0B0B0B 100%)',
  'Kolumbia':  'radial-gradient(ellipse at 30% 20%, #2C1A0A 0%, #1A0F08 60%, #0B0B0B 100%)',
  'Gwatemala': 'radial-gradient(ellipse at 30% 20%, #1A1A2E 0%, #0F0F1C 60%, #0B0B0B 100%)',
  'Brazylia':  'radial-gradient(ellipse at 30% 20%, #2E2A0A 0%, #1C180A 60%, #0B0B0B 100%)',
}

const processDescriptions: Record<string, string> = {
  'Naturalna': 'Ziarna suszone razem z miąższem owocu. Metoda nadaje kawie intensywne aromaty owocowe i pełne, winne body.',
  'Myta': 'Miąższ usuwany mechanicznie przed suszeniem. Efekt to czyste, precyzyjne smaki z wyraźną kwasowością.',
  'Honey': 'Część miąższu pozostaje podczas suszenia. Balans między owocowością naturalnej a czystością mytej metody.',
  'Anaerobowa': 'Fermentacja w zamkniętych zbiornikach bez dostępu tlenu. Intensywne, eksperymentalne profile smakowe.',
}

export default async function CoffeeDetailPage({ params }: Props) {
  const { slug } = await params
  const coffee = coffees.find((c) => c.slug === slug)
  if (!coffee) notFound()

  const gradient = originGradients[coffee.origin] ?? 'radial-gradient(ellipse at 30% 20%, #2C1508 0%, #0B0B0B 100%)'

  const relatedByOrigin = coffees.filter((c) => c.slug !== slug && c.origin === coffee.origin).slice(0, 3)
  const related = relatedByOrigin.length >= 2
    ? relatedByOrigin
    : coffees.filter((c) => c.slug !== slug).slice(0, 3)

  const specsStrip = [
    { label: 'Wysokość', value: coffee.altitude },
    { label: 'Proces', value: coffee.process },
    { label: 'Palenie', value: coffee.roast },
    { label: 'Cena', value: formatPrice(coffee.price) },
  ]

  return (
    <>
      {/* Hero */}
      <div className="relative bg-kavka-brown min-h-[70vh] flex items-end overflow-hidden">
        <div className="absolute inset-0" style={{ background: gradient }} />
        <div
          className="absolute inset-0 opacity-30 mix-blend-overlay"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }}
        />

        {/* Watermark */}
        <div
          className="absolute bottom-6 right-6 font-cormorant font-bold text-kavka-white/5 leading-none select-none pointer-events-none"
          style={{ fontSize: 'clamp(4rem, 15vw, 12rem)' }}
        >
          {coffee.region}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-24 pt-40 w-full">
          <Link
            href="/kawy"
            className="inline-flex items-center gap-2 font-grotesk text-sm text-kavka-white/40 hover:text-kavka-white/70 transition-colors duration-200 mb-8"
          >
            ← Wszystkie kawy
          </Link>

          <div className="flex items-center gap-2 mb-6">
            <span className="bg-kavka-orange text-kavka-white font-grotesk text-xs font-semibold uppercase tracking-widest px-3 py-1">
              {coffee.origin}
            </span>
            <span className="bg-kavka-white/10 backdrop-blur-sm text-kavka-white font-grotesk text-xs uppercase tracking-widest px-3 py-1">
              {coffee.process}
            </span>
          </div>

          <TextReveal
            text={coffee.name}
            className="text-display font-grotesk text-kavka-white"
            as="h1"
            delay={0.3}
            stagger={0.08}
          />

          <p className="font-cormorant italic text-kavka-orange text-xl mt-3">
            {coffee.region}
          </p>
          <p className="font-grotesk text-kavka-white/50 text-sm uppercase tracking-widest mt-1">
            {coffee.roast}
          </p>
        </div>
      </div>

      {/* Specs strip */}
      <div className="bg-kavka-black border-b border-kavka-white/10">
        <SectionReveal className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap divide-x divide-kavka-white/10">
            {specsStrip.map(({ label, value }) => (
              <div key={label} className="flex flex-col gap-1 px-8 py-5 first:pl-0">
                <span className="font-grotesk text-[10px] uppercase tracking-widest text-kavka-white/40">
                  {label}
                </span>
                <span className="font-grotesk font-bold text-kavka-white text-lg">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>

      {/* Main content */}
      <div className="bg-kavka-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-16 items-start">
            {/* Left column */}
            <div>
              <p className="font-cormorant italic text-kavka-orange text-lg mb-4">O tej kawie</p>
              <TextReveal
                text="Smak i charakter"
                className="text-heading font-grotesk text-kavka-black"
                as="h2"
                delay={0.1}
              />

              <p className="font-grotesk text-kavka-black/70 text-lg leading-relaxed mt-8">
                {coffee.description}
              </p>

              {/* Flavor notes */}
              <div className="mt-12">
                <p className="font-grotesk text-xs uppercase tracking-widest text-kavka-black/40 mb-4">
                  Nuty smakowe
                </p>
                <div className="flex flex-wrap gap-2">
                  {coffee.flavorNotes.map((note) => (
                    <span
                      key={note}
                      className="font-grotesk text-sm text-kavka-black border border-kavka-black/20 px-4 py-2"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tasting profile */}
              <div className="mt-12">
                <p className="font-grotesk text-xs uppercase tracking-widest text-kavka-black/40 mb-6">
                  Profil smakowy
                </p>
                <TastingProfile
                  acidity={coffee.acidity}
                  body={coffee.body}
                  sweetness={coffee.sweetness}
                />
              </div>
            </div>

            {/* Right column — purchase sidebar */}
            <aside className="lg:sticky lg:top-28 self-start bg-kavka-cream border border-kavka-black/10 p-8 flex flex-col gap-6">
              <div>
                <p className="font-grotesk font-bold text-kavka-black text-5xl leading-none">
                  {formatPrice(coffee.price)}
                </p>
                <p className="font-grotesk text-xs text-kavka-black/40 uppercase tracking-widest mt-1">za 250g</p>
              </div>

              {!coffee.inStock && (
                <p className="font-grotesk text-sm text-kavka-black/50 border border-kavka-black/20 px-4 py-3 text-center uppercase tracking-widest">
                  Tymczasowo niedostępna
                </p>
              )}

              <div className="flex flex-col gap-3">
                {coffee.inStock ? (
                  <MagneticButton variant="secondary" className="w-full justify-center">
                    Dodaj do koszyka
                  </MagneticButton>
                ) : (
                  <button
                    disabled
                    className="w-full font-grotesk font-medium text-base px-7 py-4 bg-kavka-black/20 text-kavka-black/40 cursor-not-allowed"
                  >
                    Niedostępna
                  </button>
                )}
                <MagneticButton href="mailto:kawa@kavka.pl" variant="outline" className="w-full justify-center">
                  Zapytaj o kawę →
                </MagneticButton>
              </div>

              <div className="border-t border-kavka-black/10" />

              {/* Mini specs */}
              <div className="flex flex-col gap-3">
                {[
                  { label: 'Kraj', value: coffee.origin },
                  { label: 'Region', value: coffee.region },
                  { label: 'Wysokość', value: coffee.altitude },
                  { label: 'Proces', value: coffee.process },
                  { label: 'Palenie', value: coffee.roast },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between gap-4">
                    <span className="font-grotesk text-xs uppercase tracking-widest text-kavka-black/40">{label}</span>
                    <span className="font-grotesk text-xs text-kavka-black text-right">{value}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Origin section */}
      <div className="bg-kavka-black text-kavka-white py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Watermark */}
            <div
              className="font-cormorant font-bold text-kavka-white/5 leading-none select-none hidden lg:block"
              style={{ fontSize: 'clamp(4rem, 10vw, 10rem)' }}
            >
              {coffee.origin}
            </div>

            {/* Text */}
            <div>
              <p className="font-cormorant italic text-kavka-orange text-lg mb-4">Kraj Pochodzenia</p>
              <TextReveal
                text={coffee.origin}
                className="text-heading font-grotesk text-kavka-white"
                as="h2"
                delay={0.1}
              />
              <p className="font-grotesk text-kavka-white/50 text-xl mt-2">{coffee.region}</p>
              <p className="font-grotesk text-xs text-kavka-white/40 uppercase tracking-widest mt-4">
                {coffee.altitude}
              </p>

              <div className="border-t border-kavka-white/10 mt-8 pt-8">
                <p className="font-grotesk text-xs uppercase tracking-widest text-kavka-white/40 mb-3">
                  Metoda: {coffee.process}
                </p>
                <p className="font-grotesk text-kavka-white/60 text-lg leading-relaxed">
                  {processDescriptions[coffee.process]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related coffees */}
      {related.length > 0 && (
        <div className="bg-kavka-cream py-24">
          <div className="max-w-7xl mx-auto px-6">
            <TextReveal
              text={relatedByOrigin.length >= 2 ? 'Z tego samego regionu' : 'Inne kawy'}
              className="text-heading font-grotesk text-kavka-black mb-12"
              as="h2"
              delay={0.1}
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((c) => (
                <CoffeeCard key={c.id} coffee={c} />
              ))}
            </div>
          </div>
        </div>
      )}

      <CtaSection />
    </>
  )
}
