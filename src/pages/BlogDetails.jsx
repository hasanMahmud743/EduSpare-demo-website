import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, ArrowLeft, Share2, Mail, MessageCircle, Link as LinkIcon } from 'lucide-react';

const BlogDetails = () => {
  const { id } = useParams();

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // Mock post detail
  const post = {
    title: "Mastering React Server Components in 2026",
    category: "Engineering",
    readTime: "12 min read",
    author: {
      name: "Alex Rivera",
      role: "Senior Frontend Architect",
      avatar: "AR"
    },
    date: "May 8, 2026",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1600&q=80",
    content: `
      <p>React Server Components (RSC) have fundamentally shifted how we think about building React applications. By moving the rendering logic to the server and only sending the serialized UI to the client, we can drastically reduce bundle sizes and improve performance.</p>
      
      <h2>The Shift from Client to Server</h2>
      <p>For years, the industry pushed towards thick clients. We downloaded massive JavaScript bundles to render everything in the browser. While this gave us highly interactive applications, it came at a significant cost to Time to Interactive (TTI) and First Contentful Paint (FCP).</p>
      <p>Server Components allow us to say: "Hey, this part of the UI doesn't need to be interactive. Let's render it on the server and just send the HTML."</p>

      <blockquote>"RSCs are not a replacement for SSR. They are a complement. SSR sends HTML for the initial load. RSCs send a serialized format that allows React to seamlessly merge server and client trees."</blockquote>

      <h2>When to use Server vs Client Components</h2>
      <p>A good mental model is to default everything to Server Components. Only use Client Components (via the <code>"use client"</code> directive) when you specifically need:</p>
      <ul>
        <li>State and lifecycle effects (<code>useState</code>, <code>useEffect</code>, etc.)</li>
        <li>Browser APIs (<code>window</code>, <code>document</code>, etc.)</li>
        <li>Custom event listeners (<code>onClick</code>, <code>onChange</code>, etc.)</li>
      </ul>

      <h2>The Performance Impact</h2>
      <p>In our recent migration at EduSphere, moving our heavy marketing pages to use RSCs resulted in a 40% reduction in our initial JavaScript payload. This directly translated to a 1.2-second improvement in our LCP metrics.</p>
      <p>The future of React is clearly server-first, and understanding this paradigm is crucial for any frontend engineer in 2026.</p>
    `
  };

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
                  {['React', 'Performance', 'JavaScript', 'Frontend'].map(tag => (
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
