import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Heart, Menu, X, Sun, Moon, Phone, ChevronDown
} from 'lucide-react'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Doctors', path: '/doctors' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar({ darkMode, setDarkMode }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  return (
    <nav className={`navbar ${scrolled || menuOpen ? 'navbar-scrolled' : ''}`}>
      <div className="container" style={{ padding: '0 1.5rem' }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          height: '4.5rem'
        }}>
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <motion.div
              whileHover={{ rotate: 5, scale: 1.1 }}
              style={{
                background: 'var(--gradient-primary)',
                borderRadius: '0.75rem',
                width: '2.5rem', height: '2.5rem',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}
            >
              <Heart size={18} color="white" fill="white" />
            </motion.div>
            <span style={{ fontWeight: 800, fontSize: '1.3rem', color: 'var(--color-text)' }}>
              Med<span style={{ color: 'var(--color-primary)' }}>Care</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}
            className="hidden-mobile">
            {navLinks.map(link => (
              <NavLink key={link.path} to={link.path}
                style={({ isActive }) => ({
                  padding: '0.5rem 0.9rem',
                  borderRadius: '0.6rem',
                  fontWeight: 500,
                  fontSize: '0.9rem',
                  color: isActive ? 'var(--color-primary)' : 'var(--color-text-muted)',
                  background: isActive ? 'var(--color-primary-light)' : 'transparent',
                  transition: 'all 0.2s ease'
                })}>
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {/* Dark Mode */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setDarkMode(!darkMode)}
              style={{
                width: '2.25rem', height: '2.25rem', borderRadius: '50%',
                background: 'var(--color-bg-card)', border: '1px solid var(--color-border)',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--color-text-muted)'
              }}
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </motion.button>

            {/* Phone */}
            <a href="tel:+1800123456" className="hidden-mobile"
              style={{
                display: 'flex', alignItems: 'center', gap: '0.4rem',
                padding: '0.5rem 0.9rem', borderRadius: '0.6rem',
                background: 'var(--color-primary-light)', color: 'var(--color-primary-dark)',
                fontWeight: 600, fontSize: '0.85rem'
              }}>
              <Phone size={14} />
              1-800-MED-CARE
            </a>

            {/* Book Appointment */}
            <Link to="/appointment" className="btn btn-primary hidden-mobile"
              style={{ padding: '0.55rem 1.25rem', fontSize: '0.88rem' }}>
              Book Now
            </Link>

            {/* Hamburger */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setMenuOpen(!menuOpen)}
              className="show-mobile"
              style={{
                width: '2.25rem', height: '2.25rem', borderRadius: '0.5rem',
                background: 'var(--color-bg-card)', border: '1px solid var(--color-border)',
                cursor: 'pointer', display: 'none', alignItems: 'center', justifyContent: 'center',
                color: 'var(--color-text)'
              }}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              style={{
                background: 'var(--color-bg-card)', borderRadius: '1rem',
                padding: '1rem', margin: '0.5rem 0 1rem',
                border: '1px solid var(--color-border)',
                boxShadow: 'var(--shadow-lg)'
              }}
            >
              {navLinks.map((link, i) => (
                <motion.div key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}>
                  <NavLink to={link.path}
                    style={({ isActive }) => ({
                      display: 'block', padding: '0.75rem 1rem',
                      borderRadius: '0.6rem', fontWeight: 500,
                      color: isActive ? 'var(--color-primary)' : 'var(--color-text)',
                      background: isActive ? 'var(--color-primary-light)' : 'transparent',
                      marginBottom: '0.25rem'
                    })}>
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
              <Link to="/appointment" className="btn btn-primary"
                style={{ width: '100%', marginTop: '0.75rem', justifyContent: 'center' }}>
                Book Appointment
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
          .hidden-mobile { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}
