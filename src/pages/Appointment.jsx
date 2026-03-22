import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle, User, Mail, Phone, Calendar, Clock, Stethoscope, ChevronDown } from 'lucide-react'
import { useToast } from '../components/ToastProvider'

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

const doctors = [
  'Dr. Sarah Williams – Cardiology',
  'Dr. James Chen – Neurology',
  'Dr. Priya Patel – Pediatrics',
  'Dr. Michael Torres – General Medicine',
  'Dr. Emma Johnson – Dermatology',
  'Dr. Robert Kim – Orthopedics',
  'Dr. Lisa Brown – Ophthalmology',
  'Dr. David Park – Cardiology',
]

const timeSlots = ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM']

const initialForm = { name: '', email: '', phone: '', doctor: '', date: '', time: '', reason: '', type: 'in-person' }

export default function Appointment() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const addToast = useToast()

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Valid email required'
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 10) errs.phone = 'Valid phone number required'
    if (!form.doctor) errs.doctor = 'Please select a doctor'
    if (!form.date) errs.date = 'Please select a date'
    if (!form.time) errs.time = 'Please select a time slot'
    return errs
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) {
      addToast('Please fix the highlighted errors', 'error')
      return
    }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1800))
    setLoading(false)
    setSubmitted(true)
    addToast('Appointment booked successfully!', 'success')
  }

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  if (submitted) {
    return (
      <PageWrapper>
        <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '5rem' }}>
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', bounce: 0.4 }}
            style={{ textAlign: 'center', maxWidth: '500px', padding: '3rem' }}
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.5, delay: 0.3 }}
              style={{ width: '100px', height: '100px', borderRadius: '50%', background: '#d1fae5', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}
            >
              <CheckCircle size={50} color="#22c55e" />
            </motion.div>
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Appointment Confirmed! 🎉</h2>
            <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
              Your appointment has been successfully booked. You'll receive a confirmation email at <strong style={{ color: 'var(--color-text)' }}>{form.email}</strong> with all the details.
            </p>
            <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem', textAlign: 'left' }}>
              {[
                { label: 'Patient', value: form.name },
                { label: 'Doctor', value: form.doctor },
                { label: 'Date', value: form.date },
                { label: 'Time', value: form.time },
                { label: 'Type', value: form.type === 'in-person' ? 'In-Person Visit' : 'Telemedicine' },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--color-border)', fontSize: '0.9rem' }}>
                  <span style={{ color: 'var(--color-text-muted)' }}>{item.label}</span>
                  <span style={{ fontWeight: 600 }}>{item.value}</span>
                </div>
              ))}
            </div>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => { setSubmitted(false); setForm(initialForm) }}>
              Book Another Appointment
            </button>
          </motion.div>
        </section>
      </PageWrapper>
    )
  }

  return (
    <PageWrapper>
      {/* Hero */}
      <section style={{ background: 'var(--gradient-hero)', paddingTop: '8rem', paddingBottom: '5rem' }}>
        <div className="container">
          <FadeIn>
            <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
              <div className="badge badge-primary" style={{ marginBottom: '1rem' }}>Easy Booking</div>
              <h1 className="section-title">
                Book Your <span className="gradient-text">Appointment</span>
              </h1>
              <p className="section-subtitle">Schedule a visit with our expert doctors in just a few clicks.</p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '3rem', alignItems: 'start' }}>
            {/* Info Panel */}
            <FadeIn>
              <div>
                <h3 style={{ marginBottom: '1.5rem' }}>Why Book With Us?</h3>
                {[
                  { icon: Clock, title: 'Quick Confirmation', desc: 'Receive instant confirmation via email and SMS.' },
                  { icon: Stethoscope, title: 'Top Specialists', desc: 'Access 200+ board-certified doctors across all specialties.' },
                  { icon: Phone, title: '24/7 Support', desc: 'Our team is always available to assist you.' },
                  { icon: CheckCircle, title: 'No Hidden Fees', desc: 'Transparent pricing with insurance support.' },
                ].map((item, i) => (
                  <motion.div key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    style={{ display: 'flex', gap: '1rem', padding: '1.25rem', background: 'var(--color-bg-card)', border: '1px solid var(--color-border)', borderRadius: '1rem', marginBottom: '1rem' }}
                  >
                    <div style={{ width: '2.75rem', height: '2.75rem', borderRadius: '0.75rem', background: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <item.icon size={20} style={{ color: 'var(--color-primary)' }} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.25rem' }}>{item.title}</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>{item.desc}</div>
                    </div>
                  </motion.div>
                ))}

                <div style={{ marginTop: '1.5rem', padding: '1.25rem', background: 'var(--gradient-primary)', borderRadius: '1rem', color: 'white' }}>
                  <div style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Need Urgent Help?</div>
                  <div style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '0.75rem' }}>Call our 24/7 emergency line</div>
                  <a href="tel:+18001234567" style={{ color: 'white', fontWeight: 800, fontSize: '1.1rem' }}>+1 (800) 123-4567</a>
                </div>
              </div>
            </FadeIn>

            {/* Form */}
            <FadeIn delay={0.2}>
              <form onSubmit={handleSubmit} className="card" style={{ padding: '2.5rem' }}>
                <h3 style={{ marginBottom: '2rem', fontSize: '1.3rem' }}>Personal Information</h3>

                {/* Appointment Type */}
                <div className="form-group">
                  <label className="form-label">Appointment Type</label>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    {['in-person', 'telemedicine'].map(type => (
                      <button key={type} type="button"
                        onClick={() => update('type', type)}
                        style={{
                          flex: 1, padding: '0.75rem', borderRadius: '0.75rem', fontFamily: 'inherit', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', transition: 'all 0.2s',
                          background: form.type === type ? 'var(--gradient-primary)' : 'var(--color-bg)',
                          color: form.type === type ? 'white' : 'var(--color-text-muted)',
                          border: `2px solid ${form.type === type ? 'transparent' : 'var(--color-border)'}`
                        }}>
                        {type === 'in-person' ? '🏥 In-Person' : '💻 Telemedicine'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Email */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input value={form.name} onChange={e => update('name', e.target.value)} placeholder="John Doe" className="form-input" />
                    {errors.name && <p style={{ color: 'var(--color-danger)', fontSize: '0.8rem', marginTop: '0.35rem' }}>{errors.name}</p>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input value={form.email} onChange={e => update('email', e.target.value)} placeholder="john@example.com" type="email" className="form-input" />
                    {errors.email && <p style={{ color: 'var(--color-danger)', fontSize: '0.8rem', marginTop: '0.35rem' }}>{errors.email}</p>}
                  </div>
                </div>

                {/* Phone */}
                <div className="form-group">
                  <label className="form-label">Phone Number *</label>
                  <input value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="+1 (555) 000-0000" type="tel" className="form-input" />
                  {errors.phone && <p style={{ color: 'var(--color-danger)', fontSize: '0.8rem', marginTop: '0.35rem' }}>{errors.phone}</p>}
                </div>

                {/* Doctor Select */}
                <div className="form-group">
                  <label className="form-label">Select Doctor *</label>
                  <select value={form.doctor} onChange={e => update('doctor', e.target.value)} className="form-select">
                    <option value="">Choose a doctor...</option>
                    {doctors.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                  {errors.doctor && <p style={{ color: 'var(--color-danger)', fontSize: '0.8rem', marginTop: '0.35rem' }}>{errors.doctor}</p>}
                </div>

                {/* Date & Time */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                  <div className="form-group">
                    <label className="form-label">Preferred Date *</label>
                    <input value={form.date} onChange={e => update('date', e.target.value)} type="date" className="form-input" min={new Date().toISOString().split('T')[0]} />
                    {errors.date && <p style={{ color: 'var(--color-danger)', fontSize: '0.8rem', marginTop: '0.35rem' }}>{errors.date}</p>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Time Slot *</label>
                    <select value={form.time} onChange={e => update('time', e.target.value)} className="form-select">
                      <option value="">Select time...</option>
                      {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                    {errors.time && <p style={{ color: 'var(--color-danger)', fontSize: '0.8rem', marginTop: '0.35rem' }}>{errors.time}</p>}
                  </div>
                </div>

                {/* Reason */}
                <div className="form-group">
                  <label className="form-label">Reason for Visit</label>
                  <textarea value={form.reason} onChange={e => update('reason', e.target.value)} placeholder="Briefly describe your symptoms or reason for visit..." className="form-textarea" rows={3} style={{ resize: 'vertical' }} />
                </div>

                <motion.button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '0.9rem', marginTop: '0.5rem' }}
                  whileTap={{ scale: 0.98 }}
                  disabled={loading}
                >
                  {loading ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        style={{ width: '18px', height: '18px', border: '2px solid white', borderTopColor: 'transparent', borderRadius: '50%' }} />
                      Booking...
                    </span>
                  ) : 'Confirm Appointment'}
                </motion.button>
              </form>
            </FadeIn>
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
