import React, { useState, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import CourseCard from '../components/CourseCard';

const Catalog = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/courses');
        const data = await res.json();
        setCourses(data);
      } catch (err) {
        console.error("Error fetching courses from MongoDB:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  return (
    <div className="container" style={{ padding: 'var(--spacing-xl) 0' }}>
      <div style={{ marginBottom: 'var(--spacing-xl)' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Course Catalog</h1>
        <p style={{ color: 'var(--on-surface-variant)', fontSize: '1.2rem' }}>
          Explore our most popular paths for career advancement and technical mastery.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <Search style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--outline)' }} size={20} />
          <input 
            type="text" 
            placeholder="Search for courses, skills, or instructors..." 
            style={{ 
              width: '100%', 
              padding: '1rem 1rem 1rem 3rem', 
              borderRadius: 'var(--radius-md)', 
              border: '1px solid var(--border)',
              fontSize: '1rem'
            }}
          />
        </div>
        <button className="btn btn-outline">
          <Filter size={20} /> Filters
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
           <div className="spinner" style={{ margin: '0 auto 1rem' }}></div>
           <p>Loading Live Courses from MongoDB...</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {courses.map((course) => (
            <CourseCard key={course._id} course={{
              ...course,
              id: course._id, // Normalize ID for existing CourseCard component
              price: `$${course.price}`
            }} />
          ))}
          {courses.length === 0 && (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '3rem', background: 'var(--background)', borderRadius: '1rem' }}>
              <h3>No courses found.</h3>
              <p>Try adding some courses from the Admin Dashboard!</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Catalog;
