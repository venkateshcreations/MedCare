import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, X, Star, Clock, BookOpen, ArrowRight, Filter } from 'lucide-react'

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

const specialties = ['All', 'Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics', 'Ophthalmology', 'General Medicine', 'Dermatology']

const doctors = [
  { id: 1, name: 'Dr. Sarah Williams', specialty: 'Cardiology', exp: '20 years', rating: 4.9, patients: 1200, avatar: 'https://i.pravatar.cc/150?img=1', available: true, bio: 'Dr. Williams is a renowned cardiologist with expertise in interventional cardiology and heart failure management. She has performed over 2,000 cardiac procedures and is a published author in top medical journals.', education: 'MD, Harvard Medical School', languages: ['English', 'Spanish'] },
  { id: 2, name: 'Dr. James Chen', specialty: 'Neurology', exp: '18 years', rating: 4.8, patients: 980, avatar: 'https://i.pravatar.cc/150?img=3', available: true, bio: 'A leading neurologist specializing in stroke management and epilepsy. Dr. Chen leads our neurological research program and has pioneered several innovative treatment protocols.', education: 'MD, Johns Hopkins University', languages: ['English', 'Mandarin'] },
  { id: 3, name: 'Dr. Priya Patel', specialty: 'Pediatrics', exp: '15 years', rating: 4.9, patients: 2100, avatar: 'https://i.pravatar.cc/150?img=5', available: false, bio: 'Dr. Patel is beloved by her young patients and their families. Her warm approach combined with clinical expertise makes her the go-to pediatrician for families across the region.', education: 'MD, Stanford University', languages: ['English', 'Hindi', 'Gujarati'] },
  { id: 4, name: 'Dr. Michael Torres', specialty: 'General Medicine', exp: '22 years', rating: 4.7, patients: 3200, avatar: 'https://i.pravatar.cc/150?img=8', available: true, bio: 'Dr. Torres is our head of general medicine with exceptional diagnostic skills. He takes a holistic approach to patient care and specializes in preventive medicine.', education: 'MD, Yale University', languages: ['English', 'Spanish', 'Portuguese'] },
  { id: 5, name: 'Dr. Emma Johnson', specialty: 'Dermatology', exp: '12 years', rating: 4.8, patients: 1500, avatar: 'https://i.pravatar.cc/150?img=9', available: true, bio: 'Dr. Johnson combines medical dermatology with aesthetic treatments, helping patients achieve both healthy and beautiful skin. She specializes in skin cancer detection and cosmetic procedures.', education: 'MD, Duke University', languages: ['English', 'French'] },
  { id: 6, name: 'Dr. Robert Kim', specialty: 'Orthopedics', exp: '16 years', rating: 4.7, patients: 890, avatar: 'https://i.pravatar.cc/150?img=11', available: true, bio: 'Sports medicine expert and orthopedic surgeon, Dr. Kim has treated professional athletes and weekend warriors alike. He specializes in minimally invasive joint replacement techniques.', education: 'MD, UCLA Medical Center', languages: ['English', 'Korean'] },
  { id: 7, name: 'Dr. Lisa Brown', specialty: 'Ophthalmology', exp: '14 years', rating: 4.9, patients: 1100, avatar: 'https://i.pravatar.cc/150?img=6', available: true, bio: 'A skilled ophthalmologist with expertise in refractive surgery, Dr. Brown has helped thousands of patients achieve perfect vision. She performs over 500 LASIK procedures annually.', education: 'MD, University of Michigan', languages: ['English'] },
  { id: 8, name: 'Dr. David Park', specialty: 'Cardiology', exp: '25 years', rating: 4.9, patients: 1800, avatar: 'https://i.pravatar.cc/150?img=12', available: false, bio: 'With 25 years of experience, Dr. Park is one of the most respected cardiologists in the country. He specializes in complex congenital heart conditions and advanced cardiac imaging.', education: 'MD, Columbia University', languages: ['English', 'Korean', 'Japanese'] },
]

function StarRating({ rating }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
      {[1, 2, 3, 4, 5].map(s => (
        <span key={s} style={{ color: s <= Math.floor(rating) ? '#FFBE0B' : '#e2e8f0', fontSize: '0.85rem' }}>★</span>
      ))}
      <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginLeft: '0.25rem' }}>{rating}</span>
    </div>
  )
}

