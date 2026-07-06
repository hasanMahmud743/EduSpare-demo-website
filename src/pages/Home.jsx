import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Target, BookOpen, ChevronRight, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import CourseCard from '../components/CourseCard';

const trendingCourses = [
  {
    id: 'web-dev',
    title: 'Principles of Islamic Jurisprudence (Usul al-Fiqh)',
    instructor: 'Dr. Tariq Mahmood',
    rating: 4.9,
    reviews: 1240,
    duration: '24 Hours',
    students: '12k',
    price: '$199',
    category: 'Islamic Law',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'data-arch',
    title: 'History of the Quran and Hadith Sciences',
    instructor: 'Zayd Rahman',
    rating: 4.8,
    reviews: 850,
    duration: '18 Hours',
    students: '5k',
    price: '$249',
    category: 'Quran & Hadith',
    image: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ux-strategy',
    title: 'Prophetic Biography (Seerah) and Character Development',
    instructor: 'Sheikh Yasir Qadhi',
    rating: 4.9,
    reviews: 620,
    duration: '12 Hours',
    students: '3k',
    price: '$179',
    category: 'Islamic Studies',
    image: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&q=80&w=800'
  }
];

const testimonials = [
  {
    quote: "EduSphere has provided an incredibly clear, authentic, and scholarly approach to learning Islamic sciences. The courses are dense, authoritative, and highly enriching.",
    author: "Dr. Tariq Mahmood",
    role: "Islamic Scholar & Researcher",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  },
  {
    quote: "The Quran and Hadith path was truly transformative. I gained a deep scholarly appreciation of preservation history and classification methods within months.",
    author: "Zayd Rahman",
    role: "Graduate Student",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
  },
  {
    quote: "The focus on distraction-free learning allowed me to study the Seerah and complete multiple certifications while managing my daily responsibilities.",
    author: "Omar Farooq",
    role: "Educator & Student",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150"
  }
];

