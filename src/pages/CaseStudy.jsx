import { useParams, Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import { RiArrowRightLine, RiArrowLeftLine, RiCodeSSlashLine } from 'react-icons/ri'

const caseStudies = {
  neuralpay: {
    title: 'NeuralPay', category: 'AI/ML', accent: '#e50914',
    gradient: 'linear-gradient(135deg, #1a0505 0%, #2d0808 100%)',
    tagline: 'Fraud detection at the speed of intelligence.',
    problem: 'NeuralPay was losing $2.3M annually to fraudulent transactions. Their rules-based system generated 40% false positives, creating friction for legitimate customers and requiring a 30-person manual review team.',
    solution: 'We built a real-time ML fraud detection engine using ensemble models (XGBoost + neural networks) trained on 200M+ historical transactions. A feature store was deployed on AWS, enabling sub-50ms inference at 10M+ transactions/day.',
    techStack: ['Python', 'TensorFlow', 'XGBoost', 'Apache Kafka', 'AWS SageMaker', 'React', 'PostgreSQL', 'Redis'],
    results: [
      { metric: '99.97%', label: 'Detection Accuracy' },
      { metric: '73%', label: 'False Positives Reduced' },
      { metric: '$2.1M', label: 'Annual Savings' },
      { metric: '<50ms', label: 'Inference Latency' },
    ],
    duration: '6 months',
    team: '8 engineers',
  },
  fleetwave: {
    title: 'FleetWave', category: 'Web App', accent: '#0ea5e9',
    gradient: 'linear-gradient(135deg, #050d1a 0%, #081a2d 100%)',
    tagline: 'Real-time logistics intelligence for modern fleets.',
    problem: 'FleetWave\'s clients managed 500+ vehicles using disconnected spreadsheets, causing route inefficiencies, missed maintenance, and costly breakdowns averaging $180K/year per enterprise client.',
    solution: 'A real-time SaaS platform with live GPS tracking, predictive maintenance alerts, and AI-powered route optimization. Built on Next.js with WebSocket-driven live maps and a multi-tenant architecture.',
    techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'WebSockets', 'Redis', 'AWS ECS', 'Mapbox GL', 'Prisma'],
    results: [
      { metric: '31%', label: 'Fuel Costs Reduced' },
      { metric: '500+', label: 'Vehicles Managed' },
      { metric: '99.9%', label: 'Platform Uptime' },
      { metric: '4.9★', label: 'App Store Rating' },
    ],
    duration: '5 months',
    team: '6 engineers',
  },
  healthvault: {
    title: 'HealthVault', category: 'Mobile', accent: '#22c55e',
    gradient: 'linear-gradient(135deg, #050a05 0%, #0a1a0a 100%)',
    tagline: 'HIPAA-compliant health records, reimagined.',
    problem: 'Healthcare providers needed a secure, modern alternative to outdated EHR systems. Patients lacked access to their own records, and clinicians wasted 2+ hours/day navigating clunky legacy tools.',
    solution: 'A HIPAA-compliant React Native app with AI-assisted diagnostics, FHIR-standard data exchange, biometric authentication, and offline-first architecture for clinics with poor connectivity.',
    techStack: ['React Native', 'GraphQL', 'FHIR R4', 'GCP Healthcare API', 'Firebase', 'TensorFlow Lite', 'TypeScript'],
    results: [
      { metric: '2hrs', label: 'Daily Time Saved/Clinician' },
      { metric: '50K+', label: 'Active Patients' },
      { metric: '100%', label: 'HIPAA Compliant' },
      { metric: '4.8★', label: 'User Rating' },
    ],
    duration: '8 months',
    team: '10 engineers',
  },
  cloudops: {
    title: 'CloudOps Pro', category: 'Cloud', accent: '#a855f7',
    gradient: 'linear-gradient(135deg, #0a0510 0%, #15082a 100%)',
    tagline: 'Enterprise cloud management with intelligence built in.',
    problem: 'An enterprise client was overspending $4M/year on cloud infrastructure due to idle resources, unoptimized instances, and lack of visibility across 15 AWS accounts and 3 GCP projects.',
    solution: 'A unified cloud management platform with AI-driven cost optimization, anomaly detection, automated rightsizing, and a real-time spend dashboard — deployed as a multi-cloud SaaS product.',
    techStack: ['Go', 'Terraform', 'Kubernetes', 'AWS SDK', 'GCP APIs', 'TimescaleDB', 'React', 'Grafana'],
    results: [
      { metric: '$4M', label: 'Annual Cloud Spend Saved' },
      { metric: '15', label: 'AWS Accounts Unified' },
      { metric: '40%', label: 'Cost Reduction Avg.' },
      { metric: '3min', label: 'Avg. Anomaly Alert Time' },
    ],
    duration: '7 months',
    team: '7 engineers',
  },
}

