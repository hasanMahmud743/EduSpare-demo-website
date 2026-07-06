import React from 'react';
import { motion } from 'framer-motion';
import { Book, Award, BarChart3, PlayCircle } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  
  const activeCourses = [
    { title: "Principles of Islamic Jurisprudence (Usul al-Fiqh)", progress: 65, instructor: "Dr. Tariq Mahmood", nextLesson: "Understanding Ijtihad & Shariah Rulings" },
    { title: "History of the Quran and Hadith Sciences", progress: 20, instructor: "Zayd Rahman", nextLesson: "Hadith Authentication Methods" }
  ];

  const displayName = user?.displayName || user?.email?.split('@')[0] || "User";

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <div style={{ flex: 1, padding: 'var(--spacing-xl) var(--spacing-lg)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--spacing-xl)' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Welcome Back, {displayName}</h1>
            <p style={{ color: 'var(--on-surface-variant)' }}>You've completed 12 lessons this week. Keep the momentum going!</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div className="card" style={{ padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ color: 'var(--secondary)' }}><Award size={24} /></div>
              <div>
                <div style={{ fontWeight: '800', fontSize: '1.25rem' }}>4</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--outline)', textTransform: 'uppercase' }}>Certificates</div>
              </div>
            </div>
            <div className="card" style={{ padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ color: 'var(--tertiary)' }}><BarChart3 size={24} /></div>
              <div>
                <div style={{ fontWeight: '800', fontSize: '1.25rem' }}>84%</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--outline)', textTransform: 'uppercase' }}>Avg Score</div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          <div>
            <h2 style={{ marginBottom: '1.5rem' }}>Active Learning</h2>
            {activeCourses.map((course, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="card" 
                style={{ marginBottom: '1.5rem', display: 'flex', gap: '2rem', alignItems: 'center' }}
              >
                <div style={{ width: '120px', height: '120px', background: 'var(--background)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', flexShrink: 0 }}>
                  <Book size={48} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontSize: '1.25rem' }}>{course.title}</h3>
                    <span style={{ fontWeight: '700', color: 'var(--secondary)' }}>{course.progress}%</span>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--on-surface-variant)', marginBottom: '1rem' }}>By {course.instructor}</p>
                  <div style={{ height: '8px', background: 'var(--background)', borderRadius: '4px', overflow: 'hidden', marginBottom: '1rem' }}>
                    <div style={{ width: `${course.progress}%`, height: '100%', background: 'var(--secondary)', borderRadius: '4px' }}></div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <PlayCircle size={18} /> Next: {course.nextLesson}
                    </div>
                    <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>Continue</button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div>
            <h2 style={{ marginBottom: '1.5rem' }}>Upcoming Schedule</h2>
            <div className="card">
              {[
                { time: "Today, 4:00 PM", title: "Live Q&A: Usul al-Fiqh & Legal Maxims" },
                { time: "Tomorrow, 2:00 PM", title: "Workshop: Analytical Study of Quranic Sciences" },
                { time: "Fri, 10:00 AM", title: "Review: Critical Hadith Studies" }
              ].map((event, i) => (
                <div key={i} style={{ padding: '1rem 0', borderBottom: i < 2 ? '1px solid var(--border)' : 'none' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--secondary)', marginBottom: '0.25rem' }}>{event.time}</div>
                  <div style={{ fontWeight: '600', fontSize: '0.95rem' }}>{event.title}</div>
                </div>
              ))}
              <button className="btn btn-outline" style={{ width: '100%', marginTop: '1.5rem' }}>View Calendar</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
