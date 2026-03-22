import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Target, Eye, Heart, Award, Users, ArrowRight } from 'lucide-react'

const PageWrapper = ({ children }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
    {children}
  </motion.div>
)

function FadeIn({ children, delay = 0 }) {
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.6, delay }}>
      {children}
    </motion.div>
  )
}

const team = [
  { name: 'Dr. Sarah Williams', role: 'Chief Medical Officer', specialty: 'Cardiology', exp: '20 years', avatar: 'https://i.pravatar.cc/150?img=1', rating: 4.9 },
  { name: 'Dr. James Chen', role: 'Head of Surgery', specialty: 'Neurosurgery', exp: '18 years', avatar: 'https://i.pravatar.cc/150?img=3', rating: 4.8 },
  { name: 'Dr. Priya Patel', role: 'Pediatric Director', specialty: 'Pediatrics', exp: '15 years', avatar: 'https://i.pravatar.cc/150?img=5', rating: 4.9 },
  { name: 'Dr. Michael Torres', role: 'Emergency Director', specialty: 'Emergency Medicine', exp: '22 years', avatar: 'https://i.pravatar.cc/150?img=8', rating: 4.7 },
]

const timeline = [
  { year: '2005', title: 'Founded', desc: 'MedCare opened its doors with a vision to transform healthcare delivery.' },
  { year: '2009', title: 'First Expansion', desc: 'Expanded to 5 departments and welcomed our 100th doctor to our growing team.' },
  { year: '2013', title: 'Innovation Hub', desc: 'Launched AI-assisted diagnostics center, becoming a pioneer in digital health.' },
  { year: '2017', title: 'National Award', desc: 'Recognized as the "Best Healthcare Provider" by the National Health Council.' },
  { year: '2021', title: 'Telemedicine Launch', desc: 'Introduced comprehensive telemedicine services, serving patients nationwide.' },
  { year: '2025', title: 'Today', desc: 'Serving 50,000+ patients annually with 200+ expert doctors across 20+ specialties.' },
]