const defaultStudy = {
  title: 'Case Study', category: 'Project', accent: '#e50914',
  gradient: 'linear-gradient(135deg, #1a0505 0%, #2d0808 100%)',
  tagline: 'A deep dive into how we solve hard problems.',
  problem: 'The client faced significant technical and business challenges that required a tailored engineering approach.',
  solution: 'We designed and delivered a custom solution that addressed the core challenges using modern technology and best practices.',
  techStack: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
  results: [
    { metric: '10x', label: 'Performance Gain' },
    { metric: '98%', label: 'Client Satisfaction' },
    { metric: '50%', label: 'Cost Reduction' },
    { metric: '3mo', label: 'Time to Market' },
  ],
  duration: '4 months',
  team: '5 engineers',
}

export default function CaseStudy() {
  const { id } = useParams()
  const study = caseStudies[id] || defaultStudy

  return (
    <>
      <title>{study.title} Case Study — ApexBuild</title>

      {/* Banner */}
      <section style={{ paddingTop: '100px', position: 'relative', minHeight: '400px', display: 'flex', alignItems: 'flex-end' }}>
        <div style={{ position: 'absolute', inset: 0, background: study.gradient, opacity: 0.6 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(8,8,8,0.3) 0%, rgba(8,8,8,0.95) 100%)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 2, paddingBottom: '60px' }}>
          <Link to="/portfolio" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-text-muted)', textDecoration: 'none', fontSize: '0.875rem', marginBottom: '1.5rem', transition: 'color 0.2s ease' }}
            onMouseEnter={e => e.currentTarget.style.color = '#fff'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text-muted)'}
          >
            <RiArrowLeftLine size={16} /> Back to Portfolio
          </Link>
          <span style={{ display: 'inline-block', background: `${study.accent}20`, border: `1px solid ${study.accent}40`, color: study.accent, fontSize: '0.75rem', fontWeight: 700, padding: '0.3rem 0.9rem', borderRadius: '20px', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            {study.category}
          </span>
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: '0.75rem' }}>{study.title}</h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem', maxWidth: '520px' }}>{study.tagline}</p>
          <div style={{ display: 'flex', gap: '2rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
            <div><span style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Duration</span><div style={{ fontWeight: 700, marginTop: '0.2rem' }}>{study.duration}</div></div>
            <div><span style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Team Size</span><div style={{ fontWeight: 700, marginTop: '0.2rem' }}>{study.team}</div></div>
          </div>
        </div>
      </section>

      {/* Results Metrics */}
      <section style={{ background: 'rgba(255,255,255,0.02)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)', padding: '50px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1.5rem' }}>
            {study.results.map((r, i) => (
              <AnimatedSection key={r.label} delay={i * 0.1}>
                <div style={{ textAlign: 'center', padding: '1.5rem' }}>
                  <div style={{ fontSize: 'clamp(2rem, 5vw, 2.75rem)', fontWeight: 900, color: study.accent, fontFamily: 'var(--font-heading)', lineHeight: 1 }}>{r.metric}</div>
                  <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem', marginTop: '0.5rem', letterSpacing: '0.03em' }}>{r.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Content */}
      <section className="section-padding">
        <div className="container" style={{ maxWidth: '840px' }}>
          {/* Problem */}
          <AnimatedSection>
            <div style={{ marginBottom: '3.5rem' }}>
              <span className="section-label">The Problem</span>
              <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, marginBottom: '1rem' }}>What was broken</h2>
              <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1.05rem', lineHeight: 1.8 }}>{study.problem}</p>
            </div>
          </AnimatedSection>

          {/* Solution */}
          <AnimatedSection>
            <div style={{ marginBottom: '3.5rem' }}>
              <span className="section-label">The Solution</span>
              <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, marginBottom: '1rem' }}>How we solved it</h2>
              <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1.05rem', lineHeight: 1.8 }}>{study.solution}</p>
            </div>
          </AnimatedSection>

          {/* Tech Stack */}
          <AnimatedSection>
            <div style={{ marginBottom: '3.5rem' }}>
              <span className="section-label">Tech Stack</span>
              <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, marginBottom: '1.25rem' }}>Tools & Technologies</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {study.techStack.map(tech => (
                  <span key={tech} style={{ padding: '0.5rem 1.25rem', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '0.9rem', fontWeight: 600 }}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '60px 0 100px' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <AnimatedSection>
            <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto', padding: '3rem', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: `linear-gradient(90deg, transparent, ${study.accent}, transparent)` }} />
              <RiCodeSSlashLine size={36} color={study.accent} style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.6rem', fontWeight: 800, fontFamily: 'var(--font-heading)', marginBottom: '0.75rem' }}>
                Start a similar project
              </h3>
              <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: '1.75rem' }}>
                Inspired by this case study? Let's talk about how we can build something similar for your business.
              </p>
              <Link to="/contact" className="btn-primary" style={{ fontSize: '1rem', padding: '1rem 2.25rem' }}>
                Get in Touch <RiArrowRightLine size={18} />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
