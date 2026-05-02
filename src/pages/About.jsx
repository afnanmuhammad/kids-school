import React from 'react';

const About = () => {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-blue-50 to-pink-50 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold text-blue-900 mb-3">About Our School</h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            Little Stars School is where children learn, grow and build friendships with love and care.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <div className="rounded-3xl overflow-hidden shadow-lg border-4 border-yellow-200">
            <img
              src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800&auto=format&fit=crop"
              alt="School"
              className="w-full h-80 object-cover"
            />
          </div>
          {/* Text */}
          <div>
            <h2 className="text-2xl font-extrabold text-blue-900 mb-4">Our Story</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Little Stars School was founded with a dream: to create a warm and safe place where every child can explore, learn, and shine. We believe that the early years of a child's life are the most important, and we are committed to making them count.
            </p>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100">
                <div className="text-2xl mb-2">🎯</div>
                <h3 className="font-extrabold text-blue-900 mb-2">Our Mission</h3>
                <p className="text-gray-600 text-sm">To provide quality education and build a strong foundation for children.</p>
              </div>
              <div className="bg-pink-50 rounded-2xl p-5 border border-pink-100">
                <div className="text-2xl mb-2">👁️</div>
                <h3 className="font-extrabold text-blue-900 mb-2">Our Vision</h3>
                <p className="text-gray-600 text-sm">To make happy, brilliant and responsible future leaders.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-gray-50 rounded-3xl p-8 md:p-12">
          <h2 className="text-2xl font-extrabold text-blue-900 mb-6">Why Choose Our School</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              'Safe and friendly environment',
              'Experienced and caring teachers',
              'Fun and interactive learning',
              'Focus on overall development',
              'Modern classrooms & resources',
              'Regular parent updates',
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-white text-xs font-bold shrink-0">✓</div>
                <span className="text-gray-700 font-medium text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
