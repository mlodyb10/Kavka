import type { Metadata } from 'next'
import { Space_Grotesk, Cormorant_Garamond } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import PageTransition from '@/components/layout/PageTransition'
import GrainOverlay from '@/components/ui/GrainOverlay'
import LenisProvider from '@/components/layout/LenisProvider'
import MagneticCursor from '@/components/cursor/MagneticCursor'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Kavka Coffee — Specialty Coffee Roastery',
    template: '%s | Kavka Coffee',
  },
  description:
    'Kavka to warszawska palarnia kawy specialty. Palimy z pasją, dbamy o każdy szczegół — od farmy po filiżankę.',
  keywords: ['kawa specialty', 'palarnia kawy', 'specialty coffee', 'Warszawa', 'single origin'],
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pl"
      className={`${spaceGrotesk.variable} ${cormorantGaramond.variable}`}
    >
      <body className="bg-kavka-white text-kavka-black overflow-x-hidden">
        <LenisProvider>
          <GrainOverlay />
          <MagneticCursor />
          <Navigation />
          <PageTransition>
            {children}
          </PageTransition>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  )
}
