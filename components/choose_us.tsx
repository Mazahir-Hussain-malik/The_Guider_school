import React from 'react';
import { Users, Award, Shield, Laptop, BookOpen, Star } from 'lucide-react';

const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: Users,
      title: 'Qualified Teachers',
      description: 'Experienced and dedicated faculty committed to student success.',
    },
    {
      icon: Award,
      title: 'Quality Education',
      description: 'Comprehensive curriculum meeting national and international standards.',
    },
    {
      icon: Shield,
      title: 'Discipline',
      description: 'Strong emphasis on character building and ethical conduct.',
    },
    {
      icon: Laptop,
      title: 'Modern Learning',
      description: 'Integration of technology in classrooms for enhanced learning.',
    },
    {
      icon: BookOpen,
      title: 'Moral & Islamic Values',
      description: 'Education rooted in Islamic principles and moral excellence.',
    },
    {
      icon: Star,
      title: 'Proven Results',
      description: 'Consistent outstanding performance in board examinations.',
    },
  ];

  const stats = [
    { value: '1000+', label: 'Students' },
    { value: '98%', label: 'Pass Rate' },
    { value: '50+', label: 'Expert Teachers' },
  ];

  return (
    <section className="w-full bg-gradient-to-b from-gray-50 to-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <svg
              className="w-4 h-4"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            Why Choose Us
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            What Makes Guiders{' '}
            <span className="text-blue-900">Different</span>
          </h2>

          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            We combine academic excellence with moral values to nurture well-rounded individuals.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 bg-blue-900 rounded-xl flex items-center justify-center mb-6">
                <feature.icon className="w-7 h-7 text-white" strokeWidth={2} />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 rounded-3xl p-12 text-center shadow-xl">
          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Join Our Community of Excellence
          </h3>

          <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-8">
            Over 1,000 students trust The Guiders for their educational journey. Be part of our success story.
          </p>

          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-blue-800/50 backdrop-blur-sm px-6 py-3 rounded-full border border-blue-700/50"
              >
                <span className="text-orange-400 font-bold text-xl sm:text-2xl">
                  {stat.value}
                </span>
                <span className="text-blue-100 ml-2 text-sm sm:text-base">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;