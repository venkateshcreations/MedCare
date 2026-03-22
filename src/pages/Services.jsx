import { motion } from 'framer-motion'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Heart, Activity, Users, Smile, Zap, Brain, Eye, Bone,
  Baby, FlaskConical, ChevronRight, ArrowRight, Clock, Star
} from 'lucide-react'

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

const services = [
  {
    icon: Heart, name: 'Cardiology', category: 'Specialist',
    desc: 'Comprehensive heart care including diagnostics, interventional procedures, and cardiac rehabilitation.',
    features: ['ECG & Echo', 'Angioplasty', 'Heart Surgery', 'Cardiac Rehab'],
    color: '#ef4444', wait: '< 30 min', rating: 4.9
  },
  {
    icon: Brain, name: 'Neurology', category: 'Specialist',
    desc: 'Advanced neurological care for brain, spine, and nervous system disorders.',
    features: ['Brain MRI', 'EEG Testing', 'Stroke Care', 'Memory Clinic'],
    color: '#8B5CF6', wait: '< 45 min', rating: 4.8
  },
  {
    icon: Baby, name: 'Pediatrics', category: 'Primary',
    desc: 'Gentle, specialized healthcare for newborns, children, and adolescents.',
    features: ['Vaccinations', 'Growth Monitoring', 'NICU', 'Child Nutrition'],
    color: '#FFBE0B', wait: '< 20 min', rating: 4.9
  },
  {
    icon: Activity, name: 'Emergency Care', category: 'Emergency',
    desc: '24/7 emergency services with rapid response teams and trauma specialists.',
    features: ['Trauma Care', 'Rapid Response', 'ICU Support', 'Ambulance'],
    color: '#ef4444', wait: 'Immediate', rating: 4.7
  },
  {
    icon: Eye, name: 'Ophthalmology', category: 'Specialist',
    desc: 'Complete eye care from routine exams to complex surgical procedures.',
    features: ['LASIK', 'Cataract Surgery', 'Retinal Care', 'Glaucoma'],
    color: '#2EC4B6', wait: '< 30 min', rating: 4.8
  },
  {
    icon: Bone, name: 'Orthopedics', category: 'Specialist',
    desc: 'Treatment of musculoskeletal conditions, sports injuries, and joint replacement.',
    features: ['Joint Replacement', 'Sports Medicine', 'Spine Surgery', 'Physical Therapy'],
    color: '#3A86FF', wait: '< 40 min', rating: 4.8
  },
  {
    icon: Users, name: 'General Medicine', category: 'Primary',
    desc: 'Comprehensive primary care for all ages, managing acute and chronic conditions.',
    features: ['Annual Checkups', 'Preventive Care', 'Chronic Disease', 'Lab Tests'],
    color: '#10b981', wait: '< 15 min', rating: 4.6
  },
  {
    icon: Smile, name: 'Dental Care', category: 'Dental',
    desc: 'Full-spectrum dental services from cosmetic to restorative dentistry.',
    features: ['Teeth Whitening', 'Implants', 'Orthodontics', 'Root Canal'],
    color: '#06b6d4', wait: '< 25 min', rating: 4.7
  },
  {
    icon: FlaskConical, name: 'Diagnostics & Lab', category: 'Diagnostics',
    desc: 'State-of-the-art diagnostic imaging and laboratory testing services.',
    features: ['MRI & CT Scan', 'Blood Tests', 'X-Ray', 'Pathology'],
    color: '#f59e0b', wait: '< 10 min', rating: 4.5
  },
]

const categories = ['All', 'Primary', 'Specialist', 'Emergency', 'Dental', 'Diagnostics']

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [expanded, setExpanded] = useState(null)

  const filtered = activeCategory === 'All' ? services : services.filter(s => s.category === activeCategory)

  return (
    <PageWrapper>
      {/* Hero */}
      <section style={{ background: 'var(--gradient-hero)', paddingTop: '8rem', paddingBottom: '5rem' }}>
        <div className="container">
          <FadeIn>
            <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
              <div className="badge badge-primary" style={{ marginBottom: '1rem' }}>Our Services</div>
              <h1 className="section-title">
                Comprehensive <span className="gradient-text">Medical Care</span>
              </h1>
              <p className="section-subtitle">
                From preventive care to complex treatments, our specialists provide expert care across every medical discipline.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container">
          {/* Filter Tabs */}
          <FadeIn>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '3rem' }}>
              {categories.map(cat => (
                <button key={cat} onClick={() => setActiveCategory(cat)}
                  className={`filter-tab ${activeCategory === cat ? 'active' : ''}`}>
                  {cat}
                </button>
              ))}
            </div>
          </FadeIn>

          <motion.div
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}
            layout
          >
            {filtered.map((service, i) => (
              <motion.div key={service.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="card"
                style={{ cursor: 'pointer', padding: '2rem' }}
                onClick={() => setExpanded(expanded === service.name ? null : service.name)}
                whileHover={{ scale: 1.02 }}
              >
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div style={{
                    width: '3.5rem', height: '3.5rem', borderRadius: '1rem', flexShrink: 0,
                    background: `${service.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.3s'
                  }}>
                    <service.icon size={22} style={{ color: service.color }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem' }}>
                      <h3 style={{ fontSize: '1.05rem', margin: 0 }}>{service.name}</h3>
                      <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.6rem', borderRadius: '100px', background: `${service.color}20`, color: service.color, fontWeight: 600 }}>
                        {service.category}
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                      <span><Clock size={12} style={{ display: 'inline', marginRight: '3px' }} />{service.wait}</span>
                      <span className="stars">★ {service.rating}</span>
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1rem' }}>{service.desc}</p>

                <motion.div
                  initial={false}
                  animate={{ height: expanded === service.name ? 'auto' : 0, opacity: expanded === service.name ? 1 : 0 }}
                  style={{ overflow: 'hidden' }}
                >
                  <div style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--color-border)', marginBottom: '1rem' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.6rem' }}>What We Offer:</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {service.features.map(f => (
                        <span key={f} style={{ padding: '0.25rem 0.7rem', borderRadius: '100px', background: `${service.color}15`, color: service.color, fontSize: '0.8rem', fontWeight: 500 }}>{f}</span>
                      ))}
                    </div>
                    <Link to="/appointment" className="btn btn-primary" style={{ marginTop: '1rem', width: '100%', justifyContent: 'center', fontSize: '0.88rem', padding: '0.65rem 1rem' }}
                      onClick={e => e.stopPropagation()}>
                      Book This Service <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: service.color, fontWeight: 600, fontSize: '0.85rem' }}>
                  {expanded === service.name ? 'Show less' : 'View details'} <ChevronRight size={14}
                    style={{ transform: expanded === service.name ? 'rotate(90deg)' : 'none', transition: 'transform 0.3s' }} />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--color-primary-light)', padding: '4rem 0' }}>
        <div className="container">
          <FadeIn>
            <div style={{ textAlign: 'center' }}>
              <h2 className="section-title" style={{ marginBottom: '1rem' }}>Not Sure Which Service You Need?</h2>
              <p className="section-subtitle" style={{ marginBottom: '2rem' }}>Our triage team helps you get to the right specialist quickly.</p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to="/appointment" className="btn btn-primary">Book a Consultation <ArrowRight size={18} /></Link>
                <Link to="/doctors" className="btn btn-outline">Browse Doctors</Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageWrapper>
  )
}
