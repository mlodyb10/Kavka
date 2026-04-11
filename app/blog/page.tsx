import type { Metadata } from 'next'
import Link from 'next/link'
import { blogPosts } from '@/lib/data'
import TextReveal from '@/components/ui/TextReveal'
import PostCard from '@/components/blog/PostCard'

export const metadata: Metadata = {
  title: 'Blog — Kavka Coffee',
  description: 'Artykuły o kawie specialty, metodach parzenia, paleniu i pochodzeniu ziaren. Wiedza prosto od Q Graderów i baristów.',
}

const categories = ['Wszystkie', 'Parzenie', 'Pochodzenie', 'Palenie'] as const

interface BlogPageProps {
  searchParams: Promise<{ category?: string }>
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Featured post — spans full width only when there are more posts */}
              {featured && <PostCard post={featured} index={0} featured={rest.length >= 2} />}
              {/* Remaining posts */}
              {rest.map((post, i) => (
                <PostCard key={post.slug} post={post} index={i + 1} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
