import React from 'react';
import { Layout, BookOpen, Settings, Users, BarChart3, HelpCircle, LogOut } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  
  const menuItems = [
    { icon: Layout, label: 'Dashboard', path: '/dashboard' },
    { icon: BookOpen, label: 'My Courses', path: '/dashboard/courses' },
    { icon: BarChart3, label: 'Statistics', path: '/dashboard/stats' },
    { icon: Users, label: 'Community', path: '/dashboard/community' },
    { icon: Settings, label: 'Settings', path: '/dashboard/settings' },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (err) {
      console.error("Failed to logout", err);
    }
  };

  return (
    <div style={{
      width: '260px',
      background: 'white',
      borderRight: '1px solid var(--border)',
      height: 'calc(100vh - 73px)',
      padding: '2rem 1rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem',
      position: 'sticky',
      top: '73px'
    }}>
      {menuItems.map((item, i) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={i}
            to={item.path}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '0.75rem 1rem',
              borderRadius: '8px',
              textDecoration: 'none',
              color: isActive ? 'var(--primary)' : 'var(--on-surface-variant)',
              background: isActive ? 'var(--background)' : 'transparent',
              fontWeight: isActive ? '700' : '500',
              transition: 'all 0.2s ease'
            }}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </Link>
        );
      })}
      
      <button
        onClick={handleLogout}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          padding: '0.75rem 1rem',
          borderRadius: '8px',
          border: 'none',
          background: 'transparent',
          color: 'var(--error)',
          fontWeight: '600',
          cursor: 'pointer',
          textAlign: 'left',
          width: '100%',
          marginTop: '1rem',
          transition: 'all 0.2s ease'
        }}
      >
        <LogOut size={20} />
        <span>Logout</span>
      </button>
      
      <div style={{ marginTop: 'auto', padding: '1rem' }}>
        <div style={{
          background: 'var(--primary)',
          color: 'white',
          padding: '1.5rem',
          borderRadius: '16px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <HelpCircle size={48} style={{ position: 'absolute', right: '-10px', bottom: '-10px', opacity: 0.1 }} />
          <h4 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Need Help?</h4>
          <p style={{ fontSize: '0.75rem', opacity: 0.8, marginBottom: '1rem' }}>Our support team is available 24/7.</p>
          <button className="btn" style={{ background: 'white', color: 'var(--primary)', width: '100%', padding: '0.5rem', fontSize: '0.75rem' }}>
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
