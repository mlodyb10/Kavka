import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'
import FeaturedCoffees from '@/components/home/FeaturedCoffees'
import MarqueeSection from '@/components/home/MarqueeSection'
import StatsSection from '@/components/home/StatsSection'
import ProcessSection from '@/components/home/ProcessSection'
import PhilosophySection from '@/components/home/PhilosophySection'
import BlogPreview from '@/components/home/BlogPreview'
import CtaSection from '@/components/home/CtaSection'

export const metadata: Metadata = {
  title: 'Kavka Coffee — Specialty Coffee Roastery',
  description: 'Palarnia kawy specialty z Warszawy. Wybieramy ziarna z najlepszych farm świata i palimy małymi partiami. Każda filiżanka to podróż do miejsca, skąd pochodzi.',
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCoffees />
      <MarqueeSection />
      <StatsSection />
      <ProcessSection />
      <PhilosophySection />
      <BlogPreview />
      <CtaSection />
    </>
  )
}
