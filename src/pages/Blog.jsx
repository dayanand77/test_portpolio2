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
      <section id="blog" style={{ paddingTop: '140px', paddingBottom: '80px', position: 'relative' }} className="bg-hero-gradient">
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
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, margin: '-100px' }}
              variants={{
                visible: { transition: { staggerChildren: 0.1 } }
              }}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}
            >
              {filtered.map((post, i) => {
                const accent = accentsByCategory[post.category] || 'var(--color-accent)'
                return (
                  <motion.div 
                    key={post.id}
                    variants={{
                      hidden: { opacity: 0, y: 30 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
                    }}
                  >
                    <motion.div
                      whileHover={{ y: -12, scale: 1.02 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="glass-card card-hover"
                      style={{ overflow: 'hidden', cursor: 'pointer', height: '100%', display: 'flex', flexDirection: 'column', borderTop: `2px solid ${accent}40` }}
                    >
                      <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                        {/* Meta */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                          <span style={{ background: `${accent}15`, border: `1px solid ${accent}30`, color: accent, fontSize: '0.7rem', fontWeight: 800, padding: '0.4rem 1rem', borderRadius: '30px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                            {post.category}
                          </span>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--color-text-muted)', fontSize: '0.8rem', fontWeight: 600 }}>
                            <RiCalendarLine size={14} />
                            <span>{post.date}</span>
                          </div>
                        </div>

                        <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.25rem', lineHeight: 1.3, marginBottom: '1rem', color: '#fff' }}>{post.title}</h3>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: 1.7, flex: 1, marginBottom: '1.5rem' }}>{post.excerpt}</p>

                        {/* Tags */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                          {post.tags.map(tag => (
                            <span key={tag} style={{ padding: '0.35rem 0.85rem', borderRadius: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', fontWeight: 700 }}>#{tag}</span>
                          ))}
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: accent, fontSize: '0.9rem', fontWeight: 800, marginTop: 'auto', transition: 'gap 0.3s ease' }}>
                          Read Article <RiArrowRightLine size={18} />
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                )
              })}
            </motion.div>
          )}
        </div>
      </section>
    </>
  )
}
