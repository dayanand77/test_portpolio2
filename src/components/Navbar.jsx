import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { RiCodeSSlashLine } from 'react-icons/ri'

const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Portfolio', id: 'portfolio' },
  { label: 'Testimonials', id: 'testimonials' },
  { label: 'Blog', id: 'blog' },
  { label: 'Contact', id: 'contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)

      const sections = navLinks.map(link => document.getElementById(link.id))
      const scrollPos = window.scrollY + 120 

      sections.forEach((section, i) => {
        if (section && scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
          setActiveSection(navLinks[i].id)
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  const scrollToSection = (id) => {
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } else {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
    setMenuOpen(false)
  }

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 1000,
          transition: 'all 0.5s var(--transition-cinematic)',
          background: scrolled
            ? 'rgba(5,5,5,0.85)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent',
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: scrolled ? '64px' : '88px', transition: 'height 0.4s ease' }}>
          {/* Logo */}
          <Link to="/" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
            <div style={{
              width: '40px', height: '40px',
              background: 'var(--color-accent)',
              borderRadius: '10px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: scrolled ? '0 0 20px rgba(229,9,20,0.4)' : 'none',
              transition: 'all 0.4s ease'
            }}>
              <RiCodeSSlashLine size={24} color="#fff" />
            </div>
            <span style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 900,
              fontSize: '1.4rem',
              color: '#fff',
              letterSpacing: '-0.04em',
            }}>
              APEX<span style={{ color: 'var(--color-accent)' }}>BUILD</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} className="hide-mobile">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '8px',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  border: 'none',
                  cursor: 'pointer',
                  color: activeSection === link.id ? '#fff' : 'rgba(255,255,255,0.5)',
                  transition: 'all 0.3s var(--transition-cinematic)',
                  background: activeSection === link.id ? 'rgba(229,9,20,0.15)' : 'transparent',
                  position: 'relative'
                }}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.div 
                    layoutId="active-indicator"
                    style={{ position: 'absolute', bottom: '0', left: '15%', right: '15%', height: '2px', background: 'var(--color-accent)', borderRadius: '2px' }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* CTA + Burger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <button onClick={() => scrollToSection('contact')} className="btn-primary hide-mobile" style={{ padding: '0.7rem 1.75rem', fontSize: '0.85rem', borderRadius: '10px' }}>
              Start a Project
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="show-mobile"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '10px',
                padding: '0.6rem',
                cursor: 'pointer',
                color: '#fff',
                display: 'flex', alignItems: 'center',
              }}
              aria-label="Toggle menu"
            >
              {menuOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed',
              top: 0, right: 0, bottom: 0,
              width: 'min(300px, 80vw)',
              background: 'rgba(5,5,5,0.98)',
              backdropFilter: 'blur(30px)',
              borderLeft: '1px solid rgba(255,255,255,0.1)',
              zIndex: 999,
              display: 'flex',
              flexDirection: 'column',
              padding: '6rem 2rem 2rem',
              gap: '0.75rem',
            }}
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <button
                  onClick={() => scrollToSection(link.id)}
                  style={{
                    display: 'block',
                    width: '100%',
                    textAlign: 'left',
                    padding: '1rem',
                    borderRadius: '12px',
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    border: 'none',
                    cursor: 'pointer',
                    color: activeSection === link.id ? 'var(--color-accent)' : 'rgba(255,255,255,0.7)',
                    background: activeSection === link.id ? 'rgba(229,9,20,0.1)' : 'transparent',
                    transition: 'all 0.3s ease',
                  }}
                >
                  {link.label}
                </button>
              </motion.div>
            ))}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} style={{ marginTop: 'auto' }}>
              <button onClick={() => scrollToSection('contact')} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Start a Project
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
            style={{
              position: 'fixed', inset: 0, zIndex: 998,
              background: 'rgba(0,0,0,0.7)',
              backdropFilter: 'blur(4px)'
            }}
          />
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .hide-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 769px) {
          .hide-mobile { display: flex !important; }
          .show-mobile { display: none !important; }
        }
      `}</style>
    </>
  )
}
