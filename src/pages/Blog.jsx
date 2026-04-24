import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import { RiSearchLine, RiArrowRightLine, RiCalendarLine, RiTimeLine } from 'react-icons/ri'

const categories = ['All', 'AI/ML', 'Web Dev', 'Mobile', 'Cloud', 'Engineering', 'Product']

const posts = [
  { id: 1, title: 'Building Production-Ready LLM Applications in 2024', category: 'AI/ML', date: 'Nov 18, 2024', readTime: '8 min read', excerpt: 'A comprehensive guide to architecting LLM-powered applications that are reliable, cost-efficient, and maintainable at scale.', tags: ['LLM', 'Python', 'Architecture'] },
  { id: 2, title: 'The Modern SaaS Tech Stack: What We Use at ApexBuild', category: 'Web Dev', date: 'Nov 12, 2024', readTime: '6 min read', excerpt: 'From Next.js and Prisma to Cloudflare and Vercel — a look at the tools and patterns we rely on to ship fast, scalable web products.', tags: ['Next.js', 'Prisma', 'DevOps'] },
  { id: 3, title: 'React Native vs Flutter in 2024: An Honest Comparison', category: 'Mobile', date: 'Nov 5, 2024', readTime: '10 min read', excerpt: 'We\'ve shipped apps in both. Here\'s an unfiltered breakdown of performance, DX, ecosystem, and when to choose each.', tags: ['React Native', 'Flutter', 'Mobile'] },
  { id: 4, title: 'Kubernetes Cost Optimization: Lessons from Real Projects', category: 'Cloud', date: 'Oct 28, 2024', readTime: '7 min read', excerpt: 'We saved a client $2M in annual cloud spend. These are the exact techniques — from right-sizing to node autoscaling — we used.', tags: ['Kubernetes', 'AWS', 'Cost Optimization'] },
  { id: 5, title: 'Designing AI Features That Users Actually Trust', category: 'Product', date: 'Oct 20, 2024', readTime: '5 min read', excerpt: 'Transparency, explainability, and graceful degradation — the principles behind AI features that earn user confidence over time.', tags: ['AI/UX', 'Product', 'Design'] },
  { id: 6, title: 'PostgreSQL at Scale: Indexing Strategies That Saved Us', category: 'Engineering', date: 'Oct 14, 2024', readTime: '9 min read', excerpt: 'When your PostgreSQL queries start taking 30 seconds, you need more than just an index. Here\'s the deep playbook.', tags: ['PostgreSQL', 'Database', 'Performance'] },
]

const accentsByCategory = {
  'AI/ML': '#e50914',
  'Web Dev': '#0ea5e9',
  'Mobile': '#22c55e',
  'Cloud': '#a855f7',
  'Engineering': '#f59e0b',
  'Product': '#ec4899',
}

export default function Blog() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = posts.filter(p => {
    const matchCategory = activeCategory === 'All' || p.category === activeCategory
    const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase())
    return matchCategory && matchSearch
  })

  return (
    <>
      <title>Blog — ApexBuild</title>

      {/* Hero */}
      <section style={{ paddingTop: '140px', paddingBottom: '80px', position: 'relative' }} className="bg-hero-gradient">
        <div className="container">
          <AnimatedSection>
            <span className="section-label">Insights</span>
            <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 900, maxWidth: '700px', lineHeight: 1.08 }}>
              Engineering wisdom, <span style={{ color: 'var(--color-accent)' }}>shared openly</span>
            </h1>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem', maxWidth: '520px', marginTop: '1.25rem', lineHeight: 1.7 }}>
              Deep dives, lessons learned, and opinions on building great software. Written by the engineers doing the work.
            </p>
          </AnimatedSection>
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '100px', background: 'linear-gradient(transparent, var(--color-bg-primary))', pointerEvents: 'none' }} />
      </section>

      {/* Filters & Search */}
      <section style={{ padding: '0 0 60px' }}>
        <div className="container">
          <AnimatedSection>
            {/* Search Bar */}
            <div style={{ position: 'relative', maxWidth: '500px', marginBottom: '2rem' }}>
              <RiSearchLine size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)', pointerEvents: 'none' }} />
              <input
                type="text"
                placeholder="Search articles..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '2.75rem' }}
              />
            </div>

            {/* Category Filters */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: '0.5rem 1.25rem', borderRadius: '8px', border: 'none', cursor: 'pointer',
                    fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.85rem',
                    transition: 'all 0.25s ease',
                    background: activeCategory === cat ? 'var(--color-accent)' : 'rgba(255,255,255,0.05)',
                    color: activeCategory === cat ? '#fff' : 'var(--color-text-secondary)',
                    boxShadow: activeCategory === cat ? '0 4px 20px rgba(229,9,20,0.3)' : 'none',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </AnimatedSection>

          {/* Blog Cards Grid */}
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--color-text-muted)' }}>
              No articles found matching your search.
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
              {filtered.map((post, i) => {
                const accent = accentsByCategory[post.category] || 'var(--color-accent)'
                return (
                  <AnimatedSection key={post.id} delay={i * 0.08}>
                    <motion.div
                      whileHover={{ y: -8 }}
                      transition={{ duration: 0.3 }}
                      className="glass-card"
                      style={{ overflow: 'hidden', cursor: 'pointer', height: '100%', display: 'flex', flexDirection: 'column' }}
                    >
                      {/* Category Banner */}
                      <div style={{ height: '8px', background: `linear-gradient(90deg, ${accent}, transparent)` }} />
                      <div style={{ padding: '1.75rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                        {/* Meta */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                          <span style={{ background: `${accent}18`, border: `1px solid ${accent}30`, color: accent, fontSize: '0.72rem', fontWeight: 700, padding: '0.25rem 0.75rem', borderRadius: '20px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            {post.category}
                          </span>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--color-text-muted)', fontSize: '0.78rem' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><RiCalendarLine size={12} />{post.date}</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><RiTimeLine size={12} />{post.readTime}</span>
                          </div>
                        </div>

                        <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.1rem', lineHeight: 1.35, marginBottom: '0.75rem', color: '#fff' }}>{post.title}</h3>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem', lineHeight: 1.7, flex: 1 }}>{post.excerpt}</p>

                        {/* Tags */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', margin: '1.25rem 0' }}>
                          {post.tags.map(tag => (
                            <span key={tag} style={{ padding: '0.2rem 0.6rem', borderRadius: '4px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: 'var(--color-text-muted)', fontSize: '0.72rem', fontWeight: 600 }}>#{tag}</span>
                          ))}
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: accent, fontSize: '0.85rem', fontWeight: 700, marginTop: 'auto', cursor: 'pointer' }}>
                          Read Article <RiArrowRightLine size={15} />
                        </div>
                      </div>
                    </motion.div>
                  </AnimatedSection>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
