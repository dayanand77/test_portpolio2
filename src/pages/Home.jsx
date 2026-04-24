import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import {
  RiBrainLine, RiCodeSSlashLine, RiSmartphoneLine, RiCloudLine,
  RiArrowRightLine, RiPlayCircleLine, RiStarFill, RiArrowLeftSLine, RiArrowRightSLine
} from 'react-icons/ri'

// ─── DATA ────────────────────────────────────────────────────────────────────
const services = [
  { icon: RiBrainLine, title: 'AI & Machine Learning', desc: 'Intelligent systems that learn, adapt, and automate complex business processes at scale.', color: '#e50914' },
  { icon: RiCodeSSlashLine, title: 'Web Applications', desc: 'High-performance web platforms built with modern stacks and seamless user experiences.', color: '#c20810' },
  { icon: RiSmartphoneLine, title: 'Mobile Apps', desc: 'Native and cross-platform mobile solutions for iOS and Android that delight users.', color: '#a0060f' },
  { icon: RiCloudLine, title: 'Cloud Solutions', desc: 'Scalable cloud infrastructure, DevOps pipelines, and architecture designed for growth.', color: '#800408' },
]

const projects = [
  { id: 'neuralpay', title: 'NeuralPay', category: 'AI/ML', desc: 'AI-driven fraud detection platform processing 10M+ transactions daily.', gradient: 'linear-gradient(135deg, #1a0a0a 0%, #2d0505 100%)', accent: '#e50914' },
  { id: 'fleetwave', title: 'FleetWave', category: 'Web App', desc: 'Real-time fleet management dashboard for 500+ vehicle logistics companies.', gradient: 'linear-gradient(135deg, #050d1a 0%, #081a2d 100%)', accent: '#0ea5e9' },
  { id: 'healthvault', title: 'HealthVault', category: 'Mobile', desc: 'HIPAA-compliant health records mobile app with AI diagnostics.', gradient: 'linear-gradient(135deg, #050a05 0%, #0a1a0a 100%)', accent: '#22c55e' },
  { id: 'cloudops', title: 'CloudOps Pro', category: 'Cloud', desc: 'Enterprise cloud management platform with cost optimization AI.', gradient: 'linear-gradient(135deg, #0a0510 0%, #15082a 100%)', accent: '#a855f7' },
]

const clients = ['Google', 'Microsoft', 'Stripe', 'Shopify', 'Twilio', 'Notion', 'Vercel', 'Figma']

const testimonials = [
  { name: 'Sarah Mitchell', role: 'CTO, NeuralPay', text: 'ApexBuild transformed our vision into reality. Their AI expertise is world-class and delivery was flawless from day one.', rating: 5 },
  { name: 'James Okonkwo', role: 'CEO, FleetWave', text: 'The team delivered our complex logistics platform ahead of schedule. Truly exceptional engineering and design quality.', rating: 5 },
  { name: 'Priya Sharma', role: 'Product Lead, HealthVault', text: 'Working with ApexBuild was like having a top-tier product studio in-house. They understood our goals deeply.', rating: 5 },
]

// ─── HERO ────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      overflow: 'hidden',
    }} className="bg-hero-gradient grid-lines">
      {/* Animated orbs */}
      <div style={{
        position: 'absolute', top: '20%', left: '10%',
        width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(229,9,20,0.08) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(60px)',
        animation: 'float 8s ease-in-out infinite',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', right: '5%',
        width: '400px', height: '400px',
        background: 'radial-gradient(circle, rgba(229,9,20,0.05) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(80px)',
        animation: 'float 10s ease-in-out infinite reverse',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ paddingTop: '120px', paddingBottom: '80px', position: 'relative', zIndex: 2 }}>
        <div style={{ maxWidth: '820px' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="section-label" style={{ marginBottom: '1.5rem' }}>Project Development Studio</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            style={{
              fontSize: 'clamp(3rem, 8vw, 6.5rem)',
              fontWeight: 900,
              lineHeight: 1.05,
              marginBottom: '1.5rem',
              letterSpacing: '-0.04em',
            }}
          >
            We Build{' '}
            <span style={{ color: 'var(--color-accent)', display: 'block' }}>Digital Products</span>
            That Scale.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.2rem)',
              color: 'var(--color-text-secondary)',
              maxWidth: '560px',
              lineHeight: 1.75,
              marginBottom: '2.5rem',
            }}
          >
            From AI/ML systems to full-stack web and mobile apps — we partner with ambitious companies to architect, build, and launch world-class software.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
          >
            <Link to="/contact" className="btn-primary" style={{ fontSize: '1rem', padding: '1rem 2.25rem' }}>
              Start a Project <RiArrowRightLine size={18} />
            </Link>
            <Link to="/portfolio" className="btn-secondary" style={{ fontSize: '1rem', padding: '1rem 2.25rem' }}>
              <RiPlayCircleLine size={18} /> View Our Work
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            style={{ display: 'flex', gap: '3rem', marginTop: '4rem', flexWrap: 'wrap' }}
          >
            {[['50+', 'Projects Delivered'], ['98%', 'Client Satisfaction'], ['12+', 'Industries Served'], ['5yr', 'In Business']].map(([val, label]) => (
              <div key={label}>
                <div style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--color-accent)' }}>{val}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.2rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '200px',
        background: 'linear-gradient(transparent, var(--color-bg-primary))',
        pointerEvents: 'none',
      }} />
    </section>
  )
}

