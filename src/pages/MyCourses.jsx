import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  PlayCircle, 
  BookOpen, 
  Loader2,
  Search
} from 'lucide-react';
import { useAuth } from '../AuthContext';
import Sidebar from '../components/Sidebar';

const courseImages = [
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80"
];

const MyCourses = () => {
  const { user } = useAuth();
  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.email) {
      fetchStudentDashboard();
    }
  }, [user]);

  const fetchStudentDashboard = async () => {
    try {
      setLoading(true);
      const sRes = await fetch(`http://localhost:5000/api/students/${user.email}`);
      const sData = await sRes.json();
      
      if (sData) {
        setStudentData(sData);
      } else {
        setStudentData({ enrolledCourses: [] });
      }
    } catch (err) {
      console.error("Dashboard error:", err);
      setStudentData({ enrolledCourses: [] });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', background: '#f8fafc', minHeight: '100vh' }}>
      <Sidebar />
      <div style={{ flex: 1, padding: 'var(--spacing-xl) var(--spacing-lg)', overflowY: 'auto' }}>
        <header style={{ marginBottom: '3.5rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '900', marginBottom: '0.5rem' }}>Student Dashboard</h1>
          <p style={{ color: '#64748b', fontSize: '1.1rem' }}>Welcome back! Here are your enrolled courses.</p>
        </header>

        {loading ? (
          <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Loader2 className="spinner" size={48} /></div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
              {studentData?.enrolledCourses?.length > 0 ? (
                studentData.enrolledCourses.map((courseTitle, i) => (
                  <div key={i} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                    <div style={{ 
                      height: '180px', 
                      background: `url(${courseImages[i % courseImages.length]}) center/cover`, 
                      display: 'flex', 
                      alignItems: 'flex-start', 
                      justifyContent: 'flex-end', 
                      padding: '1rem',
                      position: 'relative'
                    }}>
                       <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)' }}></div>
                       <span style={{ position: 'relative', fontSize: '0.7rem', fontWeight: '900', color: 'white', background: 'var(--primary)', padding: '0.2rem 0.6rem', borderRadius: '4px', zIndex: 1 }}>ACCESS GRANTED</span>
                    </div>
                    <div style={{ padding: '1.5rem' }}>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '1.5rem' }}>{courseTitle}</h3>
                      <Link to={`/classroom/${encodeURIComponent(courseTitle)}`} className="btn btn-primary" style={{ width: '100%', borderRadius: '12px', textAlign: 'center', display: 'block', textDecoration: 'none' }}>Enter Classroom</Link>
                    </div>
                  </div>
                ))
              ) : (
                <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '5rem', background: 'white', borderRadius: '32px', border: '1px solid #e2e8f0' }}>
                  <Search size={48} color="#cbd5e1" style={{ marginBottom: '1rem' }}/>
                  <h3 style={{ fontWeight: '800' }}>Your classroom is empty</h3>
                  <p style={{ color: '#64748b', marginBottom: '2rem' }}>Browse our premium courses and start your journey today.</p>
                  <a href="/catalog" className="btn btn-primary">Browse Catalog</a>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default MyCourses;
