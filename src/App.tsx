import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header, Footer } from './components/Layout';

// Pages
import Home from './pages/Home';
import Blog from './pages/Blog';
import BlogPostDetail from './pages/BlogPostDetail';
import Tools from './pages/Tools';
import ScamAlerts from './pages/ScamAlerts';
import About from './pages/About';
import VPNReviews from './pages/VPNReviews';
import SafeCasinoGuide from './pages/SafeCasinoGuide';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-white font-sans text-[#212121]">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/category/:category" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogPostDetail />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/tools/verify-casino" element={<Tools />} />
            <Route path="/reviews/vpn" element={<VPNReviews />} />
            <Route path="/scam-alerts" element={<ScamAlerts />} />
            <Route path="/guides/safe-casino" element={<SafeCasinoGuide />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
