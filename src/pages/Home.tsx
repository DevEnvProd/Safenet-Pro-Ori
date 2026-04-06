import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Shield, AlertTriangle, CheckCircle, ArrowRight, Lock, Eye, CreditCard, Users, ExternalLink } from 'lucide-react';
import { BLOG_POSTS, SCAM_ALERTS } from '../data/mockData';
import { cn } from '../lib/utils';

const Home = () => {
  const featuredPost = BLOG_POSTS.find(post => post.featured) || BLOG_POSTS[0];
  const latestPosts = BLOG_POSTS.filter(post => !post.featured).slice(0, 3);
  const activeScams = SCAM_ALERTS.filter(scam => scam.status === 'active').slice(0, 2);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#1E88E5] to-[#1565C0] text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/4 translate-y-1/4 blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Safenet Pro — Panduan Keselamatan Digital Malaysia
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 mb-8 font-medium">
                Jaga privasi. Selamat online. Untuk rakyat Malaysia.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/blog"
                  className="px-8 py-4 bg-white text-[#1E88E5] rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors flex items-center gap-2"
                >
                  Terokai Panduan
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/tools"
                  className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-bold text-lg hover:bg-white/10 transition-colors"
                >
                  Gunakan Alat Percuma
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Scam Alert Banner */}
      <section className="bg-[#FFF3E0] border-y border-[#FFE0B2] py-4">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-[#F57C00] p-2 rounded-full">
              <AlertTriangle className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-[#F57C00] font-bold text-sm uppercase tracking-wider">Amaran Terkini:</span>
              <p className="text-[#212121] font-medium text-sm md:text-base">
                {activeScams[0].title} — {activeScams[0].description}
              </p>
            </div>
          </div>
          <Link
            to="/scam-alerts"
            className="text-[#F57C00] font-bold text-sm flex items-center gap-1 hover:underline whitespace-nowrap"
          >
            Lihat Semua Amaran
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Security Categories */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Kategori Keselamatan</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Pilih topik untuk mempelajari cara melindungi diri anda dan keluarga dalam dunia digital.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              { icon: Lock, title: 'Asas Keselamatan', color: 'bg-blue-100 text-blue-600', path: '/blog/category/security-basics' },
              { icon: Eye, title: 'Perlindungan Privasi', color: 'bg-green-100 text-green-600', path: '/blog/category/privacy' },
              { icon: AlertTriangle, title: 'Amaran Scam', color: 'bg-orange-100 text-orange-600', path: '/blog/category/scam-alerts' },
              { icon: CreditCard, title: 'Transaksi Selamat', color: 'bg-purple-100 text-purple-600', path: '/blog/category/payment-security' },
              { icon: Shield, title: 'Keselamatan Peranti', color: 'bg-indigo-100 text-indigo-600', path: '/blog/category/device-protection' },
              { icon: Users, title: 'Keluarga & Kanak-kanak', color: 'bg-pink-100 text-pink-600', path: '/blog/category/family-safety' },
              { icon: CheckCircle, title: 'Kasino Selamat', color: 'bg-emerald-100 text-emerald-600', path: '/blog/category/casino-safety' },
              { icon: ArrowRight, title: 'Lihat Semua', color: 'bg-gray-200 text-gray-600', path: '/blog' },
            ].map((cat, idx) => (
              <Link
                key={idx}
                to={cat.path}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all group border border-gray-100 flex flex-col items-center text-center"
              >
                <div className={cn("w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform", cat.color)}>
                  <cat.icon className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-[#212121]">{cat.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Content & Latest Articles */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Featured Post */}
            <div className="lg:w-2/3">
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
                <div className="w-2 h-8 bg-[#1E88E5] rounded-full"></div>
                Artikel Utama
              </h2>
              <Link to={`/blog/${featuredPost.id}`} className="group">
                <div className="relative rounded-2xl overflow-hidden mb-6 aspect-video">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#1E88E5] text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                      {featuredPost.category.replace('-', ' ')}
                    </span>
                  </div>
                </div>
                <h3 className="text-3xl font-bold mb-4 group-hover:text-[#1E88E5] transition-colors leading-tight">
                  {featuredPost.title}
                </h3>
                <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="font-bold text-[#212121]">{featuredPost.author}</span>
                  <span>•</span>
                  <span>{featuredPost.date}</span>
                  <span>•</span>
                  <span>{featuredPost.readTime} bacaan</span>
                </div>
              </Link>
            </div>

            {/* Latest Articles Sidebar */}
            <div className="lg:w-1/3">
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
                <div className="w-2 h-8 bg-[#43A047] rounded-full"></div>
                Terkini
              </h2>
              <div className="space-y-8">
                {latestPosts.map((post) => (
                  <Link key={post.id} to={`/blog/${post.id}`} className="flex gap-4 group">
                    <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-[#1E88E5] uppercase tracking-wider mb-1 block">
                        {post.category.replace('-', ' ')}
                      </span>
                      <h4 className="font-bold text-sm group-hover:text-[#1E88E5] transition-colors line-clamp-2 mb-2">
                        {post.title}
                      </h4>
                      <span className="text-xs text-gray-500">{post.date}</span>
                    </div>
                  </Link>
                ))}
              </div>
              
              <Link
                to="/blog"
                className="mt-8 w-full py-3 border-2 border-gray-200 rounded-lg text-center font-bold text-sm hover:bg-gray-50 transition-colors block"
              >
                Lihat Semua Artikel
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sponsor Banner: Platinum Casino */}
      <section className="py-12 bg-[#F5F5F5]">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 flex flex-col md:flex-row">
            <div className="md:w-1/3 bg-[#212121] p-12 flex flex-col justify-center items-center text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mb-6 shadow-lg">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Platinum Casino</h3>
              <p className="text-yellow-500 font-bold text-sm uppercase tracking-widest">Platform Berlesen & Selamat</p>
            </div>
            <div className="md:w-2/3 p-12 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" />
                  Disahkan oleh Safenet Pro
                </span>
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Sponsor
                </span>
              </div>
              <h4 className="text-2xl md:text-3xl font-bold mb-4">Keselamatan Pemain Adalah Keutamaan Kami</h4>
              <p className="text-gray-600 mb-8 max-w-xl">
                Platinum Casino menggunakan teknologi enkripsi 256-bit terkini dan sistem pengesahan berbilang faktor untuk memastikan data dan transaksi anda sentiasa dilindungi.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#"
                  className="px-6 py-3 bg-[#1E88E5] text-white rounded-lg font-bold hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                  Lawati Laman Rasmi
                  <ExternalLink className="w-4 h-4" />
                </a>
                <Link
                  to="/guides/safe-casino"
                  className="px-6 py-3 bg-white border-2 border-gray-200 text-[#212121] rounded-lg font-bold hover:bg-gray-50 transition-colors"
                >
                  Baca Panduan Keselamatan
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Free Security Checkup Tool (Mock) */}
      <section className="py-20 bg-[#1E88E5] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden text-[#212121]">
            <div className="p-8 md:p-12">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-[#1E88E5]" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Semakan Keselamatan Percuma</h2>
                  <p className="text-gray-500 text-sm">Adakah anda selamat dalam talian? Semak senarai ini.</p>
                </div>
              </div>

              <div className="space-y-4 mb-10">
                {[
                  'Saya menggunakan pengurus kata laluan untuk semua akaun.',
                  'Saya telah mengaktifkan 2FA (Pengesahan 2-Faktor) pada emel dan media sosial.',
                  'Saya menggunakan VPN apabila menyambung ke Wi-Fi awam.',
                  'Saya sentiasa mengemas kini perisian dan sistem operasi peranti saya.',
                  'Saya tahu cara mengenal pasti emel phishing dan pautan palsu.',
                  'Saya sentiasa menyemak kesahihan laman web sebelum membuat bayaran.',
                ].map((item, idx) => (
                  <label key={idx} className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 hover:bg-blue-50 transition-colors cursor-pointer group">
                    <input type="checkbox" className="mt-1 w-5 h-5 rounded border-gray-300 text-[#1E88E5] focus:ring-[#1E88E5]" />
                    <span className="text-gray-700 font-medium group-hover:text-[#1E88E5] transition-colors">{item}</span>
                  </label>
                ))}
              </div>

              <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h4 className="font-bold text-lg mb-1">Dapatkan Laporan Lengkap</h4>
                  <p className="text-gray-600 text-sm">Sertai komuniti kami untuk panduan keselamatan mingguan.</p>
                </div>
                <button className="px-8 py-3 bg-[#1E88E5] text-white rounded-lg font-bold hover:bg-blue-700 transition-colors">
                  Daftar Sekarang
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
