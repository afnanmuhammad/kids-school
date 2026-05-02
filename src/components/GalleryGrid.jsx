import React, { useState } from 'react';
import { X } from 'lucide-react';

const images = [
  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1587691592099-24045742c181?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1604881991720-f91add269bed?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1537655780520-1e392ead81f2?q=80&w=600&auto=format&fit=crop",
];

const GalleryGrid = () => {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
        {images.map((src, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedImg(src)}
            className="rounded-xl overflow-hidden aspect-square group cursor-pointer shadow-sm border border-gray-100 relative"
          >
            <img
              src={src}
              alt={`Gallery ${idx + 1}`}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-blue-900/0 group-hover:bg-blue-900/20 transition-all flex items-center justify-center">
              <span className="text-white opacity-0 group-hover:opacity-100 text-3xl font-bold transition-all transform translate-y-4 group-hover:translate-y-0">+</span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedImg && (
        <div 
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-10 animate-in fade-in duration-300"
          onClick={() => setSelectedImg(null)}
        >
          <button 
            className="absolute top-5 right-5 text-white hover:text-rose-400 transition-colors"
            onClick={() => setSelectedImg(null)}
          >
            <X size={40} />
          </button>
          <img 
            src={selectedImg} 
            alt="Enlarged" 
            className="max-w-full max-h-full rounded-2xl shadow-2xl object-contain animate-in zoom-in duration-300"
          />
        </div>
      )}
    </>
  );
};

export default GalleryGrid;
