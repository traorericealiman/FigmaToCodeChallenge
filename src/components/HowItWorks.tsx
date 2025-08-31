import React from 'react';

const HowItWorks = () => {
  const steps = [
    {
      title: "Register your Spend.In account.",
      image: "/HowItWorks/workOne.svg"
    },
    {
      title: "Fill in the list of your business expenses.",
      image: "/HowItWorks/workTwo.svg"
    },
    {
      title: "Done, let's continue the work.",
      image: "/HowItWorks/workTree.svg"
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden" style={{ backgroundColor: '#0d121f' }}>
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-purple-500 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-blue-500 rounded-full filter blur-2xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-in fade-in duration-1000">
          <p className="text-purple-400 font-semibold text-sm uppercase tracking-wide mb-4 animate-in slide-in-from-top duration-800 delay-200">HOW IT WORKS</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 animate-in slide-in-from-bottom duration-1000 delay-400">
            Few Easy Steps and Done
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed animate-in slide-in-from-bottom duration-1000 delay-600">
            In just few easy steps, you are all set to manage your business finances.<br />
            Manage all expenses with Spend.In all in one place.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 mb-16">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center animate-in fade-in duration-1000" style={{ animationDelay: `${800 + index * 200}ms` }}>
              <div className="mb-6">
                <img 
                  src={step.image} 
                  alt={step.title} 
                  style={{
                    width: '944px',
                    height: '309px',
                    opacity: 1
                  }}
                  className="mx-auto transform transition-all duration-500 hover:scale-105 hover:-translate-y-2 cursor-pointer"
                />
              </div>
              {/* Texte centré sous l'image */}
              <h3 className="text-lg font-semibold text-white text-center transition-colors duration-300 max-w-xs">{step.title}</h3>
            </div>
          ))}
        </div>

        <div className="text-center animate-in fade-in duration-1000 delay-1400">
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-8 py-3 rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-xl hover:shadow-purple-500/25 active:scale-95 group">
              <span className="group-hover:animate-pulse">Get a Free Demo</span>
            </button>
            <button className="text-gray-300 hover:text-white transition-all duration-300 hover:scale-105 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-purple-500 hover:after:w-full after:transition-all after:duration-300">
              See Pricing
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;