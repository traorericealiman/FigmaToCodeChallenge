import React from 'react';

const Hero = () => {
  return (
    <section className="min-h-screen bg-gradient-to-b from-[#1a1b2e] to-[#16213e] pt-20 pb-0 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            All your business<br />
            <span className="text-white">
              expenses in one place.
            </span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-4 leading-relaxed">
            Your one-stop finance empower platform.
          </p>
          <p className="text-lg text-gray-400 mb-12">
            Manage all your business expenses with our supafast app.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-8 py-4 rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl hover:shadow-purple-500/25 font-medium">
              Get a Free Demo
            </button>
            <button className="text-gray-300 hover:text-white transition-all duration-300 border border-gray-600 hover:border-purple-400 px-8 py-4 rounded-lg hover:scale-105 hover:shadow-lg font-medium">
              See Pricing
            </button>
          </div>
        </div>

        {/* Dashboard Image */}
        <div className="relative">
          <div className="relative animate-in slide-in-from-bottom duration-1200 delay-1300">
            <img 
              src="/DashbardHero.svg" 
              alt="Dashboard Interface" 
              className="w-[1200px] h-auto mx-auto drop-shadow-2xl hover:scale-105 transition-transform duration-700 ease-out"
              style={{
                borderRadius: '11.79px',
                maxWidth: 'none'
              }}
            />
            {/* Glow effect behind the dashboard */}
            <div className="absolute inset-0 bg-gradient-to-t from-purple-500/30 to-blue-500/20 filter blur-xl -z-10 transform scale-110 animate-pulse" style={{ borderRadius: '11.79px' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;