import React from 'react';
import TeacherCard from '../components/TeacherCard';

const teachers = [
  {
    name: 'Sarah Johnson',
    subject: 'English Teacher',
    bio: 'Loving and dedicated teacher with 5+ years of experience.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
  },
  {
    name: 'Michael Brown',
    subject: 'Math Teacher',
    bio: 'Makes math easy and fun for kids.',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=400&auto=format&fit=crop',
  },
  {
    name: 'Emily Davis',
    subject: 'Art Teacher',
    bio: 'Encourages creativity and imagination.',
    image: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?q=80&w=400&auto=format&fit=crop',
  },
  {
    name: 'James Wilson',
    subject: 'Science Teacher',
    bio: 'Brings science to life with fun experiments.',
    image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=400&auto=format&fit=crop',
  },
  {
    name: 'Olivia Martinez',
    subject: 'Music Teacher',
    bio: 'Inspires children to express themselves through music.',
    image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?q=80&w=400&auto=format&fit=crop',
  },
  {
    name: 'David Lee',
    subject: 'PE Teacher',
    bio: 'Keeps kids active, healthy and energetic.',
    image: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=400&auto=format&fit=crop',
  },
];

const Teachers = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-50 to-yellow-50 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold text-blue-900 mb-3">Our Teachers</h1>
          <p className="text-gray-500 max-w-lg mx-auto">Our teachers are our strength — passionate, experienced, and dedicated to every child's growth.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {teachers.map((teacher, idx) => (
            <TeacherCard key={idx} {...teacher} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Teachers;
