'use client'

import Link from 'next/link'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { blogPosts } from '@/lib/data'
import { fadeUp } from '@/lib/utils'
import TextReveal from '@/components/ui/TextReveal'
import MagneticButton from '@/components/ui/MagneticButton'

const categoryColors: Record<string, string> = {
  'Pochodzenie': 'bg-kavka-brown',
  'Parzenie': 'bg-kavka-orange',
  'Palenie': 'bg-kavka-black',
}

const postGradients = [
  'radial-gradient(ellipse at 20% 30%, #2C1508 0%, #0B0B0B 100%)',
  'radial-gradient(ellipse at 80% 20%, #1A2E0A 0%, #0B0B0B 100%)',
  'radial-gradient(ellipse at 50% 70%, #1A1A2E 0%, #0B0B0B 100%)',
]

export default function BlogPreview() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const posts = blogPosts.slice(0, 3)

  return (
    <section className="bg-kavka-cream py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div>
            <motion.p
              className="font-cormorant italic text-kavka-orange text-lg mb-4"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            >
              Wiedza i inspiracja
            </motion.p>
            <TextReveal
              text="Ze świata kawy"
              className="text-heading font-grotesk text-kavka-black"
              as="h2"
              delay={0.1}
            />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <MagneticButton href="/blog" variant="outline">
              Wszystkie artykuły →
            </MagneticButton>
          </motion.div>
        </div>

        {/* Posts grid */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.article
              key={post.slug}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              custom={i}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="group flex flex-col bg-kavka-white"
            >
              <Link href={`/blog/${post.slug}`} className="block">
                {/* Image */}
                <div className="aspect-[16/10] overflow-hidden relative">
                  <motion.div
                    className="absolute inset-0"
                    style={{ background: postGradients[i] }}
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                  />
                  {/* Category */}
                  <span className={`absolute top-4 left-4 font-grotesk text-kavka-white text-xs font-semibold uppercase tracking-widest px-3 py-1 ${categoryColors[post.category] ?? 'bg-kavka-black'}`}>
                    {post.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col gap-3">
                  <h3 className="font-grotesk font-bold text-kavka-black text-lg leading-tight line-clamp-2 group-hover:text-kavka-orange transition-colors duration-200">
                    {post.title}
                  </h3>
                  <p className="font-grotesk text-sm text-kavka-black/60 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-kavka-black/10">
                    <span className="font-grotesk text-xs text-kavka-black/50">
                      {post.author.name}
                    </span>
                    <span className="font-grotesk text-xs text-kavka-black/40 uppercase tracking-widest">
                      {post.readingTime} min
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
