import React from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import FeatureCard from '../components/FeatureCard';
import ClassCard from '../components/ClassCard';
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
];

const classes = [
  { name: 'Play Group', age: 'Age 3 - 4', description: 'Fun activities to build confidence.', bgColor: 'bg-pink-50', emoji: '🧸' },
  { name: 'Nursery', age: 'Age 4 - 5', description: 'Learn with fun and play.', bgColor: 'bg-yellow-50', emoji: '🎨' },
  { name: 'KG', age: 'Age 5 - 6', description: 'Preparing kids for a bright future.', bgColor: 'bg-blue-50', emoji: '📚' },
  { name: 'Grade 1 - 5', age: 'Age 6+', description: 'Building strong basics for success.', bgColor: 'bg-green-50', emoji: '🎒' },
];

const SectionHeader = ({ title, subtitle, linkLabel, linkTo }) => (
  <div className="flex items-center justify-between mb-8">
    <div>
      <h2 className="text-2xl font-extrabold text-blue-900">{title}</h2>
      {subtitle && <p className="text-gray-500 text-sm mt-1">{subtitle}</p>}
    </div>
    {linkLabel && linkTo && (
      <Link to={linkTo} className="text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors">
        {linkLabel} →
      </Link>
    )}
  </div>
);

const Home = () => {
  return (
    <div>
      <HeroSection />

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Why Choose Us" subtitle="We provide the best for your children" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard
              icon="🛡️"
              title="Safe Environment"
              description="We provide a safe, clean and caring environment for kids."
              bgColor="bg-blue-100"
            />
            <FeatureCard
              icon="🎈"
              title="Fun Learning"
              description="Learning is more fun with activities, play and creativity."
              bgColor="bg-yellow-100"
            />
            <FeatureCard
              icon="👩‍🏫"
              title="Qualified Teachers"
              description="Our teachers are experienced, caring and child-friendly."
              bgColor="bg-pink-100"
            />
          </div>
        </div>
      </section>

      {/* Our Classes */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Our Classes" linkLabel="View All Classes" linkTo="/classes" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {classes.map((cls, idx) => (
              <div key={idx} className={`${cls.bgColor} rounded-2xl p-5 hover:shadow-md transition-all hover:-translate-y-1`}>
                <h3 className="text-base font-extrabold text-blue-900 mb-1">{cls.name}</h3>
                <p className="text-xs font-bold text-gray-400 mb-3">{cls.age}</p>
                <p className="text-gray-600 text-sm mb-4">{cls.description}</p>
                <div className="text-4xl text-center">{cls.emoji}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Teachers */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Our Teachers" linkLabel="View All Teachers" linkTo="/teachers" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teachers.map((t, i) => (
              <TeacherCard key={i} {...t} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
