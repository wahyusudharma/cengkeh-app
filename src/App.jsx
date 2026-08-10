import React, { useState } from 'react';
import { ZoomIn, Home, Plus, BookOpen } from 'lucide-react';
import Detection from './Detection';
import Information from './Information';

export default function App() {
  const [page, setPage] = useState('home');

  if (page === 'detection') {
    return <Detection setPage={setPage} />;
  }

  if (page === 'information') {
    return <Information setPage={setPage} />;
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF] max-w-md mx-auto relative pb-28 font-sans border-x border-gray-100 shadow-lg">
      
      {/* Header - Menggunakan #24571B & Teks Putih */}
      <div className="bg-[#24571B] pt-12 pb-6 px-6 rounded-b-xl shadow-sm mb-6 text-center">
        <h1 className="text-[22px] font-bold text-white">CloveVision</h1>
      </div>

      {/* Main Detection Card - Menggunakan #40802D & Teks/Icon Putih */}
      <div className="mx-6 bg-[#40802D] rounded-xl p-8 flex flex-col items-center text-center">
        <div className="bg-[#FFFFFF]/20 w-24 h-24 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
          <ZoomIn size={48} strokeWidth={3} className="text-white" />
        </div>
        
        <p className="text-white font-medium mb-6 text-[15px] leading-snug">
          Identifikasi Penyakit Daun<br />
          Cengkeh Sekarang
        </p>
        
        <button 
          onClick={() => setPage('detection')}
          className="bg-[#FFFFFF] text-[#24571B] font-bold py-3.5 px-6 rounded-xl w-full shadow-sm active:scale-95 transition-transform"
        >
          Mulai Deteksi
        </button>
      </div>

      {/* Info Cards - Diisi Konteks Akurasi 79% & Metode MobileNet V2 */}
      <div className="flex gap-4 mx-6 mt-6">
        <div className="flex-1 bg-[#40802D] rounded-xl p-4 min-h-[100px]">
          <h2 className="font-bold text-[15px] text-white">Akurasi</h2>
          <p className="text-white text-[24px] font-bold mt-1">80%</p>
        </div>
        <div className="flex-1 bg-[#40802D] rounded-xl p-4 min-h-[100px]">
          <h2 className="font-bold text-[15px] text-white">Metode</h2>
          <p className="text-white text-[16px] font-bold mt-2 leading-tight">MobileNet V2</p>
        </div>
      </div>

      {/* Location Card */}
      <div className="mx-6 mt-4 bg-[#40802D] rounded-xl p-4 min-h-[100px]">
        <h2 className="font-bold text-[14px] text-white">Lokasi Penelitian</h2>
        <p className="text-[14px] text-white mt-1">
          Desa Tajun, Kubutambahan, Buleleng
        </p>
      </div>

      {/* Bottom Navbar - Menggunakan #24571B & Navigasi Transparan/Putih */}
      <div className="fixed bottom-0 w-full max-w-md bg-[#24571B] h-[72px] rounded-t-2xl flex justify-between items-center px-6 z-10">
        
        {/* Home Button (Active/Elevated Pop-up Putih) */}
        <button 
          onClick={() => setPage('home')}
          className="bg-[#FFFFFF] p-3.5 rounded-xl shadow-md -mt-12"
        >
          <Home size={32} strokeWidth={2} className="text-[#24571B]" />
        </button>
        
        {/* Add Button (Tembus pandang / tidak aktif) */}
        <button 
          onClick={() => setPage('detection')}
          className="bg-[#FFFFFF]/20 p-3.5 rounded-xl shadow-sm"
        >
          <Plus size={32} strokeWidth={2.5} className="text-white" />
        </button>
        
        {/* Book Button (Tembus pandang / tidak aktif) */}
        <button 
          onClick={() => setPage('information')}
          className="bg-[#FFFFFF]/20 p-3.5 rounded-xl shadow-sm"
        >
          <BookOpen size={32} strokeWidth={2} className="text-white" />
        </button>
        
      </div>
    </div>
  );
}