import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import { RiStarFill, RiArrowRightLine } from 'react-icons/ri'

const testimonials = [
  { name: 'Sarah Mitchell', role: 'CTO, NeuralPay', company: 'NeuralPay', rating: 5, text: 'ApexBuild transformed our fraud detection system from a liability into a competitive advantage. Their AI expertise is genuinely world-class. The team was proactive, transparent, and delivered ahead of schedule.', project: 'AI Fraud Detection Engine' },
  { name: 'James Okonkwo', role: 'CEO, FleetWave', company: 'FleetWave', rating: 5, text: 'Our logistics platform was delivered in record time without compromising quality. ApexBuild understands complex business requirements and translates them into elegant, scalable engineering. Highly recommended.', project: 'Fleet Management SaaS' },
  { name: 'Priya Sharma', role: 'Product Lead, HealthVault', company: 'HealthVault', rating: 5, text: 'Working with ApexBuild felt like having an elite in-house team. They navigated HIPAA compliance, complex FHIR integrations, and React Native — all while keeping the user experience beautiful and intuitive.', project: 'Mobile Health Records App' },
  { name: 'David Lim', role: 'VP Engineering, CloudOps', company: 'CloudOps', rating: 5, text: 'The cloud management platform they built saved us over $4M in the first year. The AI-driven cost optimization features alone justified the entire project investment in under 3 months.', project: 'Cloud Management Platform' },
  { name: 'Nia Johnson', role: 'Founder, TalkBot AI', company: 'TalkBot', rating: 5, text: 'ApexBuild built our conversational AI platform from scratch. Their understanding of LLM architectures and product nuances is exceptional. We now power 1M+ customer conversations per month.', project: 'Conversational AI Platform' },
  { name: 'Marcus Webb', role: 'CTO, ShopStream', company: 'ShopStream', rating: 5, text: 'Live commerce is technically demanding — WebRTC, real-time bidding, embedded payments. ApexBuild handled it all beautifully. Our platform launched on time and handled 50K concurrent viewers on day one.', project: 'Live Commerce Platform' },
]

function StarRating({ rating }) {
  return (
    <div style={{ display: 'flex', gap: '0.25rem' }}>
      {Array(5).fill(0).map((_, i) => (
        <RiStarFill key={i} size={16} color={i < rating ? 'var(--color-accent)' : 'rgba(255,255,255,0.1)'} />
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <>
      <title>Testimonials — ApexBuild</title>

      {/* Hero */}
      <section id="testimonials" style={{ paddingTop: '160px', paddingBottom: '100px', position: 'relative' }}>
        <div className="container">
          <AnimatedSection>
            <span className="section-label">Validation</span>
            <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', fontWeight: 900, maxWidth: '800px', lineHeight: 1, letterSpacing: '-0.04em' }}>
              Trusted by <span className="text-gradient-red">Industry</span> Leaders
            </h1>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.25rem', maxWidth: '560px', marginTop: '2rem', lineHeight: 1.6, fontWeight: 500 }}>
              Hear from the companies and leaders we've had the privilege to work with.
            </p>
          </AnimatedSection>

          {/* Aggregate Rating */}
          <AnimatedSection delay={0.2} style={{ marginTop: '4rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: '1.5rem 2.5rem', boxShadow: '0 10px 40px rgba(0,0,0,0.3)', width: 'fit-content' }} className="mobile-stack">
              <div>
                <div style={{ fontSize: '3rem', fontWeight: 900, fontFamily: 'var(--font-heading)', color: 'var(--color-accent)', lineHeight: 1 }}>5.0</div>
                <div style={{ display: 'flex', gap: '0.3rem', marginTop: '0.5rem' }}>
                  {Array(5).fill(0).map((_, i) => <RiStarFill key={i} size={16} color="var(--color-accent)" />)}
                </div>
              </div>
              <div style={{ width: '1px', height: '60px', background: 'rgba(255,255,255,0.1)' }} className="hide-mobile" />
              <div>
                <div style={{ fontWeight: 800, fontSize: '1.25rem', color: '#fff' }}>98% CSAT Score</div>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '0.4rem', fontWeight: 600 }}>Across 50+ Global Enterprise Projects</div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section-padding" style={{ background: 'var(--color-bg-secondary)' }}>
        <div className="container">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '2rem' }}
          >
            {testimonials.map((t, i) => (
              <motion.div 
                key={t.name}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
                }}
              >
                <div className="glass-card card-hover" style={{ padding: '3rem', height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
                  <StarRating rating={t.rating} />
                  <p style={{ color: '#fff', fontSize: '1.1rem', lineHeight: 1.8, margin: '2rem 0', fontWeight: 500, flex: 1, opacity: 0.9 }}>
                    "{t.text}"
                  </p>
                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '2rem', marginTop: 'auto' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{
                        width: '56px', height: '56px', borderRadius: '50%', flexShrink: 0,
                        background: 'linear-gradient(135deg, var(--color-accent), #800408)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 900, color: '#fff', fontFamily: 'var(--font-heading)', fontSize: '1.25rem',
                        boxShadow: '0 4px 15px rgba(229,9,20,0.3)'
                      }}>
                        {t.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 800, fontSize: '1rem', color: '#fff', fontFamily: 'var(--font-heading)' }}>{t.name}</div>
                        <div style={{ color: 'var(--color-accent)', fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.2rem' }}>{t.role}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '120px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <AnimatedSection>
            <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 900, marginBottom: '1.5rem', letterSpacing: '-0.03em' }}>
              Your Success Starts <span className="text-gradient-red">Here</span>
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem', marginBottom: '3rem', maxWidth: '500px', margin: '0 auto 3rem' }}>
              Let's join forces and build a digital solution that sets you apart.
            </p>
            <a href="#contact" className="btn-primary">
              Start a Project <RiArrowRightLine size={20} />
            </a>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
