import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Clock, Target, TrendingUp, Award, Activity } from 'lucide-react';
import Sidebar from '../components/Sidebar';

const Statistics = () => {
  // Dummy Data
  const weeklyStats = [
    { day: 'Mon', hours: 2.5 },
    { day: 'Tue', hours: 3.8 },
    { day: 'Wed', hours: 1.2 },
    { day: 'Thu', hours: 4.5 },
    { day: 'Fri', hours: 3.0 },
    { day: 'Sat', hours: 5.2 },
    { day: 'Sun', hours: 4.0 },
  ];
  const maxHours = Math.max(...weeklyStats.map(s => s.hours));

  const skillProgress = [
    { skill: 'Frontend Development', value: 85, color: '#3b82f6' },
    { skill: 'Backend Architecture', value: 62, color: '#10b981' },
    { skill: 'UI/UX Design', value: 78, color: '#8b5cf6' },
    { skill: 'Database Management', value: 45, color: '#f59e0b' },
  ];

  return (
    <div style={{ display: 'flex', background: '#f8fafc', minHeight: '100vh' }}>
      <Sidebar />
      <div style={{ flex: 1, padding: 'var(--spacing-xl) var(--spacing-lg)', overflowY: 'auto' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '900', color: 'var(--primary)', marginBottom: '0.5rem' }}>Your Learning Statistics</h1>
          <p style={{ color: '#64748b', fontSize: '1.1rem' }}>Track your progress, learning habits, and achievements.</p>
        </div>

        {/* Top KPIs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
           {[
             { title: 'Total Time Learned', value: '124 Hours', icon: <Clock size={24}/>, trend: '+12% this month', color: '#3b82f6' },
             { title: 'Current Streak', value: '14 Days', icon: <TrendingUp size={24}/>, trend: 'Personal Best: 21 Days', color: '#10b981' },
             { title: 'Courses Completed', value: '6 Courses', icon: <Award size={24}/>, trend: 'Top 10% of students', color: '#8b5cf6' },
             { title: 'Average Assessment', value: '92%', icon: <Target size={24}/>, trend: '+4% from last week', color: '#f59e0b' },
           ].map((kpi, idx) => (
             <motion.div key={idx} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }} style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                   <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: `${kpi.color}15`, color: kpi.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {kpi.icon}
                   </div>
                </div>
                <div>
                   <div style={{ fontSize: '2rem', fontWeight: '900', color: 'var(--primary)' }}>{kpi.value}</div>
                   <div style={{ fontSize: '1rem', fontWeight: '600', color: '#475569' }}>{kpi.title}</div>
                </div>
                <div style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '500' }}>{kpi.trend}</div>
             </motion.div>
           ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          {/* Activity Chart */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} style={{ background: 'white', padding: '2rem', borderRadius: '24px', border: '1px solid #e2e8f0' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}><Activity size={24} color="#3b82f6"/> Weekly Activity</h2>
             </div>
             
             {/* Simple CSS Bar Chart */}
             <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1rem', height: '250px', paddingBottom: '1rem', borderBottom: '2px solid #e2e8f0' }}>
                {weeklyStats.map((stat, i) => (
                  <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', height: '100%' }}>
                     <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', width: '100%' }}>
                        <motion.div 
                          initial={{ height: 0 }} animate={{ height: `${(stat.hours / maxHours) * 100}%` }} transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                          style={{ width: '100%', background: 'linear-gradient(to top, #60a5fa, #3b82f6)', borderRadius: '8px 8px 0 0', position: 'relative' }}
                        >
                           <div style={{ position: 'absolute', top: '-25px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.8rem', fontWeight: '700', color: '#64748b' }}>{stat.hours}h</div>
                        </motion.div>
                     </div>
                     <div style={{ fontSize: '0.9rem', fontWeight: '600', color: '#475569' }}>{stat.day}</div>
                  </div>
                ))}
             </div>
          </motion.div>

          {/* Skill Progress */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} style={{ background: 'white', padding: '2rem', borderRadius: '24px', border: '1px solid #e2e8f0' }}>
             <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)', marginBottom: '2rem' }}>Skill Proficiency</h2>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {skillProgress.map((skill, i) => (
                  <div key={i}>
                     <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span style={{ fontWeight: '600', color: '#475569', fontSize: '0.95rem' }}>{skill.skill}</span>
                        <span style={{ fontWeight: '800', color: skill.color }}>{skill.value}%</span>
                     </div>
                     <div style={{ width: '100%', height: '8px', background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
                        <motion.div initial={{ width: 0 }} animate={{ width: `${skill.value}%` }} transition={{ duration: 1, delay: 0.6 }} style={{ height: '100%', background: skill.color, borderRadius: '4px' }}></motion.div>
                     </div>
                  </div>
                ))}
             </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default Statistics;
