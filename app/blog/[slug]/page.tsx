import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { blogPosts } from '@/lib/data'
import TextReveal from '@/components/ui/TextReveal'
import SectionReveal from '@/components/ui/SectionReveal'
import MagneticButton from '@/components/ui/MagneticButton'
import PostCard from '@/components/blog/PostCard'
import CtaSection from '@/components/home/CtaSection'
import { categoryColors, postGradients } from '@/components/blog/PostCard'

export const dynamicParams = false

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) return {}
  return {
    title: `${post.title} — Kavka Coffee`,
    description: post.excerpt,
  }
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('pl-PL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function parseBold(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold text-kavka-black">{part.slice(2, -2)}</strong>
    }
    return part
  })
}

function renderContent(content: string) {
  const lines = content.split('\n')
  const elements: React.ReactNode[] = []
  let tableRows: string[][] = []
  let listItems: string[] = []
  let key = 0

  function flushList() {
    if (listItems.length === 0) return
    elements.push(
      <ul key={key++} className="font-grotesk text-kavka-black/70 text-lg leading-relaxed mb-6 ml-5 list-disc flex flex-col gap-1">
        {listItems.map((item, i) => (
          <li key={i}>{parseBold(item)}</li>
        ))}
      </ul>
    )
    listItems = []
  }

  function flushTable() {
    if (tableRows.length === 0) return
    const [headerRow, , ...bodyRows] = tableRows
    elements.push(
      <div key={key++} className="overflow-x-auto mb-6">
        <table className="w-full border-collapse font-grotesk text-sm text-kavka-black/70">
          <thead>
            <tr className="bg-kavka-black text-kavka-white">
              {headerRow.map((cell, i) => (
                <th key={i} className="px-4 py-2 text-left text-xs uppercase tracking-widest font-semibold">{cell.trim()}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bodyRows.map((row, i) => (
              <tr key={i} className={i % 2 === 0 ? 'bg-kavka-cream/50' : 'bg-kavka-white'}>
                {row.map((cell, j) => (
                  <td key={j} className="px-4 py-2 border-b border-kavka-black/10">{cell.trim()}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
    tableRows = []
  }

  for (const line of lines) {
    if (line.startsWith('| ') || line.startsWith('|-')) {
      if (!line.startsWith('|-')) {
        tableRows.push(line.split('|').filter(Boolean))
      } else {
        tableRows.push([]) // separator row placeholder
      }
      flushList()
      continue
    }

    if (tableRows.length > 0) flushTable()

    if (line.startsWith('# ')) {
      flushList()
      elements.push(
        <h2 key={key++} className="font-grotesk font-bold text-2xl md:text-3xl text-kavka-black mt-12 mb-5 leading-tight">
          {parseBold(line.slice(2))}
        </h2>
      )
    } else if (line.startsWith('## ')) {
      flushList()
      elements.push(
        <h3 key={key++} className="font-grotesk font-bold text-xl text-kavka-black mt-10 mb-4 leading-tight">
          {parseBold(line.slice(3))}
        </h3>
      )
    } else if (line.startsWith('- ')) {
      listItems.push(line.slice(2))
    } else if (line.trim() === '') {
      flushList()
    } else {
      flushList()
      elements.push(
        <p key={key++} className="font-grotesk text-kavka-black/70 text-lg leading-relaxed mb-6">
          {parseBold(line)}
        </p>
      )
    }
  }

  flushList()
  flushTable()

  return elements
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) notFound()

  const postIndex = blogPosts.findIndex((p) => p.slug === slug)

  const related = blogPosts
    .filter((p) => p.slug !== slug && p.category === post.category)
    .slice(0, 3)
  const relatedPosts = related.length >= 2
    ? related
    : blogPosts.filter((p) => p.slug !== slug).slice(0, 3)

  return (
    <>
      {/* Hero */}
      <div className="bg-kavka-black pt-40 pb-24 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 80% at 80% 20%, rgba(212,98,42,0.08) 0%, transparent 70%)' }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-grotesk text-sm text-kavka-white/40 hover:text-kavka-white/70 transition-colors duration-200 mb-8"
          >
            ← Blog
          </Link>

          <div className="mb-6">
            <span className={`font-grotesk text-kavka-white text-xs font-semibold uppercase tracking-widest px-3 py-1 ${categoryColors[post.category] ?? 'bg-kavka-black'}`}>
              {post.category}
            </span>
          </div>

          <TextReveal
            text={post.title}
            className="text-display font-grotesk text-kavka-white max-w-4xl"
            as="h1"
            delay={0.2}
            stagger={0.06}
          />

          <p className="font-cormorant italic text-kavka-white/60 text-xl md:text-2xl max-w-2xl mt-6 leading-relaxed">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-10 font-grotesk text-xs text-kavka-white/50 uppercase tracking-widest">
            <span>{post.author.name} · {post.author.role}</span>
            <span className="text-kavka-white/20">◆</span>
            <span>{formatDate(post.publishedAt)}</span>
            <span className="text-kavka-white/20">◆</span>
            <span>{post.readingTime} min czytania</span>
          </div>
        </div>
      </div>

      {/* Cover image */}
      <SectionReveal>
        <div className="relative aspect-[21/9] overflow-hidden">
          <div
            className="absolute inset-0"
            style={{ background: postGradients[postIndex % postGradients.length] }}
          />
          <div
            className="absolute inset-0 opacity-20 mix-blend-overlay"
            style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }}
          />
        </div>
      </SectionReveal>

      {/* Article body */}
      <div className="bg-kavka-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-16">
            {/* Content */}
            <div className="min-w-0">
              {renderContent(post.content)}
            </div>

            {/* Sidebar */}
            <aside className="lg:sticky lg:top-28 self-start">
              <div className="bg-kavka-cream border border-kavka-black/10 p-6 flex flex-col gap-5">
                <div>
                  <p className="font-grotesk text-xs uppercase tracking-widest text-kavka-black/40 mb-1">Autor</p>
                  <p className="font-grotesk font-bold text-kavka-black text-lg leading-tight">{post.author.name}</p>
                  <p className="font-cormorant italic text-kavka-orange">{post.author.role}</p>
                </div>

                <div className="border-t border-kavka-black/10" />

                <div className="flex flex-col gap-3">
                  <div className="flex justify-between">
                    <span className="font-grotesk text-xs uppercase tracking-widest text-kavka-black/40">Kategoria</span>
                    <span className="font-grotesk text-xs font-semibold text-kavka-black">{post.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-grotesk text-xs uppercase tracking-widest text-kavka-black/40">Data</span>
                    <span className="font-grotesk text-xs text-kavka-black">{formatDate(post.publishedAt)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-grotesk text-xs uppercase tracking-widest text-kavka-black/40">Czas czytania</span>
                    <span className="font-grotesk text-xs text-kavka-black">{post.readingTime} min</span>
                  </div>
                </div>

                <div className="border-t border-kavka-black/10" />

                <MagneticButton href="/blog" variant="outline" className="w-full justify-center">
                  ← Wróć do bloga
                </MagneticButton>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Related posts */}
      {relatedPosts.length > 0 && (
        <div className="bg-kavka-cream py-24">
          <div className="max-w-7xl mx-auto px-6">
            <TextReveal
              text="Podobne artykuły"
              className="text-heading font-grotesk text-kavka-black mb-12"
              as="h2"
              delay={0.1}
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((p, i) => (
                <PostCard key={p.slug} post={p} index={i} />
              ))}
            </div>
          </div>
        </div>
      )}

      <CtaSection />
    </>
  )
}
