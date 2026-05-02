import React from 'react';

const FeatureCard = ({ icon, title, description, bgColor }) => {
  return (
    <div className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all hover:-translate-y-1">
      <div className={`w-16 h-16 ${bgColor || 'bg-blue-100'} rounded-full flex items-center justify-center text-3xl mb-4 shadow`}>
        {icon}
      </div>
      <h3 className="text-base font-extrabold text-blue-900 mb-2">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
    </div>
  );
};

export default FeatureCard;
