import React from 'react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-br from-pink-50 via-yellow-50 to-blue-50 relative overflow-hidden py-12 md:py-20">
      {/* Decorative circles */}
      <div className="absolute top-10 right-0 w-72 h-72 bg-yellow-200 rounded-full opacity-40 blur-3xl -z-0"></div>
      <div className="absolute bottom-0 left-0 w-56 h-56 bg-pink-200 rounded-full opacity-40 blur-3xl -z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left: Text */}
          <div>
            {/* Decorative icons */}
            <div className="flex gap-3 mb-4">
              <span className="text-2xl animate-bounce">✏️</span>
              <span className="text-2xl animate-bounce" style={{ animationDelay: '0.3s' }}>✈️</span>
            </div>
            <p className="text-gray-600 font-semibold text-lg mb-1">Welcome to</p>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-3">
              <span className="text-rose-500">Little</span>{' '}
              <span className="text-yellow-400">Stars</span>{' '}
              <span className="text-blue-800">School</span>
            </h1>
            <h2 className="text-2xl font-extrabold text-blue-900 mb-4">Learning with Fun</h2>
            <p className="text-gray-500 text-base mb-8 max-w-md">
              A happy place where children learn, explore and grow together with joy.
            </p>
            <div className="flex gap-4">
              <Link
                to="/contact"
                className="flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white font-bold px-7 py-3 rounded-full shadow-lg transition-all hover:-translate-y-0.5"
              >
                Enroll Now <span>›</span>
              </Link>
              <Link
                to="/about"
                className="flex items-center gap-2 bg-white text-blue-900 border-2 border-gray-100 font-bold px-7 py-3 rounded-full shadow-md transition-all hover:-translate-y-0.5"
              >
                Learn More
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-10">
              <div className="text-center">
                <div className="text-2xl font-extrabold text-blue-900">500+</div>
                <div className="text-xs text-gray-500 font-semibold">Happy Students</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-extrabold text-blue-900">20+</div>
                <div className="text-xs text-gray-500 font-semibold">Teachers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-extrabold text-blue-900">15+</div>
                <div className="text-xs text-gray-500 font-semibold">Years Exp.</div>
              </div>
            </div>
          </div>

          {/* Right: Illustration */}
          <div className="flex justify-center relative">
            <div className="relative">
              {/* Sun */}
              <div className="absolute -top-4 right-10 w-24 h-24 bg-yellow-300 rounded-full opacity-80 blur-sm"></div>
              {/* Main illustration box */}
              <div className="bg-white/60 backdrop-blur-sm rounded-3xl shadow-2xl p-4 relative z-10 border border-white">
                <img
                  src="https://images.unsplash.com/photo-1604881991720-f91add269bed?q=80&w=700&auto=format&fit=crop"
                  alt="Happy kids learning"
                  className="w-full max-w-sm rounded-2xl object-cover h-72"
                />
                {/* Floating badge */}
                <div className="absolute -bottom-4 -left-4 bg-white shadow-xl rounded-2xl px-4 py-2 flex items-center gap-2">
                  <span className="text-2xl">🎓</span>
                  <div>
                    <div className="font-extrabold text-blue-900 text-xs">Best School</div>
                    <div className="text-gray-400 text-[10px]">Award 2024</div>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 bg-yellow-400 shadow-xl rounded-2xl px-4 py-2 flex items-center gap-2">
                  <span className="text-xl">⭐</span>
                  <span className="font-extrabold text-white text-xs">4.9 Rating</span>
                </div>
              </div>
              {/* Floating emoji */}
              <div className="absolute bottom-10 -right-6 bg-white p-2 rounded-xl shadow-lg text-2xl animate-bounce" style={{ animationDelay: '0.5s' }}>🎨</div>
              <div className="absolute top-10 -left-6 bg-white p-2 rounded-xl shadow-lg text-2xl animate-bounce">📚</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
