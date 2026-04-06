import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, Filter, Calendar, Clock, User, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/mockData';
import { cn } from '../lib/utils';

const BlogCard: React.FC<{ post: any }> = ({ post }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 overflow-hidden group"
  >
    <Link to={`/blog/${post.id}`} className="block relative aspect-video overflow-hidden">
      <img
        src={post.image}
        alt={post.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        referrerPolicy="no-referrer"
      />
      <div className="absolute top-4 left-4">
        <span className="bg-[#1E88E5] text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
          {post.category.replace('-', ' ')}
        </span>
      </div>
    </Link>
    <div className="p-6">
      <div className="flex items-center gap-4 text-[10px] text-gray-500 uppercase tracking-widest mb-3 font-bold">
        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
      </div>
      <Link to={`/blog/${post.id}`}>
        <h3 className="text-xl font-bold mb-3 group-hover:text-[#1E88E5] transition-colors line-clamp-2 leading-tight">
          {post.title}
        </h3>
      </Link>
      <p className="text-gray-600 text-sm mb-6 line-clamp-3 leading-relaxed">
        {post.excerpt}
      </p>
      <div className="flex items-center justify-between pt-4 border-t border-gray-50">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-[10px] font-bold">
            {post.author[0]}
          </div>
          <span className="text-xs font-bold text-gray-700">{post.author}</span>
        </div>
        <Link to={`/blog/${post.id}`} className="text-[#1E88E5] text-xs font-bold flex items-center gap-1 hover:underline">
          Baca Lagi
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  </motion.div>
);

const Blog = () => {
  const { category } = useParams();
  const [searchQuery, setSearchQuery] = React.useState('');
  
  const filteredPosts = BLOG_POSTS.filter(post => {
    const matchesCategory = !category || post.category === category;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = [
    { id: 'all', name: 'Semua', path: '/blog' },
    { id: 'security-basics', name: 'Asas Keselamatan', path: '/blog/category/security-basics' },
    { id: 'privacy', name: 'Privasi', path: '/blog/category/privacy' },
    { id: 'scam-alerts', name: 'Amaran Scam', path: '/blog/category/scam-alerts' },
    { id: 'payment-security', name: 'Pembayaran', path: '/blog/category/payment-security' },
    { id: 'casino-safety', name: 'Keselamatan Kasino', path: '/blog/category/casino-safety' },
  ];

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Blog Keselamatan Digital</h1>
          <p className="text-gray-600 text-lg">
            Panduan, ulasan, dan amaran terkini untuk membantu anda kekal selamat dalam talian.
          </p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={cat.path}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap",
                  (category === cat.id || (!category && cat.id === 'all'))
                    ? "bg-[#1E88E5] text-white shadow-md"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-[#1E88E5] hover:text-[#1E88E5]"
                )}
              >
                {cat.name}
              </Link>
            ))}
          </div>
          
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Cari artikel..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-2.5 bg-white border border-gray-200 rounded-full text-sm focus:outline-none focus:border-[#1E88E5] shadow-sm"
            />
          </div>
        </div>

        {/* Posts Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold mb-2">Tiada artikel dijumpai</h3>
            <p className="text-gray-500">Cuba kata kunci lain atau tukar kategori.</p>
          </div>
        )}

        {/* Pagination Placeholder */}
        {filteredPosts.length > 0 && (
          <div className="mt-16 flex justify-center gap-2">
            <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center font-bold text-sm bg-white text-[#1E88E5] shadow-sm">1</button>
            <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center font-bold text-sm bg-white hover:bg-gray-50 transition-colors">2</button>
            <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center font-bold text-sm bg-white hover:bg-gray-50 transition-colors">3</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
