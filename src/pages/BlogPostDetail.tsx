import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, Clock, User, ArrowLeft, Share2, Shield, AlertTriangle, CheckCircle, ExternalLink } from 'lucide-react';
import { BLOG_POSTS } from '../data/mockData';
import { cn } from '../lib/utils';

const BlogPostDetail = () => {
  const { id } = useParams();
  const post = BLOG_POSTS.find(p => p.id === id);

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">Artikel Tidak Dijumpai</h1>
        <Link to="/blog" className="text-[#1E88E5] font-bold hover:underline">Kembali ke Blog</Link>
      </div>
    );
  }

  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Breadcrumbs */}
        <div className="mb-8 flex items-center gap-2 text-sm text-gray-500">
          <Link to="/blog" className="hover:text-[#1E88E5] transition-colors">Blog</Link>
          <span>/</span>
          <Link to={`/blog/category/${post.category}`} className="hover:text-[#1E88E5] transition-colors capitalize">
            {post.category.replace('-', ' ')}
          </Link>
          <span>/</span>
          <span className="text-gray-900 font-medium truncate">{post.title}</span>
        </div>

        {/* Header */}
        <header className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-[#1E88E5] rounded-full text-[10px] font-bold uppercase tracking-wider mb-6">
            {post.category.replace('-', ' ')}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-8 leading-tight text-[#212121]">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-8 text-sm text-gray-500 border-y border-gray-100 py-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center font-bold text-[#212121]">
                {post.author[0]}
              </div>
              <span className="font-bold text-[#212121]">{post.author}</span>
            </div>
            <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {post.date}</div>
            <div className="flex items-center gap-2"><Clock className="w-4 h-4" /> {post.readTime} bacaan</div>
            <button className="ml-auto flex items-center gap-2 text-[#1E88E5] font-bold hover:bg-blue-50 px-4 py-2 rounded-lg transition-colors">
              <Share2 className="w-4 h-4" />
              Kongsi
            </button>
          </div>
        </header>

        {/* Featured Image */}
        <div className="rounded-3xl overflow-hidden mb-12 shadow-xl aspect-video">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>

        {/* Content */}
        <article className="prose prose-lg max-w-none mb-16 text-gray-700 leading-relaxed">
          <p className="text-xl text-gray-600 font-medium mb-8 italic border-l-4 border-[#1E88E5] pl-6 py-2">
            {post.excerpt}
          </p>
          
          <div className="space-y-6">
            <p>
              Dalam era digital yang semakin berkembang pesat di Malaysia, keselamatan dalam talian bukan lagi sekadar pilihan, tetapi satu keperluan yang mendesak. Dengan peningkatan kes penipuan siber dan kecurian data, setiap individu perlu melengkapkan diri dengan pengetahuan yang betul untuk melindungi diri dan aset digital mereka.
            </p>
            
            <h2 className="text-2xl font-bold text-[#212121] mt-12 mb-6">Mengapa Ini Penting Untuk Anda?</h2>
            <p>
              Ramai rakyat Malaysia masih menganggap bahawa mereka tidak akan menjadi sasaran penggodam atau scammer. Namun, statistik menunjukkan bahawa sesiapa sahaja boleh menjadi mangsa tanpa mengira usia atau latar belakang pendidikan. Scammer menggunakan taktik psikologi yang canggih untuk memanipulasi emosi mangsa, terutamanya melalui platform media sosial dan aplikasi mesej seperti WhatsApp dan Telegram.
            </p>

            {post.category === 'casino-safety' && (
              <div className="bg-[#212121] text-white p-8 rounded-3xl my-12 shadow-xl border border-gray-800">
                <div className="flex items-center gap-3 mb-6">
                  <Shield className="w-8 h-8 text-[#1E88E5]" />
                  <h3 className="text-xl font-bold">Nasihat Keselamatan Platinum Casino</h3>
                </div>
                <p className="text-gray-400 mb-8">
                  Jika anda memilih untuk bermain di Platinum Casino, pastikan anda sentiasa menggunakan pautan rasmi yang disahkan oleh Safenet Pro. Jangan sesekali memberikan kata laluan atau kod OTP anda kepada sesiapa, termasuk kakitangan sokongan pelanggan.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a href="#" className="px-6 py-3 bg-[#1E88E5] text-white rounded-xl font-bold hover:bg-blue-700 transition-colors flex items-center gap-2 text-sm">
                    Sahkan Laman Web Platinum
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <Link to="/tools/verify-casino" className="px-6 py-3 bg-white/10 text-white border border-white/20 rounded-xl font-bold hover:bg-white/20 transition-colors text-sm">
                    Semak Lesen
                  </Link>
                </div>
              </div>
            )}

            <h2 className="text-2xl font-bold text-[#212121] mt-12 mb-6">Langkah-langkah Pencegahan Utama</h2>
            <ul className="list-disc pl-6 space-y-4">
              <li><strong>Gunakan Kata Laluan Unik:</strong> Jangan gunakan kata laluan yang sama untuk akaun yang berbeza. Gunakan pengurus kata laluan seperti Bitwarden.</li>
              <li><strong>Aktifkan 2FA:</strong> Pengesahan dua faktor menambah lapisan keselamatan tambahan yang sangat sukar untuk ditembus oleh penggodam.</li>
              <li><strong>Berwaspada dengan Pautan:</strong> Jangan klik pada pautan yang dihantar melalui SMS atau emel daripada pengirim yang tidak dikenali.</li>
              <li><strong>Kemas Kini Perisian:</strong> Pastikan sistem operasi dan aplikasi anda sentiasa dikemas kini dengan tampalan keselamatan terkini.</li>
            </ul>

            <div className="bg-orange-50 border border-orange-100 p-8 rounded-3xl my-12 flex items-start gap-6">
              <AlertTriangle className="w-8 h-8 text-orange-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-lg font-bold text-orange-800 mb-2">Peringatan Penting</h4>
                <p className="text-orange-700 text-sm leading-relaxed">
                  Jika anda mengesyaki telah menjadi mangsa scam, segera hubungi Pusat Respons Scam Kebangsaan (NSRC) di talian 997 atau buat laporan polis di balai berdekatan. Tindakan pantas boleh membantu menyekat aliran keluar wang anda.
                </p>
              </div>
            </div>

            <p>
              Kesimpulannya, keselamatan digital adalah tanggungjawab bersama. Dengan sentiasa berwaspada dan mengamalkan langkah-langkah keselamatan yang disyorkan, kita boleh menjadikan ruang siber Malaysia lebih selamat untuk semua. Teruskan membaca blog kami untuk lebih banyak tips dan panduan keselamatan digital.
            </p>
          </div>
        </article>

        {/* Author Bio */}
        <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 flex flex-col md:flex-row items-center gap-8 mb-16">
          <div className="w-24 h-24 rounded-full overflow-hidden shadow-lg border-4 border-white">
            <img src={`https://picsum.photos/seed/${post.author}/200/200`} alt={post.author} className="w-full h-full object-cover" />
          </div>
          <div className="text-center md:text-left">
            <h4 className="text-xl font-bold mb-2">Mengenai {post.author}</h4>
            <p className="text-gray-500 text-sm leading-relaxed mb-4">
              Pakar keselamatan siber dengan pengalaman lebih 10 tahun dalam melindungi infrastruktur digital di Malaysia. Komited untuk mendidik masyarakat tentang kepentingan privasi dalam talian.
            </p>
            <div className="flex justify-center md:justify-start gap-4">
              <button className="text-[#1E88E5] text-xs font-bold hover:underline">Ikuti di Twitter</button>
              <button className="text-[#1E88E5] text-xs font-bold hover:underline">Lihat Profil LinkedIn</button>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center py-8 border-t border-gray-100">
          <Link to="/blog" className="flex items-center gap-2 text-[#1E88E5] font-bold hover:underline">
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Blog
          </Link>
          <div className="flex gap-4">
            <button className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"><Share2 className="w-5 h-5 text-gray-600" /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPostDetail;
