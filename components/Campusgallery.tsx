import React from 'react';
import { Image } from 'lucide-react';

const CampusGallery: React.FC = () => {
  const galleryItems = [
    {
      id: 1,
      title: 'Campus Main Building',
      size: 'large', // Takes full left column
    },
    {
      id: 2,
      title: 'Science Laboratory',
      size: 'medium', // Top right
    },
    {
      id: 3,
      title: 'Annual Sports Day',
      size: 'medium', // Middle right
    },
    {
      id: 4,
      title: 'Modern Classrooms',
      size: 'small', // Bottom row left
    },
    {
      id: 5,
      title: 'Science Exhibition',
      size: 'small', // Bottom row center
    },
    {
      id: 6,
      title: 'Library',
      size: 'small', // Bottom row right
    },
  ];

  return (
    <section className="w-full bg-gray-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-900 px-4 py-2 rounded-lg text-sm font-medium mb-4">
            <Image className="w-4 h-4" />
            Photo Gallery
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Glimpse of
            <br />
            <span className="text-blue-900">Our Campus</span>
          </h2>
          
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Explore our state-of-the-art facilities, vibrant events, and memorable moments.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 mb-8">
          {/* Large Image - Campus Main Building */}
          <div className="lg:col-span-7 lg:row-span-2 relative group">
            <div className="relative h-80 md:h-96 lg:h-full bg-gradient-to-br from-blue-100 via-gray-100 to-yellow-50 rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
              {/* Placeholder for image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-200/60 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <Image className="w-8 h-8 text-blue-700" />
                  </div>
                  <p className="text-gray-600 font-medium">Campus Main Building</p>
                </div>
              </div>
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"></div>
            </div>
          </div>

          {/* Medium Image - Science Laboratory */}
          <div className="lg:col-span-5 relative group">
            <div className="relative h-64 md:h-80 lg:h-64 bg-gradient-to-br from-purple-50 via-blue-50 to-yellow-50 rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-14 h-14 bg-blue-200/60 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Image className="w-7 h-7 text-blue-700" />
                  </div>
                  <p className="text-gray-600 font-medium">Science Laboratory</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"></div>
            </div>
          </div>

          {/* Medium Image - Annual Sports Day */}
          <div className="lg:col-span-5 relative group">
            <div className="relative h-64 md:h-80 lg:h-64 bg-gradient-to-br from-blue-50 via-gray-50 to-yellow-100 rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-14 h-14 bg-blue-200/60 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Image className="w-7 h-7 text-blue-700" />
                  </div>
                  <p className="text-gray-600 font-medium">Annual Sports Day</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"></div>
            </div>
          </div>

          {/* Small Images Bottom Row */}
          <div className="lg:col-span-4 relative group">
            <div className="relative h-64 bg-gradient-to-br from-gray-100 via-blue-50 to-yellow-50 rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-200/60 rounded-xl flex items-center justify-center mx-auto mb-2">
                    <Image className="w-6 h-6 text-blue-700" />
                  </div>
                  <p className="text-gray-600 font-medium text-sm">Modern Classrooms</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"></div>
            </div>
          </div>

          <div className="lg:col-span-4 relative group">
            <div className="relative h-64 bg-gradient-to-br from-blue-100 via-purple-50 to-yellow-50 rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-200/60 rounded-xl flex items-center justify-center mx-auto mb-2">
                    <Image className="w-6 h-6 text-blue-700" />
                  </div>
                  <p className="text-gray-600 font-medium text-sm">Science Exhibition</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"></div>
            </div>
          </div>

          <div className="lg:col-span-4 relative group">
            <div className="relative h-64 bg-gradient-to-br from-yellow-50 via-blue-50 to-gray-100 rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-200/60 rounded-xl flex items-center justify-center mx-auto mb-2">
                    <Image className="w-6 h-6 text-blue-700" />
                  </div>
                  <p className="text-gray-600 font-medium text-sm">Library</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"></div>
            </div>
          </div>
        </div>

        {/* View Full Gallery Button */}
        <div className="text-center">
          <button className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <Image className="w-5 h-5" />
            View Full Gallery
          </button>
        </div>
      </div>
    </section>
  );
};

export default CampusGallery;