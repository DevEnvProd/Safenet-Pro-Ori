import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Search, CheckCircle, XCircle, AlertTriangle, Info, Lock, Globe, ExternalLink, RefreshCcw } from 'lucide-react';
import { cn } from '../lib/utils';

const WebsiteSafetyChecker = () => {
  const [url, setUrl] = React.useState('');
  const [isChecking, setIsChecking] = React.useState(false);
  const [result, setResult] = React.useState<null | { safe: boolean; score: number; details: string[] }>(null);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    
    setIsChecking(true);
    setResult(null);
    
    // Simulated check
    setTimeout(() => {
      const isSafe = !url.includes('scam') && !url.includes('fake') && url.includes('https://');
      setResult({
        safe: isSafe,
        score: isSafe ? 95 : 20,
        details: isSafe 
          ? ['Sijil SSL Sah', 'Tiada laporan malware', 'Domain berumur > 1 tahun', 'Laman web rasmi dikesan']
          : ['Sijil SSL Tidak Sah atau Hilang', 'Dikesan dalam pangkalan data phishing', 'Domain baru didaftarkan', 'Menyamar sebagai entiti lain'],
      });
      setIsChecking(false);
    }, 2000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
          <Globe className="w-6 h-6 text-[#1E88E5]" />
        </div>
        <div>
          <h3 className="text-xl font-bold">Semak Keselamatan Laman Web</h3>
          <p className="text-gray-500 text-sm">Masukkan URL untuk menyemak risiko keselamatan.</p>
        </div>
      </div>

      <form onSubmit={handleCheck} className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-grow">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Contoh: https://www.maybank2u.com.my"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#1E88E5] focus:bg-white transition-all"
          />
        </div>
        <button
          type="submit"
          disabled={isChecking || !url}
          className="px-8 py-3 bg-[#1E88E5] text-white rounded-xl font-bold hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 min-w-[140px]"
        >
          {isChecking ? <RefreshCcw className="w-4 h-4 animate-spin" /> : 'Semak Sekarang'}
        </button>
      </form>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className={cn(
              "p-6 rounded-xl border",
              result.safe ? "bg-green-50 border-green-100" : "bg-red-50 border-red-100"
            )}
          >
            <div className="flex items-start gap-4 mb-6">
              {result.safe ? (
                <CheckCircle className="w-8 h-8 text-[#43A047] flex-shrink-0" />
              ) : (
                <XCircle className="w-8 h-8 text-[#E53935] flex-shrink-0" />
              )}
              <div>
                <h4 className={cn("text-lg font-bold mb-1", result.safe ? "text-green-800" : "text-red-800")}>
                  {result.safe ? 'Laman Web Ini Kelihatan Selamat' : 'Amaran: Laman Web Berisiko Tinggi'}
                </h4>
                <p className={cn("text-sm", result.safe ? "text-green-700" : "text-red-700")}>
                  Skor Keselamatan: <span className="font-bold">{result.score}/100</span>
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Butiran Analisis:</p>
              {result.details.map((detail, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                  <div className={cn("w-1.5 h-1.5 rounded-full", result.safe ? "bg-green-500" : "bg-red-500")}></div>
                  {detail}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const CasinoLicenseChecker = () => {
  const [licenseId, setLicenseId] = React.useState('');
  const [isChecking, setIsChecking] = React.useState(false);
  const [result, setResult] = React.useState<null | { valid: boolean; company: string; type: string; expiry: string }>(null);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!licenseId) return;
    
    setIsChecking(true);
    setResult(null);
    
    // Simulated check
    setTimeout(() => {
      const isValid = licenseId.toUpperCase().includes('PLATINUM') || licenseId === 'MY-888-2026';
      setResult({
        valid: isValid,
        company: isValid ? 'Platinum Global Entertainment Ltd' : 'Tidak Dijumpai',
        type: isValid ? 'International Gaming License (Verified)' : 'N/A',
        expiry: isValid ? '31 Disember 2028' : 'N/A',
      });
      setIsChecking(false);
    }, 2000);
  };

  return (
    <div className="bg-[#212121] text-white rounded-2xl shadow-xl p-8 border border-gray-800">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center">
          <Shield className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold">Sahkan Lesen Kasino</h3>
          <p className="text-gray-400 text-sm">Pastikan platform perjudian anda mempunyai lesen yang sah.</p>
        </div>
      </div>

      <form onSubmit={handleCheck} className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="Masukkan ID Lesen (Contoh: MY-888-2026)"
          value={licenseId}
          onChange={(e) => setLicenseId(e.target.value)}
          className="flex-grow px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-sm focus:outline-none focus:border-yellow-500 transition-all text-white"
        />
        <button
          type="submit"
          disabled={isChecking || !licenseId}
          className="px-8 py-3 bg-yellow-500 text-[#212121] rounded-xl font-bold hover:bg-yellow-400 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 min-w-[140px]"
        >
          {isChecking ? <RefreshCcw className="w-4 h-4 animate-spin" /> : 'Sahkan Lesen'}
        </button>
      </form>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={cn(
              "p-6 rounded-xl border-2",
              result.valid ? "bg-green-900/20 border-green-500/50" : "bg-red-900/20 border-red-500/50"
            )}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className={cn("p-3 rounded-full", result.valid ? "bg-green-500" : "bg-red-500")}>
                {result.valid ? <CheckCircle className="w-6 h-6 text-white" /> : <XCircle className="w-6 h-6 text-white" />}
              </div>
              <div>
                <h4 className={cn("text-lg font-bold", result.valid ? "text-green-400" : "text-red-400")}>
                  {result.valid ? 'Lesen Disahkan & Aktif' : 'Lesen Tidak Sah / Palsu'}
                </h4>
                {result.valid && <p className="text-xs text-green-300/70 uppercase tracking-widest font-bold">Verified Partner: Platinum Casino</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-800/50 p-4 rounded-lg">
                <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Syarikat</p>
                <p className="text-sm font-medium">{result.company}</p>
              </div>
              <div className="bg-gray-800/50 p-4 rounded-lg">
                <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Jenis Lesen</p>
                <p className="text-sm font-medium">{result.type}</p>
              </div>
              <div className="bg-gray-800/50 p-4 rounded-lg">
                <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Tarikh Tamat</p>
                <p className="text-sm font-medium">{result.expiry}</p>
              </div>
              <div className="bg-gray-800/50 p-4 rounded-lg flex items-center justify-center">
                <a href="#" className="text-yellow-500 text-xs font-bold flex items-center gap-1 hover:underline">
                  Lihat Sijil Penuh
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Tools = () => {
  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Alat Keselamatan Digital</h1>
          <p className="text-gray-600 text-lg">
            Gunakan alat percuma kami untuk menyemak keselamatan laman web, mengesahkan lesen, dan menguji kekuatan privasi anda.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <WebsiteSafetyChecker />
          <CasinoLicenseChecker />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Lock,
              title: 'Password Strength Tester',
              description: 'Uji kekuatan kata laluan anda terhadap serangan brute-force.',
              status: 'Akan Datang',
            },
            {
              icon: AlertTriangle,
              title: 'Data Breach Checker',
              description: 'Semak jika emel anda pernah terdedah dalam kebocoran data.',
              status: 'Akan Datang',
            },
            {
              icon: Info,
              title: 'Privacy Policy Analyzer',
              description: 'Ringkaskan dasar privasi laman web yang panjang dan rumit.',
              status: 'Akan Datang',
            },
          ].map((tool, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm opacity-70">
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-6">
                <tool.icon className="w-6 h-6 text-gray-400" />
              </div>
              <h3 className="text-lg font-bold mb-2">{tool.title}</h3>
              <p className="text-gray-500 text-sm mb-4">{tool.description}</p>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 bg-gray-50 px-3 py-1 rounded-full">
                {tool.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Tools;
