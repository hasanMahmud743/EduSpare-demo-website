import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { createContext, useContext, useEffect, useState } from 'react';
import { auth, db } from './firebase';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

// List of pre-defined admin emails (For instant access)
const ADMIN_EMAILS = ['admin@edusphere.com', 'h.mahmud.7430@gmail.com'];

const getInitialUser = () => {
  try {
    const cached = localStorage.getItem('cached_user');
    return cached ? JSON.parse(cached) : null;
  } catch (e) {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getInitialUser);
  const [role, setRole] = useState(() => {
    const initialUser = getInitialUser();
    if (!initialUser) return 'student';
    const isInitialAdmin = ADMIN_EMAILS.includes(initialUser.email);
    if (isInitialAdmin) return 'admin';
    return localStorage.getItem(`role_${initialUser.uid}`) || 'student';
  });
  const [loading, setLoading] = useState(() => {
    return !localStorage.getItem('cached_user');
  });
  const [checking, setChecking] = useState(false);
  // edu472743
  // edusparedemosite

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      try {
        if (currentUser) {
          setUser(currentUser);
          
          // Cache basic user details for instant rendering on reload
          localStorage.setItem('cached_user', JSON.stringify({
            uid: currentUser.uid,
            email: currentUser.email,
            displayName: currentUser.displayName,
            photoURL: currentUser.photoURL
          }));
          
          // 1. Check cache or known admins first
          const isInitialAdmin = ADMIN_EMAILS.includes(currentUser.email);
          const cachedRole = localStorage.getItem(`role_${currentUser.uid}`);
          
          if (isInitialAdmin) {
            setRole('admin');
          } else if (cachedRole) {
            setRole(cachedRole);
          } else {
            // Default fallback
            setRole('student');
          }
          
          // Initial auth resolution is complete
          setLoading(false);
          setChecking(true);

          // 2. Database check for ALL users (updates role in background)
          const checkDbRole = async () => {
            try {
              const userDocRef = doc(db, 'users', currentUser.uid);
              const userDoc = await getDoc(userDocRef);

              if (userDoc.exists()) {
                const dbRole = userDoc.data().role || 'student';
                setRole(dbRole);
                localStorage.setItem(`role_${currentUser.uid}`, dbRole);
              } else {
                // New user registration in DB
                const newRole = isInitialAdmin ? 'admin' : 'student';
                await setDoc(userDocRef, {
                  email: currentUser.email,
                  role: newRole,
                  createdAt: new Date().toISOString()
                });
                setRole(newRole);
                localStorage.setItem(`role_${currentUser.uid}`, newRole);
              }
            } catch (err) {
              console.error("Async DB role check error:", err);
            } finally {
              setChecking(false);
            }
          };

          checkDbRole();

        } else {
          setUser(null);
          setRole('student');
          setLoading(false);
          setChecking(false);
          // Clear all cached roles and user credentials on logout
          localStorage.removeItem('cached_user');
          Object.keys(localStorage).forEach(key => {
            if (key.startsWith('role_')) {
              localStorage.removeItem(key);
            }
          });
        }
      } catch (error) {
        console.error("Auth Check Error:", error);
        setLoading(false);
        setChecking(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const logout = () => {
    localStorage.removeItem('cached_user');
    return signOut(auth);
  };

  const value = {
    user,
    role,
    isAdmin: role === 'admin',
    loading,
    checking,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