function DoctorModal({ doctor, onClose }) {
  if (!doctor) return null
  return (
    <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="modal-content" initial={{ scale: 0.85, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.85, opacity: 0 }} onClick={e => e.stopPropagation()} style={{ padding: '2.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <img src={doctor.avatar} alt={doctor.name} style={{ width: '80px', height: '80px', borderRadius: '50%', border: '3px solid var(--color-primary)' }} />
              {doctor.available && <div className="status-dot" style={{ position: 'absolute', bottom: 2, right: 2, width: '16px', height: '16px', background: '#22c55e', borderRadius: '50%', border: '2px solid white' }} />}
            </div>
            <div>
              <h2 style={{ fontSize: '1.4rem', marginBottom: '0.25rem' }}>{doctor.name}</h2>
              <p style={{ color: 'var(--color-primary)', fontWeight: 600, marginBottom: '0.25rem' }}>{doctor.specialty}</p>
              <StarRating rating={doctor.rating} />
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', padding: '0.25rem' }}>
            <X size={24} />
          </button>
        </div>

        <p style={{ lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '0.95rem' }}>{doctor.bio}</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
          {[
            { label: 'Experience', value: doctor.exp },
            { label: 'Patients Treated', value: `${doctor.patients.toLocaleString()}+` },
            { label: 'Education', value: doctor.education },
            { label: 'Languages', value: doctor.languages.join(', ') },
          ].map(item => (
            <div key={item.label} style={{ padding: '0.9rem', background: 'var(--color-bg)', borderRadius: '0.75rem', border: '1px solid var(--color-border)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{item.label}</div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.value}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/appointment" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>Book Appointment</Link>
          <button className="btn btn-outline" onClick={onClose} style={{ flex: 1, justifyContent: 'center' }}>Close</button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Doctors() {
  const [search, setSearch] = useState('')
  const [specialty, setSpecialty] = useState('All')
  const [selectedDoctor, setSelectedDoctor] = useState(null)

  const filtered = doctors.filter(d => {
    const matchesSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.specialty.toLowerCase().includes(search.toLowerCase())
    const matchesSpecialty = specialty === 'All' || d.specialty === specialty
    return matchesSearch && matchesSpecialty
  })

  return (
    <PageWrapper>
      {/* Hero */}
      <section style={{ background: 'var(--gradient-hero)', paddingTop: '8rem', paddingBottom: '5rem' }}>
        <div className="container">
          <FadeIn>
            <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
              <div className="badge badge-primary" style={{ marginBottom: '1rem' }}>Our Team</div>
              <h1 className="section-title">
                Meet Our <span className="gradient-text">Expert Doctors</span>
              </h1>
              <p className="section-subtitle">Board-certified specialists dedicated to your health and wellbeing.</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Filters */}
      <section className="section-padding">
        <div className="container">
          <FadeIn>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem', alignItems: 'center' }}>
              {/* Search */}
              <div style={{ position: 'relative', flex: '1', minWidth: '250px' }}>
                <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                <input
                  value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Search doctors by name or specialty..."
                  className="form-input" style={{ paddingLeft: '3rem' }}
                />
              </div>
            </div>
            {/* Specialty Filter */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
              {specialties.map(s => (
                <button key={s} onClick={() => setSpecialty(s)} className={`filter-tab ${specialty === s ? 'active' : ''}`}>{s}</button>
              ))}
            </div>
          </FadeIn>

          {/* Results count */}
          <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
            Showing {filtered.length} doctor{filtered.length !== 1 ? 's' : ''}
            {specialty !== 'All' && ` in ${specialty}`}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
            <AnimatePresence>
              {filtered.map((doc, i) => (
                <motion.div key={doc.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="card"
                  style={{ cursor: 'pointer', overflow: 'visible' }}
                  onClick={() => setSelectedDoctor(doc)}
                  whileHover={{ scale: 1.03 }}
                >
                  <div style={{ padding: '1.5rem 1.5rem 0', textAlign: 'center' }}>
                    <div style={{ position: 'relative', width: '90px', height: '90px', margin: '0 auto 1rem' }}>
                      <img src={doc.avatar} alt={doc.name} style={{ width: '100%', height: '100%', borderRadius: '50%', border: '3px solid var(--color-primary)', objectFit: 'cover' }} />
                      <div style={{ position: 'absolute', bottom: 0, right: 0, width: '18px', height: '18px', borderRadius: '50%', background: doc.available ? '#22c55e' : '#94a3b8', border: '2px solid white' }} />
                    </div>
                    <span style={{ fontSize: '0.75rem', color: doc.available ? '#22c55e' : '#94a3b8', fontWeight: 600 }}>
                      {doc.available ? '● Available' : '● Away'}
                    </span>
                    <h3 style={{ fontSize: '1rem', margin: '0.5rem 0 0.25rem' }}>{doc.name}</h3>
                    <p style={{ color: 'var(--color-primary)', fontWeight: 600, fontSize: '0.875rem', marginBottom: '0.5rem' }}>{doc.specialty}</p>
                    <StarRating rating={doc.rating} />
                  </div>

                  <div style={{ padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--color-border)', marginTop: '1rem' }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{doc.exp}</div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--color-text-muted)' }}>Experience</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{doc.patients.toLocaleString()}+</div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--color-text-muted)' }}>Patients</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#FFBE0B' }}>★ {doc.rating}</div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--color-text-muted)' }}>Rating</div>
                    </div>
                  </div>

                  <div style={{ padding: '0 1.5rem 1.5rem' }}>
                    <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', fontSize: '0.85rem', padding: '0.6rem' }}>
                      View Profile <ArrowRight size={14} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--color-text-muted)' }}>
              <Search size={48} style={{ opacity: 0.3, marginBottom: '1rem' }} />
              <h3 style={{ marginBottom: '0.5rem' }}>No doctors found</h3>
              <p>Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {selectedDoctor && <DoctorModal doctor={selectedDoctor} onClose={() => setSelectedDoctor(null)} />}
      </AnimatePresence>
    </PageWrapper>
  )
}
