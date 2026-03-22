import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Bot } from 'lucide-react'

const botMessages = [
  "Hi there! 👋 I'm MedBot.",
  "How can I help you today?",
  "• Book an appointment",
  "• Find a doctor",
  "• Health advice",
]

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([{ from: 'bot', text: "Hello! 👋 How can I help you today?" }])

  const send = () => {
    if (!input.trim()) return
    setMessages(prev => [...prev,
      { from: 'user', text: input },
      { from: 'bot', text: "Thanks for reaching out! Our team will connect with you shortly. For urgent needs, call 1-800-MED-CARE." }
    ])
    setInput('')
  }

  return (
    <div className="chat-widget">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="chat-box"
          >
            {/* Header */}
            <div style={{
              background: 'var(--gradient-primary)', padding: '1rem 1.25rem',
              display: 'flex', alignItems: 'center', gap: '0.75rem'
            }}>
              <div style={{
                width: '2rem', height: '2rem', borderRadius: '50%',
                background: 'rgba(255,255,255,0.2)', display: 'flex',
                alignItems: 'center', justifyContent: 'center'
              }}>
                <Bot size={16} color="white" />
              </div>
              <div>
                <div style={{ color: 'white', fontWeight: 600, fontSize: '0.9rem' }}>MedBot</div>
                <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.75rem' }}>● Online now</div>
              </div>
              <button onClick={() => setOpen(false)} style={{
                marginLeft: 'auto', background: 'none', border: 'none',
                color: 'white', cursor: 'pointer'
              }}>
                <X size={16} />
              </button>
            </div>
            {/* Messages */}
            <div style={{ padding: '1rem', height: '200px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {messages.map((msg, i) => (
                <div key={i} style={{
                  display: 'flex', justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start'
                }}>
                  <div style={{
                    maxWidth: '80%', padding: '0.6rem 0.9rem', borderRadius: '1rem',
                    fontSize: '0.85rem', lineHeight: 1.5,
                    background: msg.from === 'user' ? 'var(--gradient-primary)' : 'var(--color-bg)',
                    color: msg.from === 'user' ? 'white' : 'var(--color-text)',
                    borderBottomRightRadius: msg.from === 'user' ? '0.25rem' : '1rem',
                    borderBottomLeftRadius: msg.from === 'bot' ? '0.25rem' : '1rem',
                  }}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
            {/* Input */}
            <div style={{
              padding: '0.75rem', borderTop: '1px solid var(--color-border)',
              display: 'flex', gap: '0.5rem'
            }}>
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && send()}
                placeholder="Type a message..."
                style={{
                  flex: 1, border: '1px solid var(--color-border)', borderRadius: '0.6rem',
                  padding: '0.5rem 0.75rem', fontSize: '0.85rem',
                  background: 'var(--color-bg)', color: 'var(--color-text)', outline: 'none'
                }}
              />
              <button onClick={send} style={{
                width: '2.25rem', height: '2.25rem', borderRadius: '0.6rem',
                background: 'var(--gradient-primary)', border: 'none',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white', flexShrink: 0
              }}>
                <Send size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
        className="chat-btn" onClick={() => setOpen(!open)}
        aria-label="Open chat"
      >
        <AnimatePresence mode="wait">
          {open
            ? <motion.span key="x" initial={{ rotate: -90 }} animate={{ rotate: 0 }}><X size={22} /></motion.span>
            : <motion.span key="chat" initial={{ rotate: 90 }} animate={{ rotate: 0 }}><MessageCircle size={22} /></motion.span>
          }
        </AnimatePresence>
      </motion.button>
    </div>
  )
}
