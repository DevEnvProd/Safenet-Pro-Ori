import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Shield, Menu, X, Search, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const Header = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: 'Tools', path: '/tools' },
    { name: 'Scam Alerts', path: '/scam-alerts' },
    { name: 'About', path: '/about' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <Shield className="w-8 h-8 text-[#1E88E5] group-hover:scale-110 transition-transform" />
          <div className="flex flex-col">
            <span className="text-xl font-bold text-[#212121] leading-none">Safenet Pro</span>
            <span className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Digital Safety Malaysia</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                cn(
                  "text-sm font-medium transition-colors hover:text-[#1E88E5]",
                  isActive ? "text-[#1E88E5]" : "text-gray-600"
                )
              }
            >
              {link.name}
            </NavLink>
          ))}
          <button className="p-2 text-gray-500 hover:text-[#1E88E5] transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <Link
            to="/scam-alerts"
            className="flex items-center gap-2 px-4 py-2 bg-[#E53935] text-white rounded-full text-sm font-bold hover:bg-red-700 transition-colors animate-pulse"
          >
            <AlertTriangle className="w-4 h-4" />
            Lapor Scam
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 text-gray-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "text-base font-medium py-2 transition-colors",
                      isActive ? "text-[#1E88E5]" : "text-gray-600"
                    )
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <Link
                to="/scam-alerts"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 px-4 py-3 bg-[#E53935] text-white rounded-lg text-sm font-bold"
              >
                <AlertTriangle className="w-4 h-4" />
                Lapor Scam
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-[#212121] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <Shield className="w-8 h-8 text-[#1E88E5]" />
              <span className="text-xl font-bold">Safenet Pro</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Platform pendidikan keselamatan digital terkemuka di Malaysia. Kami membantu rakyat Malaysia kekal selamat dalam talian.
            </p>
            <div className="flex gap-4">
              {/* Social Icons Placeholder */}
              <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-[#1E88E5] cursor-pointer transition-colors">f</div>
              <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-[#1E88E5] cursor-pointer transition-colors">t</div>
              <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-[#1E88E5] cursor-pointer transition-colors">i</div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Kategori</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link to="/blog/category/security-basics" className="hover:text-white transition-colors">Asas Keselamatan</Link></li>
              <li><Link to="/blog/category/privacy" className="hover:text-white transition-colors">Perlindungan Privasi</Link></li>
              <li><Link to="/blog/category/scam-alerts" className="hover:text-white transition-colors">Amaran Scam</Link></li>
              <li><Link to="/blog/category/casino-safety" className="hover:text-white transition-colors">Keselamatan Kasino</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Alat & Sumber</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link to="/tools" className="hover:text-white transition-colors">Semak Laman Web</Link></li>
              <li><Link to="/tools/verify-casino" className="hover:text-white transition-colors">Sahkan Lesen Kasino</Link></li>
              <li><Link to="/reviews/vpn" className="hover:text-white transition-colors">Ulasan VPN Terbaik</Link></li>
              <li><Link to="/scam-alerts" className="hover:text-white transition-colors">Pusat Laporan Scam</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Langgan Buletin</h4>
            <p className="text-gray-400 text-sm mb-4">Dapatkan amaran scam terkini terus ke emel anda.</p>
            <form className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Emel anda"
                className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-[#1E88E5]"
              />
              <button className="bg-[#1E88E5] text-white rounded-lg px-4 py-2 text-sm font-bold hover:bg-blue-700 transition-colors">
                Langgan Sekarang
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs text-center md:text-left">
            © 2026 Safenet Pro. Semua hak terpelihara. Kandungan adalah untuk tujuan pendidikan sahaja.
          </p>
          <div className="flex gap-6 text-gray-500 text-xs">
            <Link to="/privacy-policy" className="hover:text-white">Dasar Privasi</Link>
            <Link to="/terms" className="hover:text-white">Terma & Syarat</Link>
            <Link to="/disclaimer" className="hover:text-white">Penafian</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
