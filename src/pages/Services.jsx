import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import {
  RiBrainLine, RiCodeSSlashLine, RiSmartphoneLine, RiCloudLine,
  RiArrowRightLine, RiLightbulbLine, RiPencilRulerLine, RiCodeLine,
  RiTestTubeLine, RiRocketLine
} from 'react-icons/ri'

const services = [
  {
    icon: RiBrainLine, title: 'AI & Machine Learning',
    desc: 'We design and deploy intelligent systems — from predictive models to LLM-powered assistants, computer vision, and NLP pipelines. Our AI solutions transform raw data into strategic advantage.',
    items: ['Custom ML Models', 'LLM / Generative AI', 'Computer Vision', 'NLP & Chatbots', 'Data Engineering'],
  },
  {
    icon: RiCodeSSlashLine, title: 'Web Applications',
    desc: 'Full-stack web platforms built with modern frameworks — React, Next.js, Node.js, and more. We prioritize performance, accessibility, and scalability from the ground up.',
    items: ['SaaS Platforms', 'E-commerce', 'Admin Dashboards', 'APIs & Microservices', 'CMS Integration'],
  },
  {
    icon: RiSmartphoneLine, title: 'Mobile Applications',
    desc: 'Native iOS/Android and cross-platform apps using React Native and Flutter. We build beautiful, high-performance mobile experiences that users love.',
    items: ['iOS & Android', 'React Native', 'Flutter', 'Offline-first Apps', 'Push Notifications'],
  },
  {
    icon: RiCloudLine, title: 'Cloud Solutions',
    desc: 'End-to-end cloud architecture, DevOps automation, and infrastructure management on AWS, GCP, and Azure. We build infra that is secure, scalable, and cost-optimized.',
    items: ['AWS / GCP / Azure', 'CI/CD Pipelines', 'Kubernetes & Docker', 'Serverless', 'Security & Compliance'],
  },
]

const steps = [
  { icon: RiLightbulbLine, step: '01', title: 'Discovery & Idea', desc: 'We deep dive into your vision, goals, and constraints. We map out the scope, risks, and opportunity.' },
  { icon: RiPencilRulerLine, step: '02', title: 'Design & Prototype', desc: 'User research, wireframes, and high-fidelity prototypes crafted in Figma. You see it before it\'s built.' },
  { icon: RiCodeLine, step: '03', title: 'Development', desc: 'Agile sprints, clean code, and weekly demos. Full transparency throughout every iteration.' },
  { icon: RiTestTubeLine, step: '04', title: 'Testing & QA', desc: 'Rigorous unit, integration, and user-acceptance testing. We ship only what passes our quality bar.' },
  { icon: RiRocketLine, step: '05', title: 'Deployment', desc: 'Smooth launch with zero-downtime deployment, monitoring setup, and handover documentation.' },
]

export default function Services() {
  return (
    <>
      <title>Services — ApexBuild</title>

      {/* Page Hero */}
      <section style={{ paddingTop: '140px', paddingBottom: '80px', position: 'relative' }} className="bg-hero-gradient">
        <div className="container">
          <AnimatedSection>
            <span className="section-label">Services</span>
            <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 900, maxWidth: '700px', lineHeight: 1.08 }}>
              Everything you need to <span style={{ color: 'var(--color-accent)' }}>ship great software</span>
            </h1>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem', maxWidth: '540px', marginTop: '1.25rem', lineHeight: 1.7 }}>
              From ideation to deployment — we cover every stage of the product development lifecycle with world-class expertise.
            </p>
          </AnimatedSection>
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '100px', background: 'linear-gradient(transparent, var(--color-bg-primary))', pointerEvents: 'none' }} />
      </section>

      {/* Service Cards */}
      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {services.map((svc, i) => (
              <AnimatedSection key={svc.title} delay={i * 0.1}>
                <div className="glass-card card-hover" style={{ padding: 'clamp(2rem, 4vw, 3rem)', display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: '2rem', alignItems: 'start' }}>
                  <div style={{ width: '64px', height: '64px', background: 'rgba(229,9,20,0.1)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <svc.icon size={32} color="var(--color-accent)" />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-heading)', marginBottom: '0.75rem' }}>{svc.title}</h3>
                    <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.75, marginBottom: '1.25rem', maxWidth: '540px' }}>{svc.desc}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {svc.items.map(item => (
                        <span key={item} style={{
                          padding: '0.3rem 0.85rem', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 600,
                          background: 'rgba(229,9,20,0.08)', border: '1px solid rgba(229,9,20,0.2)', color: 'var(--color-accent)',
                          letterSpacing: '0.02em',
                        }}>{item}</span>
                      ))}
                    </div>
                  </div>
                  <Link to="/contact" className="btn-primary" style={{ flexShrink: 0, whiteSpace: 'nowrap' }}>
                    Get Started <RiArrowRightLine size={16} />
                  </Link>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="section-padding" style={{ background: 'rgba(255,255,255,0.01)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          <AnimatedSection style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-label" style={{ justifyContent: 'center' }}>Our Process</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 800 }}>How we work</h2>
            <p style={{ color: 'var(--color-text-secondary)', maxWidth: '480px', margin: '1rem auto 0', lineHeight: 1.7 }}>
              A battle-tested, transparent process refined across 50+ projects.
            </p>
          </AnimatedSection>

          {/* Steps */}
          <div style={{ position: 'relative' }}>
            {/* Connecting line */}
            <div style={{
              position: 'absolute', top: '40px', left: '10%', right: '10%', height: '2px',
              background: 'linear-gradient(90deg, transparent, var(--color-accent), transparent)',
              opacity: 0.3,
              display: 'none', // shown via media query logic below
            }} />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem' }}>
              {steps.map((step, i) => (
                <AnimatedSection key={step.step} delay={i * 0.12}>
                  <motion.div
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.3 }}
                    style={{ textAlign: 'center', padding: '2rem 1.25rem' }}
                  >
                    <div style={{
                      width: '72px', height: '72px', borderRadius: '50%', margin: '0 auto 1.25rem',
                      background: 'rgba(229,9,20,0.1)', border: '2px solid rgba(229,9,20,0.3)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      position: 'relative',
                    }}>
                      <step.icon size={28} color="var(--color-accent)" />
                      <div style={{
                        position: 'absolute', top: '-8px', right: '-8px',
                        width: '24px', height: '24px', borderRadius: '50%',
                        background: 'var(--color-accent)', fontSize: '0.65rem', fontWeight: 800, color: '#fff',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontFamily: 'var(--font-heading)',
                      }}>{i + 1}</div>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', marginBottom: '0.6rem' }}>{step.title}</h3>
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', lineHeight: 1.65 }}>{step.desc}</p>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <AnimatedSection>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 800, marginBottom: '1rem' }}>
              Ready to start your project?
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem', lineHeight: 1.7 }}>
              Let's discuss your needs and craft a proposal tailored to your goals.
            </p>
            <Link to="/contact" className="btn-primary" style={{ fontSize: '1rem', padding: '1rem 2.5rem' }}>
              Contact Us <RiArrowRightLine size={18} />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
