import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Instagram, Linkedin, Send, ChevronDown, CheckCircle } from 'lucide-react'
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

const faqs = [
  { q: 'How do I book an appointment?', a: 'You can book an appointment online through our website, call us at 1-800-MED-CARE, or visit our reception desk. Online bookings are available 24/7.' },
  { q: 'What insurance plans do you accept?', a: 'We accept most major insurance providers including Blue Cross Blue Shield, Aetna, Cigna, United Healthcare, Medicare, and Medicaid. Contact our billing team for a full list.' },
  { q: 'How do I access my medical records?', a: 'Medical records are available through our secure patient portal. You can also request physical copies by contacting our medical records department.' },
  { q: 'What should I bring to my first appointment?', a: 'Please bring your insurance card, photo ID, list of current medications, and any relevant medical records or test results from previous providers.' },
  { q: 'Do you offer telemedicine consultations?', a: 'Yes! We offer telemedicine consultations for many conditions. You can connect with our doctors via secure video call from the comfort of your home.' },
  { q: 'What are your emergency hours?', a: 'Our emergency department is open 24 hours a day, 7 days a week, 365 days a year. For life-threatening emergencies, always call 911 first.' },
]

function FAQ() {
  const [open, setOpen] = useState(null)
  return (
    <div>
      {faqs.map((item, i) => (
        <div key={i} className={`faq-item ${open === i ? 'open' : ''}`}>
          <button className="faq-question" onClick={() => setOpen(open === i ? null : i)}>
            {item.q}
            <ChevronDown size={18} style={{ flexShrink: 0, transform: open === i ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s', color: 'var(--color-primary)' }} />
          </button>
          <AnimatePresence>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} style={{ overflow: 'hidden' }}>
                <p className="faq-answer">{item.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const addToast = useToast()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) { addToast('Please fill in all required fields', 'error'); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    setSent(true)
    addToast('Message sent successfully!', 'success')
  }

  return (
    <PageWrapper>
      {/* Hero */}
      <section style={{ background: 'var(--gradient-hero)', paddingTop: '8rem', paddingBottom: '5rem' }}>
        <div className="container">
          <FadeIn>
            <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
              <div className="badge badge-primary" style={{ marginBottom: '1rem' }}>Contact Us</div>
              <h1 className="section-title">
                We're Here to <span className="gradient-text">Help You</span>
              </h1>
              <p className="section-subtitle">Have questions or need to reach us? We're always available to assist you.</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section style={{ padding: '3rem 0 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginTop: '-4rem', position: 'relative', zIndex: 10 }}>
            {[
              { icon: Phone, title: 'Call Us', value: '+1 (800) 123-4567', sub: '24/7 Emergency Line', href: 'tel:+18001234567', color: '#2EC4B6' },
              { icon: Mail, title: 'Email Us', value: 'info@medcare.com', sub: 'Response within 2 hours', href: 'mailto:info@medcare.com', color: '#3A86FF' },
              { icon: MapPin, title: 'Visit Us', value: '123 Health Ave, NY', sub: 'Medical District, NY 10001', href: '#map', color: '#ef4444' },
              { icon: Clock, title: 'Working Hours', value: 'Mon–Fri: 8am–8pm', sub: 'Sat–Sun: 9am–5pm', href: null, color: '#FFBE0B' },
            ].map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <motion.div className="card" style={{ padding: '1.75rem', textAlign: 'center' }} whileHover={{ scale: 1.03 }}>
                  <div style={{ width: '3rem', height: '3rem', borderRadius: '0.875rem', background: `${item.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                    <item.icon size={22} style={{ color: item.color }} />
                  </div>
                  <h4 style={{ font: '600 0.9rem/1 Poppins, sans-serif', color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>{item.title}</h4>
                  {item.href
                    ? <a href={item.href} style={{ fontWeight: 700, fontSize: '0.95rem', display: 'block', marginBottom: '0.25rem', color: 'var(--color-text)' }}>{item.value}</a>
                    : <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.25rem' }}>{item.value}</div>
                  }
                  <p style={{ fontSize: '0.8rem' }}>{item.sub}</p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="section-padding" style={{ paddingTop: '3rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }}>
            {/* Form */}
            <FadeIn>
              <div className="card" style={{ padding: '2.5rem' }}>
                <h3 style={{ marginBottom: '0.5rem' }}>Send Us a Message</h3>
                <p style={{ fontSize: '0.9rem', marginBottom: '2rem' }}>Fill out the form below and we'll get back to you promptly.</p>

                {sent ? (
                  <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ textAlign: 'center', padding: '2rem' }}>
                    <CheckCircle size={60} style={{ color: '#22c55e', margin: '0 auto 1rem' }} />
                    <h3 style={{ marginBottom: '0.5rem' }}>Message Sent!</h3>
                    <p style={{ marginBottom: '1.5rem' }}>We'll respond within 2 business hours.</p>
                    <button className="btn btn-outline" onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }) }}>
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                      <div className="form-group">
                        <label className="form-label">Name *</label>
                        <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" className="form-input" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Email *</label>
                        <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" type="email" className="form-input" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Subject</label>
                      <input value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="How can we help?" className="form-input" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Message *</label>
                      <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell us more about your inquiry..." className="form-textarea" rows={5} />
                    </div>
                    <motion.button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} whileTap={{ scale: 0.98 }} disabled={loading}>
                      {loading ? 'Sending...' : <><Send size={16} /> Send Message</>}
                    </motion.button>
                  </form>
                )}
              </div>
            </FadeIn>

            {/* Map + Social */}
            <FadeIn delay={0.2}>
              <div>
                {/* Map placeholder */}
                <div id="map" style={{ borderRadius: '1.25rem', overflow: 'hidden', marginBottom: '1.5rem', border: '1px solid var(--color-border)' }}>
                  <iframe
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d48409.54753648236!2d-74.04429449999999!3d40.6891!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%20City%2C%20NY!5e0!3m2!1sen!2sus!4v1700000000000&ns=1"
                  />
                </div>

                {/* Social */}
                <div className="card" style={{ padding: '1.5rem' }}>
                  <h4 style={{ marginBottom: '1rem' }}>Connect With Us</h4>
                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                    {[
                      { icon: Facebook, label: 'Facebook', color: '#1877F2' },
                      { icon: Twitter, label: 'Twitter', color: '#1DA1F2' },
                      { icon: Instagram, label: 'Instagram', color: '#E4405F' },
                      { icon: Linkedin, label: 'LinkedIn', color: '#0A66C2' },
                    ].map(({ icon: Icon, label, color }) => (
                      <a key={label} href="#"
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', borderRadius: '0.5rem', background: `${color}15`, color: color, fontWeight: 600, fontSize: '0.85rem', transition: 'transform 0.2s' }}
                        onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                        onMouseLeave={e => e.currentTarget.style.transform = 'none'}
                      >
                        <Icon size={16} /> {label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: 'var(--color-primary-light)', padding: '5rem 0' }}>
        <div className="container">
          <FadeIn>
            <div className="section-header">
              <div className="badge badge-primary" style={{ marginBottom: '1rem' }}>FAQ</div>
              <h2 className="section-title">Frequently Asked Questions</h2>
              <p className="section-subtitle">Quick answers to questions you may have about our services and policies.</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div style={{ maxWidth: '750px', margin: '0 auto' }}>
              <FAQ />
            </div>
          </FadeIn>
        </div>
      </section>
    </PageWrapper>
  )
}
