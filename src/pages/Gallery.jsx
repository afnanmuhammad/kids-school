import React from 'react';
import GalleryGrid from '../components/GalleryGrid';

const Gallery = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold text-blue-900 mb-3">School Gallery</h1>
          <p className="text-gray-500 max-w-lg mx-auto">Happy moments at our school — captured with love. See how your children learn, play and grow!</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <GalleryGrid />
      </div>
    </div>
  );
};

export default Gallery;
