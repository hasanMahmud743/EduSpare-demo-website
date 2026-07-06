import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Users, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const CourseCard = ({ course, showLearnMore = true }) => {
  const rating = course.rating || 4.9;
  const reviews = course.reviews || 920;
  const duration = course.duration || '18 Hours';

  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="card"
      style={{ padding: 0, display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}
    >
      <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
        <img 
          src={course.image || 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=800'} 
          alt={course.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ position: 'absolute', top: '1rem', right: '1rem' }}>
          <span className="badge badge-primary" style={{ background: 'white', color: 'var(--primary)', boxShadow: 'var(--shadow-sm)' }}>{course.category}</span>
        </div>
      </div>
      
      <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ marginBottom: '0.5rem', fontSize: '1.25rem' }}>{course.title}</h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--on-surface-variant)', marginBottom: '1rem' }}>{course.instructor}</p>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <span style={{ fontWeight: '700', color: 'var(--tertiary)' }}>{rating}</span>
          <div style={{ display: 'flex', color: 'var(--tertiary)' }}>
            <Star size={14} fill="currentColor" />
          </div>
          <span style={{ fontSize: '0.8rem', color: 'var(--outline)' }}>({reviews} reviews)</span>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--on-surface-variant)', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Clock size={16} /> {duration}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Users size={16} /> {course.students} students</div>
        </div>
        
        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '1.5rem', fontWeight: '800' }}>{course.price}</span>
          {showLearnMore && (
            <Link to={`/course/${course.id}`} className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>Learn More</Link>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default CourseCard;
