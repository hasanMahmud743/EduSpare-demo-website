import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { createContext, useContext, useEffect, useState } from 'react';
import { auth, db } from './firebase';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

// List of pre-defined admin emails (For instant access)
const ADMIN_EMAILS = ['admin@edusphere.com', 'h.mahmud.7430@gmail.com'];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState('student');
  const [loading, setLoading] = useState(true);
  // edu472743
  // edusparedemosite

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      try {
        if (currentUser) {
          setUser(currentUser);
          
          // 1. Instant check for known admins
          const isInitialAdmin = ADMIN_EMAILS.includes(currentUser.email);
          if (isInitialAdmin) {
            setRole('admin');
            // We can stop loading now for initial admins
            setLoading(false);
          }

          // 2. Database check for ALL users (updates role if they were promoted)
          const userDocRef = doc(db, 'users', currentUser.uid);
          const userDoc = await getDoc(userDocRef);

          if (userDoc.exists()) {
            const dbRole = userDoc.data().role || 'student';
            setRole(dbRole);
          } else {
            // New user registration in DB
            const newRole = isInitialAdmin ? 'admin' : 'student';
            await setDoc(userDocRef, {
              email: currentUser.email,
              role: newRole,
              createdAt: new Date().toISOString()
            });
            setRole(newRole);
          }
        } else {
          setUser(null);
          setRole('student');
        }
      } catch (error) {
        console.error("Auth Check Error:", error);
      } finally {
        // Ensure loading is finished
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const logout = () => {
    return signOut(auth);
  };

  const value = {
    user,
    role,
    isAdmin: role === 'admin',
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {loading ? (
        <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--background)' }}>
          <div style={{ textAlign: 'center' }}>
             <div className="spinner" style={{ borderTopColor: 'var(--primary)', marginBottom: '1rem' }}></div>
             <p style={{ color: 'var(--primary)', fontWeight: '600' }}>Identifying User Role...</p>
          </div>
        </div>
      ) : children}
    </AuthContext.Provider>
  );
};
