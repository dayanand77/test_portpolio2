import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import { RiArrowRightLine, RiUserLine, RiTeamLine, RiAwardLine, RiGlobalLine } from 'react-icons/ri'

const team = [
  { name: 'Alex Rivera', role: 'Founder & CEO', bio: '12 years in enterprise software. Ex-Google, Stanford CS.', initial: 'AR' },
  { name: 'Maya Chen', role: 'CTO', bio: 'AI/ML architect with deep expertise in NLP and computer vision.', initial: 'MC' },
  { name: 'Jordan Blake', role: 'Head of Design', bio: 'Award-winning UX designer, formerly at Figma and Stripe.', initial: 'JB' },
  { name: 'Priya Nair', role: 'Lead Engineer', bio: 'Full-stack generalist who loves distributed systems.', initial: 'PN' },
  { name: 'Sam Torres', role: 'Cloud Architect', bio: 'AWS & GCP certified, specializing in high-availability infra.', initial: 'ST' },
  { name: 'Lena Park', role: 'Product Manager', bio: 'User-obsessed PM bridging business goals and engineering.', initial: 'LP' },
]

const timeline = [
  { year: '2019', event: 'Founded', desc: 'ApexBuild was born with a mission to make elite engineering accessible.' },
  { year: '2020', event: 'First 10 Clients', desc: 'Delivered AI and web projects for clients across fintech and health.' },
  { year: '2021', event: 'Series A Growth', desc: 'Team expanded to 20+ engineers. Launched mobile practice.' },
  { year: '2022', event: 'Cloud Division', desc: 'Launched dedicated cloud solutions practice with 3 AWS partners.' },
  { year: '2023', event: 'Global Expansion', desc: 'Opened offices in London and Singapore. 50+ projects delivered.' },
  { year: '2024', event: 'AI Studio', desc: 'Launched specialized AI Studio for enterprise LLM integrations.' },
]

const values = [
  { icon: RiUserLine, title: 'Client First', desc: 'Every decision is made with your success in mind.' },
  { icon: RiTeamLine, title: 'Team Excellence', desc: 'We hire only the top 2% of engineers and designers.' },
  { icon: RiAwardLine, title: 'Quality Obsessed', desc: 'We ship products we\'d be proud to put our name on.' },
  { icon: RiGlobalLine, title: 'Global Thinking', desc: 'We build for scale from day one, not as an afterthought.' },
]

export default function About() {
  return (
    <>
      <title>About — ApexBuild</title>

      {/* Page Hero */}
      <section style={{ paddingTop: '140px', paddingBottom: '80px', position: 'relative' }} className="bg-hero-gradient">
        <div className="container">
          <AnimatedSection>
            <span className="section-label">Who We Are</span>
            <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 900, maxWidth: '700px', lineHeight: 1.08 }}>
              Building the future, <span style={{ color: 'var(--color-accent)' }}>one product</span> at a time
            </h1>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem', maxWidth: '560px', marginTop: '1.25rem', lineHeight: 1.7 }}>
              ApexBuild is a full-service digital project studio. We partner with startups and enterprises to design, build, and scale exceptional software products.
            </p>
          </AnimatedSection>
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '100px', background: 'linear-gradient(transparent, var(--color-bg-primary))', pointerEvents: 'none' }} />
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '80px' }}>
            {[
              { label: 'Our Mission', text: 'To democratize access to world-class software engineering by partnering with visionary companies and helping them build products that matter — with speed, craft, and intention.' },
              { label: 'Our Vision', text: 'A world where every bold idea has access to the engineering talent and product expertise it deserves. We believe great software should not be a privilege of only the largest companies.' },
            ].map(({ label, text }) => (
              <AnimatedSection key={label}>
                <div className="glass-card" style={{ padding: '2.5rem', height: '100%', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, var(--color-accent), transparent)' }} />
                  <span className="section-label" style={{ marginBottom: '1rem' }}>{label}</span>
                  <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1rem', lineHeight: 1.8 }}>{text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Values */}
          <AnimatedSection>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 800, marginBottom: '2.5rem', textAlign: 'center' }}>Our Core Values</h2>
          </AnimatedSection>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '1.5rem' }}>
            {values.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 0.1}>
                <div className="glass-card card-hover" style={{ padding: '2rem', textAlign: 'center' }}>
                  <div style={{ width: '52px', height: '52px', background: 'rgba(229,9,20,0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                    <v.icon size={24} color="var(--color-accent)" />
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, marginBottom: '0.5rem' }}>{v.title}</h3>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>{v.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding" style={{ background: 'rgba(255,255,255,0.01)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          <AnimatedSection style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span className="section-label" style={{ justifyContent: 'center' }}>The Team</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 800 }}>People behind the craft</h2>
          </AnimatedSection>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {team.map((member, i) => (
              <AnimatedSection key={member.name} delay={i * 0.08}>
                <div className="glass-card card-hover" style={{ padding: '2rem', textAlign: 'center' }}>
                  <div style={{
                    width: '72px', height: '72px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--color-accent) 0%, #800408 100%)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 1.25rem',
                    fontSize: '1.2rem', fontWeight: 800, color: '#fff',
                    fontFamily: 'var(--font-heading)',
                  }}>
                    {member.initial}
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, marginBottom: '0.25rem' }}>{member.name}</h3>
                  <div style={{ color: 'var(--color-accent)', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.75rem', letterSpacing: '0.03em' }}>{member.role}</div>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem', lineHeight: 1.65 }}>{member.bio}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding">
        <div className="container">
          <AnimatedSection style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span className="section-label" style={{ justifyContent: 'center' }}>Our Journey</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 800 }}>From idea to industry leader</h2>
          </AnimatedSection>
          <div style={{ maxWidth: '700px', margin: '0 auto', position: 'relative' }}>
            <div style={{ position: 'absolute', left: '24px', top: 0, bottom: 0, width: '2px', background: 'linear-gradient(180deg, var(--color-accent) 0%, rgba(229,9,20,0.1) 100%)', borderRadius: '1px' }} />
            {timeline.map((item, i) => (
              <AnimatedSection key={item.year} delay={i * 0.1}>
                <div style={{ display: 'flex', gap: '2rem', marginBottom: '2.5rem', position: 'relative' }}>
                  <div style={{
                    width: '48px', height: '48px', borderRadius: '50%', flexShrink: 0,
                    background: 'var(--color-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.7rem', fontWeight: 800, color: '#fff', position: 'relative', zIndex: 1,
                  }}>{item.year}</div>
                  <div style={{ paddingTop: '0.5rem' }}>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, marginBottom: '0.4rem' }}>{item.event}</h3>
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: 1.65 }}>{item.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <AnimatedSection>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 800, marginBottom: '1rem' }}>
              Want to work with us?
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>Let's build something great together.</p>
            <Link to="/contact" className="btn-primary" style={{ fontSize: '1rem', padding: '1rem 2.5rem' }}>
              Start a Project <RiArrowRightLine size={18} />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
