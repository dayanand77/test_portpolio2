import { motion } from 'framer-motion'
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
      <section id="about" style={{ paddingTop: '160px', paddingBottom: '100px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '100%', background: 'radial-gradient(circle at 50% 0%, rgba(229,9,20,0.08) 0%, transparent 60%)', zIndex: 0 }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <AnimatedSection>
            <span className="section-label">Our Story</span>
            <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', fontWeight: 900, maxWidth: '800px', lineHeight: 1, letterSpacing: '-0.04em' }}>
              Building software with <span className="text-gradient-red">Purpose</span> and <span className="text-gradient-red">Scale</span>
            </h1>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.25rem', maxWidth: '600px', marginTop: '2rem', lineHeight: 1.6, fontWeight: 500 }}>
              ApexBuild is a full-service digital project studio. We partner with startups and enterprises to design, build, and scale exceptional software products.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding" style={{ background: 'var(--color-bg-secondary)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem', marginBottom: '100px' }}>
            {[
              { label: 'Our Mission', text: 'To democratize access to world-class software engineering by partnering with visionary companies and helping them build products that matter — with speed, craft, and intention.' },
              { label: 'Our Vision', text: 'A world where every bold idea has access to the engineering talent and product expertise it deserves. We believe great software should not be a privilege of only the largest companies.' },
            ].map(({ label, text }) => (
              <AnimatedSection key={label}>
                <div className="glass-card" style={{ padding: '3.5rem 2.5rem', height: '100%', position: 'relative', overflow: 'hidden', borderLeft: '4px solid var(--color-accent)' }}>
                  <span className="section-label" style={{ marginBottom: '1.5rem', fontSize: '0.75rem' }}>{label}</span>
                  <p style={{ color: '#fff', fontSize: '1.15rem', lineHeight: 1.8, fontWeight: 500 }}>{text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Values */}
          <AnimatedSection style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-label" style={{ justifyContent: 'center' }}>Foundations</span>
            <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 3rem)', fontWeight: 900 }}>Our Core Values</h2>
          </AnimatedSection>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}
          >
            {values.map((v, i) => (
              <motion.div 
                key={v.title}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
                }}
              >
                <div className="glass-card card-hover" style={{ padding: '2.5rem', textAlign: 'center', height: '100%' }}>
                  <div style={{ width: '64px', height: '64px', background: 'rgba(229,9,20,0.1)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', border: '1px solid rgba(229,9,20,0.2)' }}>
                    <v.icon size={28} color="var(--color-accent)" />
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.25rem', marginBottom: '1rem', color: '#fff' }}>{v.title}</h3>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '1rem', lineHeight: 1.7 }}>{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding">
        <div className="container">
          <AnimatedSection style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <span className="section-label" style={{ justifyContent: 'center' }}>The Team</span>
            <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 900 }}>People behind the craft</h2>
          </AnimatedSection>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}
          >
            {team.map((member, i) => (
              <motion.div 
                key={member.name}
                variants={{
                  hidden: { opacity: 0, scale: 0.95 },
                  visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
                }}
              >
                <div className="glass-card card-hover" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
                  <div style={{
                    width: '88px', height: '88px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--color-accent) 0%, #800408 100%)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 1.5rem',
                    fontSize: '1.5rem', fontWeight: 900, color: '#fff',
                    fontFamily: 'var(--font-heading)',
                    boxShadow: '0 8px 24px rgba(229,9,20,0.3)'
                  }}>
                    {member.initial}
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.2rem', marginBottom: '0.5rem', color: '#fff' }}>{member.name}</h3>
                  <div style={{ color: 'var(--color-accent)', fontSize: '0.85rem', fontWeight: 800, marginBottom: '1.25rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{member.role}</div>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: 1.7 }}>{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding" style={{ background: 'var(--color-bg-secondary)' }}>
        <div className="container">
          <AnimatedSection style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <span className="section-label" style={{ justifyContent: 'center' }}>History</span>
            <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 900 }}>Our Journey</h2>
          </AnimatedSection>
          
          <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
            <div style={{ position: 'absolute', left: '28px', top: 0, bottom: 0, width: '2px', background: 'linear-gradient(180deg, var(--color-accent) 0%, rgba(229,9,20,0.05) 100%)' }} />
            
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false }}
              variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            >
              {timeline.map((item, i) => (
                <motion.div 
                  key={item.year}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
                  }}
                  style={{ display: 'flex', gap: '3rem', marginBottom: '3.5rem', position: 'relative' }}
                >
                  <div style={{
                    width: '56px', height: '56px', borderRadius: '50%', flexShrink: 0,
                    background: 'var(--color-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.85rem', fontWeight: 900, color: '#fff', position: 'relative', zIndex: 1,
                    boxShadow: '0 0 20px rgba(229,9,20,0.4)',
                    fontFamily: 'var(--font-heading)'
                  }}>{item.year}</div>
                  <div style={{ paddingTop: '0.75rem' }}>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.25rem', marginBottom: '0.5rem', color: '#fff' }}>{item.event}</h3>
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '1rem', lineHeight: 1.75 }}>{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '120px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <AnimatedSection>
            <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, marginBottom: '1.5rem', letterSpacing: '-0.03em' }}>
              Ready to <span className="text-gradient-red">elevate</span> your project?
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.2rem', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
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
