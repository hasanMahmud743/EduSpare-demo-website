import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Rocket, User, ShieldCheck } from 'lucide-react';
import { useAuth } from '../AuthContext';

const Navbar = () => {
  const { user, isAdmin, loading, checking } = useAuth();
  const isIdentifying = loading || checking;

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
          <NavLink to="/catalog" className="nav-link">Browse</NavLink>
          <NavLink to="/blog" className="nav-link">Blog</NavLink>
          <NavLink to="/dashboard" className="nav-link">My Courses</NavLink>
          
          {isAdmin && (
            <NavLink to="/admin" className="nav-link admin-nav-link">
              <ShieldCheck size={18} /> Instructor
            </NavLink>
          )}
          
          {isIdentifying && !user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--background)', padding: '0.5rem 1.25rem', borderRadius: 'var(--radius-full)' }}>
              <div className="spinner" style={{ width: '16px', height: '16px', borderWidth: '2px' }}></div>
              <span style={{ fontSize: '0.85rem', fontWeight: '600', color: '#64748b' }}>Identifying...</span>
            </div>
          ) : user ? (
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
