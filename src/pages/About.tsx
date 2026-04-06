import React from 'react';
import { motion } from 'motion/react';
import { Shield, Users, Mail, Phone, MapPin, Globe, CheckCircle, ArrowRight, Heart, Target, Eye, Info } from 'lucide-react';
import { cn } from '../lib/utils';

const About = () => {
  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto mb-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <Shield className="w-4 h-4" />
            Mengenai Safenet Pro
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Misi Kami: Menjadikan Malaysia Lebih Selamat Dalam Talian
          </h1>
          <p className="text-gray-600 text-xl leading-relaxed">
            Safenet Pro adalah platform pendidikan bebas yang dikendalikan oleh pakar keselamatan siber untuk membantu rakyat Malaysia melindungi diri daripada ancaman digital.
          </p>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {[
            { icon: Target, title: 'Misi Kami', desc: 'Menyediakan maklumat yang tepat, terkini, dan mudah difahami tentang keselamatan siber untuk semua lapisan masyarakat Malaysia.', color: 'bg-blue-100 text-blue-600' },
            { icon: Eye, title: 'Visi Kami', desc: 'Mewujudkan komuniti digital Malaysia yang celik keselamatan, di mana setiap individu boleh melayari internet tanpa rasa takut.', color: 'bg-green-100 text-green-600' },
            { icon: Heart, title: 'Nilai Kami', desc: 'Integriti, ketelusan, dan komitmen terhadap keselamatan pengguna adalah teras kepada segala yang kami lakukan.', color: 'bg-red-100 text-red-600' },
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 text-center">
              <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-8", item.color)}>
                <item.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Team Section (Fictional) */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Pasukan Pakar Kami</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Gabungan pengalaman dalam keselamatan siber, perbankan digital, dan undang-undang teknologi.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { name: 'Ahmad Cyber', role: 'Ketua Keselamatan Siber', img: 'https://picsum.photos/seed/ahmad/300/300' },
              { name: 'Sarah Tech', role: 'Pakar Privasi Data', img: 'https://picsum.photos/seed/sarah/300/300' },
              { name: 'Zul Security', role: 'Penyiasat Penipuan', img: 'https://picsum.photos/seed/zul/300/300' },
              { name: 'Lina Digital', role: 'Pakar Keselamatan Kanak-kanak', img: 'https://picsum.photos/seed/lina/300/300' },
            ].map((member, idx) => (
              <div key={idx} className="text-center group">
                <div className="relative mb-6 inline-block">
                  <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-lg group-hover:border-[#1E88E5] transition-colors">
                    <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute bottom-2 right-2 w-10 h-10 bg-[#1E88E5] rounded-full flex items-center justify-center text-white shadow-md">
                    <Shield className="w-5 h-5" />
                  </div>
                </div>
                <h4 className="text-xl font-bold mb-1">{member.name}</h4>
                <p className="text-gray-500 text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-12 bg-[#212121] text-white">
            <h2 className="text-3xl font-bold mb-8">Hubungi Kami</h2>
            <p className="text-gray-400 mb-12">
              Ada soalan tentang keselamatan digital atau ingin melaporkan scam? Pasukan kami sedia membantu.
            </p>
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center">
                  <Mail className="w-6 h-6 text-[#1E88E5]" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">Emel</p>
                  <p className="text-lg font-medium">hello@safenet.my</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center">
                  <Phone className="w-6 h-6 text-[#1E88E5]" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">Telefon</p>
                  <p className="text-lg font-medium">+60 3-1234 5678</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-[#1E88E5]" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">Lokasi</p>
                  <p className="text-lg font-medium">Kuala Lumpur, Malaysia</p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 p-12">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Nama Penuh</label>
                  <input type="text" placeholder="Ahmad Ali" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#1E88E5] transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Emel</label>
                  <input type="email" placeholder="ahmad@example.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#1E88E5] transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Subjek</label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#1E88E5] transition-all bg-white">
                  <option>Pertanyaan Umum</option>
                  <option>Lapor Scam</option>
                  <option>Kerjasama & Perkongsian</option>
                  <option>Masalah Teknikal</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Mesej</label>
                <textarea rows={4} placeholder="Bagaimana kami boleh membantu anda?" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#1E88E5] transition-all resize-none"></textarea>
              </div>
              <button className="w-full py-4 bg-[#1E88E5] text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100">
                Hantar Mesej
              </button>
            </form>
          </div>
        </div>

        {/* Disclaimer Section */}
        <div className="mt-24 p-8 bg-gray-100 rounded-2xl border border-gray-200">
          <div className="flex items-start gap-4">
            <Info className="w-6 h-6 text-gray-400 flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-bold text-gray-700 mb-2">Penafian Penting</h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                Maklumat yang disediakan di Safenet Pro adalah untuk tujuan pendidikan dan kesedaran sahaja. Walaupun kami berusaha untuk memberikan maklumat yang tepat dan terkini, kami tidak memberikan sebarang jaminan atau representasi tentang kesempurnaan atau ketepatan kandungan. Kami tidak bertanggungjawab ke atas sebarang kerugian atau kerosakan yang timbul daripada penggunaan maklumat di laman web ini. Sentiasa berunding dengan pakar profesional untuk nasihat keselamatan siber yang khusus.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
