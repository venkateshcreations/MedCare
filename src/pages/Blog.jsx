import { motion } from 'framer-motion'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Clock, User, ArrowRight, Search, Tag } from 'lucide-react'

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

const categories = ['All', 'Fitness', 'Nutrition', 'Mental Health', 'Cardiology', 'Prevention', 'Wellness']

const posts = [
  {
    id: 1, category: 'Cardiology', title: '10 Warning Signs Your Heart Is Telling You Something',
    excerpt: 'Your heart speaks to you through subtle signals. Learn to recognize these early warning signs that could save your life and when to seek immediate medical attention.',
    author: 'Dr. Sarah Williams', readTime: '5 min read', date: 'Mar 15, 2025',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop', featured: true
  },
  {
    id: 2, category: 'Nutrition', title: 'The Anti-Inflammatory Diet: Foods That Heal',
    excerpt: 'Discover how the right foods can reduce inflammation throughout your body, prevent chronic disease, and boost your energy levels naturally.',
    author: 'Dr. Priya Patel', readTime: '7 min read', date: 'Mar 12, 2025',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=250&fit=crop', featured: true
  },
  {
    id: 3, category: 'Mental Health', title: 'Building Resilience: A Guide to Mental Wellness',
    excerpt: 'Mental resilience is a skill that can be developed. Explore evidence-based strategies to strengthen your mental health and navigate life\'s challenges.',
    author: 'Dr. Emma Johnson', readTime: '6 min read', date: 'Mar 10, 2025',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=250&fit=crop', featured: false
  },
  {
    id: 4, category: 'Fitness', title: 'The Perfect 30-Minute Home Workout for Busy Professionals',
    excerpt: 'No gym? No problem. This scientifically-designed workout maximizes results in minimal time, perfect for people with demanding schedules.',
    author: 'Dr. Robert Kim', readTime: '4 min read', date: 'Mar 8, 2025',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop', featured: false
  },
  {
    id: 5, category: 'Prevention', title: 'Cancer Prevention: 15 Evidence-Based Lifestyle Changes',
    excerpt: 'Research shows that up to 40% of cancers are preventable. Learn the science-backed lifestyle modifications that significantly reduce your risk.',
    author: 'Dr. James Chen', readTime: '8 min read', date: 'Mar 5, 2025',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=250&fit=crop', featured: false
  },
  {
    id: 6, category: 'Wellness', title: 'Sleep Science: Why 7-9 Hours Changes Everything',
    excerpt: 'Sleep is medicine. Discover the profound impact of quality sleep on your immune system, mental health, weight, and longevity.',
    author: 'Dr. Lisa Brown', readTime: '5 min read', date: 'Mar 1, 2025',
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=400&h=250&fit=crop', featured: false
  },
  {
    id: 7, category: 'Nutrition', title: 'Superfoods vs. Super Hype: What Science Actually Says',
    excerpt: 'Cutting through the marketing noise to deliver evidence-based nutritional guidance. Which "superfoods" actually live up to the claims?',
    author: 'Dr. Michael Torres', readTime: '6 min read', date: 'Feb 25, 2025',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=250&fit=crop', featured: false
  },
  {
    id: 8, category: 'Mental Health', title: 'Understanding Anxiety: When Worry Becomes a Disorder',
    excerpt: 'Anxiety affects 40 million adults in the US. Learn the difference between normal worry and clinical anxiety, and explore effective treatment options.',
    author: 'Dr. Emma Johnson', readTime: '7 min read', date: 'Feb 20, 2025',
    image: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=400&h=250&fit=crop', featured: false
  },
]

