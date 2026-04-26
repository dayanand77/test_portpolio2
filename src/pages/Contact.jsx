import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import { RiSendPlaneLine, RiMailLine, RiPhoneLine, RiMapPinLine, RiCheckLine, RiTwitterFill, RiLinkedinLine, RiGithubLine, RiArrowRightLine } from 'react-icons/ri'

const contactInfo = [
  { icon: RiMailLine, label: 'Email', value: 'hello@apexbuild.io', href: 'mailto:hello@apexbuild.io' },
  { icon: RiPhoneLine, label: 'Phone', value: '+1 (555) 234-5678', href: 'tel:+15552345678' },
  { icon: RiMapPinLine, label: 'Location', value: '340 Pine Street, San Francisco, CA 94104', href: '#' },
]

const socials = [
  { icon: RiTwitterFill, href: '#', label: 'Twitter' },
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
      <section id="contact" style={{ paddingTop: '160px', paddingBottom: '100px', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '100%', background: 'radial-gradient(circle at 50% 0%, rgba(229,9,20,0.08) 0%, transparent 60%)', zIndex: 0 }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <AnimatedSection>
            <span className="section-label">Contact</span>
            <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', fontWeight: 900, maxWidth: '800px', lineHeight: 1, letterSpacing: '-0.04em' }}>
              Let's Build the <span className="text-gradient-red">Next Big Thing</span>
            </h1>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.25rem', maxWidth: '560px', marginTop: '2rem', lineHeight: 1.6, fontWeight: 500 }}>
              Tell us about your project. We'll respond within 24 hours with a plan tailored to your needs.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Main Content */}
      <section style={{ padding: '0 0 120px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem', alignItems: 'start' }}>

            {/* Left: Contact Info */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false }}
              variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            >
              <motion.div 
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
                }}
              >
                <h2 style={{ fontSize: '1.75rem', fontWeight: 800, fontFamily: 'var(--font-heading)', marginBottom: '2.5rem', color: '#fff' }}>Connect with us</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3.5rem' }}>
                  {contactInfo.map(({ icon: Icon, label, value, href }) => (
                    <motion.a 
                      whileHover={{ x: 10 }}
                      key={label} href={href} style={{ textDecoration: 'none', display: 'flex', gap: '1.25rem', alignItems: 'center', color: 'inherit' }}
                    >
                      <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: 'rgba(229,9,20,0.1)', border: '1px solid rgba(229,9,20,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 0 20px rgba(229,9,20,0.1)' }}>
                        <Icon size={22} color="var(--color-accent)" />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 800, marginBottom: '0.25rem' }}>{label}</div>
                        <div style={{ color: '#fff', fontSize: '1rem', fontWeight: 600 }}>{value}</div>
                      </div>
                    </motion.a>
                  ))}
                </div>

                {/* Social */}
                <div style={{ marginBottom: '3.5rem' }}>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '1.5rem' }}>Social Presence</p>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    {socials.map(({ icon: Icon, href, label }) => (
                      <motion.a 
                        key={label} href={href} aria-label={label}
                        whileHover={{ y: -5, background: 'rgba(229,9,20,0.15)', borderColor: 'var(--color-accent)', color: 'var(--color-accent)' }}
                        style={{ width: '52px', height: '52px', borderRadius: '14px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.6)', textDecoration: 'none', transition: 'all 0.3s ease' }}
                      >
                        <Icon size={22} />
                      </motion.a>
                    ))}
                  </div>
                </div>

                {/* Map Area */}
                <div className="glass-card" style={{ height: '240px', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div className="pulse-red" style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(229,9,20,0.1)', border: '1px solid var(--color-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <RiMapPinLine size={28} color="var(--color-accent)" />
                  </div>
                  <div style={{ color: 'var(--color-text-secondary)', fontSize: '1rem', textAlign: 'center', fontWeight: 500 }}>
                    San Francisco HQ<br />340 Pine Street, CA 94104
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right: Contact Form */}
            <div>
              <AnimatedSection delay={0.1}>
                <div className="glass-card glow-red-sm" style={{ padding: '3.5rem 2.5rem', position: 'relative' }}>
                  <div style={{ position: 'absolute', top: 0, left: '10%', right: '10%', height: '2px', background: 'linear-gradient(90deg, transparent, var(--color-accent), transparent)' }} />

                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        style={{ textAlign: 'center', padding: '3rem 0' }}
                      >
                        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(34,197,94,0.1)', border: '2px solid #22c55e', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem', boxShadow: '0 0 30px rgba(34,197,94,0.2)' }}>
                          <RiCheckLine size={40} color="#22c55e" />
                        </div>
                        <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: '2rem', marginBottom: '1rem', color: '#fff' }}>Message Received</h3>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem', lineHeight: 1.7, maxWidth: '400px', margin: '0 auto' }}>
                          Thanks for reaching out! We'll review your details and get back to you within 24 hours.
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div key="form">
                        <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: '1.75rem', marginBottom: '0.75rem', color: '#fff' }}>Project Brief</h2>
                        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', fontWeight: 600, marginBottom: '2.5rem' }}>Fill in the details to start your journey.</p>

                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div>
                              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-text-muted)', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Full Name</label>
                              <input name="name" type="text" placeholder="John Doe" value={form.name} onChange={handleChange} className="form-input" required />
                            </div>
                            <div>
                              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-text-muted)', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Work Email</label>
                              <input name="email" type="email" placeholder="john@company.com" value={form.email} onChange={handleChange} className="form-input" required />
                            </div>
                          </div>

                          <div>
                            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-text-muted)', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Industry / Company</label>
                            <input name="company" type="text" placeholder="Acme Inc." value={form.company} onChange={handleChange} className="form-input" />
                          </div>

                          <div>
                            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-text-muted)', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Project Category</label>
                            <div style={{ position: 'relative' }}>
                              <select name="service" value={form.service} onChange={handleChange} className="form-input" style={{ cursor: 'pointer', appearance: 'none' }}>
                                <option value="" style={{ background: '#0a0a0a' }}>Select a category...</option>
                                {services.map(s => <option key={s} value={s} style={{ background: '#0a0a0a' }}>{s}</option>)}
                              </select>
                              <RiArrowRightLine style={{ position: 'absolute', right: '1.25rem', top: '50%', transform: 'translateY(-50%) rotate(90deg)', pointerEvents: 'none', color: 'rgba(255, 255, 255, 0.6)' }} />
                            </div>
                          </div>

                          <div>
                            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-text-muted)', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Message / Goals</label>
                            <textarea
                              name="message"
                              placeholder="Describe your vision, timeline, and budget..."
                              value={form.message}
                              onChange={handleChange}
                              className="form-input"
                              required
                              rows={5}
                              style={{ resize: 'none' }}
                            />
                          </div>

                          <motion.button
                            type="submit"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            disabled={loading}
                            className="btn-primary"
                            style={{ width: '100%', justifyContent: 'center', marginTop: '1rem', height: '56px' }}
                          >
                            {loading ? (
                              <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1.5 }}>Processing Request...</motion.div>
                            ) : (
                              <>Initiate Project <RiSendPlaneLine size={20} /></>
                            )}
                          </motion.button>
                        </form>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
