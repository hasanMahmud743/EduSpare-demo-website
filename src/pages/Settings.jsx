import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Lock, Bell, Eye, Globe, Save, Camera, ShieldCheck } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../AuthContext';

const Settings = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Eye },
  ];

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <div style={{ flex: 1, padding: 'var(--spacing-xl) var(--spacing-lg)' }}>
        <div style={{ marginBottom: 'var(--spacing-xl)' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Settings</h1>
          <p style={{ color: 'var(--on-surface-variant)' }}>Manage your account preferences and security settings.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '3rem' }}>
          {/* Settings Navigation */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '1rem',
                    borderRadius: '12px',
                    border: 'none',
                    background: isActive ? 'var(--primary)' : 'transparent',
                    color: isActive ? 'white' : 'var(--on-surface-variant)',
                    fontWeight: isActive ? '700' : '500',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <Icon size={20} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Settings Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="card"
            style={{ padding: '2.5rem' }}
          >
            {activeTab === 'profile' && (
              <div>
                <h3 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <User size={24} className="text-primary" /> Public Profile
                </h3>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2.5rem', paddingBottom: '2.5rem', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ position: 'relative' }}>
                    <div style={{ 
                      width: '100px', 
                      height: '100px', 
                      borderRadius: '50%', 
                      background: 'var(--background)', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      overflow: 'hidden',
                      border: '4px solid white',
                      boxShadow: 'var(--shadow-soft)'
                    }}>
                      {user?.photoURL ? (
                        <img src={user.photoURL} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <User size={40} color="var(--outline)" />
                      )}
                    </div>
                    <button style={{ 
                      position: 'absolute', 
                      bottom: 0, 
                      right: 0, 
                      background: 'var(--primary)', 
                      color: 'white', 
                      border: 'none', 
                      width: '32px', 
                      height: '32px', 
                      borderRadius: '50%', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      cursor: 'pointer',
                      boxShadow: 'var(--shadow)'
                    }}>
                      <Camera size={16} />
                    </button>
                  </div>
                  <div>
                    <h4 style={{ marginBottom: '0.25rem' }}>Profile Picture</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--on-surface-variant)', marginBottom: '1rem' }}>PNG, JPG or GIF. Max size of 800K</p>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <button className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>Upload New</button>
                      <button style={{ background: 'none', border: 'none', color: 'var(--error)', fontSize: '0.8rem', fontWeight: '600', cursor: 'pointer' }}>Remove</button>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.9rem', fontWeight: '600' }}>Full Name</label>
                    <input 
                      type="text" 
                      defaultValue={user?.displayName || ''} 
                      placeholder="Enter your full name"
                      style={{ padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '1rem' }}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.9rem', fontWeight: '600' }}>Email Address</label>
                    <input 
                      type="email" 
                      defaultValue={user?.email || ''} 
                      disabled
                      style={{ padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '1rem', background: 'var(--background)', cursor: 'not-allowed' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '2rem' }}>
                  <label style={{ fontSize: '0.9rem', fontWeight: '600' }}>Bio</label>
                  <textarea 
                    placeholder="Write a few words about yourself..."
                    style={{ padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '1rem', height: '100px', resize: 'none', fontFamily: 'inherit' }}
                  ></textarea>
                </div>

                <button className="btn btn-primary" style={{ display: 'flex', gap: '0.5rem' }}>
                  <Save size={18} /> Save Changes
                </button>
              </div>
            )}

            {activeTab === 'security' && (
              <div>
                <h3 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <ShieldCheck size={24} className="text-primary" /> Password & Security
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.9rem', fontWeight: '600' }}>Current Password</label>
                    <input 
                      type="password" 
                      placeholder="••••••••"
                      style={{ padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '1rem' }}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.9rem', fontWeight: '600' }}>New Password</label>
                    <input 
                      type="password" 
                      placeholder="••••••••"
                      style={{ padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '1rem' }}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.9rem', fontWeight: '600' }}>Confirm New Password</label>
                    <input 
                      type="password" 
                      placeholder="••••••••"
                      style={{ padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '1rem' }}
                    />
                  </div>
                </div>

                <div style={{ padding: '1.5rem', background: 'var(--background)', borderRadius: '12px', marginBottom: '2rem' }}>
                  <h4 style={{ marginBottom: '0.5rem' }}>Two-Factor Authentication</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--on-surface-variant)', marginBottom: '1rem' }}>Add an extra layer of security to your account by enabling 2FA.</p>
                  <button className="btn btn-outline" style={{ fontSize: '0.85rem' }}>Enable 2FA</button>
                </div>

                <button className="btn btn-primary">Update Password</button>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div>
                <h3 style={{ marginBottom: '2rem' }}>Notification Preferences</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {[
                    { title: "Course Updates", desc: "Get notified when a course you're enrolled in is updated." },
                    { title: "Learning Reminders", desc: "Weekly reminders to keep your learning momentum going." },
                    { title: "Announcements", desc: "Major platform updates and new course releases." },
                    { title: "Community Mentions", desc: "Notifications when someone replies to your comments." }
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
                      <div>
                        <h4 style={{ marginBottom: '0.25rem' }}>{item.title}</h4>
                        <p style={{ fontSize: '0.85rem', color: 'var(--on-surface-variant)' }}>{item.desc}</p>
                      </div>
                      <div style={{ 
                        width: '40px', 
                        height: '20px', 
                        background: 'var(--secondary)', 
                        borderRadius: '20px', 
                        position: 'relative',
                        cursor: 'pointer'
                      }}>
                        <div style={{ width: '16px', height: '16px', background: 'white', borderRadius: '50%', position: 'absolute', right: '2px', top: '2px' }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
