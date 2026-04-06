import React from 'react';
import { motion } from 'motion/react';
import { Shield, Star, Check, X, ExternalLink, ArrowRight, Info, Lock, Globe, Zap, ShieldCheck } from 'lucide-react';
import { SECURITY_TOOLS } from '../data/mockData';
import { cn } from '../lib/utils';

const VPNReviews = () => {
  const vpns = SECURITY_TOOLS.filter(tool => tool.category === 'vpn');

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <Globe className="w-4 h-4" />
            Ulasan VPN Terbaik 2026
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            VPN Terbaik Untuk Pengguna di Malaysia
          </h1>
          <p className="text-gray-600 text-xl leading-relaxed">
            Lindungi privasi anda, akses kandungan global, dan kekal selamat di Wi-Fi awam dengan pilihan VPN yang telah kami uji secara mendalam.
          </p>
        </div>

        {/* VPN List */}
        <div className="space-y-12 mb-24">
          {vpns.map((vpn, idx) => (
            <motion.div
              key={vpn.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 flex flex-col lg:flex-row"
            >
              <div className="lg:w-1/4 bg-gray-50 p-12 flex flex-col items-center justify-center border-r border-gray-100">
                <div className="w-24 h-24 rounded-2xl overflow-hidden mb-6 shadow-md bg-white p-4">
                  <img src={vpn.logo} alt={vpn.name} className="w-full h-full object-contain" />
                </div>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={cn("w-4 h-4", i < Math.floor(vpn.rating) ? "text-yellow-500 fill-yellow-500" : "text-gray-300")} />
                  ))}
                </div>
                <span className="text-2xl font-bold text-[#212121]">{vpn.rating}/5.0</span>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-2">Skor Keselamatan</p>
              </div>

              <div className="lg:w-3/4 p-12">
                <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
                  <div>
                    <h2 className="text-3xl font-bold mb-2">{vpn.name}</h2>
                    <p className="text-gray-600 text-lg">{vpn.description}</p>
                  </div>
                  <a
                    href={vpn.affiliateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-4 bg-[#1E88E5] text-white rounded-xl font-bold hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-lg shadow-blue-100 whitespace-nowrap"
                  >
                    Dapatkan Tawaran
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Ciri-ciri Utama:</h4>
                    <ul className="space-y-4">
                      {vpn.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-gray-700">
                          <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <Check className="w-3 h-3 text-green-600" />
                          </div>
                          <span className="font-medium">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                    <h4 className="text-sm font-bold uppercase tracking-widest text-[#1E88E5] mb-4">Mengapa Kami Memilihnya:</h4>
                    <p className="text-gray-700 text-sm leading-relaxed mb-4">
                      {vpn.name} menawarkan pelayan yang sangat pantas di Malaysia dan Singapura, menjadikannya pilihan ideal untuk penstriman dan permainan dalam talian yang selamat.
                    </p>
                    <div className="flex items-center gap-2 text-[#1E88E5] font-bold text-xs uppercase tracking-wider">
                      <ShieldCheck className="w-4 h-4" />
                      Disahkan oleh Pakar Kami
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-6 pt-8 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-orange-500" />
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Kelajuan: Pantas</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-blue-500" />
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Privasi: Tinggi</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-green-500" />
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Pelayan: 5000+</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Buying Guide */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-12 shadow-sm border border-gray-100">
          <h2 className="text-3xl font-bold mb-8">Apa Yang Perlu Diperhatikan Dalam VPN?</h2>
          <div className="space-y-8">
            {[
              { title: 'Dasar Tanpa Log (No-Logs Policy)', desc: 'Pastikan pembekal VPN tidak menyimpan sebarang rekod aktiviti melayari anda.' },
              { title: 'Kelajuan Pelayan', desc: 'Pilih VPN dengan pelayan di Malaysia atau Singapura untuk kelajuan terbaik.' },
              { title: 'Enkripsi Gred Tentera', desc: 'Cari enkripsi AES-256 bit untuk perlindungan data yang maksimum.' },
              { title: 'Kill Switch', desc: 'Ciri ini akan memutuskan sambungan internet secara automatik jika VPN terputus untuk mengelakkan kebocoran data.' },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-6">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-[#1E88E5]">
                  {idx + 1}
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                  <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VPNReviews;
