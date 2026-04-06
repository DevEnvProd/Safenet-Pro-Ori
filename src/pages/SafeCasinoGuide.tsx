import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Shield, CheckCircle, AlertTriangle, Lock, Eye, CreditCard, Info, ExternalLink, ArrowRight, ShieldCheck, UserCheck, Globe, XCircle } from 'lucide-react';
import { cn } from '../lib/utils';

const SafeCasinoGuide = () => {
  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-4 h-4" />
            Panduan Keselamatan Kasino
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Cara Bermain Kasino Dalam Talian Dengan Selamat di Malaysia
          </h1>
          <p className="text-gray-600 text-xl leading-relaxed">
            Keselamatan anda adalah keutamaan kami. Ketahui cara mengenal pasti platform yang sah dan melindungi data perbankan anda.
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          {/* Section 1: Identification */}
          <section className="bg-white rounded-3xl p-10 shadow-sm border border-gray-100 mb-12">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
                <UserCheck className="w-6 h-6 text-[#1E88E5]" />
              </div>
              1. Mengenal Pasti Kasino Berlesen
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Langkah pertama untuk keselamatan adalah memastikan platform tersebut mempunyai lesen yang sah daripada badan kawal selia antarabangsa yang diiktiraf.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {[
                { title: 'Sahkan ID Lesen', desc: 'Cari nombor lesen di bahagian bawah (footer) laman web dan sahkan di portal rasmi pengeluar lesen.' },
                { title: 'Semak Sijil SSL', desc: 'Pastikan URL bermula dengan "https://" dan mempunyai ikon mangga di bar alamat pelayar anda.' },
                { title: 'Ulasan Pengguna', desc: 'Cari ulasan daripada komuniti pemain Malaysia yang sebenar di forum bebas.' },
                { title: 'Penyedia Permainan', desc: 'Kasino yang sah bekerjasama dengan penyedia perisian besar seperti Evolution Gaming atau Pragmatic Play.' },
              ].map((item, idx) => (
                <div key={idx} className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <h4 className="font-bold text-lg mb-2 text-[#212121]">{item.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 2: Platinum Casino Spotlight */}
          <section className="bg-[#212121] text-white rounded-3xl p-12 shadow-2xl relative overflow-hidden mb-12">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#1E88E5] rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl opacity-20"></div>
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
                <div>
                  <h3 className="text-3xl font-bold mb-2">Platinum Casino</h3>
                  <p className="text-blue-400 font-bold uppercase tracking-widest text-sm">Contoh Platform Berlesen & Selamat</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20">
                  <span className="text-yellow-500 font-bold flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5" />
                    Verified by Safenet Pro
                  </span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#1E88E5] mb-2">256-bit</div>
                  <p className="text-gray-400 text-sm">Enkripsi Data</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#1E88E5] mb-2">2FA</div>
                  <p className="text-gray-400 text-sm">Pengesahan 2-Faktor</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#1E88E5] mb-2">24/7</div>
                  <p className="text-gray-400 text-sm">Sokongan Keselamatan</p>
                </div>
              </div>

              <div className="bg-white/5 p-8 rounded-2xl border border-white/10 mb-10">
                <h4 className="text-xl font-bold mb-4">Bagaimana Platinum Casino Melindungi Anda:</h4>
                <ul className="space-y-4 text-gray-300">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                    <span>Sistem pengesahan identiti (KYC) yang ketat untuk mengelakkan kecurian akaun.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                    <span>Audit berkala oleh badan bebas untuk memastikan keadilan permainan (RNG).</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                    <span>Perlindungan deposit melalui akaun amanah yang diasingkan.</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 bg-[#1E88E5] text-white rounded-xl font-bold hover:bg-blue-700 transition-colors flex items-center gap-2">
                  Lawati Platinum Casino
                  <ExternalLink className="w-5 h-5" />
                </button>
                <button className="px-8 py-4 bg-white/10 text-white border border-white/20 rounded-xl font-bold hover:bg-white/20 transition-colors">
                  Sahkan Lesen Platinum
                </button>
              </div>
            </div>
          </section>

          {/* Section 3: Transaction Safety */}
          <section className="bg-white rounded-3xl p-10 shadow-sm border border-gray-100 mb-12">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-purple-600" />
              </div>
              2. Keselamatan Transaksi & Perbankan
            </h2>
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="md:w-1/2">
                  <h4 className="text-xl font-bold mb-4">Gunakan Kaedah Pembayaran Selamat</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Sentiasa gunakan e-wallet (Touch n Go, GrabPay) atau perbankan dalam talian rasmi (FPX). Jangan sesekali memberikan maklumat kad kredit anda secara terus kepada laman web yang tidak dikenali.
                  </p>
                </div>
                <div className="md:w-1/2 bg-purple-50 p-6 rounded-2xl border border-purple-100">
                  <div className="flex items-center gap-3 mb-4">
                    <AlertTriangle className="w-6 h-6 text-purple-600" />
                    <span className="font-bold text-purple-800">Tips Pro:</span>
                  </div>
                  <p className="text-purple-700 text-sm leading-relaxed">
                    Gunakan akaun bank yang berasingan dengan baki terhad untuk aktiviti hiburan dalam talian anda bagi meminimumkan risiko.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: Scam Awareness */}
          <section className="bg-red-50 rounded-3xl p-10 border border-red-100 mb-12">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-4 text-red-800">
              <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              3. Waspada Penipuan (Scam)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-red-100">
                <h4 className="font-bold text-lg mb-4 text-red-700">Taktik Phishing</h4>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Scammer menghantar SMS atau emel dengan pautan ke laman web kasino palsu yang kelihatan 100% sama dengan yang asal.
                </p>
                <div className="flex items-center gap-2 text-red-600 font-bold text-xs uppercase tracking-wider">
                  <XCircle className="w-4 h-4" />
                  Jangan klik pautan SMS
                </div>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-red-100">
                <h4 className="font-bold text-lg mb-4 text-red-700">Tawaran Bonus Tidak Logik</h4>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Bonus "percuma" yang terlalu besar selalunya adalah umpan untuk mendapatkan maklumat peribadi atau deposit anda.
                </p>
                <div className="flex items-center gap-2 text-red-600 font-bold text-xs uppercase tracking-wider">
                  <XCircle className="w-4 h-4" />
                  Semak terma & syarat
                </div>
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <div className="text-center py-12">
            <h3 className="text-2xl font-bold mb-6">Ingin Tahu Lebih Lanjut?</h3>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/scam-alerts" className="px-8 py-3 bg-[#E53935] text-white rounded-xl font-bold hover:bg-red-700 transition-colors">
                Lihat Amaran Scam Terkini
              </Link>
              <Link to="/tools/verify-casino" className="px-8 py-3 bg-[#1E88E5] text-white rounded-xl font-bold hover:bg-blue-700 transition-colors">
                Sahkan Lesen Sekarang
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SafeCasinoGuide;
