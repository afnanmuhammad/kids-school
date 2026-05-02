import React from 'react';

const classes = [
  {
    name: 'Play Group',
    age: 'Age 3 – 4',
    description: 'Introduction to school life through fun play, songs, and basic social skills. We help children adjust to a group setting with care and love.',
    bgColor: 'bg-pink-50',
    border: 'border-pink-200',
    emoji: '🧸',
    badge: 'bg-pink-100 text-pink-700',
  },
  {
    name: 'Nursery',
    age: 'Age 4 – 5',
    description: 'Alphabet, numbers, shapes, and colors introduced through engaging stories, art, and hands-on activities that spark curiosity.',
    bgColor: 'bg-yellow-50',
    border: 'border-yellow-200',
    emoji: '🎨',
    badge: 'bg-yellow-100 text-yellow-700',
  },
  {
    name: 'KG',
    age: 'Age 5 – 6',
    description: 'Preparing kids for primary education with reading, writing, basic math, and developing critical thinking skills through exploration.',
    bgColor: 'bg-blue-50',
    border: 'border-blue-200',
    emoji: '📚',
    badge: 'bg-blue-100 text-blue-700',
  },
  {
    name: 'Grade 1 – 5',
    age: 'Age 6+',
    description: 'A comprehensive primary curriculum covering English, Math, Science, Social Studies, and Arts for well-rounded development.',
    bgColor: 'bg-green-50',
    border: 'border-green-200',
    emoji: '🎒',
    badge: 'bg-green-100 text-green-700',
  },
];

const Classes = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-50 to-blue-50 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold text-blue-900 mb-3">Our Classes</h1>
          <p className="text-gray-500 max-w-lg mx-auto">We offer classes for all age groups, designed to nurture every child's unique potential.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {classes.map((cls, idx) => (
            <div key={idx} className={`${cls.bgColor} border-2 ${cls.border} rounded-3xl p-8 hover:shadow-lg transition-all hover:-translate-y-1`}>
              <div className="flex items-start gap-5">
                <div className="text-5xl">{cls.emoji}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-xl font-extrabold text-blue-900">{cls.name}</h2>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${cls.badge}`}>{cls.age}</span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{cls.description}</p>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-white/70">
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-white/70 rounded-xl py-2">
                    <div className="text-sm font-extrabold text-blue-900">20</div>
                    <div className="text-[10px] text-gray-500">Max Students</div>
                  </div>
                  <div className="bg-white/70 rounded-xl py-2">
                    <div className="text-sm font-extrabold text-blue-900">5 days</div>
                    <div className="text-[10px] text-gray-500">Per Week</div>
                  </div>
                  <div className="bg-white/70 rounded-xl py-2">
                    <div className="text-sm font-extrabold text-blue-900">8 AM</div>
                    <div className="text-[10px] text-gray-500">Start Time</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Classes;
