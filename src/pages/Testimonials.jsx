import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import { RiStarFill, RiArrowLeftSLine, RiArrowRightSLine, RiArrowRightLine } from 'react-icons/ri'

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
    <div style={{ display: 'flex', gap: '0.2rem' }}>
      {Array(5).fill(0).map((_, i) => (
        <RiStarFill key={i} size={16} color={i < rating ? '#e50914' : 'rgba(255,255,255,0.15)'} />
      ))}
    </div>
  )
}

function TestimonialCard({ t, i }) {
  return (
    <AnimatedSection delay={i * 0.08}>
      <div className="glass-card card-hover" style={{ padding: '2rem', height: '100%', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, var(--color-accent), transparent)' }} />
        <StarRating rating={t.rating} />
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem', lineHeight: 1.75, margin: '1.25rem 0', fontStyle: 'italic', flex: 1 }}>
          "{t.text}"
        </p>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '1.25rem', marginTop: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
            <div style={{
              width: '44px', height: '44px', borderRadius: '50%', flexShrink: 0,
              background: 'linear-gradient(135deg, var(--color-accent), #800408)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 800, color: '#fff', fontFamily: 'var(--font-heading)', fontSize: '0.95rem',
            }}>
              {t.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', fontFamily: 'var(--font-heading)' }}>{t.name}</div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '0.78rem' }}>{t.role}</div>
            </div>
            <span style={{ marginLeft: 'auto', background: 'rgba(229,9,20,0.08)', border: '1px solid rgba(229,9,20,0.2)', color: 'var(--color-accent)', fontSize: '0.7rem', fontWeight: 600, padding: '0.2rem 0.6rem', borderRadius: '4px' }}>
              {t.project}
            </span>
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}

export default function Testimonials() {
  return (
    <>
      <title>Testimonials — ApexBuild</title>

      {/* Hero */}
      <section style={{ paddingTop: '140px', paddingBottom: '80px', position: 'relative' }} className="bg-hero-gradient">
        <div className="container">
          <AnimatedSection>
            <span className="section-label">Client Reviews</span>
            <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 900, maxWidth: '700px', lineHeight: 1.08 }}>
              Don't take our word <span style={{ color: 'var(--color-accent)' }}>for it</span>
            </h1>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem', maxWidth: '520px', marginTop: '1.25rem', lineHeight: 1.7 }}>
              Hear from the companies and leaders we've had the privilege to work with.
            </p>
          </AnimatedSection>
          {/* Aggregate Rating */}
          <AnimatedSection delay={0.2} style={{ marginTop: '2.5rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '1rem 1.5rem' }}>
              <div>
                <div style={{ fontSize: '2.5rem', fontWeight: 900, fontFamily: 'var(--font-heading)', color: 'var(--color-accent)', lineHeight: 1 }}>5.0</div>
                <div style={{ display: 'flex', gap: '0.2rem', marginTop: '0.25rem' }}>
                  {Array(5).fill(0).map((_, i) => <RiStarFill key={i} size={14} color="#e50914" />)}
                </div>
              </div>
              <div style={{ width: '1px', height: '40px', background: 'rgba(255,255,255,0.1)' }} />
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>98% Satisfaction</div>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '0.2rem' }}>Across 50+ projects</div>
              </div>
            </div>
          </AnimatedSection>
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '100px', background: 'linear-gradient(transparent, var(--color-bg-primary))', pointerEvents: 'none' }} />
      </section>

      {/* Testimonials Grid */}
      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.name} t={t} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '60px 0 100px' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <AnimatedSection>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 800, marginBottom: '1rem' }}>
              Ready to become our next success story?
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>Let's talk about your project.</p>
            <Link to="/contact" className="btn-primary" style={{ fontSize: '1rem', padding: '1rem 2.5rem' }}>
              Start a Project <RiArrowRightLine size={18} />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
