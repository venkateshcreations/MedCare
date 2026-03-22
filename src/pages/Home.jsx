import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Heart, Clock, Award, Zap, ChevronRight, Star, Users, Activity,
  Stethoscope, ArrowRight, CheckCircle, Shield, Phone, Play
} from 'lucide-react'

// Page transition wrapper
const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.4, ease: 'easeInOut' }}
  >
    {children}
  </motion.div>
)

// Animated Counter
function Counter({ end, suffix = '', duration = 2 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const startTime = Date.now()
        const step = () => {
          const elapsed = (Date.now() - startTime) / 1000
          const progress = Math.min(elapsed / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setCount(Math.floor(eased * end))
          if (progress < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      }
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end, duration])

  return <div ref={ref} className="stat-number">{count.toLocaleString()}{suffix}</div>
}

// FadeIn on scroll
function FadeIn({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

const features = [
  { icon: Clock, title: '24/7 Support', desc: 'Round-the-clock medical assistance and emergency care available any time you need it.', color: '#2EC4B6' },
  { icon: Award, title: 'Expert Doctors', desc: 'Board-certified specialists with 15+ years of experience across all medical fields.', color: '#3A86FF' },
  { icon: Zap, title: 'Advanced Equipment', desc: 'State-of-the-art medical technology ensuring precise diagnosis and effective treatment.', color: '#FFBE0B' },
  { icon: Shield, title: 'Patient Privacy', desc: 'Your health information is protected with bank-level security.', color: '#8B5CF6' },
]

const testimonials = [
  { name: 'Sarah Johnson', role: 'Patient since 2019', text: 'MedCare changed my life. The doctors are incredibly attentive and the facility is world-class. I felt cared for every step of the way.', rating: 5, avatar: 'https://i.pravatar.cc/80?img=1' },
  { name: 'Michael Chen', role: 'Patient since 2021', text: "After years of struggling with my condition, MedCare's team finally gave me answers and a treatment plan that actually works.", rating: 5, avatar: 'https://i.pravatar.cc/80?img=3' },
  { name: 'Emily Rodriguez', role: 'Patient since 2020', text: 'The booking process is seamless, the staff is warm and professional, and the medical care is exceptional. Highly recommend!', rating: 5, avatar: 'https://i.pravatar.cc/80?img=5' },
]

const services = [
  { icon: Heart, name: 'Cardiology', desc: 'Advanced heart care' },
  { icon: Activity, name: 'Emergency', desc: '24/7 rapid response' },
  { icon: Stethoscope, name: 'General Medicine', desc: 'Complete health care' },
  { icon: Users, name: 'Pediatrics', desc: 'Child healthcare' },
]

const stats = [
  { end: 50000, suffix: '+', label: 'Patients Served', IconComp: Users },
  { end: 200, suffix: '+', label: 'Expert Doctors', IconComp: Award },
  { end: 98, suffix: '%', label: 'Success Rate', IconComp: CheckCircle },
  { end: 20, suffix: '+', label: 'Years of Excellence', IconComp: Star },
  { end: 24, suffix: '/7', label: 'Emergency Support', IconComp: Phone },
  { end: 50, suffix: '+', label: 'Specializations', IconComp: Stethoscope },
]

export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setActiveTestimonial(p => (p + 1) % testimonials.length), 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <PageWrapper>
      {/* ===== HERO ===== */}
      <section className="hero-section" style={{ paddingTop: '5rem' }}>
        <div className="hero-blob" style={{ width: '500px', height: '500px', background: 'var(--color-primary)', top: '-100px', right: '-100px' }} />
        <div className="hero-blob" style={{ width: '300px', height: '300px', background: 'var(--color-secondary)', bottom: '-50px', left: '-50px', animationDelay: '2s' }} />
        <div className="hero-blob" style={{ width: '200px', height: '200px', background: 'var(--color-accent)', top: '30%', left: '40%', animationDelay: '4s' }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>

            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="badge badge-primary" style={{ marginBottom: '1.5rem' }}>
                <CheckCircle size={14} />
                Trusted by 50,000+ Patients
              </div>
              <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', marginBottom: '1.25rem', lineHeight: 1.1 }}>
                Your Health,<br />
                <span className="gradient-text">Our Priority</span>
              </h1>
              <p style={{ fontSize: '1.15rem', marginBottom: '2rem', lineHeight: 1.8, maxWidth: '480px' }}>
                World-class healthcare delivered with compassion. Experience cutting-edge medical care
                in a warm, welcoming environment — because you deserve the best.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link to="/appointment" className="btn btn-primary" style={{ fontSize: '1rem', padding: '0.9rem 2rem' }}>
                  Book Appointment <ArrowRight size={18} />
                </Link>
                <button className="btn btn-ghost" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{
                    width: '2.5rem', height: '2.5rem', borderRadius: '50%',
                    background: 'var(--gradient-primary)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', flexShrink: 0
                  }}>
                    <Play size={12} fill="white" color="white" />
                  </div>
                  Watch Video
                </button>
              </div>

              {/* Trust badges */}
              <div style={{ display: 'flex', gap: '2rem', marginTop: '2.5rem', flexWrap: 'wrap' }}>
                {[
                  { label: 'Certified Doctors', value: '200+' },
                  { label: 'Success Rate', value: '98%' },
                  { label: 'Years Experience', value: '20+' },
                ].map(item => (
                  <div key={item.label}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-primary)' }}>{item.value}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>{item.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right - Hero Illustration */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              style={{ position: 'relative', height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              {/* Background circle */}
              <div className="float-animation" style={{
                width: '340px', height: '340px', borderRadius: '50%',
                background: 'var(--gradient-primary)', opacity: 0.12, position: 'absolute'
              }} />

              {/* Doctor card */}
              <div className="glass-card float-animation" style={{ padding: '2.5rem', textAlign: 'center', position: 'relative', zIndex: 2, minWidth: '260px' }}>
                <div style={{
                  width: '100px', height: '100px', borderRadius: '50%', margin: '0 auto 1.25rem',
                  background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <Stethoscope size={48} color="white" />
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Dr. Sarah Williams</h3>
                <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>Chief Medical Officer</p>
                <div className="stars" style={{ fontSize: '0.9rem', marginBottom: '0.75rem' }}>
                  ★★★★★ <span style={{ color: 'var(--color-text-muted)' }}>(4.9)</span>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>20 Years Experience</div>
              </div>

              {/* Floating badge 1 */}
              <motion.div
                className="glass-card"
                style={{ position: 'absolute', top: '5%', right: '-5%', padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', whiteSpace: 'nowrap' }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Clock size={16} style={{ color: 'var(--color-secondary)' }} />
                <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>24/7 Available</span>
              </motion.div>

              {/* Floating badge 2 */}
              <motion.div
                className="glass-card"
                style={{ position: 'absolute', bottom: '10%', left: '-5%', padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', whiteSpace: 'nowrap' }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
              >
                <Shield size={16} style={{ color: 'var(--color-accent)' }} />
                <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Verified Clinic</span>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Wave separator */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '80px' }}>
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="var(--color-bg)" />
          </svg>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="section-padding">
        <div className="container">
          <FadeIn>
            <div className="section-header">
              <div className="badge badge-primary" style={{ marginBottom: '1rem' }}>Why Choose Us</div>
              <h2 className="section-title">Healthcare You Can Trust</h2>
              <p className="section-subtitle">We combine medical excellence with genuine compassion to deliver care that goes beyond expectations.</p>
            </div>
          </FadeIn>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {features.map((f, i) => (
              <FadeIn key={f.title} delay={i * 0.1}>
                <motion.div className="card" style={{ padding: '2rem' }} whileHover={{ scale: 1.02 }}>
                  <div style={{
                    width: '3.5rem', height: '3.5rem', borderRadius: '1rem',
                    background: `${f.color}20`, display: 'flex', alignItems: 'center',
                    justifyContent: 'center', marginBottom: '1.25rem'
                  }}>
                    <f.icon size={24} style={{ color: f.color }} />
                  </div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>{f.title}</h3>
                  <p style={{ fontSize: '0.9rem', lineHeight: 1.7 }}>{f.desc}</p>
                  <div style={{ marginTop: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem', color: f.color, fontWeight: 600, fontSize: '0.85rem' }}>
                    Learn more <ChevronRight size={14} />
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES PREVIEW ===== */}
      <section style={{ background: 'var(--color-primary-light)', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <FadeIn>
              <div>
                <div className="badge badge-primary" style={{ marginBottom: '1rem' }}>Our Services</div>
                <h2 className="section-title">Comprehensive Medical Services</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                  From routine check-ups to complex surgical procedures, our specialists provide comprehensive care across all medical disciplines.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                  {services.map(s => (
                    <div key={s.name} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', padding: '1rem', borderRadius: '0.75rem', background: 'var(--color-bg-card)', border: '1px solid var(--color-border)' }}>
                      <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '0.5rem', background: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <s.icon size={18} style={{ color: 'var(--color-primary)' }} />
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{s.name}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>{s.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <Link to="/services" className="btn btn-primary">
                  View All Services <ArrowRight size={18} />
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div style={{ borderRadius: '1.5rem', overflow: 'hidden', height: '400px', background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center', color: 'white', padding: '2rem' }}>
                  <Activity size={80} style={{ opacity: 0.3, marginBottom: '1rem' }} />
                  <h3 style={{ color: 'white', fontSize: '1.5rem', marginBottom: '0.5rem' }}>Advanced Diagnostics</h3>
                  <p style={{ color: 'rgba(255,255,255,0.8)' }}>State-of-the-art imaging and lab services</p>
                  <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1.5rem', flexWrap: 'wrap' }}>
                    {['MRI', 'CT Scan', 'X-Ray', 'Blood Tests'].map(tag => (
                      <span key={tag} style={{ padding: '0.35rem 0.85rem', borderRadius: '100px', background: 'rgba(255,255,255,0.2)', fontSize: '0.8rem', fontWeight: 600 }}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', padding: '5rem 0' }}>
        <div className="container">
          <FadeIn>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 800, color: 'white', marginBottom: '0.75rem' }}>
                Numbers That Speak
              </h2>
              <p style={{ color: '#94a3b8' }}>Two decades of excellence in healthcare delivery</p>
            </div>
          </FadeIn>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            {stats.map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 0.08}>
                <motion.div
                  className="stat-item"
                  style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.1)' }}
                  whileHover={{ background: 'rgba(46,196,182,0.1)', borderColor: 'rgba(46,196,182,0.3)' }}
                >
                  <stat.IconComp size={28} style={{ color: 'var(--color-primary)', marginBottom: '0.75rem' }} />
                  <Counter end={stat.end} suffix={stat.suffix} />
                  <div className="stat-label" style={{ color: '#94a3b8' }}>{stat.label}</div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section-padding">
        <div className="container">
          <FadeIn>
            <div className="section-header">
              <div className="badge badge-primary" style={{ marginBottom: '1rem' }}>Patient Stories</div>
              <h2 className="section-title">What Our Patients Say</h2>
              <p className="section-subtitle">Real stories from real people who trusted us with their health.</p>
            </div>
          </FadeIn>

          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <AnimatePresence mode="wait">
              {testimonials.map((t, i) =>
                i === activeTestimonial ? (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ duration: 0.4 }}
                    className="testimonial-card"
                    style={{ padding: '2.5rem 2rem 2rem' }}
                  >
                    <p style={{ fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '1.5rem', paddingTop: '0.5rem' }}>{t.text}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <img src={t.avatar} alt={t.name} style={{ width: '50px', height: '50px', borderRadius: '50%', border: '2px solid var(--color-primary)' }} />
                      <div>
                        <div style={{ fontWeight: 700 }}>{t.name}</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>{t.role}</div>
                      </div>
                      <div className="stars" style={{ marginLeft: 'auto', fontSize: '1.1rem' }}>{'★'.repeat(t.rating)}</div>
                    </div>
                  </motion.div>
                ) : null
              )}
            </AnimatePresence>

            {/* Dots */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  style={{
                    width: i === activeTestimonial ? '2rem' : '0.6rem',
                    height: '0.6rem', borderRadius: '100px',
                    background: i === activeTestimonial ? 'var(--color-primary)' : 'var(--color-border)',
                    border: 'none', cursor: 'pointer', transition: 'all 0.3s ease'
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section style={{ margin: '0 0 5rem', padding: '0 1.5rem' }}>
        <div className="container">
          <FadeIn>
            <div style={{
              background: 'var(--gradient-primary)', borderRadius: '2rem',
              padding: 'clamp(2rem, 5vw, 4rem)', textAlign: 'center',
              position: 'relative', overflow: 'hidden'
            }}>
              <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '300px', height: '300px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
              <div style={{ position: 'absolute', bottom: '-30px', left: '-30px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
              <div style={{ position: 'relative', zIndex: 1 }}>
                <h2 style={{ color: 'white', fontSize: 'clamp(1.6rem, 4vw, 2.5rem)', marginBottom: '1rem' }}>
                  Ready to Take Charge of Your Health?
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto 2rem' }}>
                  Book your appointment today and experience healthcare that truly cares.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <Link to="/appointment" className="btn" style={{ background: 'white', color: 'var(--color-primary)', fontWeight: 700, boxShadow: '0 4px 15px rgba(0,0,0,0.15)' }}>
                    Book Appointment <ArrowRight size={18} />
                  </Link>
                  <a href="tel:+18001234567" className="btn" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '2px solid rgba(255,255,255,0.3)' }}>
                    <Phone size={18} /> Call Now
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageWrapper>
  )
}
