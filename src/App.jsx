import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import CourseDetails from './pages/CourseDetails';
import Dashboard from './pages/Dashboard';
import Auth from './pages/Auth';
import MyCourses from './pages/MyCourses';
import Settings from './pages/Settings';
import AdminDashboard from './pages/AdminDashboard';
import Classroom from './pages/Classroom';
import Statistics from './pages/Statistics';
import Community from './pages/Community';
import Blog from './pages/Blog';
import BlogDetails from './pages/BlogDetails';
import { AuthProvider } from './AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogDetails />} />
            <Route path="/course/:id" element={<CourseDetails />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/dashboard/courses" element={<ProtectedRoute><MyCourses /></ProtectedRoute>} />
            <Route path="/dashboard/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
            <Route path="/dashboard/stats" element={<ProtectedRoute><Statistics /></ProtectedRoute>} />
            <Route path="/dashboard/community" element={<ProtectedRoute><Community /></ProtectedRoute>} />
            <Route path="/classroom/:courseTitle" element={<ProtectedRoute><Classroom /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute adminOnly={true}><AdminDashboard /></ProtectedRoute>} />
            <Route path="/auth" element={<Auth />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
    </AuthProvider>
  );
}

export default App;