// ─── SERVICES PREVIEW ────────────────────────────────────────────────────────
function ServicesPreview() {
  return (
    <section className="section-padding">
      <div className="container">
        <AnimatedSection>
          <span className="section-label">What We Do</span>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800, marginBottom: '1rem', maxWidth: '560px' }}>
            Full-spectrum digital engineering
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', maxWidth: '500px', marginBottom: '3.5rem', lineHeight: 1.7 }}>
            We cover every layer of the modern technology stack — strategy, design, engineering, and delivery.
          </p>
        </AnimatedSection>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
          {services.map((svc, i) => (
            <AnimatedSection key={svc.title} delay={i * 0.1}>
              <Link to="/services" style={{ textDecoration: 'none', display: 'block' }}>
                <div
                  className="glass-card card-hover"
                  style={{ padding: '2rem', cursor: 'pointer', position: 'relative', overflow: 'hidden', height: '100%' }}
                >
                  <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
                    background: `linear-gradient(90deg, transparent, ${svc.color}, transparent)`,
                  }} />
                  <div style={{
                    width: '52px', height: '52px',
                    background: 'rgba(229,9,20,0.1)',
                    borderRadius: '12px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: '1.25rem',
                  }}>
                    <svc.icon size={26} color="var(--color-accent)" />
                  </div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.75rem', fontFamily: 'var(--font-heading)' }}>{svc.title}</h3>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: 1.65 }}>{svc.desc}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-accent)', fontSize: '0.85rem', fontWeight: 600, marginTop: '1.25rem' }}>
                    Learn more <RiArrowRightLine size={15} />
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── FEATURED PROJECTS ───────────────────────────────────────────────────────
function FeaturedProjects() {
  const [active, setActive] = useState(0)

  return (
    <section className="section-padding" style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="container">
        <AnimatedSection>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '3rem' }}>
            <div>
              <span className="section-label">Featured Work</span>
              <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800 }}>Projects that define us</h2>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button onClick={() => setActive(a => (a - 1 + projects.length) % projects.length)}
                style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--color-accent)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
              ><RiArrowLeftSLine size={20} /></button>
              <button onClick={() => setActive(a => (a + 1) % projects.length)}
                style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--color-accent)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
              ><RiArrowRightSLine size={20} /></button>
            </div>
          </div>
        </AnimatedSection>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {projects.map((proj, i) => (
            <AnimatedSection key={proj.id} delay={i * 0.1}>
              <Link to={`/portfolio/${proj.id}`} style={{ textDecoration: 'none', display: 'block' }}>
                <motion.div
                  className="glass-card"
                  whileHover={{ y: -10, boxShadow: `0 30px 80px rgba(0,0,0,0.5), 0 0 40px ${proj.accent}18` }}
                  transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                  style={{ overflow: 'hidden', cursor: 'pointer' }}
                >
                  {/* Project Visual */}
                  <div style={{ height: '200px', background: proj.gradient, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: `${proj.accent}20`, border: `1px solid ${proj.accent}40`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <RiCodeSSlashLine size={28} color={proj.accent} />
                    </div>
                    <span style={{ position: 'absolute', top: '1rem', right: '1rem', background: `${proj.accent}20`, border: `1px solid ${proj.accent}40`, color: proj.accent, fontSize: '0.7rem', fontWeight: 700, padding: '0.25rem 0.75rem', borderRadius: '20px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                      {proj.category}
                    </span>
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700, fontFamily: 'var(--font-heading)', marginBottom: '0.5rem' }}>{proj.title}</h3>
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem', lineHeight: 1.6 }}>{proj.desc}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: proj.accent, fontSize: '0.85rem', fontWeight: 600, marginTop: '1rem' }}>
                      View Case Study <RiArrowRightLine size={15} />
                    </div>
                  </div>
                </motion.div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── CLIENT LOGOS ────────────────────────────────────────────────────────────
function ClientLogos() {
  return (
    <section style={{ padding: '60px 0', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container">
        <AnimatedSection>
          <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '2.5rem' }}>
            Trusted by industry leaders
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center', alignItems: 'center' }}>
            {clients.map(client => (
              <motion.div
                key={client}
                whileHover={{ scale: 1.05 }}
                style={{
                  padding: '0.75rem 2rem',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '10px',
                  color: 'var(--color-text-muted)',
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  transition: 'all 0.3s ease',
                  cursor: 'default',
                  fontFamily: 'var(--font-heading)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = '#fff'
                  e.currentTarget.style.borderColor = 'rgba(229,9,20,0.3)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = 'var(--color-text-muted)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                }}
              >
                {client}
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

// ─── TESTIMONIALS PREVIEW ─────────────────────────────────────────────────────
function TestimonialsPreview() {
  const [idx, setIdx] = useState(0)
  const t = testimonials[idx]

  useEffect(() => {
    const timer = setInterval(() => setIdx(i => (i + 1) % testimonials.length), 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="section-padding bg-section-gradient">
      <div className="container">
        <AnimatedSection>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span className="section-label" style={{ justifyContent: 'center' }}>Testimonials</span>
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800 }}>What our clients say</h2>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <div style={{ maxWidth: '720px', margin: '0 auto' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="glass-card"
                style={{ padding: '3rem', textAlign: 'center' }}
              >
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.25rem', marginBottom: '1.5rem' }}>
                  {Array(t.rating).fill(0).map((_, i) => <RiStarFill key={i} size={18} color="var(--color-accent)" />)}
                </div>
                <p style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)', lineHeight: 1.7, color: 'rgba(255,255,255,0.85)', fontStyle: 'italic', marginBottom: '2rem' }}>
                  "{t.text}"
                </p>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1rem', fontFamily: 'var(--font-heading)' }}>{t.name}</div>
                  <div style={{ color: 'var(--color-accent)', fontSize: '0.85rem', marginTop: '0.25rem' }}>{t.role}</div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setIdx(i)}
                  style={{
                    width: i === idx ? '28px' : '8px', height: '8px',
                    borderRadius: '4px',
                    background: i === idx ? 'var(--color-accent)' : 'rgba(255,255,255,0.2)',
                    border: 'none', cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                />
              ))}
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <Link to="/testimonials" className="btn-secondary">View All Testimonials</Link>
        </AnimatedSection>
      </div>
    </section>
  )
}

// ─── CTA BANNER ──────────────────────────────────────────────────────────────
function CTABanner() {
  return (
    <section style={{ padding: '100px 0' }}>
      <div className="container">
        <AnimatedSection>
          <div style={{
            position: 'relative',
            padding: 'clamp(3rem, 6vw, 5rem)',
            borderRadius: '24px',
            overflow: 'hidden',
            background: 'linear-gradient(135deg, #1a0202 0%, #0f0101 50%, #1a0202 100%)',
            border: '1px solid rgba(229,9,20,0.2)',
            textAlign: 'center',
          }} className="pulse-glow">
            <div style={{
              position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
              width: '600px', height: '300px',
              background: 'radial-gradient(ellipse, rgba(229,9,20,0.15) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, marginBottom: '1rem', position: 'relative', zIndex: 1 }}>
              Ready to build something{' '}
              <span style={{ color: 'var(--color-accent)' }}>extraordinary?</span>
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem', maxWidth: '500px', margin: '0 auto 2.5rem', lineHeight: 1.7, position: 'relative', zIndex: 1 }}>
              Let's talk about your project. We'll craft a custom plan and bring it to life.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
              <Link to="/contact" className="btn-primary" style={{ fontSize: '1rem', padding: '1rem 2.25rem' }}>
                Start a Project <RiArrowRightLine size={18} />
              </Link>
              <Link to="/portfolio" className="btn-secondary" style={{ fontSize: '1rem', padding: '1rem 2.25rem', borderColor: 'rgba(229,9,20,0.3)' }}>
                See Our Portfolio
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      <title>ApexBuild — Digital Project Development Studio</title>
      <Hero />
      <ServicesPreview />
      <FeaturedProjects />
      <ClientLogos />
      <TestimonialsPreview />
      <CTABanner />
    </>
  )
}
