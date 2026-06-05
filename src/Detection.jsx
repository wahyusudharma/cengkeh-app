import React, { useState, useRef, useEffect } from 'react';
import { Camera, Trash2, Home, Plus, BookOpen, Image as ImageIcon, CheckCircle2 } from 'lucide-react';
import * as tf from '@tensorflow/tfjs';

export default function Detection({ setPage }) {
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [photoCaptured, setPhotoCaptured] = useState(null);
  const [loading, setLoading] = useState(false);
  const [model, setModel] = useState(null);
  const [prediction, setPrediction] = useState(null);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const loadAIModel = async () => {
      try {
        const loadedModel = await tf.loadGraphModel('/model_web/model.json');
        setModel(loadedModel);
        console.log("Model AI Graph berhasil dimuat!");
      } catch (err) {
        console.error("Gagal memuat model:", err);
      }
    };
    loadAIModel();
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setIsCameraOpen(true);
      setPhotoCaptured(null);
      setPrediction(null);
    } catch (err) {
      alert("Tidak bisa mengakses kamera.");
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      canvasRef.current.width = videoRef.current.videoWidth;
      canvasRef.current.height = videoRef.current.videoHeight;
      context.drawImage(videoRef.current, 0, 0, canvasRef.current.width, canvasRef.current.height);
      const imageData = canvasRef.current.toDataURL('image/jpeg');
      setPhotoCaptured(imageData);
      stopCamera();
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
      setIsCameraOpen(false);
    }
  };

  const handleImportClick = () => fileInputRef.current.click();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      stopCamera();
      setPrediction(null);
      const reader = new FileReader();
      reader.onloadend = () => setPhotoCaptured(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleDelete = () => {
    setPhotoCaptured(null);
    setIsCameraOpen(false);
    setPrediction(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleIdentification = async () => {
    if (!photoCaptured) return alert("Ambil foto dulu!");
    if (!model) return;

    setLoading(true);
    setPrediction(null);
    await new Promise(resolve => setTimeout(resolve, 500));

    try {
      const imageElement = document.getElementById('captured-image-for-tfjs');
      let tensor = tf.browser.fromPixels(imageElement);
      tensor = tf.image.resizeBilinear(tensor, [224, 224]); 
      tensor = tensor.div(tf.scalar(255.0));                
      tensor = tensor.expandDims(0);                         

      const predictions = await model.predict(tensor).data();
      const predictionArray = Array.from(predictions);
      const maxConfidence = Math.max(...predictionArray);
      const classIdx = predictionArray.indexOf(maxConfidence);

      const CLASS_NAMES = ['Cacar Daun', 'Daun Sehat', 'Embun Jelaga', 'Mati Pucuk']; 
      
      setPrediction({
        label: CLASS_NAMES[classIdx],
        accuracy: (maxConfidence * 100).toFixed(2)
      });

      tensor.dispose(); 
    } catch (error) {
      alert("Gagal mendeteksi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] max-w-md mx-auto relative pb-32 font-sans border-x border-gray-100 shadow-lg">
      
      <div className="bg-[#24571B] pt-12 pb-6 px-6 rounded-b-xl shadow-sm mb-6 text-center">
        <h1 className="text-[22px] font-bold text-white">CloveVision</h1>
      </div>

      <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />

      {/* Main Preview Area - Menggunakan #40802D & Teks/Icon Putih */}
      <div className="mx-6 bg-[#40802D] rounded-2xl p-6 flex flex-col items-center justify-center text-center min-h-[350px] shadow-inner relative overflow-hidden">
        {!isCameraOpen && !photoCaptured && (
          <div className="flex flex-col items-center cursor-pointer" onClick={startCamera}>
             <div className="bg-[#FFFFFF]/20 w-20 h-20 rounded-2xl flex items-center justify-center mb-4 shadow-sm">
              <Camera size={44} strokeWidth={2.5} className="text-white" />
            </div>
            <h2 className="text-white font-bold text-[18px] mb-1">Ambil Foto Daun</h2>
            <p className="text-white text-[13px] opacity-90">Arahkan Pada Daun Yang Bergejala</p>
          </div>
        )}

        <video ref={videoRef} autoPlay playsInline className={`w-full h-full object-cover absolute inset-0 rounded-2xl ${!isCameraOpen ? 'hidden' : 'block'}`} />

        {isCameraOpen && (
          <div className="absolute bottom-4 left-0 w-full flex justify-center z-10">
            <button onClick={capturePhoto} className="w-16 h-16 bg-white rounded-full border-4 border-[#24571B] shadow-lg active:scale-90 transition-transform" />
          </div>
        )}

        {photoCaptured && (
          <img id="captured-image-for-tfjs" src={photoCaptured} alt="Leaf" className="w-full h-full object-cover absolute inset-0 rounded-2xl" />
        )}
        <canvas ref={canvasRef} className="hidden"></canvas>
      </div>

      <div className="mx-6 mt-6 flex flex-col gap-4">
        <button onClick={handleImportClick} className="bg-[#40802D] text-white font-bold py-3 px-6 rounded-xl w-full shadow-sm flex items-center justify-center gap-2 active:scale-95 transition-transform">
          <div className="bg-white/20 p-1 rounded-md"><ImageIcon size={18} className="text-white" /></div>
          Import Foto
        </button>

        <div className="flex gap-4">
          <button onClick={handleDelete} className="bg-[#FFFFFF] border-2 border-[#24571B] p-3 rounded-xl shadow-sm active:scale-95 transition-all">
            <Trash2 size={24} className="text-[#24571B]" />
          </button>
          <button onClick={handleIdentification} disabled={loading || !model} className="flex-1 bg-[#24571B] text-white font-bold py-3 rounded-xl shadow-sm active:scale-95 transition-transform disabled:opacity-50">
            {loading ? "Menganalisis..." : "Mulai Identifikasi"}
          </button>
        </div>
      </div>

      {/* --- BAGIAN HASIL PREDIKSI (Dashed Placeholder dihilangkan sesuai request) --- */}
      <div className="mx-6 mt-6">
        {prediction && (
          <div className="bg-white border-2 border-[#24571B] rounded-2xl p-5 flex items-center gap-4 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-[#24571B]/10 p-3 rounded-full">
               <CheckCircle2 size={32} className="text-[#24571B]" />
            </div>
            <div>
              <p className="text-gray-500 text-[12px] font-semibold uppercase tracking-wider">Hasil Terdeteksi:</p>
              <h3 className="text-black font-extrabold text-[20px] leading-tight">{prediction.label}</h3>
              <p className="text-[#40802D] text-[14px] font-bold mt-0.5">Akurasi: {prediction.accuracy}%</p>
            </div>
          </div>
        )}
      </div>

      {/* NAVBAR: Plus Button Pop-Up Putih Aktif */}
      <div className="fixed bottom-0 w-full max-w-md bg-[#24571B] h-[72px] rounded-t-2xl flex justify-between items-center px-6 z-20 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <button onClick={() => setPage('home')} className="bg-[#FFFFFF]/20 p-3.5 rounded-xl shadow-sm"><Home size={28} strokeWidth={2} className="text-white" /></button>
        <button onClick={() => setPage('detection')} className="bg-[#FFFFFF] p-3.5 rounded-xl shadow-md -mt-12 border-4 border-[#FFFFFF]"><Plus size={32} strokeWidth={2.5} className="text-[#24571B]" /></button>
        <button onClick={() => setPage('information')} className="bg-[#FFFFFF]/20 p-3.5 rounded-xl shadow-sm"><BookOpen size={28} strokeWidth={2} className="text-white" /></button>
      </div>
    </div>
  );
}