export default function About() {
  return (
    <PageWrapper>
      {/* Hero */}
      <section style={{ background: 'var(--gradient-hero)', paddingTop: '8rem', paddingBottom: '5rem' }}>
        <div className="container">
          <FadeIn>
            <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
              <div className="badge badge-primary" style={{ marginBottom: '1rem' }}>About MedCare</div>
              <h1 className="section-title" style={{ marginBottom: '1rem' }}>
                Two Decades of <span className="gradient-text">Healing Excellence</span>
              </h1>
              <p className="section-subtitle">
                We believe healthcare is more than treatment — it's about compassion, trust, and a genuine commitment to your wellbeing.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
            {[
              { icon: Target, title: 'Our Mission', color: '#2EC4B6', desc: 'To deliver compassionate, high-quality healthcare that empowers individuals and strengthens communities — making exceptional medical care accessible to all.' },
              { icon: Eye, title: 'Our Vision', color: '#3A86FF', desc: 'To be the most trusted healthcare partner globally, pioneering innovations that improve outcomes and redefine the patient experience.' },
              { icon: Heart, title: 'Our Values', color: '#ef4444', desc: 'Compassion, integrity, excellence, innovation, and respect form the foundation of everything we do at MedCare.' },
            ].map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <motion.div className="card" style={{ padding: '2.5rem' }} whileHover={{ scale: 1.02 }}>
                  <div style={{ width: '3.5rem', height: '3.5rem', borderRadius: '1rem', background: `${item.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                    <item.icon size={24} style={{ color: item.color }} />
                  </div>
                  <h3 style={{ marginBottom: '0.75rem' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.95rem', lineHeight: 1.7 }}>{item.desc}</p>
                </motion.div>
              </FadeIn>
            ))}
          </div>

          {/* Story */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <FadeIn>
              <div style={{ borderRadius: '1.5rem', overflow: 'hidden', background: 'var(--gradient-primary)', padding: '3rem', color: 'white', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '-30px', right: '-30px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
                <Award size={60} style={{ opacity: 0.3, marginBottom: '1rem' }} />
                <h2 style={{ color: 'white', fontSize: '2rem', marginBottom: '1rem' }}>Our Story</h2>
                <p style={{ color: 'rgba(255,255,255,0.9)', lineHeight: 1.8, fontSize: '0.95rem' }}>
                  Founded in 2005 by a team of passionate physicians, MedCare began as a small clinic with a big dream: to make world-class healthcare accessible to everyone. Today, we've grown into a comprehensive medical center serving over 50,000 patients annually, all while maintaining the personal touch that defines our care philosophy.
                </p>
                <div style={{ display: 'flex', gap: '2rem', marginTop: '1.5rem' }}>
                  {[{ v: '20+', l: 'Years' }, { v: '50K+', l: 'Patients' }, { v: '98%', l: 'Satisfaction' }].map(s => (
                    <div key={s.l} style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{s.v}</div>
                      <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div>
                <h2 className="section-title" style={{ marginBottom: '1rem' }}>Why Patients Choose MedCare</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                  Our commitment to clinical excellence combined with genuine compassion creates an experience that patients trust and return to throughout their lives.
                </p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', listStyle: 'none' }}>
                  {[
                    'Board-certified specialists in every department',
                    'Latest diagnostic and treatment technologies',
                    'Patient-centered care with personalized treatment plans',
                    'Transparent pricing with insurance partnerships',
                    'Multilingual staff for diverse communities',
                    'Seamless digital experience for appointments and records',
                  ].map(item => (
                    <li key={item} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                      <div style={{ width: '1.5rem', height: '1.5rem', borderRadius: '50%', background: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-primary)' }} />
                      </div>
                      <span style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)' }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ background: 'var(--color-primary-light)', padding: '5rem 0' }}>
        <div className="container">
          <FadeIn>
            <div className="section-header">
              <div className="badge badge-primary" style={{ marginBottom: '1rem' }}>Leadership Team</div>
              <h2 className="section-title">Meet Our Expert Doctors</h2>
              <p className="section-subtitle">Pioneering excellence in healthcare with decades of combined experience.</p>
            </div>
          </FadeIn>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
            {team.map((doc, i) => (
              <FadeIn key={doc.name} delay={i * 0.1}>
                <motion.div className="card doctor-card" style={{ padding: '2rem' }} whileHover={{ scale: 1.03 }}>
                  <div className="avatar-wrapper">
                    <img src={doc.avatar} alt={doc.name} />
                    <div className="status-dot" />
                  </div>
                  <h3 style={{ fontSize: '1rem', marginBottom: '0.3rem' }}>{doc.name}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-primary)', fontWeight: 600, marginBottom: '0.3rem' }}>{doc.specialty}</p>
                  <p style={{ fontSize: '0.8rem', marginBottom: '0.75rem' }}>{doc.role}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', padding: '0.75rem', background: 'var(--color-bg)', borderRadius: '0.5rem' }}>
                    <span style={{ color: 'var(--color-text-muted)' }}>{doc.exp}</span>
                    <span className="stars">★ {doc.rating}</span>
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/doctors" className="btn btn-primary">Meet All Doctors <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding">
        <div className="container">
          <FadeIn>
            <div className="section-header">
              <div className="badge badge-primary" style={{ marginBottom: '1rem' }}>Our Journey</div>
              <h2 className="section-title">Milestones That Define Us</h2>
            </div>
          </FadeIn>

          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            {timeline.map((item, i) => (
              <FadeIn key={item.year} delay={i * 0.1}>
                <div className="timeline-item">
                  <div className="timeline-dot">
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'white' }} />
                  </div>
                  <div style={{ background: 'var(--color-bg-card)', borderRadius: '1rem', padding: '1.5rem', border: '1px solid var(--color-border)' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span style={{ fontWeight: 800, color: 'var(--color-primary)', fontSize: '1.1rem' }}>{item.year}</span>
                      <h3 style={{ fontSize: '1rem', margin: 0 }}>{item.title}</h3>
                    </div>
                    <p style={{ fontSize: '0.9rem', margin: 0 }}>{item.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
