import React from 'react';
import { Home, Plus, BookOpen } from 'lucide-react';

// 1. IMPORT SEMUA GAMBAR SPESIFIK DARI FOLDER ASSETS
import cacarDaunImg from './assets/cacar_daun.jpg';
import embunJelagaImg from './assets/embun_jelaga.jpg';
import matiPucukImg from './assets/mati_pucuk.jpg';
import daunSehatImg from './assets/daun_sehat.jpg';

export default function Information({ setPage }) {
  // 2. MASUKKAN VARIABEL GAMBAR KE MASING-MASING KONTEKS PENYAKIT
  const diseases = [
    {
      name: "Cacar Daun",
      desc: "Gejala berupa bercak merah kecoklatan yang menonjol pada permukaan daun. Disebabkan oleh jamur Phyllosticta sp.",
      image: cacarDaunImg
    },
    {
      name: "Embun Jelaga",
      desc: "Terdapat lapisan hitam seperti jelaga pada permukaan daun yang menghalangi fotosintesis. Disebabkan oleh jamur Capnodium sp.",
      image: embunJelagaImg
    },
    {
      name: "Mati Pucuk",
      desc: "Pucuk daun mengering, layu, dan berwarna kecoklatan hingga hitam. Sering dipicu oleh infeksi jamur atau stres lingkungan.",
      image: matiPucukImg
    },
    {
      name: "Daun Sehat",
      desc: "Daun berwarna hijau segar, permukaan halus tanpa bercak, dan tidak menunjukkan tanda-tanda infeksi jamur atau hama.",
      image: daunSehatImg
    }
  ];

  return (
    <div className="min-h-screen bg-[#FFFFFF] max-w-md mx-auto relative pb-28 font-sans border-x border-gray-100 shadow-lg">
      
      <div className="bg-[#24571B] pt-12 pb-6 px-6 rounded-b-xl shadow-sm mb-6 text-center">
        <h1 className="text-[22px] font-bold text-white">CloveVision</h1>
      </div>

      <div className="px-6 flex flex-col gap-4">
        {diseases.map((item, index) => (
          <div key={index} className="bg-[#40802D] rounded-xl p-4 flex gap-4 shadow-sm items-start">
            
            {/* 3. DYNAMIC IMAGE: Menggunakan src dari masing-masing item.image */}
            <div className="w-20 h-20 bg-white rounded-lg flex-shrink-0 overflow-hidden shadow-sm flex items-center justify-center">
               <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            </div>
            
            <div className="flex-1">
              <h2 className="font-bold text-[16px] text-white mb-1">{item.name}</h2>
              <p className="text-[11px] text-white opacity-90 leading-tight">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* NAVBAR INFORMASI */}
      <div className="fixed bottom-0 w-full max-w-md bg-[#24571B] h-[72px] rounded-t-2xl flex justify-between items-center px-6 z-10">
        <button 
          onClick={() => setPage('home')}
          className="bg-[#FFFFFF]/20 p-3.5 rounded-xl shadow-sm"
        >
          <Home size={32} strokeWidth={2} className="text-white" />
        </button>
        <button 
          onClick={() => setPage('detection')}
          className="bg-[#FFFFFF]/20 p-3.5 rounded-xl shadow-sm"
        >
          <Plus size={32} strokeWidth={2.5} className="text-white" />
        </button>
        <button 
          onClick={() => setPage('information')}
          className="bg-[#FFFFFF] p-3.5 rounded-xl shadow-md -mt-12"
        >
          <BookOpen size={32} strokeWidth={2.5} className="text-[#24571B]" />
        </button>
      </div>
    </div>
  );
}