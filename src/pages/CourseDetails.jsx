import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  CheckCircle, 
  Clock, 
  Globe, 
  Award, 
  Users, 
  Star,
  ChevronRight,
  Loader2,
  Trophy,
  ShieldCheck,
  BookOpen,
  MonitorPlay,
  FileText,
  ChevronDown,
  UserCheck
} from 'lucide-react';
import { useAuth } from '../AuthContext';

const CourseDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [activeModule, setActiveModule] = useState(0);

  useEffect(() => {
    const fetchCourseAndStatus = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/courses/${id}`);
        const data = await res.json();
        setCourse(data);

        if (user && user.email) {
          const sRes = await fetch(`http://localhost:5000/api/students/${user.email}`);
          const sData = await sRes.json();
          if (sData && sData.enrolledCourses && sData.enrolledCourses.includes(data.title)) {
            setIsEnrolled(true);
          }
        }
      } catch (err) {
        console.error("Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourseAndStatus();
  }, [id, user]);

  const handleEnroll = async () => {
    if (!user) {
      navigate('/auth');
      return;
    }

    try {
      setEnrolling(true);
      const res = await fetch('http://localhost:5000/api/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: user.email,
          name: user.displayName || user.email.split('@')[0],
          courseTitle: course.title
        })
      });
      const data = await res.json();
      if (data.success) {
        setIsSuccess(true);
        setTimeout(() => navigate('/dashboard/courses'), 2000);
      }
    } catch (err) {
      alert("Enrollment failed. Please try again.");
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) return <div style={{ height: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Loader2 className="spinner" size={48} /></div>;

  const dummyCurriculum = [
    { title: "Module 1: Introduction", duration: "45 mins", lectures: 3 },
    { title: "Module 2: Core Concepts", duration: "1h 30 mins", lectures: 5 },
    { title: "Module 3: Advanced Techniques", duration: "2h 15 mins", lectures: 8 },
    { title: "Module 4: Real-world Projects", duration: "3h", lectures: 4 },
  ];

  return (
    <div style={{ background: '#f8fafc', paddingBottom: '5rem', minHeight: '100vh' }}>
      {/* Hero Section */}
      <div style={{ 
        background: 'var(--surface)', 
        color: 'var(--primary)', 
        padding: '3rem 0', 
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Abstract Background Elements */}
        <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '400px', height: '400px', background: 'var(--primary)', borderRadius: '50%', filter: 'blur(100px)', opacity: 0.15 }}></div>
        <div style={{ position: 'absolute', bottom: '-10%', left: '10%', width: '300px', height: '300px', background: '#3b82f6', borderRadius: '50%', filter: 'blur(80px)', opacity: 0.15 }}></div>

        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '4rem', alignItems: 'flex-start' }}>
            <div>
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '0.9rem', opacity: 0.8, alignItems: 'center' }}>
                <Link to="/" style={{ color: 'var(--primary)', textDecoration: 'none' }}>Home</Link> <ChevronRight size={14}/>
                <Link to="/catalog" style={{ color: 'var(--primary)', textDecoration: 'none' }}>Courses</Link> <ChevronRight size={14}/>
                <span style={{ color: 'var(--primary-container)', fontWeight: '600' }}>{course.category}</span>
              </div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ fontSize: '3rem', fontWeight: '900', lineHeight: 1.2, marginBottom: '1.5rem' }}
              >
                {course.title}
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                style={{ fontSize: '1.2rem', opacity: 0.9, marginBottom: '2rem', lineHeight: 1.6 }}
              >
                {course.description}
              </motion.p>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Star size={20} color="#f59e0b" fill="#f59e0b" />
                  <span style={{ fontWeight: '800', fontSize: '1.1rem' }}>4.9</span>
                  <span style={{ opacity: 0.7 }}>(2,431 ratings)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Users size={20} style={{ color: 'var(--primary-container)' }} />
                  <span>{course.students} Enrolled</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Clock size={20} style={{ color: 'var(--primary-container)' }} />
                  <span>~12 Hours</span>
                </div>
              </div>
              
              <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <img 
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${course.instructor}`} 
                  alt={course.instructor} 
                  style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#fff' }} 
                />
                <div>
                  <div style={{ fontSize: '0.9rem', opacity: 0.7 }}>Created by</div>
                  <div style={{ fontWeight: '600', fontSize: '1.1rem' }}>{course.instructor}</div>
                </div>
              </div>
            </div>
            
            {/* Sticky Card Container - Rendered empty here to maintain grid space, actual card is absolute/fixed below */}
            <div style={{ display: 'none' }} className="desktop-spacer"></div>
          </div>
        </div>
      </div>

      <div className="container" style={{ position: 'relative' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '4rem', marginTop: '3rem' }}>
          
          {/* Main Content Area */}
          <div>
            {/* What you'll learn */}
            <div className="card" style={{ padding: '2.5rem', background: 'var(--surface)', borderRadius: '24px', marginBottom: '3rem', border: '1px solid #e2e8f0' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '1.5rem', color: 'var(--primary)' }}>What you'll learn</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {[
                  "Master the core concepts and advanced techniques.",
                  "Build real-world projects from scratch.",
                  "Understand best practices and industry standards.",
                  "Enhance your portfolio with practical assignments."
                ].map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <CheckCircle size={20} color="#10b981" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ color: '#475569', lineHeight: 1.5 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Course Overview */}
            <div style={{ marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '1.5rem', color: 'var(--primary)' }}>Course Overview</h2>
              <div style={{ color: '#475569', fontSize: '1.1rem', lineHeight: 1.8 }}>
                <p style={{ marginBottom: '1rem' }}>{course.description}</p>
                <p>This comprehensive course is designed to take you from a beginner to an advanced level. Through a combination of theoretical explanations and hands-on exercises, you'll gain the skills needed to excel in this field. Join thousands of other students who have transformed their careers.</p>
              </div>
            </div>

            {/* Curriculum */}
            <div style={{ marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '1.5rem', color: 'var(--primary)' }}>Course Curriculum</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {dummyCurriculum.map((module, idx) => (
                  <div key={idx} style={{ border: '1px solid #e2e8f0', borderRadius: '16px', overflow: 'hidden' }}>
                    <button 
                      onClick={() => setActiveModule(activeModule === idx ? null : idx)}
                      style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', background: activeModule === idx ? 'var(--background)' : 'var(--surface)', border: 'none', cursor: 'pointer', textAlign: 'left' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-container)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--on-primary-container)' }}>
                          <ChevronDown size={20} style={{ transform: activeModule === idx ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }} />
                        </div>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--primary)', margin: 0 }}>{module.title}</h3>
                      </div>
                      <div style={{ display: 'flex', gap: '1rem', color: '#64748b', fontSize: '0.9rem' }}>
                        <span>{module.lectures} lectures</span>
                        <span>•</span>
                        <span>{module.duration}</span>
                      </div>
                    </button>
                    <AnimatePresence>
                      {activeModule === idx && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          style={{ overflow: 'hidden', background: 'var(--surface)' }}
                        >
                          <div style={{ padding: '0 1.5rem 1.5rem 4.5rem', borderTop: '1px solid #e2e8f0' }}>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                              {[1, 2, 3].map((lecture) => (
                                <li key={lecture} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 0', borderBottom: lecture !== 3 ? '1px solid #f1f5f9' : 'none', color: '#475569' }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <Play size={16} color="var(--primary)" />
                                    <span>Lecture {lecture}: Understanding the Basics</span>
                                  </div>
                                  <span style={{ fontSize: '0.9rem' }}>10:00</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Instructor */}
             <div style={{ marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '1.5rem', color: 'var(--primary)' }}>Your Instructor</h2>
              <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                <img 
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${course.instructor}`} 
                  alt={course.instructor} 
                  style={{ width: '120px', height: '120px', borderRadius: '50%', background: '#e2e8f0' }} 
                />
                <div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '0.5rem' }}>{course.instructor}</h3>
                  <p style={{ color: 'var(--primary)', fontWeight: '600', marginBottom: '1rem' }}>Senior Expert & Educator</p>
                  <p style={{ color: '#475569', lineHeight: 1.6 }}>With over 10 years of industry experience, {course.instructor} brings real-world expertise to the classroom. Passionate about teaching and helping students achieve their goals.</p>
                </div>
              </div>
            </div>
            
          </div>

          {/* Sidebar / Sticky Enrollment Card */}
          <div style={{ position: 'relative' }}>
            <div style={{ 
              position: 'sticky', 
              top: '2rem', 
              marginTop: '-12rem', /* Pulls the card up into the hero section */
              background: 'var(--surface)', 
              borderRadius: '24px', 
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)',
              border: '1px solid rgba(255,255,255,0.5)',
              overflow: 'hidden',
              zIndex: 20
            }}>
              {/* Course Image */}
              <div style={{ width: '100%', height: '200px', background: `url(${course.image}) center/cover no-repeat`, borderBottom: '1px solid #e2e8f0' }}></div>
              
              <div style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', marginBottom: '1.5rem' }}>
                  <span style={{ fontSize: '2.5rem', fontWeight: '900', color: 'var(--primary)' }}>${course.price}</span>
                  {course.price > 0 && <span style={{ textDecoration: 'line-through', color: '#94a3b8', fontSize: '1.2rem' }}>${(course.price * 1.5).toFixed(2)}</span>}
                </div>
                
                {isEnrolled ? (
                  <button 
                    disabled
                    style={{ width: '100%', padding: '1.2rem', fontSize: '1.1rem', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', background: '#e2e8f0', color: '#64748b', cursor: 'not-allowed', border: 'none', fontWeight: 'bold' }}
                  >
                    <CheckCircle size={24}/>
                    Enrolled
                  </button>
                ) : isSuccess ? (
                  <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ textAlign: 'center', color: '#10b981', padding: '1rem 0' }}>
                    <Trophy size={48} style={{ margin: '0 auto 1rem' }} />
                    <h3 style={{ fontWeight: '800' }}>Welcome Aboard!</h3>
                    <p style={{ fontSize: '0.9rem' }}>Taking you to your classroom...</p>
                  </motion.div>
                ) : (
                  <button 
                    onClick={handleEnroll} 
                    disabled={enrolling}
                    className="btn btn-primary" 
                    style={{ width: '100%', padding: '1.2rem', fontSize: '1.1rem', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}
                  >
                    {enrolling ? <Loader2 className="spinner" size={20}/> : <ShieldCheck size={24}/>}
                    {enrolling ? 'Processing...' : 'Enroll Now'}
                  </button>
                )}

                <div style={{ textAlign: 'center', fontSize: '0.85rem', color: '#64748b', marginBottom: '1.5rem' }}>
                  30-Day Money-Back Guarantee
                </div>

                <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem' }}>
                  <h4 style={{ fontWeight: '700', color: 'var(--primary)', marginBottom: '1rem', fontSize: '1.1rem' }}>This course includes:</h4>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#475569', fontSize: '0.95rem' }}>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}><MonitorPlay size={18} color="var(--primary)" /> 12 hours on-demand video</li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}><FileText size={18} color="var(--primary)" /> 4 articles and resources</li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}><Award size={18} color="var(--primary)" /> Certificate of completion</li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><Globe size={18} color="var(--primary)" /> Access on mobile and TV</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
