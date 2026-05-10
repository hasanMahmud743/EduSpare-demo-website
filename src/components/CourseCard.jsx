import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Users, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const CourseCard = ({ course }) => {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="card"
      style={{ padding: 0, display: 'flex', flexDirection: 'column', height: '100%' }}
    >
      <div style={{ padding: '1rem 1.5rem', background: 'var(--surface-variant)', borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0', display: 'flex', justifyContent: 'flex-end' }}>
        <span className="badge badge-primary" style={{ background: 'white', color: 'var(--primary)' }}>{course.category}</span>
      </div>
      
      <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ marginBottom: '0.5rem', fontSize: '1.25rem' }}>{course.title}</h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--on-surface-variant)', marginBottom: '1rem' }}>{course.instructor}</p>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <span style={{ fontWeight: '700', color: 'var(--tertiary)' }}>{course.rating}</span>
          <div style={{ display: 'flex', color: 'var(--tertiary)' }}>
            <Star size={14} fill="currentColor" />
          </div>
          <span style={{ fontSize: '0.8rem', color: 'var(--outline)' }}>({course.reviews} reviews)</span>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--on-surface-variant)', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Clock size={16} /> {course.duration}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Users size={16} /> {course.students} students</div>
        </div>
        
        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '1.5rem', fontWeight: '800' }}>{course.price}</span>
          <Link to={`/course/${course.id}`} className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>Learn More</Link>
        </div>
      </div>
    </motion.div>
  );
};

export default CourseCard;
