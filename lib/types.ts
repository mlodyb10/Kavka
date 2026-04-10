export interface Coffee {
  id: string
  slug: string
  name: string
  origin: string
  region: string
  altitude: string
  process: 'Naturalna' | 'Myta' | 'Honey' | 'Anaerobowa'
  roast: 'Jasne' | 'Jasno-Średnie' | 'Średnie'
  flavorNotes: string[]
  description: string
  price: number
  inStock: boolean
  featured: boolean
  imageSrc: string
  acidity: 1 | 2 | 3 | 4 | 5
  body: 1 | 2 | 3 | 4 | 5
  sweetness: 1 | 2 | 3 | 4 | 5
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string
  coverImage: string
  publishedAt: string
  readingTime: number
  category: 'Parzenie' | 'Pochodzenie' | 'Palenie' | 'Lifestyle'
  author: {
    name: string
    role: string
  }
}

export interface RoastingStep {
  number: string
  title: string
  description: string
}

export interface Stat {
  value: number
  suffix: string
  label: string
}
