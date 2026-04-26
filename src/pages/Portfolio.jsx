import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import { RiArrowRightLine, RiCodeSSlashLine } from 'react-icons/ri'

const filters = ['All', 'AI/ML', 'Web App', 'Mobile', 'Cloud']

const projects = [
  { id: 'neuralpay', title: 'NeuralPay', category: 'AI/ML', desc: 'AI-driven fraud detection platform processing 10M+ transactions daily with 99.97% accuracy.', gradient: 'linear-gradient(135deg, #1a0505 0%, #2d0808 100%)', accent: '#e50914', tags: ['Python', 'TensorFlow', 'React', 'AWS'] },
  { id: 'fleetwave', title: 'FleetWave', category: 'Web App', desc: 'Real-time fleet management SaaS for 500+ vehicle logistics companies across North America.', gradient: 'linear-gradient(135deg, #050d1a 0%, #081a2d 100%)', accent: '#0ea5e9', tags: ['Next.js', 'Node.js', 'PostgreSQL', 'WebSockets'] },
  { id: 'healthvault', title: 'HealthVault', category: 'Mobile', desc: 'HIPAA-compliant health records mobile app with AI-powered diagnostics and patient portal.', gradient: 'linear-gradient(135deg, #050a05 0%, #0a1a0a 100%)', accent: '#22c55e', tags: ['React Native', 'GraphQL', 'FHIR', 'GCP'] },
  { id: 'cloudops', title: 'CloudOps Pro', category: 'Cloud', desc: 'Enterprise cloud management platform with intelligent cost optimization and anomaly detection.', gradient: 'linear-gradient(135deg, #0a0510 0%, #15082a 100%)', accent: '#a855f7', tags: ['Terraform', 'Kubernetes', 'Go', 'AWS'] },
  { id: 'talkbot', title: 'TalkBot AI', category: 'AI/ML', desc: 'Conversational AI platform powering 1M+ customer interactions per month for enterprise clients.', gradient: 'linear-gradient(135deg, #1a0a00 0%, #2d1500 100%)', accent: '#f59e0b', tags: ['GPT-4', 'Python', 'FastAPI', 'Redis'] },
  { id: 'shopstream', title: 'ShopStream', category: 'Web App', desc: 'Live commerce platform enabling brands to sell through interactive video with embedded checkout.', gradient: 'linear-gradient(135deg, #100515 0%, #1a0822 100%)', accent: '#ec4899', tags: ['React', 'WebRTC', 'Stripe', 'Cloudflare'] },
  { id: 'paycart', title: 'PayCart Mobile', category: 'Mobile', desc: 'Fintech super-app combining payments, budgeting, and investment for the next billion users.', gradient: 'linear-gradient(135deg, #050a0f 0%, #0a1520 100%)', accent: '#06b6d4', tags: ['Flutter', 'Dart', 'Firebase', 'Plaid'] },
  { id: 'datavault', title: 'DataVault', category: 'Cloud', desc: 'Zero-trust data lakehouse on AWS with automated governance, lineage, and access control.', gradient: 'linear-gradient(135deg, #0a0505 0%, #1a0a0a 100%)', accent: '#ef4444', tags: ['AWS Glue', 'Spark', 'dbt', 'Airflow'] },
]

function ProjectCard({ project }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', cursor: 'pointer' }}
    >
      <Link to={`/portfolio/${project.id}`} style={{ textDecoration: 'none', display: 'block' }}>
        {/* Image Area */}
        <div style={{ height: '240px', background: project.gradient, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: '72px', height: '72px', borderRadius: '20px', background: `${project.accent}15`, border: `1px solid ${project.accent}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'transform 0.5s var(--transition-cinematic)', transform: hovered ? 'scale(1.2) rotate(5deg)' : 'scale(1)' }}>
            <RiCodeSSlashLine size={32} color={project.accent} />
          </div>

          {/* Hover Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.4 }}
            style={{
              position: 'absolute', inset: 0,
              background: 'rgba(5,5,5,0.85)',
              backdropFilter: 'blur(8px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <span style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              color: '#fff', fontWeight: 800, fontSize: '0.9rem',
              background: 'var(--color-accent)', padding: '0.875rem 1.75rem', borderRadius: '10px',
              fontFamily: 'var(--font-body)',
              boxShadow: '0 8px 30px rgba(229,9,20,0.4)',
              transform: hovered ? 'translateY(0)' : 'translateY(20px)',
              transition: 'transform 0.4s var(--transition-cinematic)'
            }}>
              View Case Study <RiArrowRightLine size={18} />
            </span>
          </motion.div>

          <span style={{
            position: 'absolute', top: '1.25rem', right: '1.25rem',
            background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)', border: `1px solid ${project.accent}40`, color: '#fff',
            fontSize: '0.65rem', fontWeight: 800, padding: '0.35rem 0.85rem', borderRadius: '30px',
            letterSpacing: '0.1em', textTransform: 'uppercase',
          }}>{project.category}</span>
        </div>

        {/* Content */}
        <div className="glass-card" style={{ borderTopLeftRadius: 0, borderTopRightRadius: 0, borderTop: 'none', padding: '2rem' }}>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.3rem', marginBottom: '0.75rem', color: '#fff' }}>{project.title}</h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>{project.desc}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {project.tags.map(tag => (
              <span key={tag} style={{ padding: '0.3rem 0.75rem', borderRadius: '6px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', fontWeight: 700 }}>{tag}</span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter)

  return (
    <>
      <title>Portfolio — ApexBuild</title>

      {/* Page Hero */}
      <section id="portfolio" style={{ paddingTop: '140px', paddingBottom: '80px', position: 'relative' }} className="bg-hero-gradient">
        <div className="container">
          <AnimatedSection>
            <span className="section-label">Our Work</span>
            <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 900, maxWidth: '700px', lineHeight: 1.08 }}>
              Projects that <span style={{ color: 'var(--color-accent)' }}>speak for themselves</span>
            </h1>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem', maxWidth: '520px', marginTop: '1.25rem', lineHeight: 1.7 }}>
              50+ projects delivered across AI, web, mobile, and cloud — here's a selection of our finest work.
            </p>
          </AnimatedSection>
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '100px', background: 'linear-gradient(transparent, var(--color-bg-primary))', pointerEvents: 'none' }} />
      </section>

      {/* Filter Bar */}
      <section style={{ padding: '0 0 60px' }}>
        <div className="container">
          <AnimatedSection>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
              {filters.map(f => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  style={{
                    padding: '0.6rem 1.4rem', borderRadius: '8px', border: 'none', cursor: 'pointer',
                    fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.875rem',
                    transition: 'all 0.25s ease',
                    background: activeFilter === f ? 'var(--color-accent)' : 'rgba(255,255,255,0.05)',
                    color: activeFilter === f ? '#fff' : 'var(--color-text-secondary)',
                    boxShadow: activeFilter === f ? '0 4px 20px rgba(229,9,20,0.3)' : 'none',
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
          </AnimatedSection>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            variants={{
              visible: { transition: { staggerChildren: 0.1 } }
            }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
                  }}
                  layout
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  )
}
