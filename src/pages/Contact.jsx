import { useState } from 'react'
import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import { RiSendPlaneLine, RiMailLine, RiPhoneLine, RiMapPinLine, RiCheckLine, RiTwitterXLine, RiLinkedinLine, RiGithubLine } from 'react-icons/ri'

const contactInfo = [
  { icon: RiMailLine, label: 'Email', value: 'hello@apexbuild.io', href: 'mailto:hello@apexbuild.io' },
  { icon: RiPhoneLine, label: 'Phone', value: '+1 (555) 234-5678', href: 'tel:+15552345678' },
  { icon: RiMapPinLine, label: 'Location', value: '340 Pine Street, San Francisco, CA 94104', href: '#' },
]

const socials = [
  { icon: RiTwitterXLine, href: '#', label: 'Twitter' },
  { icon: RiLinkedinLine, href: '#', label: 'LinkedIn' },
  { icon: RiGithubLine, href: '#', label: 'GitHub' },
]

const services = ['AI & Machine Learning', 'Web Application', 'Mobile App', 'Cloud Solutions', 'Other']

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <>
      <title>Contact — ApexBuild</title>

      {/* Hero */}
      <section style={{ paddingTop: '140px', paddingBottom: '80px', position: 'relative' }} className="bg-hero-gradient">
        <div className="container">
          <AnimatedSection>
            <span className="section-label">Get In Touch</span>
            <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 900, maxWidth: '700px', lineHeight: 1.08 }}>
              Let's build something <span style={{ color: 'var(--color-accent)' }}>great together</span>
            </h1>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem', maxWidth: '520px', marginTop: '1.25rem', lineHeight: 1.7 }}>
              Tell us about your project. We'll respond within 24 hours with a plan tailored to your needs.
            </p>
          </AnimatedSection>
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '100px', background: 'linear-gradient(transparent, var(--color-bg-primary))', pointerEvents: 'none' }} />
      </section>

      {/* Main Content */}
      <section style={{ padding: '0 0 100px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem', alignItems: 'start' }}>

            {/* Left: Contact Info */}
            <div>
              <AnimatedSection>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-heading)', marginBottom: '2rem' }}>Contact Information</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2.5rem' }}>
                  {contactInfo.map(({ icon: Icon, label, value, href }) => (
                    <a key={label} href={href} style={{ textDecoration: 'none', display: 'flex', gap: '1rem', alignItems: 'flex-start', color: 'inherit' }}>
                      <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: 'rgba(229,9,20,0.1)', border: '1px solid rgba(229,9,20,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Icon size={20} color="var(--color-accent)" />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginBottom: '0.25rem' }}>{label}</div>
                        <div style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.95rem', lineHeight: 1.5 }}>{value}</div>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Social */}
                <div>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>Follow us</p>
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    {socials.map(({ icon: Icon, href, label }) => (
                      <a key={label} href={href} aria-label={label}
                        style={{ width: '44px', height: '44px', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-secondary)', textDecoration: 'none', transition: 'all 0.3s ease' }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(229,9,20,0.12)'; e.currentTarget.style.borderColor = 'var(--color-accent)'; e.currentTarget.style.color = 'var(--color-accent)' }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'var(--color-text-secondary)' }}
                      >
                        <Icon size={18} />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Map Placeholder */}
                <div style={{ marginTop: '2.5rem', borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <div style={{
                    height: '220px',
                    background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 100%)',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.75rem',
                  }}>
                    <RiMapPinLine size={36} color="var(--color-accent)" />
                    <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', textAlign: 'center', padding: '0 2rem' }}>
                      340 Pine Street<br />San Francisco, CA 94104
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* Right: Contact Form */}
            <div>
              <AnimatedSection delay={0.1}>
                <div className="glass-card" style={{ padding: '2.5rem', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, var(--color-accent), transparent)' }} />

                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      style={{ textAlign: 'center', padding: '2rem 0' }}
                    >
                      <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: 'rgba(34,197,94,0.15)', border: '2px solid rgba(34,197,94,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                        <RiCheckLine size={36} color="#22c55e" />
                      </div>
                      <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.5rem', marginBottom: '0.75rem' }}>Message Sent!</h3>
                      <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                        Thanks for reaching out. We'll review your project details and get back to you within 24 hours.
                      </p>
                    </motion.div>
                  ) : (
                    <>
                      <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.5rem', marginBottom: '0.5rem' }}>Tell us about your project</h2>
                      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginBottom: '2rem' }}>We'll get back to you within 24 hours.</p>

                      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                          <div>
                            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Name *</label>
                            <input name="name" type="text" placeholder="Alex Rivera" value={form.name} onChange={handleChange} className="form-input" required />
                          </div>
                          <div>
                            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Email *</label>
                            <input name="email" type="email" placeholder="alex@company.com" value={form.email} onChange={handleChange} className="form-input" required />
                          </div>
                        </div>

                        <div>
                          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Company</label>
                          <input name="company" type="text" placeholder="Your Company" value={form.company} onChange={handleChange} className="form-input" />
                        </div>

                        <div>
                          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Service Interested In</label>
                          <select name="service" value={form.service} onChange={handleChange} className="form-input" style={{ cursor: 'pointer', appearance: 'none' }}>
                            <option value="" style={{ background: '#1a1a1a' }}>Select a service...</option>
                            {services.map(s => <option key={s} value={s} style={{ background: '#1a1a1a' }}>{s}</option>)}
                          </select>
                        </div>

                        <div>
                          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Message *</label>
                          <textarea
                            name="message"
                            placeholder="Tell us about your project, goals, timeline, and budget..."
                            value={form.message}
                            onChange={handleChange}
                            className="form-input"
                            required
                            rows={5}
                            style={{ resize: 'vertical' }}
                          />
                        </div>

                        <motion.button
                          type="submit"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          disabled={loading}
                          className="btn-primary"
                          style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '1rem', opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
                        >
                          {loading ? (
                            <>Sending<span style={{ display: 'inline-block', marginLeft: '0.5rem', animation: 'pulse-glow 1s ease infinite' }}>...</span></>
                          ) : (
                            <>Send Message <RiSendPlaneLine size={18} /></>
                          )}
                        </motion.button>
                      </form>
                    </>
                  )}
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
