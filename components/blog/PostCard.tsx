'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import type { BlogPost } from '@/lib/types'
import { easings } from '@/lib/utils'

export const categoryColors: Record<string, string> = {
  'Pochodzenie': 'bg-kavka-brown',
  'Parzenie': 'bg-kavka-orange',
  'Palenie': 'bg-kavka-black',
  'Lifestyle': 'bg-kavka-brown',
}

export const postGradients = [
  'radial-gradient(ellipse at 20% 30%, #2C1508 0%, #0B0B0B 100%)',
  'radial-gradient(ellipse at 80% 20%, #1A2E0A 0%, #0B0B0B 100%)',
  'radial-gradient(ellipse at 50% 70%, #1A1A2E 0%, #0B0B0B 100%)',
  'radial-gradient(ellipse at 70% 50%, #2E1A0A 0%, #0B0B0B 100%)',
  'radial-gradient(ellipse at 30% 80%, #0A1A2E 0%, #0B0B0B 100%)',
  'radial-gradient(ellipse at 60% 30%, #1A2E1A 0%, #0B0B0B 100%)',
]

interface PostCardProps {
  post: BlogPost
  index: number
  featured?: boolean
}

export default function PostCard({ post, index, featured = false }: PostCardProps) {
  return (
    <motion.article
      className={`group bg-kavka-white ${featured ? 'md:col-span-2 lg:col-span-3' : ''}`}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4, ease: easings.outStrong }}
    >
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
    </motion.article>
  )
}
