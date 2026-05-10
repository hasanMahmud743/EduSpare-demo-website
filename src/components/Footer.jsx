import React from 'react';
import { FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer style={{ background: 'var(--primary)', color: 'white', padding: 'var(--spacing-xl) 0', marginTop: 'var(--spacing-xl)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--spacing-lg)' }}>
          <div>
            <h3 style={{ color: 'white', marginBottom: '1.5rem' }}>EduSphere</h3>
            <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>
              Empowering professionals through authoritative education and structured momentum.
            </p>
          </div>
          <div>
            <h4 style={{ color: 'white', marginBottom: '1.25rem' }}>Platform</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ color: 'white', textDecoration: 'none', opacity: 0.8 }}>About Us</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ color: 'white', textDecoration: 'none', opacity: 0.8 }}>Courses</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ color: 'white', textDecoration: 'none', opacity: 0.8 }}>Certifications</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: 'white', marginBottom: '1.25rem' }}>Resources</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ color: 'white', textDecoration: 'none', opacity: 0.8 }}>Help Center</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ color: 'white', textDecoration: 'none', opacity: 0.8 }}>Privacy Policy</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ color: 'white', textDecoration: 'none', opacity: 0.8 }}>Terms of Service</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: 'white', marginBottom: '1.25rem' }}>Connect</h4>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <FaTwitter size={20} style={{ cursor: 'pointer' }} />
              <FaLinkedin size={20} style={{ cursor: 'pointer' }} />
              <FaGithub size={20} style={{ cursor: 'pointer' }} />
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: 'var(--spacing-lg)', paddingTop: '2rem', textAlign: 'center', opacity: 0.6, fontSize: '0.8rem' }}>
          © 2024 EduSphere Academy. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
