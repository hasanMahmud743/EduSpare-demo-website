import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, User, ShieldCheck } from 'lucide-react';
import { useAuth } from '../AuthContext';

const Navbar = () => {
  const { user, isAdmin } = useAuth();

  return (
    <nav style={{
      background: 'white',
      borderBottom: '1px solid var(--border)',
      padding: '1rem 0',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <div style={{
            background: 'var(--primary)',
            padding: '0.5rem',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white'
          }}>
            <Rocket size={24} />
          </div>
          <span style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)', letterSpacing: '-0.02em' }}>
            EduSphere
          </span>
        </Link>
        
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <Link to="/catalog" style={{ color: 'var(--on-surface)', textDecoration: 'none', fontWeight: '500' }}>Browse</Link>
          <Link to="/blog" style={{ color: 'var(--on-surface)', textDecoration: 'none', fontWeight: '500' }}>Blog</Link>
          <Link to="/dashboard" style={{ color: 'var(--on-surface)', textDecoration: 'none', fontWeight: '500' }}>My Courses</Link>
          
          {isAdmin && (
            <Link to="/admin" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <ShieldCheck size={18} /> Admin
            </Link>
          )}
          
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'var(--background)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)' }}>
              {user.photoURL ? (
                <img src={user.photoURL} alt={user.displayName} style={{ width: '24px', height: '24px', borderRadius: '50%' }} />
              ) : (
                <User size={18} />
              )}
              <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{user.displayName || user.email.split('@')[0]}</span>
            </div>
          ) : (
            <Link to="/auth">
              <button className="btn btn-primary">Sign In</button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
