import React from 'react';
import { Camera, Grid3X3, Users, Award } from 'lucide-react';

const HeroSection: React.FC = () => {
  const stats = [
    // { icon: Camera, label: 'Photos', value: '1000+' },
    { icon: Grid3X3, label: 'Themes', value: '120+' },
    { icon: Users, label: 'Clients', value: '4000+' },
    { icon: Award, label: 'Awards', value: '1' }
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-14 sm:pt-16">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/public/ubho1.jpg"
          alt="Photography background"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/20 to-black/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 animate-fade-in leading-tight">
        
          <span className="block text-blue-400">Justin Kidzography</span>
        </h1>
        
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed">
        "Tiny Moments, Big Memories"
        </p>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 lg:gap-8 mt-8 sm:mt-12">
          {stats.map((stat, index) => (
            <div key={stat.label} className="text-center group">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 sm:p-4 md:p-6 transition-all duration-300 group-hover:bg-white/20 min-w-0">
                <stat.icon className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-blue-400 mx-auto mb-1 sm:mb-2" />
                <div className="text-lg sm:text-xl md:text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-gray-300 text-xs sm:text-sm truncate">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;