const categoryColors = {
  Cardiology: 'tag-mental',
  Nutrition: 'tag-nutrition',
  'Mental Health': 'tag-mental',
  Fitness: 'tag-fitness',
  Prevention: 'tag-fitness',
  Wellness: 'tag-nutrition',
}

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = posts.filter(p => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  const featured = filtered.filter(p => p.featured)
  const regular = filtered.filter(p => !p.featured)

  return (
    <PageWrapper>
      {/* Hero */}
      <section style={{ background: 'var(--gradient-hero)', paddingTop: '8rem', paddingBottom: '5rem' }}>
        <div className="container">
          <FadeIn>
            <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
              <div className="badge badge-primary" style={{ marginBottom: '1rem' }}>Health Blog</div>
              <h1 className="section-title">
                Expert <span className="gradient-text">Health Insights</span>
              </h1>
              <p className="section-subtitle">Evidence-based articles written by our medical experts to help you live a healthier, happier life.</p>
              {/* Search */}
              <div style={{ position: 'relative', marginTop: '2rem', maxWidth: '450px', margin: '2rem auto 0' }}>
                <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search articles..." className="form-input" style={{ paddingLeft: '3rem' }} />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          {/* Filter */}
          <FadeIn>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '3rem', justifyContent: 'center' }}>
              {categories.map(cat => (
                <button key={cat} onClick={() => setActiveCategory(cat)} className={`filter-tab ${activeCategory === cat ? 'active' : ''}`}>{cat}</button>
              ))}
            </div>
          </FadeIn>

          {/* Featured Posts */}
          {featured.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
              {featured.map((post, i) => (
                <FadeIn key={post.id} delay={i * 0.1}>
                  <motion.div className="card" style={{ overflow: 'hidden', height: '100%' }} whileHover={{ scale: 1.02 }}>
                    <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
                      <img src={post.image} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                        onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                        onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                      />
                      <div style={{ position: 'absolute', top: '1rem', left: '1rem' }}>
                        <span className={`category-tag ${categoryColors[post.category] || 'tag-fitness'}`}>{post.category}</span>
                      </div>
                      <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'var(--color-accent)', color: '#1a1a1a', padding: '0.25rem 0.75rem', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 700 }}>
                        ⭐ Featured
                      </div>
                    </div>
                    <div style={{ padding: '1.5rem' }}>
                      <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem', lineHeight: 1.4 }}>{post.title}</h3>
                      <p style={{ fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>{post.excerpt}</p>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>
                        <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><User size={13} />{post.author.split(' ').slice(0, 2).join(' ')}</span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Clock size={13} />{post.readTime}</span>
                        </div>
                        <button style={{ background: 'none', border: 'none', color: 'var(--color-primary)', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem', fontFamily: 'inherit' }}>
                          Read <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </FadeIn>
              ))}
            </div>
          )}

          {/* Regular Posts */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {regular.map((post, i) => (
              <FadeIn key={post.id} delay={i * 0.07}>
                <motion.div className="card" style={{ overflow: 'hidden' }} whileHover={{ scale: 1.02 }}>
                  <div style={{ height: '170px', overflow: 'hidden' }}>
                    <img src={post.image} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                      onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                      onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                    />
                  </div>
                  <div style={{ padding: '1.25rem' }}>
                    <span className={`category-tag ${categoryColors[post.category] || 'tag-fitness'}`} style={{ marginBottom: '0.75rem', display: 'inline-block' }}>{post.category}</span>
                    <h3 style={{ fontSize: '0.975rem', lineHeight: 1.4, marginBottom: '0.6rem' }}>{post.title}</h3>
                    <p style={{ fontSize: '0.85rem', lineHeight: 1.65, marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{post.excerpt}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                      <span>{post.date}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}><Clock size={12} />{post.readTime}</span>
                    </div>
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--color-text-muted)' }}>
              <Tag size={48} style={{ opacity: 0.3, marginBottom: '1rem' }} />
              <h3>No articles found</h3>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section style={{ background: 'var(--color-primary-light)', padding: '5rem 0' }}>
        <div className="container">
          <FadeIn>
            <div style={{ textAlign: 'center', maxWidth: '550px', margin: '0 auto' }}>
              <h2 className="section-title" style={{ marginBottom: '1rem' }}>Stay Health-Informed</h2>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>Get weekly health tips from our expert doctors delivered to your inbox.</p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <input placeholder="Enter your email..." className="form-input" style={{ flex: 1, minWidth: '220px' }} />
                <button className="btn btn-primary">Subscribe <ArrowRight size={16} /></button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageWrapper>
  )
}
