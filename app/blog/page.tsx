import type { Metadata } from 'next'
import Link from 'next/link'
import { blogPosts } from '@/lib/data'
import TextReveal from '@/components/ui/TextReveal'
import SectionReveal from '@/components/ui/SectionReveal'
import type { BlogPost } from '@/lib/types'

export const metadata: Metadata = {
  title: 'Blog — Kavka Coffee',
  description: 'Artykuły o kawie specialty, metodach parzenia, paleniu i pochodzeniu ziaren. Wiedza prosto od Q Graderów i baristów.',
}

const categoryColors: Record<string, string> = {
  'Pochodzenie': 'bg-kavka-brown',
  'Parzenie': 'bg-kavka-orange',
  'Palenie': 'bg-kavka-black',
  'Lifestyle': 'bg-kavka-brown',
}

const postGradients = [
  'radial-gradient(ellipse at 20% 30%, #2C1508 0%, #0B0B0B 100%)',
  'radial-gradient(ellipse at 80% 20%, #1A2E0A 0%, #0B0B0B 100%)',
  'radial-gradient(ellipse at 50% 70%, #1A1A2E 0%, #0B0B0B 100%)',
  'radial-gradient(ellipse at 70% 50%, #2E1A0A 0%, #0B0B0B 100%)',
  'radial-gradient(ellipse at 30% 80%, #0A1A2E 0%, #0B0B0B 100%)',
  'radial-gradient(ellipse at 60% 30%, #1A2E1A 0%, #0B0B0B 100%)',
]

const categories = ['Wszystkie', 'Parzenie', 'Pochodzenie', 'Palenie'] as const

interface BlogPageProps {
  searchParams: Promise<{ category?: string }>
}

function PostCard({ post, index, featured = false }: { post: BlogPost; index: number; featured?: boolean }) {
  return (
    <article className={`group bg-kavka-white ${featured ? 'md:col-span-2 lg:col-span-3' : ''}`}>
      <Link href={`/blog/${post.slug}`} className="block">
        <div className={`overflow-hidden relative ${featured ? 'aspect-[21/9]' : 'aspect-[16/10]'}`}>
          <div
            className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
            style={{ background: postGradients[index % postGradients.length] }}
          />
          <span className={`absolute top-4 left-4 font-grotesk text-kavka-white text-xs font-semibold uppercase tracking-widest px-3 py-1 ${categoryColors[post.category] ?? 'bg-kavka-black'}`}>
            {post.category}
          </span>
        </div>

        <div className="p-6 flex flex-col gap-3">
          <h2 className={`font-grotesk font-bold text-kavka-black leading-tight group-hover:text-kavka-orange transition-colors duration-200 line-clamp-2 ${featured ? 'text-2xl md:text-3xl' : 'text-lg'}`}>
            {post.title}
          </h2>
          <p className="font-grotesk text-sm text-kavka-black/60 leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>
          <div className="flex items-center justify-between mt-auto pt-4 border-t border-kavka-black/10">
            <span className="font-grotesk text-xs text-kavka-black/50">{post.author.name} · {post.author.role}</span>
            <span className="font-grotesk text-xs text-kavka-black/40 uppercase tracking-widest">{post.readingTime} min</span>
          </div>
        </div>
      </Link>
    </article>
  )
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const { category } = await searchParams
  const filtered = category && category !== 'Wszystkie'
    ? blogPosts.filter(p => p.category === category)
    : blogPosts

  const [featured, ...rest] = filtered

  return (
    <>
      {/* Header */}
      <div className="bg-kavka-black pt-40 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <p className="font-cormorant italic text-kavka-orange text-lg mb-4">
            Wiedza i inspiracja
          </p>
          <TextReveal
            text="Blog"
            className="text-display font-grotesk text-kavka-white"
            as="h1"
            delay={0.1}
          />
          <p className="font-grotesk text-kavka-white/40 text-base mt-6 max-w-lg leading-relaxed">
            Artykuły o kawie specialty — od farmy do filiżanki.
          </p>
        </div>
      </div>

      {/* Category filter */}
      <div className="bg-kavka-black border-t border-kavka-white/10 sticky top-[72px] z-30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1 overflow-x-auto py-4 no-scrollbar">
            {categories.map((cat) => {
              const isActive = (!category && cat === 'Wszystkie') || category === cat
              return (
                <Link
                  key={cat}
                  href={cat === 'Wszystkie' ? '/blog' : `/blog?category=${cat}`}
                  className={`font-grotesk text-xs font-semibold uppercase tracking-widest px-4 py-2 whitespace-nowrap transition-all duration-200 border ${
                    isActive
                      ? 'bg-kavka-orange text-kavka-white border-kavka-orange'
                      : 'bg-transparent text-kavka-white/50 border-kavka-white/15 hover:text-kavka-white hover:border-kavka-white/40'
                  }`}
                >
                  {cat}
                </Link>
              )
            })}
          </div>
        </div>
      </div>

      {/* Posts */}
      <div className="bg-kavka-cream py-20">
        <div className="max-w-7xl mx-auto px-6">
          {filtered.length === 0 ? (
            <div className="text-center py-32">
              <p className="font-grotesk text-kavka-black/40 text-lg">Brak artykułów w tej kategorii.</p>
            </div>
          ) : (
            <SectionReveal>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Featured post */}
                {featured && <PostCard post={featured} index={0} featured={rest.length > 0} />}
                {/* Remaining posts */}
                {rest.map((post, i) => (
                  <PostCard key={post.slug} post={post} index={i + 1} />
                ))}
              </div>
            </SectionReveal>
          )}
        </div>
      </div>
    </>
  )
}
