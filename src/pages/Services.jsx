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
      <section id="services" style={{ paddingTop: '140px', paddingBottom: '80px', position: 'relative' }} className="bg-hero-gradient">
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
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: '-100px' }}
            variants={{
              visible: { transition: { staggerChildren: 0.15 } }
            }}
            style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
          >
            {services.map((svc, i) => (
              <motion.div 
                key={svc.title}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
                }}
              >
                <div className="glass-card card-hover service-card-grid" style={{ padding: 'clamp(2rem, 4vw, 3rem)', gap: '2rem', alignItems: 'start', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: 'var(--color-accent)', opacity: 0.3 }} />
                  <div style={{ width: '64px', height: '64px', background: 'rgba(229,9,20,0.1)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '1px solid rgba(229,9,20,0.2)' }}>
                    <svc.icon size={32} color="var(--color-accent)" />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-heading)', marginBottom: '0.75rem', color: '#fff' }}>{svc.title}</h3>
                    <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.75, marginBottom: '1.5rem', maxWidth: '600px', fontSize: '1.05rem' }}>{svc.desc}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                      {svc.items.map(item => (
                        <span key={item} style={{
                          padding: '0.4rem 1rem', borderRadius: '30px', fontSize: '0.8rem', fontWeight: 700,
                          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.7)',
                          letterSpacing: '0.03em', transition: 'all 0.3s ease'
                        }} className="tag-hover">{item}</span>
                      ))}
                    </div>
                  </div>
                  <a href="#contact" className="btn-primary" style={{ flexShrink: 0, whiteSpace: 'nowrap' }}>
                    Get Started <RiArrowRightLine size={18} />
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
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

          <div style={{ position: 'relative' }}>
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false }}
              variants={{
                visible: { transition: { staggerChildren: 0.1 } }
              }}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem' }}
            >
              {steps.map((step, i) => (
                <motion.div 
                  key={step.step}
                  variants={{
                    hidden: { opacity: 0, scale: 0.9 },
                    visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } }
                  }}
                  whileHover={{ y: -12, scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  style={{ textAlign: 'center', padding: '2.5rem 1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)' }}
                >
                  <div style={{
                    width: '80px', height: '80px', borderRadius: '50%', margin: '0 auto 1.5rem',
                    background: 'rgba(229,9,20,0.1)', border: '2px solid rgba(229,9,20,0.3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    position: 'relative',
                    boxShadow: '0 0 30px rgba(229,9,20,0.1)'
                  }}>
                    <step.icon size={32} color="var(--color-accent)" />
                    <div style={{
                      position: 'absolute', top: '-5px', right: '-5px',
                      width: '28px', height: '28px', borderRadius: '50%',
                      background: 'var(--color-accent)', fontSize: '0.75rem', fontWeight: 900, color: '#fff',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: 'var(--font-heading)',
                      boxShadow: '0 4px 10px rgba(229,9,20,0.4)'
                    }}>{i + 1}</div>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.1rem', marginBottom: '0.75rem', color: '#fff' }}>{step.title}</h3>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: 1.7 }}>{step.desc}</p>
                </motion.div>
              ))}
            </motion.div>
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
