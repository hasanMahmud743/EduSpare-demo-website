import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';

const Blog = () => {
  const featuredPost = {
    id: "the-future-of-ai-in-education",
    title: "The Future of AI in Education: Beyond the Hype",
    excerpt: "How artificial intelligence is reshaping personalized learning pathways, grading automation, and student engagement in modern classrooms.",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80",
    category: "EdTech Trends",
    readTime: "8 min read",
    author: "Dr. Sarah Jenkins",
    date: "May 10, 2026"
  };

  const posts = [
    {
      id: "mastering-react-server-components",
      title: "Mastering React Server Components in 2026",
      excerpt: "A deep dive into how RSCs change the paradigm of building scalable web applications with Next.js and Vite.",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=600&q=80",
      category: "Engineering",
      readTime: "12 min read"
    },
    {
      id: "design-systems-that-scale",
      title: "Building Design Systems That Actually Scale",
      excerpt: "Lessons learned from creating UI libraries that serve multiple platforms without becoming a maintenance nightmare.",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&q=80",
      category: "Design",
      readTime: "6 min read"
    },
    {
      id: "mongodb-aggregation-pipeline",
      title: "Unlocking the Power of MongoDB Aggregations",
      excerpt: "Stop doing complex data transformations in your application logic. Let the database do the heavy lifting.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80",
      category: "Database",
      readTime: "10 min read"
    },
    {
      id: "psychology-of-learning",
      title: "The Psychology of Effective Learning",
      excerpt: "Why spaced repetition and active recall are the only techniques you need to master complex subjects quickly.",
      image: "https://images.unsplash.com/photo-1456406644174-8ddd4cd52a06?auto=format&fit=crop&w=600&q=80",
      category: "Study Skills",
      readTime: "5 min read"
    },
    {
      id: "deploying-node-kubernetes",
      title: "Zero-Downtime Deployments with Kubernetes",
      excerpt: "A step-by-step guide to configuring rolling updates and health checks for your Node.js microservices.",
      image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=600&q=80",
      category: "DevOps",
      readTime: "15 min read"
    },
    {
      id: "freelance-developer-guide",
      title: "The 2026 Guide to Freelance Development",
      excerpt: "How to find high-paying clients, price your services, and avoid the feast-or-famine cycle.",
      image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=600&q=80",
      category: "Career",
      readTime: "9 min read"
    }
  ];

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', paddingBottom: '5rem' }}>
      {/* Header */}
      <div style={{ background: 'white', borderBottom: '1px solid var(--border)', padding: '4rem 0' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
          <h1 style={{ fontSize: '3.5rem', fontWeight: '900', color: 'var(--primary)', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
            EduSphere <span style={{ color: 'var(--secondary)' }}>Insights</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: '#64748b', lineHeight: 1.6 }}>
            Discover the latest trends in technology, design, and education. Written by industry experts and passionate educators.
          </p>
        </div>
      </div>

      <div className="container" style={{ marginTop: '4rem' }}>
        {/* Featured Post */}
        <Link to={`/blog/${featuredPost.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} 
            style={{ 
              background: 'white', 
              borderRadius: '24px', 
              overflow: 'hidden', 
              display: 'grid', 
              gridTemplateColumns: '1.2fr 1fr', 
              gap: '0', 
              border: '1px solid #e2e8f0',
              marginBottom: '4rem',
              boxShadow: '0 10px 30px -10px rgba(0,0,0,0.05)',
              transition: 'transform 0.3s ease',
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{ height: '100%', minHeight: '400px', background: `url(${featuredPost.image}) center/cover` }}></div>
            <div style={{ padding: '4rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.5rem' }}>
                <span style={{ background: 'var(--primary)', color: 'white', padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase' }}>{featuredPost.category}</span>
                <span style={{ color: '#64748b', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Clock size={16}/> {featuredPost.readTime}</span>
              </div>
              <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: 'var(--primary)', marginBottom: '1.5rem', lineHeight: 1.2 }}>{featuredPost.title}</h2>
              <p style={{ fontSize: '1.1rem', color: '#475569', lineHeight: 1.6, marginBottom: '2rem' }}>{featuredPost.excerpt}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: 'auto' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '700' }}>SJ</div>
                <div>
                  <div style={{ fontWeight: '700', color: 'var(--primary)' }}>{featuredPost.author}</div>
                  <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>{featuredPost.date}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </Link>

        {/* Recent Posts Grid */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--primary)' }}>Recent Articles</h3>
          <div style={{ display: 'flex', gap: '1rem' }}>
             {['All', 'Engineering', 'Design', 'Career'].map(tag => (
                <button key={tag} style={{ background: tag === 'All' ? 'var(--primary)' : 'white', color: tag === 'All' ? 'white' : '#64748b', border: tag === 'All' ? 'none' : '1px solid #cbd5e1', padding: '0.5rem 1rem', borderRadius: '20px', fontWeight: '600', cursor: 'pointer' }}>{tag}</button>
             ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2.5rem' }}>
          {posts.map((post, i) => (
            <Link key={post.id} to={`/blog/${post.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', border: '1px solid #e2e8f0', height: '100%', display: 'flex', flexDirection: 'column', transition: 'transform 0.3s ease, box-shadow 0.3s ease' }}
                onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(0,0,0,0.1)'; }}
                onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <div style={{ height: '220px', background: `url(${post.image}) center/cover` }}></div>
                <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <span style={{ color: 'var(--secondary)', fontWeight: '700', fontSize: '0.85rem', textTransform: 'uppercase' }}>{post.category}</span>
                    <span style={{ color: '#94a3b8', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Clock size={14}/> {post.readTime}</span>
                  </div>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--primary)', marginBottom: '1rem', lineHeight: 1.3 }}>{post.title}</h3>
                  <p style={{ color: '#64748b', lineHeight: 1.6, marginBottom: '2rem', flex: 1 }}>{post.excerpt}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontWeight: '700', fontSize: '0.95rem' }}>
                    Read Article <ArrowRight size={18} />
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
