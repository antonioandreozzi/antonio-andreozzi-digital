'use client'
import { useState } from 'react'

export type BlogPost = { date: string; tag: string; title: string; excerpt: string; slug: string }

// Ordine fisso delle categorie nella barra filtri; vengono mostrate solo quelle con almeno un articolo.
const TAG_ORDER = ['Brand', 'Posizionamento', 'Voce', 'Content Strategy', 'AI', 'E-commerce', 'App & Digital', 'Personali']

export default function BlogGrid({ posts }: { posts: BlogPost[] }) {
  const [active, setActive] = useState('Tutti')

  const present = new Set(posts.map((p) => p.tag))
  const extra = [...present].filter((t) => !TAG_ORDER.includes(t))
  const tags = ['Tutti', ...TAG_ORDER.filter((t) => present.has(t)), ...extra]
  const visible = active === 'Tutti' ? posts : posts.filter((p) => p.tag === active)

  return (
    <>
      {/* Filter bar */}
      <div
        className="flex flex-wrap gap-3 mb-14"
        style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1.5rem' }}
      >
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setActive(tag)}
            aria-pressed={tag === active}
            style={{
              fontSize: '0.6rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: tag === active ? 'var(--bg-void)' : 'var(--text-muted)',
              background: tag === active ? 'var(--accent)' : 'transparent',
              border: '1px solid var(--border)',
              padding: '0.35rem 0.8rem',
              fontFamily: 'var(--font-inter)',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Posts grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ border: '1px solid var(--border)', background: 'var(--border)' }}>
        {visible.map((post) => (
          <article
            key={post.title}
            className="card-hover"
            style={{
              padding: 'clamp(1.5rem, 3vw, 2.5rem)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            <div className="flex items-center justify-between">
              <span style={{ fontSize: '0.6rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)', fontFamily: 'var(--font-inter)' }}>
                {post.tag}
              </span>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontFamily: 'var(--font-inter)' }}>
                {post.date}
              </span>
            </div>
            <h2
              className="font-display animated-line"
              style={{ fontSize: 'clamp(1.1rem, 1.8vw, 1.4rem)', fontWeight: 400, lineHeight: 1.3, color: 'var(--text-primary)' }}
            >
              <a href={post.slug} style={{ textDecoration: 'none', color: 'inherit' }}>
                {post.title}
              </a>
            </h2>
            <p style={{ fontSize: '0.85rem', lineHeight: 1.75, color: 'var(--text-muted)', fontFamily: 'var(--font-inter)', fontWeight: 300, flexGrow: 1 }}>
              {post.excerpt}
            </p>
            <a
              href={post.slug}
              style={{
                fontSize: '0.65rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--accent)',
                fontFamily: 'var(--font-inter)',
                fontWeight: 500,
                textDecoration: 'none',
              }}
            >
              Leggi →
            </a>
          </article>
        ))}
      </div>
    </>
  )
}