const Home = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {/* Hero Section */}
      <section style={{ padding: 'var(--spacing-xl) 0', background: 'white', position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-xl)', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <div style={{ background: 'var(--secondary-container)', color: 'var(--secondary)', padding: '0.25rem 0.75rem', borderRadius: '99px', fontSize: '0.8rem', fontWeight: '700' }}>
                12K+ PROFESSIONALS ALREADY LEARNING
              </div>
            </div>
            <h1 style={{ fontSize: '3.5rem', lineHeight: 1.1, marginBottom: '1.5rem' }}>
              High-Level Education for <span style={{ color: 'var(--primary)' }}>Today's Professionals</span>
            </h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--on-surface-variant)', marginBottom: '2.5rem', maxWidth: '600px' }}>
              EduSphere Academy provides the structured, high-level education required for today's professionals. Experience learning environments designed for focus and momentum.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <Link to="/catalog" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                Get Started <ChevronRight size={20} />
              </Link>
              <button className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                View Catalog
              </button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            style={{ position: 'relative' }}
          >
            <div className="card" style={{ padding: 0, overflow: 'hidden', border: 'none', borderRadius: '24px' }}>
              <img 
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1200" 
                alt="Education" 
                style={{ width: '100%', height: '550px', objectFit: 'cover' }}
              />
            </div>
            <div className="card" style={{ 
              position: 'absolute', 
              bottom: '2rem', 
              right: '-2rem', 
              background: 'white', 
              padding: '1.5rem', 
              maxWidth: '300px',
              boxShadow: 'var(--shadow-strong)'
            }}>
              <div style={{ display: 'flex', gap: '0.25rem', color: '#f59e0b', marginBottom: '0.5rem' }}>
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#f59e0b" />)}
              </div>
              <p style={{ fontStyle: 'italic', fontSize: '0.95rem', marginBottom: '0.75rem', lineHeight: 1.4 }}>
                "The most structured curriculum I've encountered in a decade of professional training."
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 'bold' }}>YA</div>
                <div>
                  <p style={{ fontWeight: '700', fontSize: '0.8rem', color: 'var(--primary)' }}>YUSUF AL-HASAN</p>
                  <p style={{ fontSize: '0.7rem', color: 'var(--outline)' }}>STUDENT OF KNOWLEDGE</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trending Courses Section */}
      <section style={{ padding: 'var(--spacing-xl) 0', background: 'var(--background)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--spacing-lg)' }}>
            <div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Trending Courses</h2>
              <p style={{ color: 'var(--on-surface-variant)', fontSize: '1.1rem' }}>Our most popular paths for career advancement and technical mastery.</p>
            </div>
            <Link to="/catalog" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'var(--primary)', fontWeight: '700' }}>
              Explore All <ArrowRight size={20} />
            </Link>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
            {trendingCourses.map((course) => (
              <CourseCard key={course.id} course={course} showLearnMore={false} />
            ))}
          </div>
        </div>
      </section>

      {/* Why EduSphere Section */}
      <section style={{ padding: 'var(--spacing-xl) 0', background: 'white' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-xl)' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Why Learn With EduSphere?</h2>
            <p style={{ color: 'var(--on-surface-variant)', maxWidth: '700px', margin: '0 auto', fontSize: '1.1rem' }}>
              We bridge the gap between academic theory and professional execution through a refined, authoritative curriculum.
            </p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {[
              { icon: Shield, title: "Verified Certification", desc: "Industry-recognized credentials that hold actual weight in the market." },
              { icon: Zap, title: "Expert Mentorship", desc: "Direct access to professionals who have shaped their respective fields." },
              { icon: Target, title: "Momentum-Based", desc: "Structured tracks designed to keep you moving forward with clarity." },
              { icon: BookOpen, title: "Focus-First UI", desc: "Zero clutter or gamified distractions. Just pure, deep learning." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="card"
                style={{ textAlign: 'center', padding: '2.5rem 2rem' }}
              >
                <div style={{ 
                  width: '64px', 
                  height: '64px', 
                  borderRadius: '16px', 
                  background: 'var(--background)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  color: 'var(--primary)', 
                  margin: '0 auto 1.5rem' 
                }}>
                  <feature.icon size={32} />
                </div>
                <h3 style={{ marginBottom: '1rem' }}>{feature.title}</h3>
                <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.95rem', lineHeight: 1.6 }}>{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section style={{ padding: 'var(--spacing-xl) 0', background: 'var(--primary)', color: 'white' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-xl)' }}>
            <h2 style={{ color: 'white', fontSize: '2.5rem', marginBottom: '1rem' }}>Voices of Achievement</h2>
            <p style={{ opacity: 0.8, maxWidth: '700px', margin: '0 auto' }}>
              Listen to the experiences of professionals who transformed their careers through our Academy.
            </p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {testimonials.map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="card"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
              >
                <p style={{ fontSize: '1.1rem', fontStyle: 'italic', marginBottom: '2rem', lineHeight: 1.6 }}>
                  "{t.quote}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <img src={t.image} alt={t.author} style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }} />
                  <div>
                    <h4 style={{ color: 'white', fontSize: '1rem' }}>{t.author}</h4>
                    <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: 'var(--spacing-xl) 0', background: 'white', textAlign: 'center' }}>
        <div className="container">
          <div className="card" style={{ 
            background: 'var(--secondary-container)', 
            border: 'none', 
            padding: '5rem 2rem', 
            borderRadius: '32px',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>Ready to Accelerate Your Career?</h2>
              <p style={{ fontSize: '1.25rem', color: 'var(--primary)', opacity: 0.8, marginBottom: '3rem', maxWidth: '700px', margin: '0 auto 3rem' }}>
                Join thousands of professionals and gain access to high-impact courses designed for modern leadership.
              </p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <Link to="/catalog" className="btn btn-primary" style={{ padding: '1.25rem 2.5rem', fontSize: '1.1rem' }}>
                  Join the Academy Now
                </Link>
                <button className="btn btn-outline" style={{ padding: '1.25rem 2.5rem', fontSize: '1.1rem' }}>
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
