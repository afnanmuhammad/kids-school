import React from 'react';

const ClassCard = ({ name, age, description, image, bgColor }) => {
  return (
    <div className={`${bgColor || 'bg-blue-50'} rounded-2xl p-5 hover:shadow-md transition-all hover:-translate-y-1 flex flex-col items-start`}>
      <h3 className="text-base font-extrabold text-blue-900 mb-1">{name}</h3>
      <span className="text-xs font-bold text-gray-500 mb-3">{age}</span>
      <p className="text-gray-600 text-sm mb-4 flex-1">{description}</p>
      {image && (
        <div className="w-full flex justify-center mt-2">
          <img src={image} alt={name} className="h-24 object-contain" />
        </div>
      )}
    </div>
  );
};

export default ClassCard;
