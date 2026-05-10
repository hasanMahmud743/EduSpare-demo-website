import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  GithubAuthProvider 
} from 'firebase/auth';
import { FaGithub, FaGoogle } from 'react-icons/fa';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        // Note: You might want to update the user profile with 'name' here
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.message.replace('Firebase: ', ''));
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = async (providerName) => {
    setError('');
    let provider;
    if (providerName === 'google') provider = new GoogleAuthProvider();
    if (providerName === 'github') provider = new GithubAuthProvider();

    try {
      await signInWithPopup(auth, provider);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message.replace('Firebase: ', ''));
    }
  };

  return (
    <div style={{ 
      minHeight: 'calc(100vh - 150px)', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'var(--background)',
      padding: 'var(--spacing-xl) 0'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'center' }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card" 
          style={{ 
            width: '100%', 
            maxWidth: '1000px', 
            padding: 0, 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            overflow: 'hidden',
            border: 'none'
          }}
        >
          {/* Left Side: Branding/Content */}
          <div style={{ 
            background: 'var(--primary)', 
            color: 'white', 
            padding: '4rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}>
            <h2 style={{ color: 'white', fontSize: '2.5rem', marginBottom: '2rem' }}>
              Welcome to the <span style={{ color: 'var(--secondary)' }}>Elite Network</span> of Learners.
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {[
                "Access 120+ Authority Courses",
                "Direct Expert Mentorship",
                "Industry-Recognized Certifications",
                "Zero Distraction Learning"
              ].map((text, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', opacity: 0.9 }}>
                  <CheckCircle size={20} style={{ color: 'var(--secondary)' }} />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Form */}
          <div style={{ padding: '4rem', background: 'white' }}>
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>
                {isLogin ? 'Sign In to EduSphere' : 'Create Your Account'}
              </h3>
              <p style={{ color: 'var(--on-surface-variant)' }}>
                {isLogin ? 'Enter your credentials to continue your journey.' : 'Join 12k+ professionals today.'}
              </p>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ 
                  background: '#fef2f2', 
                  color: 'var(--error)', 
                  padding: '1rem', 
                  borderRadius: '8px', 
                  marginBottom: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  fontSize: '0.9rem',
                  border: '1px solid rgba(239, 68, 68, 0.2)'
                }}
              >
                <AlertCircle size={18} /> {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {!isLogin && (
                <div style={{ position: 'relative' }}>
                  <User style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--outline)' }} size={20} />
                  <input 
                    type="text" 
                    placeholder="Full Name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required={!isLogin}
                    style={{ 
                      width: '100%', 
                      padding: '1rem 1rem 1rem 3rem', 
                      borderRadius: 'var(--radius-md)', 
                      border: '1px solid var(--border)',
                      fontSize: '1rem'
                    }}
                  />
                </div>
              )}
              
              <div style={{ position: 'relative' }}>
                <Mail style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--outline)' }} size={20} />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{ 
                    width: '100%', 
                    padding: '1rem 1rem 1rem 3rem', 
                    borderRadius: 'var(--radius-md)', 
                    border: '1px solid var(--border)',
                    fontSize: '1rem'
                  }}
                />
              </div>

              <div style={{ position: 'relative' }}>
                <Lock style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--outline)' }} size={20} />
                <input 
                  type="password" 
                  placeholder="Password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={{ 
                    width: '100%', 
                    padding: '1rem 1rem 1rem 3rem', 
                    borderRadius: 'var(--radius-md)', 
                    border: '1px solid var(--border)',
                    fontSize: '1rem'
                  }}
                />
              </div>

              {isLogin && (
                <div style={{ textAlign: 'right' }}>
                  <a href="#" style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '600', textDecoration: 'none' }}>Forgot Password?</a>
                </div>
              )}

              <button 
                type="submit"
                disabled={loading}
                className="btn btn-primary" 
                style={{ 
                  width: '100%', 
                  padding: '1rem', 
                  fontSize: '1.1rem',
                  opacity: loading ? 0.7 : 1,
                  cursor: loading ? 'not-allowed' : 'pointer'
                }}
              >
                {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')} <ArrowRight size={20} />
              </button>

              <div style={{ textAlign: 'center', margin: '1rem 0', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', background: 'var(--border)', zIndex: 0 }}></div>
                <span style={{ background: 'white', padding: '0 1rem', fontSize: '0.85rem', color: 'var(--outline)', position: 'relative', zIndex: 1 }}>Or continue with</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <button type="button" onClick={() => handleSocialLogin('google')} className="btn btn-outline" style={{ fontSize: '0.9rem' }}>
                  <FaGoogle size={18} /> Google
                </button>
                <button type="button" onClick={() => handleSocialLogin('github')} className="btn btn-outline" style={{ fontSize: '0.9rem' }}>
                  <FaGithub size={18} /> Github
                </button>
              </div>

              <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--on-surface-variant)' }}>
                {isLogin ? "Don't have an account?" : "Already have an account?"} {' '}
                <button 
                  type="button"
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setError('');
                  }}
                  style={{ 
                    background: 'none', 
                    border: 'none', 
                    color: 'var(--primary)', 
                    fontWeight: '700', 
                    cursor: 'pointer',
                    padding: 0
                  }}
                >
                  {isLogin ? 'Sign Up' : 'Sign In'}
                </button>
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Auth;
