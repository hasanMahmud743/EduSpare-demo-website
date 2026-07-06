import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { jsPDF } from 'jspdf';
import { 
  PlayCircle, 
  CheckCircle, 
  ChevronDown, 
  ArrowLeft,
  FileText,
  MessageSquare,
  HelpCircle,
  Clock,
  Download
} from 'lucide-react';

const Classroom = () => {
  const { courseTitle } = useParams();
  const [activeTab, setActiveTab] = useState('overview');
  const [activeModule, setActiveModule] = useState(0);
  const [activeLesson, setActiveLesson] = useState('1-0');
  const [summaries, setSummaries] = useState([]);
  const [loadingSummaries, setLoadingSummaries] = useState(false);
  
  const decodedTitle = decodeURIComponent(courseTitle);

  useEffect(() => {
    const fetchSummaries = async () => {
      try {
        setLoadingSummaries(true);
        const res = await fetch(`http://localhost:5000/api/summaries/batch`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ courseTitles: [decodedTitle] })
        });
        const data = await res.json();
        setSummaries(data);
      } catch (err) {
        console.error("Error fetching summaries:", err);
      } finally {
        setLoadingSummaries(false);
      }
    };
    fetchSummaries();
  }, [decodedTitle]);

  const downloadPDF = (summary) => {
    try {
      const doc = new jsPDF();
      doc.setFontSize(22);
      doc.setTextColor(37, 99, 235);
      doc.text("EduSphere Study Material", 20, 25);
      doc.setFontSize(10);
      doc.setTextColor(100, 116, 139);
      doc.text(`Course: ${summary.courseTitle}`, 20, 35);
      doc.text(`Date: ${summary.date}`, 20, 40);
      doc.line(20, 45, 190, 45);
      doc.setFontSize(16);
      doc.setTextColor(30, 41, 59);
      doc.text(summary.title, 20, 55);
      doc.setFontSize(12);
      doc.setTextColor(51, 65, 85);
      const splitText = doc.splitTextToSize(summary.content, 170);
      doc.text(splitText, 20, 65);
      doc.save(`${summary.title.replace(/\s+/g, '_')}_Summary.pdf`);
    } catch (e) { alert("PDF generation failed."); }
  };

  const dummyCurriculum = [
    { 
      title: "Module 1: Getting Started", 
      duration: "45 mins",
      lessons: [
        { id: '1-0', title: "Welcome to the Course", duration: "05:00", completed: true },
        { id: '1-1', title: "Setting up your environment", duration: "15:30", completed: true },
        { id: '1-2', title: "Core Concepts Overview", duration: "24:30", completed: false }
      ]
    },
    { 
      title: "Module 2: Deep Dive into Fundamentals", 
      duration: "1h 30 mins",
      lessons: [
        { id: '2-0', title: "Understanding the Basics", duration: "20:00", completed: false },
        { id: '2-1', title: "Working with Data Structures", duration: "35:15", completed: false },
        { id: '2-2', title: "Best Practices & Patterns", duration: "34:45", completed: false }
      ]
    },
    { 
      title: "Module 3: Advanced Techniques", 
      duration: "2h 15 mins",
      lessons: [
        { id: '3-0', title: "Performance Optimization", duration: "45:00", completed: false },
        { id: '3-1', title: "Security Considerations", duration: "50:00", completed: false },
        { id: '3-2', title: "Deployment Strategies", duration: "40:00", completed: false }
      ]
    }
  ];

  // Flat list to find current lesson title
  let currentLessonTitle = "Lesson";
  dummyCurriculum.forEach(mod => {
    mod.lessons.forEach(lesson => {
      if(lesson.id === activeLesson) currentLessonTitle = lesson.title;
    });
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#0f172a' }}>
      {/* Header */}
      <header style={{ background: '#0b1121', borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '1rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'white' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <Link to="/dashboard/courses" style={{ color: '#94a3b8', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color='white'} onMouseOut={e => e.currentTarget.style.color='#94a3b8'}>
            <ArrowLeft size={20} />
            <span>Dashboard</span>
          </Link>
          <div style={{ width: '1px', height: '24px', background: 'rgba(255,255,255,0.2)' }}></div>
          <h1 style={{ fontSize: '1.2rem', fontWeight: '600', margin: 0, color: 'white' }}>{decodedTitle}</h1>
        </div>
        
        {/* Progress */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
           <div style={{ fontSize: '0.9rem', color: '#94a3b8' }}>Your Progress</div>
           <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: '150px', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                 <div style={{ width: '22%', height: '100%', background: '#10b981', borderRadius: '4px' }}></div>
              </div>
              <span style={{ fontSize: '0.9rem', fontWeight: '700', color: 'white' }}>22%</span>
           </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        
        {/* Left Side: Video & Tabs */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
          {/* Video Player Mockup */}
          <div style={{ background: 'black', aspectRatio: '16/9', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img 
              src={`https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80`} 
              alt="Video Placeholder"
              style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5 }}
            />
            <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', color: 'white' }}>
               <button style={{ background: 'rgba(15, 23, 42, 0.8)', border: '2px solid rgba(255,255,255,0.2)', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', margin: '0 auto 1rem', transition: 'all 0.2s', backdropFilter: 'blur(4px)' }} onMouseOver={e => {e.currentTarget.style.transform='scale(1.1)'; e.currentTarget.style.borderColor='white';}} onMouseOut={e => {e.currentTarget.style.transform='scale(1)'; e.currentTarget.style.borderColor='rgba(255,255,255,0.2)';}}>
                 <PlayCircle size={40} color="white" />
               </button>
               <h2 style={{ fontSize: '1.5rem', fontWeight: '600', textShadow: '0 2px 4px rgba(0,0,0,0.5)', color: 'white' }}>{currentLessonTitle}</h2>
            </div>
            
            {/* Custom Video Controls Mockup */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1rem 2rem', background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}>
               <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.3)', borderRadius: '2px', marginBottom: '1rem', cursor: 'pointer' }}>
                  <div style={{ width: '30%', height: '100%', background: 'var(--tertiary)', borderRadius: '2px', position: 'relative' }}>
                     <div style={{ width: '12px', height: '12px', background: 'white', borderRadius: '50%', position: 'absolute', right: '-6px', top: '-4px', boxShadow: '0 0 5px rgba(0,0,0,0.5)' }}></div>
                  </div>
               </div>
               <div style={{ display: 'flex', justifyContent: 'space-between', color: 'white', fontSize: '0.9rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <PlayCircle size={20} style={{ cursor: 'pointer' }}/>
                    <span>04:12 / 15:30</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ cursor: 'pointer', fontWeight: '600' }}>1x</span>
                    <HelpCircle size={20} style={{ cursor: 'pointer' }}/>
                  </div>
               </div>
            </div>
          </div>

          {/* Bottom Content Area */}
          <div style={{ background: 'white', flex: 1, padding: '2rem 3rem' }}>
             
             {/* Tabs Header */}
             <div style={{ display: 'flex', borderBottom: '1px solid #e2e8f0', marginBottom: '2rem' }}>
                {[
                  { id: 'overview', icon: <FileText size={18}/>, label: 'Overview' },
                  { id: 'qa', icon: <HelpCircle size={18}/>, label: 'Q&A' },
                  { id: 'notes', icon: <MessageSquare size={18}/>, label: 'Notes' },
                  { id: 'resources', icon: <Download size={18}/>, label: 'Resources' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    style={{ 
                      display: 'flex', alignItems: 'center', gap: '0.5rem', 
                      padding: '1rem 1.5rem', background: 'none', border: 'none',
                      borderBottom: activeTab === tab.id ? '3px solid var(--primary)' : '3px solid transparent',
                      color: activeTab === tab.id ? 'var(--primary)' : '#64748b',
                      fontWeight: '700', fontSize: '1rem', cursor: 'pointer', transition: 'all 0.2s'
                    }}
                  >
                    {tab.icon} {tab.label}
                  </button>
                ))}
             </div>

             {/* Tabs Content */}
             <div style={{ color: '#475569', lineHeight: 1.8, fontSize: '1.05rem', paddingBottom: '3rem' }}>
                {activeTab === 'overview' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)', marginBottom: '1rem' }}>About this lesson</h3>
                    <p style={{ marginBottom: '1rem' }}>In this lesson, we will explore the core concepts that form the foundation of our work. You'll learn how to identify key patterns and apply them effectively.</p>
                    <p style={{ marginBottom: '2rem' }}>By the end of this video, you should be comfortable setting up your initial configuration and running your first successful test.</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', padding: '1.5rem', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                       <div>
                         <div style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '0.25rem' }}>Instructor</div>
                         <div style={{ fontWeight: '700', color: 'var(--primary)', fontSize: '1.1rem' }}>EduSphere Expert</div>
                       </div>
                       <div style={{ width: '1px', height: '40px', background: '#e2e8f0' }}></div>
                       <div>
                         <div style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '0.25rem' }}>Duration</div>
                         <div style={{ fontWeight: '700', color: 'var(--primary)', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Clock size={16}/> 15:30</div>
                       </div>
                    </div>
                  </motion.div>
                )}
                {activeTab === 'qa' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                      <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)', margin: 0 }}>Questions & Answers</h3>
                      <button className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>Ask a new question</button>
                    </div>
                    {/* Dummy QA */}
                    {[1, 2].map(q => (
                      <div key={q} style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-container)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>Y</div>
                          <div>
                             <h4 style={{ color: 'var(--primary)', fontWeight: '700', marginBottom: '0.25rem' }}>I am having trouble with the configuration setup</h4>
                             <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '0.75rem' }}>Yusuf Al-Hasan • 2 days ago</div>
                             <p style={{ color: '#475569', fontSize: '0.95rem' }}>When I run the command mentioned at 04:15, I get an "unrecognized option" error. Can someone help?</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
                {activeTab === 'notes' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                     <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)', marginBottom: '1rem' }}>Your Notes</h3>
                     <textarea 
                       placeholder="Create a new note at 04:12..." 
                       style={{ width: '100%', minHeight: '100px', padding: '1rem', borderRadius: '12px', border: '1px solid #cbd5e1', fontSize: '1rem', fontFamily: 'inherit', marginBottom: '1rem', resize: 'vertical' }}
                     ></textarea>
                     <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                       <button className="btn btn-primary">Save Note</button>
                     </div>
                  </motion.div>
                )}
                {activeTab === 'resources' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                     <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                       <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)', margin: 0 }}>Course Materials</h3>
                       <span style={{ fontSize: '0.9rem', fontWeight: '700', color: '#64748b', background: '#f1f5f9', padding: '0.5rem 1rem', borderRadius: '10px' }}>{summaries.length} PDFs Available</span>
                     </div>
                     
                     {loadingSummaries ? (
                       <p>Loading resources...</p>
                     ) : summaries.length === 0 ? (
                       <div style={{ textAlign: 'center', padding: '3rem', background: '#f8fafc', borderRadius: '12px', border: '1px dashed #cbd5e1' }}>
                         <FileText size={32} color="#94a3b8" style={{ marginBottom: '1rem' }} />
                         <p style={{ color: '#64748b' }}>No study materials available for this course yet.</p>
                       </div>
                     ) : (
                       <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                          {summaries.map(sum => (
                            <div key={sum._id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.5rem', border: '1px solid #e2e8f0', borderRadius: '12px', background: '#f8fafc' }}>
                              <div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '700', marginBottom: '0.25rem' }}>{sum.date}</div>
                                <div style={{ fontWeight: '800', color: 'var(--primary)', fontSize: '1.2rem', marginBottom: '0.25rem' }}>{sum.title}</div>
                                <div style={{ fontSize: '0.95rem', color: '#64748b', display: '-webkit-box', WebkitLineClamp: '1', WebkitBoxOrient: 'vertical', overflow: 'hidden', maxWidth: '400px' }}>{sum.content}</div>
                              </div>
                              <button onClick={() => downloadPDF(sum)} className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1rem', borderRadius: '8px' }}>
                                <Download size={16}/> Download PDF
                              </button>
                            </div>
                          ))}
                       </div>
                     )}
                  </motion.div>
                )}
             </div>
          </div>
        </div>

        {/* Right Side: Curriculum Sidebar */}
        <div style={{ width: '400px', background: '#f8fafc', borderLeft: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' }}>
           <div style={{ padding: '1.5rem', borderBottom: '1px solid #e2e8f0', background: 'white' }}>
             <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--primary)', margin: 0 }}>Course Curriculum</h3>
           </div>
           
           <div style={{ flex: 1, overflowY: 'auto' }}>
             {dummyCurriculum.map((module, mIdx) => (
               <div key={mIdx} style={{ borderBottom: '1px solid #e2e8f0' }}>
                 <button 
                   onClick={() => setActiveModule(activeModule === mIdx ? null : mIdx)}
                   style={{ 
                     width: '100%', padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                     background: '#f1f5f9', border: 'none', cursor: 'pointer', textAlign: 'left'
                   }}
                 >
                   <div>
                     <h4 style={{ fontWeight: '700', color: 'var(--primary)', fontSize: '1rem', marginBottom: '0.25rem' }}>{module.title}</h4>
                     <div style={{ fontSize: '0.85rem', color: '#64748b' }}>0/{module.lessons.length} | {module.duration}</div>
                   </div>
                   <ChevronDown size={20} color="#64748b" style={{ transform: activeModule === mIdx ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
                 </button>
                 
                 <AnimatePresence>
                   {activeModule === mIdx && (
                     <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} style={{ overflow: 'hidden', background: 'white' }}>
                       {module.lessons.map((lesson) => (
                         <button 
                           key={lesson.id}
                           onClick={() => setActiveLesson(lesson.id)}
                           style={{ 
                             width: '100%', padding: '1rem 1.5rem', display: 'flex', gap: '1rem', alignItems: 'flex-start',
                             background: activeLesson === lesson.id ? '#eff6ff' : 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left',
                             borderLeft: activeLesson === lesson.id ? '4px solid var(--primary)' : '4px solid transparent',
                             transition: 'background 0.2s'
                           }}
                         >
                           {lesson.completed ? (
                             <CheckCircle size={20} color="#10b981" style={{ flexShrink: 0, marginTop: '2px' }} />
                           ) : (
                             <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid #cbd5e1', flexShrink: 0, marginTop: '2px' }}></div>
                           )}
                           <div>
                             <div style={{ fontWeight: activeLesson === lesson.id ? '700' : '500', color: activeLesson === lesson.id ? 'var(--primary)' : '#475569', fontSize: '0.95rem', marginBottom: '0.25rem', lineHeight: 1.4 }}>
                               {lesson.title}
                             </div>
                             <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem', color: '#94a3b8' }}>
                               <PlayCircle size={12} /> {lesson.duration}
                             </div>
                           </div>
                         </button>
                       ))}
                     </motion.div>
                   )}
                 </AnimatePresence>
               </div>
             ))}
           </div>
        </div>

      </div>
    </div>
  );
};

export default Classroom;
