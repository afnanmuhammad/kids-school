import React from 'react';

const TeacherCard = ({ name, subject, bio, image }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all hover:-translate-y-1">
      <div className="w-full h-44 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover object-top"
        />
      </div>
      <div className="p-4">
        <h3 className="font-extrabold text-blue-900 text-base">{name}</h3>
        <p className="text-rose-500 font-bold text-sm mb-2">{subject}</p>
        <p className="text-gray-500 text-sm leading-relaxed">{bio}</p>
      </div>
    </div>
  );
};

export default TeacherCard;
