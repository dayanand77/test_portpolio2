import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import { 
  RiArrowRightLine, RiPlayCircleLine
} from 'react-icons/ri'

// Import all page components
import About from './About'
import Services from './Services'
import Portfolio from './Portfolio'
import Testimonials from './Testimonials'
import Blog from './Blog'
import Contact from './Contact'

// ─── LOCAL COMPONENTS (Preserved from original Home) ─────────────────────────
function Hero() {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 500], [0, 200])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  return (
    <section id="home" style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      position: 'relative', 
      overflow: 'hidden',
      paddingTop: '80px',
      background: 'var(--color-bg-primary)'
    }}>
      {/* Cinematic Background Layers */}
      <motion.div style={{ y: y1, opacity }} className="absolute-inset">
        <div style={{
          position: 'absolute', top: '-10%', left: '10%', width: '60vw', height: '60vw',
          background: 'radial-gradient(circle, rgba(229,9,20,0.12) 0%, transparent 70%)',
          filter: 'blur(80px)', zIndex: 0
        }} />
        <div style={{
          position: 'absolute', bottom: '10%', right: '5%', width: '40vw', height: '40vw',
          background: 'radial-gradient(circle, rgba(229,9,20,0.08) 0%, transparent 70%)',
          filter: 'blur(100px)', zIndex: 0
        }} />
      </motion.div>
      
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <AnimatedSection>
          <div style={{ overflow: 'hidden' }}>
            <motion.span 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              style={{ 
                color: 'var(--color-accent)', 
                fontSize: '0.85rem', 
                fontWeight: 800, 
                letterSpacing: '0.3em', 
                textTransform: 'uppercase',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}
            >
              <span style={{ width: '40px', height: '2px', background: 'var(--color-accent)' }} />
              Next-Gen Project Studio
            </motion.span>
          </div>
          
          <h1 style={{ 
            fontSize: 'clamp(3rem, 10vw, 6rem)', 
            lineHeight: 0.95, 
            fontWeight: 900, 
            marginBottom: '2rem',
            letterSpacing: '-0.04em',
            maxWidth: '1000px',
            textTransform: 'uppercase'
          }}>
            Building the <span className="text-gradient-red" style={{ display: 'block' }}>Digital Future</span>
          </h1>
          
          <p style={{ 
            fontSize: 'clamp(1.1rem, 2vw, 1.4rem)', 
            color: 'var(--color-text-secondary)', 
            maxWidth: '600px', 
            lineHeight: 1.5, 
            marginBottom: '3rem',
            fontWeight: 500
          }}>
            From AI-driven platforms to scalable mobile ecosystems, we engineer high-performance solutions that define industries.
          </p>
          
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }} className="mobile-stack">
            <a href="#contact" className="btn-primary">
              Start a Project <RiArrowRightLine size={20} />
            </a>
            <a href="#portfolio" className="btn-secondary">
              View Our Work <RiPlayCircleLine size={20} />
            </a>
          </div>
        </AnimatedSection>
      </div>

      {/* Hero Bottom Mask */}
      <div style={{ 
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '20vh',
        background: 'linear-gradient(to top, var(--color-bg-primary) 0%, transparent 100%)',
        zIndex: 2
      }} />
    </section>
  )
}

const clients = ['Google', 'Microsoft', 'NVIDIA', 'Netflix', 'Amazon', 'Meta']

function ClientLogos() {
  return (
    <section style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)', position: 'relative', zIndex: 3 }}>
      <div className="container">
        <AnimatedSection>
          <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '3rem' }}>
            Trusted by industry leaders
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', justifyContent: 'center', alignItems: 'center', opacity: 0.6 }}>
            {clients.map(client => (
              <motion.div 
                key={client} 
                whileHover={{ scale: 1.1, opacity: 1, color: 'var(--color-accent)' }}
                style={{ 
                  color: 'var(--color-text-secondary)',
                  fontSize: '1.25rem',
                  fontWeight: 900,
                  letterSpacing: '0.05em',
                  transition: 'all 0.3s ease',
                  cursor: 'default',
                  fontFamily: 'var(--font-heading)',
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

// ─── MASTER HOME PAGE ────────────────────────────────────────────────────────
export default function Home() {
  return (
    <div className="single-page-layout">
      <Hero />
      <ClientLogos />
      <About />
      <div style={{ background: 'var(--color-bg-secondary)' }}>
        <Services />
      </div>
      <Portfolio />
      <Testimonials />
      <Blog />
      <Contact />
    </div>
  )
}
