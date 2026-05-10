import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, MessageSquare, Heart, Share2, TrendingUp, Search } from 'lucide-react';
import Sidebar from '../components/Sidebar';

const Community = () => {
  const [activeTab, setActiveTab] = useState('popular');

  const discussions = [
    {
      id: 1,
      author: "Alex Rivera",
      avatar: "AR",
      role: "Student",
      time: "2 hours ago",
      topic: "Web Development",
      title: "What's your favorite React state management library in 2026?",
      content: "I've been using Redux for years, but with all the new updates to Context API and libraries like Zustand and Jotai, I'm wondering what everyone is preferring for mid-to-large scale applications?",
      likes: 42,
      replies: 18,
      tags: ["React", "State Management", "Frontend"]
    },
    {
      id: 2,
      author: "Samantha Chen",
      avatar: "SC",
      role: "Mentor",
      time: "5 hours ago",
      topic: "Career Advice",
      title: "How to prepare for a System Design interview",
      content: "System design interviews can be daunting. I've put together a quick checklist of concepts you absolutely need to know before walking into your next technical interview...",
      likes: 128,
      replies: 34,
      tags: ["Interviews", "System Design", "Career"]
    },
    {
      id: 3,
      author: "David Kim",
      avatar: "DK",
      role: "Student",
      time: "1 day ago",
      topic: "Data Science",
      title: "Struggling with Pandas merge vs join. Can someone explain?",
      content: "I'm working through the Data Analysis module and getting confused about when to use merge vs join in Pandas. Does anyone have a good mental model for this?",
      likes: 15,
      replies: 7,
      tags: ["Python", "Pandas", "Data Analysis"]
    }
  ];

  return (
    <div style={{ display: 'flex', background: '#f8fafc', minHeight: '100vh' }}>
      <Sidebar />
      <div style={{ flex: 1, padding: 'var(--spacing-xl) var(--spacing-lg)', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '900', color: 'var(--primary)', marginBottom: '0.5rem' }}>Student Community</h1>
            <p style={{ color: '#64748b', fontSize: '1.1rem' }}>Connect, ask questions, and share knowledge with peers.</p>
          </div>
          <button className="btn btn-primary" style={{ padding: '0.8rem 1.5rem', borderRadius: '12px' }}>+ New Discussion</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          {/* Main Feed */}
          <div>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1rem' }}>
                   {['popular', 'recent', 'my-posts'].map(tab => (
                     <button 
                       key={tab} 
                       onClick={() => setActiveTab(tab)}
                       style={{ 
                         background: 'none', border: 'none', padding: '0.5rem 0',
                         fontSize: '1rem', fontWeight: '700', cursor: 'pointer', textTransform: 'capitalize',
                         color: activeTab === tab ? 'var(--primary)' : '#64748b',
                         borderBottom: activeTab === tab ? '3px solid var(--primary)' : '3px solid transparent'
                       }}
                     >
                       {tab.replace('-', ' ')}
                     </button>
                   ))}
                </div>
                <div style={{ position: 'relative' }}>
                   <Search size={18} color="#94a3b8" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}/>
                   <input type="text" placeholder="Search discussions..." style={{ padding: '0.6rem 1rem 0.6rem 2.5rem', borderRadius: '20px', border: '1px solid #cbd5e1', outline: 'none' }}/>
                </div>
             </div>

             <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {discussions.map((post, i) => (
                  <motion.div key={post.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="card" style={{ padding: '1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0', background: 'white' }}>
                     <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                           <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-container)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700' }}>{post.avatar}</div>
                           <div>
                              <div style={{ fontWeight: '700', color: 'var(--primary)' }}>{post.author} <span style={{ fontSize: '0.75rem', background: '#eff6ff', color: '#3b82f6', padding: '0.1rem 0.4rem', borderRadius: '4px', marginLeft: '0.5rem' }}>{post.role}</span></div>
                              <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>{post.time} in <span style={{ color: 'var(--secondary)', fontWeight: '600' }}>{post.topic}</span></div>
                           </div>
                        </div>
                     </div>
                     <h3 style={{ fontSize: '1.3rem', fontWeight: '800', marginBottom: '0.5rem', color: 'var(--primary)' }}>{post.title}</h3>
                     <p style={{ color: '#475569', lineHeight: 1.6, marginBottom: '1rem' }}>{post.content}</p>
                     <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
                        {post.tags.map(tag => <span key={tag} style={{ fontSize: '0.75rem', background: '#f1f5f9', color: '#64748b', padding: '0.2rem 0.6rem', borderRadius: '12px', fontWeight: '600' }}>#{tag}</span>)}
                     </div>
                     <div style={{ display: 'flex', gap: '1.5rem', borderTop: '1px solid #f1f5f9', paddingTop: '1rem' }}>
                        <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontWeight: '600', transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color='#ef4444'} onMouseOut={e => e.currentTarget.style.color='#64748b'}><Heart size={18}/> {post.likes}</button>
                        <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontWeight: '600', transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color='#3b82f6'} onMouseOut={e => e.currentTarget.style.color='#64748b'}><MessageSquare size={18}/> {post.replies}</button>
                        <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontWeight: '600', transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color='var(--primary)'} onMouseOut={e => e.currentTarget.style.color='#64748b'}><Share2 size={18}/> Share</button>
                     </div>
                  </motion.div>
                ))}
             </div>
          </div>

          {/* Right Sidebar Widget */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
             <div className="card" style={{ padding: '1.5rem', borderRadius: '16px', background: 'white', border: '1px solid #e2e8f0' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--primary)' }}><TrendingUp size={20} color="#10b981"/> Trending Topics</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                   {['React 19 Features', 'Machine Learning Basics', 'UI Animation Tips', 'Interview Prep'].map((topic, i) => (
                     <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontWeight: '600', color: '#475569' }}>#{topic}</span>
                        <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{(100 - i*15)} posts</span>
                     </div>
                   ))}
                </div>
             </div>

             <div className="card" style={{ padding: '1.5rem', borderRadius: '16px', background: 'white', border: '1px solid #e2e8f0' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--primary)' }}><Users size={20} color="#8b5cf6"/> Top Contributors</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                   {['Samantha Chen', 'Alex Rivera', 'Emily Davis'].map((name, i) => (
                     <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: '700' }}>{name.split(' ').map(n=>n[0]).join('')}</div>
                        <div>
                           <div style={{ fontWeight: '700', color: 'var(--primary)', fontSize: '0.9rem' }}>{name}</div>
                           <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{50 - i*10} answers this week</div>
                        </div>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;
