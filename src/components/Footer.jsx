import { Link } from 'react-router-dom'
import { RiCodeSSlashLine, RiTwitterXLine, RiLinkedinLine, RiGithubLine, RiInstagramLine } from 'react-icons/ri'
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi'

const footerLinks = {
  Company: [
    { label: 'About Us', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Portfolio', path: '/portfolio' },
    { label: 'Blog', path: '/blog' },
  ],
  Services: [
    { label: 'AI & Machine Learning', path: '/services' },
    { label: 'Web Applications', path: '/services' },
    { label: 'Mobile Apps', path: '/services' },
    { label: 'Cloud Solutions', path: '/services' },
  ],
  Support: [
    { label: 'Contact Us', path: '/contact' },
    { label: 'Testimonials', path: '/testimonials' },
    { label: 'Privacy Policy', path: '/' },
    { label: 'Terms of Service', path: '/' },
  ],
}

const socials = [
  { icon: RiTwitterXLine, href: '#', label: 'Twitter' },
  { icon: RiLinkedinLine, href: '#', label: 'LinkedIn' },
  { icon: RiGithubLine, href: '#', label: 'GitHub' },
  { icon: RiInstagramLine, href: '#', label: 'Instagram' },
]

export default function Footer() {
  return (
    <footer style={{
      background: '#050505',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      paddingTop: '80px',
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '3rem',
          marginBottom: '60px',
        }}>
          {/* Brand Column */}
          <div style={{ gridColumn: 'span 2' }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', marginBottom: '1.25rem' }}>
              <div style={{
                width: '36px', height: '36px',
                background: 'var(--color-accent)',
                borderRadius: '8px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <RiCodeSSlashLine size={20} color="#fff" />
              </div>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.3rem', color: '#fff', letterSpacing: '-0.03em' }}>
                APEX<span style={{ color: 'var(--color-accent)' }}>BUILD</span>
              </span>
            </Link>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: 1.7, maxWidth: '300px', marginBottom: '1.5rem' }}>
              We transform bold ideas into powerful digital products — AI, Web, Mobile, and Cloud solutions built to scale.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.5rem' }}>
              {[
                { icon: HiMail, text: 'hello@apexbuild.io' },
                { icon: HiPhone, text: '+1 (555) 234-5678' },
                { icon: HiLocationMarker, text: 'San Francisco, CA' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                  <Icon size={15} color="var(--color-accent)" />
                  {text}
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  style={{
                    width: '38px', height: '38px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '8px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--color-text-secondary)',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(229,9,20,0.12)'
                    e.currentTarget.style.borderColor = 'var(--color-accent)'
                    e.currentTarget.style.color = 'var(--color-accent)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                    e.currentTarget.style.color = 'var(--color-text-secondary)'
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.875rem', fontWeight: 700, color: '#fff', marginBottom: '1.25rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                {title}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {links.map(link => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.2s ease' }}
                      onMouseEnter={e => e.currentTarget.style.color = 'var(--color-accent)'}
                      onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text-secondary)'}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
          padding: '1.5rem 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
        }}>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>
            © {new Date().getFullYear()} ApexBuild Inc. All rights reserved.
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>
            Crafted with precision & passion
          </p>
        </div>
      </div>
    </footer>
  )
}
