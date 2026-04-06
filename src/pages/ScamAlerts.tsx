import React from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, Shield, Calendar, Info, ArrowRight, CheckCircle, XCircle, MessageSquare } from 'lucide-react';
import { SCAM_ALERTS } from '../data/mockData';
import { cn } from '../lib/utils';

const ScamAlerts = () => {
  const activeScams = SCAM_ALERTS.filter(scam => scam.status === 'active');
  const resolvedScams = SCAM_ALERTS.filter(scam => scam.status === 'resolved');

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
              <AlertTriangle className="w-4 h-4" />
              Pusat Amaran Scam Malaysia
            </div>
            <h1 className="text-4xl font-bold mb-4">Laporan Scam Terkini</h1>
            <p className="text-gray-600 text-lg">
              Ketahui taktik scammer terkini di Malaysia dan cara melindungi diri anda daripada menjadi mangsa.
            </p>
          </div>
          <button className="px-8 py-4 bg-[#E53935] text-white rounded-xl font-bold hover:bg-red-700 transition-colors flex items-center gap-2 shadow-lg shadow-red-200">
            <MessageSquare className="w-5 h-5" />
            Lapor Scam Baru
          </button>
        </div>

        {/* Active Scams */}
        <div className="mb-20">
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
            Amaran Aktif
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {activeScams.map((scam) => (
              <motion.div
                key={scam.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={cn(
                  "bg-white rounded-2xl p-8 border-l-8 shadow-sm hover:shadow-md transition-all",
                  scam.severity === 'critical' ? "border-red-600" : "border-orange-500"
                )}
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                    <Calendar className="w-4 h-4" />
                    {scam.date}
                  </div>
                  <span className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                    scam.severity === 'critical' ? "bg-red-100 text-red-700" : "bg-orange-100 text-orange-700"
                  )}>
                    {scam.severity}
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-[#212121]">{scam.title}</h3>
                <p className="text-gray-600 mb-8 leading-relaxed">{scam.description}</p>
                <div className="flex flex-wrap gap-4">
                  <button className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-bold hover:bg-gray-200 transition-colors flex items-center gap-2">
                    <Info className="w-4 h-4" />
                    Lihat Butiran
                  </button>
                  <button className="px-6 py-2 bg-[#1E88E5] text-white rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors flex items-center gap-2">
                    Kongsi Amaran
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Resolved Scams */}
        <div className="mb-20">
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-3 text-gray-400">
            <CheckCircle className="w-6 h-6" />
            Scam yang Telah Diselesaikan
          </h2>
          <div className="space-y-4">
            {resolvedScams.map((scam) => (
              <div key={scam.id} className="bg-white p-6 rounded-xl border border-gray-100 flex items-center justify-between gap-6 opacity-70 grayscale hover:grayscale-0 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-700">{scam.title}</h4>
                    <p className="text-xs text-gray-500">{scam.date} • Status: Selesai</p>
                  </div>
                </div>
                <button className="text-gray-400 hover:text-[#1E88E5] transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Resources Section */}
        <div className="bg-[#212121] rounded-3xl p-12 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#1E88E5] rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl opacity-20"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-8">Sumber Rasmi Malaysia</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: 'MCMC (SKMM)', desc: 'Lapor kandungan dalam talian yang tidak sah.', link: 'https://www.mcmc.gov.my' },
                { name: 'CyberSecurity Malaysia', desc: 'Pusat bantuan insiden siber nasional.', link: 'https://www.cybersecurity.my' },
                { name: 'PDRM CCID', desc: 'Jabatan Siasatan Jenayah Komersil PDRM.', link: 'https://ccid.rmp.gov.my' },
              ].map((res, idx) => (
                <a
                  key={idx}
                  href={res.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-800/50 p-8 rounded-2xl border border-gray-700 hover:border-[#1E88E5] transition-all group"
                >
                  <h4 className="text-xl font-bold mb-2 group-hover:text-[#1E88E5] transition-colors">{res.name}</h4>
                  <p className="text-gray-400 text-sm mb-6">{res.desc}</p>
                  <span className="text-[#1E88E5] text-xs font-bold flex items-center gap-1">
                    Lawati Laman Web
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScamAlerts;
