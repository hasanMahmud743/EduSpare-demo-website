import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, ArrowLeft, Share2, Mail, MessageCircle, Link as LinkIcon } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';

const BlogDetails = () => {
  const { id } = useParams();

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // Find post by ID from shared data
  const post = blogPosts.find(p => p.id === id);

  if (!post) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '5rem 0', minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>Article Not Found</h2>
        <p style={{ color: '#64748b', marginBottom: '2rem', fontSize: '1.1rem' }}>The article you are looking for does not exist or has been moved.</p>
        <Link to="/blog" className="btn btn-primary" style={{ textDecoration: 'none' }}>Back to Blog</Link>
      </div>
    );
  }

  return (
    <div style={{ background: 'white', minHeight: '100vh', paddingBottom: '5rem' }}>
      {/* Hero Header */}
      <div style={{ position: 'relative', height: '60vh', minHeight: '400px', display: 'flex', alignItems: 'center' }}>
         <div style={{ position: 'absolute', inset: 0, background: `url(${post.image}) center/cover` }}></div>
         <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.2))' }}></div>
         
         <div className="container" style={{ position: 'relative', zIndex: 1, padding: '4rem 0 0 0' }}>
            <Link to="/blog" style={{ color: 'white', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', fontWeight: '600' }}>
               <ArrowLeft size={20} /> Back to Blog
            </Link>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.5rem' }}>
              <span style={{ background: 'var(--secondary)', color: 'white', padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase' }}>{post.category}</span>
              <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Clock size={16}/> {post.readTime}</span>
            </div>
            <h1 style={{ fontSize: '3.5rem', fontWeight: '900', color: 'white', marginBottom: '2rem', maxWidth: '900px', lineHeight: 1.1 }}>
              {post.title}
            </h1>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '700', fontSize: '1.2rem' }}>{post.author.avatar}</div>
              <div>
                <div style={{ fontWeight: '700', color: 'white', fontSize: '1.1rem' }}>{post.author.name}</div>
                <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>{post.date} • {post.author.role}</div>
              </div>
            </div>
         </div>
      </div>

      {/* Main Content */}
      <div className="container" style={{ marginTop: '4rem', display: 'grid', gridTemplateColumns: '1fr 300px', gap: '4rem' }}>
         
         <article>
            <div 
              style={{ fontSize: '1.15rem', color: '#334155', lineHeight: 1.8 }}
              className="blog-content"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
            
            {/* Inline Styles for the dynamically injected HTML */}
            <style>{`
              .blog-content h2 { color: var(--primary); font-size: 2rem; font-weight: 800; margin-top: 3rem; margin-bottom: 1rem; }
              .blog-content p { margin-bottom: 1.5rem; }
              .blog-content blockquote { font-size: 1.5rem; font-style: italic; color: var(--secondary); border-left: 4px solid var(--secondary); padding-left: 1.5rem; margin: 2rem 0; font-weight: 600; }
              .blog-content ul { padding-left: 1.5rem; margin-bottom: 1.5rem; }
              .blog-content li { margin-bottom: 0.5rem; }
              .blog-content code { background: #f1f5f9; padding: 0.2rem 0.4rem; border-radius: 4px; font-family: monospace; color: #ef4444; }
            `}</style>
         </article>

         {/* Sidebar */}
         <aside>
            <div style={{ position: 'sticky', top: '100px' }}>
               <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--primary)', marginBottom: '1.5rem', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.5rem' }}>Share this article</h3>
               <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
                  <button style={{ width: '40px', height: '40px', borderRadius: '50%', border: 'none', background: '#eff6ff', color: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Share2 size={20}/></button>
                  <button style={{ width: '40px', height: '40px', borderRadius: '50%', border: 'none', background: '#eff6ff', color: '#1d4ed8', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><MessageCircle size={20}/></button>
                  <button style={{ width: '40px', height: '40px', borderRadius: '50%', border: 'none', background: '#eff6ff', color: '#1877f2', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Mail size={20}/></button>
                  <button style={{ width: '40px', height: '40px', borderRadius: '50%', border: 'none', background: '#f1f5f9', color: '#64748b', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><LinkIcon size={20}/></button>
               </div>

               <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--primary)', marginBottom: '1.5rem', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.5rem' }}>Tags</h3>
               <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {post.tags && post.tags.map(tag => (
                     <span key={tag} style={{ background: '#f1f5f9', color: '#475569', padding: '0.4rem 0.8rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '600' }}>{tag}</span>
                  ))}
               </div>
            </div>
         </aside>

      </div>
    </div>
  );
};

export default BlogDetails;
