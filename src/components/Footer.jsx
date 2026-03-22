import { Link } from 'react-router-dom'
import { Heart, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react'

const footerLinks = {
  Company: [
    { label: 'About Us', path: '/about' },
    { label: 'Our Doctors', path: '/doctors' },
    { label: 'Services', path: '/services' },
    { label: 'Blog', path: '/blog' },
    { label: 'Careers', path: '#' },
  ],
  Services: [
    { label: 'General Medicine', path: '/services' },
    { label: 'Cardiology', path: '/services' },
    { label: 'Pediatrics', path: '/services' },
    { label: 'Dental Care', path: '/services' },
    { label: 'Emergency', path: '/services' },
  ],
  Contact: null,
}

const socials = [
  { icon: Facebook, href: '#' },
  { icon: Twitter, href: '#' },
  { icon: Instagram, href: '#' },
  { icon: Linkedin, href: '#' },
  { icon: Youtube, href: '#' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2.5rem', marginBottom: '3rem' }}>
          {/* Brand */}
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <div style={{
                background: 'var(--gradient-primary)', borderRadius: '0.75rem',
                width: '2.25rem', height: '2.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <Heart size={16} color="white" fill="white" />
              </div>
              <span style={{ fontWeight: 800, fontSize: '1.2rem', color: 'white' }}>
                Med<span style={{ color: 'var(--color-primary)' }}>Care</span>
              </span>
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.25rem', color: '#64748b' }}>
              Providing world-class healthcare with compassion and expertise since 2005.
            </p>
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              {socials.map(({ icon: Icon, href }, i) => (
                <a key={i} href={href} style={{
                  width: '2rem', height: '2rem', borderRadius: '50%',
                  background: '#1e293b', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', color: '#64748b', transition: 'all 0.2s ease'
                }}
                  onMouseEnter={e => { e.target.style.background = 'var(--color-primary)'; e.target.style.color = 'white' }}
                  onMouseLeave={e => { e.target.style.background = '#1e293b'; e.target.style.color = '#64748b' }}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Company & Services */}
          {Object.entries(footerLinks).filter(([k]) => k !== 'Contact').map(([section, links]) => (
            <div key={section}>
              <h4>{section}</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {links.map(link => (
                  <li key={link.label}>
                    <Link to={link.path} style={{ fontSize: '0.9rem', color: '#64748b', transition: 'color 0.2s' }}
                      onMouseEnter={e => e.target.style.color = 'var(--color-primary)'}
                      onMouseLeave={e => e.target.style.color = '#64748b'}
                    >{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4>Get In Touch</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              {[
                { icon: Phone, text: '+1 (800) 123-4567', href: 'tel:+18001234567' },
                { icon: Mail, text: 'info@medcare.com', href: 'mailto:info@medcare.com' },
                { icon: MapPin, text: '123 Health Ave, Medical District, NY 10001', href: '#' },
              ].map(({ icon: Icon, text, href }) => (
                <a key={text} href={href} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', fontSize: '0.9rem', color: '#64748b' }}>
                  <Icon size={16} style={{ color: 'var(--color-primary)', marginTop: '2px', flexShrink: 0 }} />
                  {text}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid #1e293b', paddingTop: '1.5rem',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: '1rem', fontSize: '0.85rem', color: '#475569'
        }}>
          <p>© 2025 MedCare. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(item => (
              <a key={item} href="#" style={{ color: '#475569' }}>{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
