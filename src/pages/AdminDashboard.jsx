import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  BookOpen, 
  Plus, 
  Trash2, 
  Edit, 
  LayoutDashboard,
  Loader2,
  Trophy,
  Activity,
  Search,
  DollarSign,
  TrendingUp,
  X,
  FileText,
  FileDown,
  ChevronRight
} from 'lucide-react';

const COURSES_API = 'http://localhost:5000/api/courses';
const STUDENTS_API = 'http://localhost:5000/api/students';
const SUMMARIES_API = 'http://localhost:5000/api/summaries';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('courses');
  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState([]);
  const [summaries, setSummaries] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [lastAction, setLastAction] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [courseFilter, setCourseFilter] = useState('All');
  
  // Forms
  const [courseForm, setCourseForm] = useState({ title: '', category: 'Development', price: '', description: '' });
  const [studentForm, setStudentForm] = useState({ name: '', email: '', status: 'Active', enrolledCourses: [] });
  const [summaryForm, setSummaryForm] = useState({ courseTitle: '', title: '', content: '' });

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      const [cRes, sRes, sumRes] = await Promise.all([fetch(COURSES_API), fetch(STUDENTS_API), fetch(SUMMARIES_API)]);
      const [cData, sData, sumData] = await Promise.all([cRes.json(), sRes.json(), sumRes.json()]);
      setCourses(cData);
      setStudents(sData);
      setSummaries(sumData);
      if (cData.length > 0) {
        setStudentForm(prev => ({ ...prev, enrolledCourses: [cData[0].title] }));
        setSummaryForm(prev => ({ ...prev, courseTitle: cData[0].title }));
      }
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    let api, body;
    if (activeTab === 'courses') { api = COURSES_API; body = courseForm; }
    else if (activeTab === 'students') { api = STUDENTS_API; body = studentForm; }
    else { api = SUMMARIES_API; body = summaryForm; }
    
    try {
      const method = editingId ? 'PUT' : 'POST';
      const fetchApi = editingId ? `${api}/${editingId}` : api;

      const res = await fetch(fetchApi, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const data = await res.json();
      
      if (editingId) {
        if (activeTab === 'courses') setCourses(courses.map(c => c._id === editingId ? data : c));
        else if (activeTab === 'students') setStudents(students.map(s => s._id === editingId ? data : s));
        else setSummaries(summaries.map(s => s._id === editingId ? data : s));
      } else {
        if (activeTab === 'courses') setCourses([...courses, data]);
        else if (activeTab === 'students') setStudents([...students, data]);
        else setSummaries([...summaries, data]);
      }
      
      setIsAddModalOpen(false);
      setLastAction(`${activeTab.slice(0, -1)} ${editingId ? 'updated' : 'published'} successfully`);
      setIsSuccessModalOpen(true);
      resetForms();
    } catch (e) { alert(e.message); }
  };

  const resetForms = () => {
    setEditingId(null);
    setCourseForm({ title: '', category: 'Development', price: '', description: '' });
    setStudentForm({ name: '', email: '', status: 'Active', enrolledCourses: courses[0] ? [courses[0].title] : [] });
    setSummaryForm({ courseTitle: courses[0]?.title || '', title: '', content: '' });
  };

  const handleEditClick = (item) => {
    setEditingId(item._id);
    if (activeTab === 'courses') setCourseForm(item);
    else if (activeTab === 'students') setStudentForm({ ...item, enrolledCourses: item.enrolledCourses || (item.enrolledCourse ? [item.enrolledCourse] : []) });
    else setSummaryForm(item);
    setIsAddModalOpen(true);
  };

  const handleDelete = async (id, tab) => {
    if (!window.confirm("Delete permanently?")) return;
    const api = tab === 'courses' ? `${COURSES_API}/${id}` : tab === 'students' ? `${STUDENTS_API}/${id}` : `${SUMMARIES_API}/${id}`;
    try {
      await fetch(api, { method: 'DELETE' });
      if (tab === 'courses') setCourses(courses.filter(c => c._id !== id));
      else if (tab === 'students') setStudents(students.filter(s => s._id !== id));
      else setSummaries(summaries.filter(s => s._id !== id));
      setLastAction("Data removed from server");
      setIsSuccessModalOpen(true);
    } catch (e) { alert(e.message); }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc' }}>
      {/* Sidebar */}
      <div style={{ width: '280px', background: 'white', borderRight: '1px solid #e2e8f0', padding: '2rem 1.5rem', position: 'sticky', top: 0, height: '100vh' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem' }}>
          <div style={{ background: 'var(--primary)', color: 'white', padding: '0.6rem', borderRadius: '12px' }}><LayoutDashboard size={24}/></div>
          <span style={{ fontWeight: '900', fontSize: '1.4rem' }}>EduSphere</span>
        </div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <button onClick={() => setActiveTab('courses')} style={{ ...sidebarBtnStyle, background: activeTab === 'courses' ? '#eff6ff' : 'transparent', color: activeTab === 'courses' ? 'var(--primary)' : '#64748b' }}><BookOpen size={20}/> Courses</button>
          <button onClick={() => setActiveTab('students')} style={{ ...sidebarBtnStyle, background: activeTab === 'students' ? '#eff6ff' : 'transparent', color: activeTab === 'students' ? 'var(--primary)' : '#64748b' }}><Users size={20}/> Students</button>
          <button onClick={() => setActiveTab('summaries')} style={{ ...sidebarBtnStyle, background: activeTab === 'summaries' ? '#eff6ff' : 'transparent', color: activeTab === 'summaries' ? 'var(--primary)' : '#64748b' }}><FileText size={20}/> Class Summaries</button>
        </nav>
      </div>

      <div style={{ flex: 1, padding: '3rem' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '900' }}>{activeTab === 'summaries' ? 'Learning Materials' : 'Platform Control'}</h1>
            <p style={{ color: '#64748b' }}>Manage your education ecosystem seamlessly.</p>
          </div>
          <button className="btn btn-primary" onClick={() => setIsAddModalOpen(true)} style={{ padding: '0.8rem 1.5rem', borderRadius: '14px' }}>
            <Plus size={20}/> New {activeTab.slice(0, -1)}
          </button>
        </header>

        {activeTab === 'students' && (
          <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontWeight: '700', color: '#64748b' }}>Filter by Course:</span>
            <select 
              value={courseFilter} 
              onChange={e => setCourseFilter(e.target.value)}
              style={{ padding: '0.5rem 1rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '1rem', outline: 'none', background: 'white' }}
            >
              <option value="All">All Courses</option>
              {courses.map(c => <option key={c._id} value={c.title}>{c.title}</option>)}
            </select>
            <span style={{ marginLeft: 'auto', background: '#eff6ff', color: 'var(--primary)', padding: '0.5rem 1rem', borderRadius: '12px', fontWeight: '800' }}>
              {(courseFilter === 'All' ? students : students.filter(s => s.enrolledCourses && s.enrolledCourses.includes(courseFilter))).length} Students Found
            </span>
          </div>
        )}

        <div className="card" style={{ background: 'white', borderRadius: '30px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
          {loading ? (
             <div style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Loader2 className="spinner" size={40} color="var(--primary)" /></div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead style={{ background: '#f8fafc' }}>
                <tr style={{ textAlign: 'left' }}>
                  {activeTab === 'courses' ? (
                    <><th style={thStyle}>TITLE</th><th style={thStyle}>CATEGORY</th><th style={thStyle}>PRICE</th></>
                  ) : activeTab === 'students' ? (
                    <><th style={thStyle}>STUDENT</th><th style={thStyle}>ENROLLED IN</th><th style={thStyle}>STATUS</th></>
                  ) : (
                    <><th style={thStyle}>SUMMARY TITLE</th><th style={thStyle}>COURSE</th><th style={thStyle}>DATE</th></>
                  )}
                  <th style={{ ...thStyle, textAlign: 'right' }}>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {activeTab === 'courses' && courses.map(item => (
                  <tr key={item._id} style={trStyle}>
                    <td style={tdStyle}><div style={{ fontWeight: '800' }}>{item.title}</div></td>
                    <td style={tdStyle}><span style={badgeStyle}>{item.category}</span></td>
                    <td style={tdStyle}>${item.price}</td>
                    <td style={{ ...tdStyle, textAlign: 'right' }}>
                      <button onClick={() => handleEditClick(item)} style={{ color: '#3b82f6', border:'none', background:'none', cursor:'pointer', marginRight: '1rem' }}><Edit size={18}/></button>
                      <button onClick={() => handleDelete(item._id, 'courses')} style={{ color: '#e11d48', border:'none', background:'none', cursor:'pointer' }}><Trash2 size={18}/></button>
                    </td>
                  </tr>
                ))}
                {activeTab === 'students' && (courseFilter === 'All' ? students : students.filter(s => s.enrolledCourses && s.enrolledCourses.includes(courseFilter))).map(item => (
                  <tr key={item._id} style={trStyle}>
                    <td style={tdStyle}><div style={{ fontWeight: '800' }}>{item.name}</div></td>
                    <td style={tdStyle}>{item.enrolledCourses?.join(', ') || 'None'}</td>
                    <td style={tdStyle}>{item.status}</td>
                    <td style={{ ...tdStyle, textAlign: 'right' }}>
                      <button onClick={() => handleEditClick(item)} style={{ color: '#3b82f6', border:'none', background:'none', cursor:'pointer', marginRight: '1rem' }}><Edit size={18}/></button>
                      <button onClick={() => handleDelete(item._id, 'students')} style={{ color: '#e11d48', border:'none', background:'none', cursor:'pointer' }}><Trash2 size={18}/></button>
                    </td>
                  </tr>
                ))}
                {activeTab === 'summaries' && summaries.map(item => (
                  <tr key={item._id} style={trStyle}>
                    <td style={tdStyle}><div style={{ fontWeight: '800' }}>{item.title}</div></td>
                    <td style={tdStyle}><span style={badgeStyle}>{item.courseTitle}</span></td>
                    <td style={tdStyle}>{item.date}</td>
                    <td style={{ ...tdStyle, textAlign: 'right' }}>
                      <button onClick={() => handleEditClick(item)} style={{ color: '#3b82f6', border:'none', background:'none', cursor:'pointer', marginRight: '1rem' }}><Edit size={18}/></button>
                      <button onClick={() => handleDelete(item._id, 'summaries')} style={{ color: '#e11d48', border:'none', background:'none', cursor:'pointer' }}><Trash2 size={18}/></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* ADD MODAL */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div style={overlayStyle}>
             <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={modalStyle}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                  <h2 style={{ fontWeight: '900' }}>{editingId ? 'Edit' : 'Publish'} {activeTab.slice(0, -1)}</h2>
                  <button onClick={() => { setIsAddModalOpen(false); resetForms(); }} style={{ border:'none', background:'none', cursor:'pointer' }}><X/></button>
                </div>
                <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                   {activeTab === 'courses' ? (
                     <>
                        <input required placeholder="Course Title" value={courseForm.title} onChange={e => setCourseForm({...courseForm, title: e.target.value})} style={inputStyle} />
                        <input required type="number" placeholder="Price" value={courseForm.price} onChange={e => setCourseForm({...courseForm, price: e.target.value})} style={inputStyle} />
                        <textarea placeholder="Description" value={courseForm.description} onChange={e => setCourseForm({...courseForm, description: e.target.value})} style={{ ...inputStyle, height: '100px' }} />
                     </>
                   ) : activeTab === 'students' ? (
                     <>
                        <input required placeholder="Student Name" value={studentForm.name} onChange={e => setStudentForm({...studentForm, name: e.target.value})} style={inputStyle} />
                        <input required type="email" placeholder="Email" value={studentForm.email} onChange={e => setStudentForm({...studentForm, email: e.target.value})} style={inputStyle} />
                        <select value={studentForm.enrolledCourses?.[0] || ''} onChange={e => setStudentForm({...studentForm, enrolledCourses: [e.target.value]})} style={inputStyle}>
                           {courses.map(c => <option key={c._id}>{c.title}</option>)}
                        </select>
                     </>
                   ) : (
                     <>
                        <select value={summaryForm.courseTitle} onChange={e => setSummaryForm({...summaryForm, courseTitle: e.target.value})} style={inputStyle}>
                           {courses.map(c => <option key={c._id}>{c.title}</option>)}
                        </select>
                        <input required placeholder="Summary Title (e.g. Week 1 Recap)" value={summaryForm.title} onChange={e => setSummaryForm({...summaryForm, title: e.target.value})} style={inputStyle} />
                        <textarea required placeholder="Summary Content (Markdown or Plain Text)" value={summaryForm.content} onChange={e => setSummaryForm({...summaryForm, content: e.target.value})} style={{ ...inputStyle, height: '200px' }} />
                     </>
                   )}
                   <button type="submit" className="btn btn-primary" style={{ padding: '1rem', borderRadius: '14px', fontWeight: '800' }}>Save to Database</button>
                </form>
             </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isSuccessModalOpen && (
          <div style={overlayStyle}>
             <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} style={{ background:'white', padding:'3rem', borderRadius:'32px', textAlign:'center', width:'400px' }}>
                <Trophy size={60} color="#10b981" style={{ marginBottom:'1.5rem' }}/>
                <h2 style={{ fontWeight:'900', marginBottom:'1rem' }}>Great Success!</h2>
                <p>{lastAction}</p>
                <button onClick={() => setIsSuccessModalOpen(false)} className="btn btn-primary" style={{ width:'100%', marginTop:'2rem' }}>Confirm</button>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const sidebarBtnStyle = { display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.25rem', borderRadius: '14px', border: 'none', fontWeight: '700', cursor: 'pointer', textAlign: 'left' };
const thStyle = { padding: '1.25rem 2rem', fontSize: '0.75rem', color: '#64748b', fontWeight: '800' };
const tdStyle = { padding: '1.25rem 2rem' };
const trStyle = { borderBottom: '1px solid #f1f5f9' };
const badgeStyle = { padding: '0.3rem 0.6rem', background: '#f1f5f9', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700' };
const overlayStyle = { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 };
const modalStyle = { background: 'white', padding: '2.5rem', borderRadius: '32px', width: '600px' };
const inputStyle = { padding: '0.8rem 1rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '1rem', outline: 'none' };

export default AdminDashboard;
