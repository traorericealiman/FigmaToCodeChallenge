import React, { useState } from 'react';

interface TestimonialCardProps {
  image: string;
  title: string;
  description: string;
  author: string;
  role: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  image,
  title,
  description,
  author,
  role
}) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-lg h-full">
      <div className="flex flex-col h-full">
        <div className="w-16 h-16 mb-4">
          <img 
            src={image} 
            alt={`${author} testimonial`}
            className="w-full h-full object-cover rounded-full"
          />
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          {title}
        </h3>
        
        <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
          {description}
        </p>
        
        <div className="border-t pt-4">
          <p className="font-semibold text-gray-900 text-sm">{author}</p>
          <p className="text-gray-500 text-xs">{role}</p>
        </div>
      </div>
    </div>
  );
};

const Testimonials: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      image: "/testimony/firstTestimony.svg",
      title: "It's just incredible!",
      description: "It's just 1 month since I'm using Spend.In to manage my business expenses, but the result is very satisfying! My business finance now more neat than before, thanks to Spend.In!",
      author: "Jimmy Bartney",
      role: "Product Manager at Picko Lab"
    },
    {
      image: "/testimony/secondTestimony.svg",
      title: "Satisfied User Here!",
      description: "Never thought that with Spend.In managing my business expenses is so easy! Been using this platform for 3 months and still counting!",
      author: "Natasha Romanoff",
      role: "Black Widow"
    },
    {
      image: "/testimony/thirdTestimony.svg",
      title: "It's just incredible!",
      description: "\"The best\"! That's what I want to say to this platform, didn't know that there's a platform to help you manage your business expenses like this! Very recommended to you who have a big business!",
      author: "Moritika",
      role: "Finance Manager at Mangan"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="bg-[#0d1421] py-20">
      <div className="px-4">
        {/* Header Mobile */}
        <div className="md:hidden flex flex-col space-y-2 mb-6">
          <span className="text-purple-500 text-xs font-medium tracking-wide uppercase">WHAT THEY SAY</span>
          <span className="text-white text-2xl font-bold">Our User Kind Words</span>
          <p className="text-gray-400 text-sm mt-4">
            Here are some testimonials from our user after <br />
            using Spend.In to manage their business <br />
            expenses.
          </p>
        </div>

        {/* Header Desktop */}
        <div className="hidden md:flex flex-col text-center gap-6 mb-12">
          <span className="text-purple-500 text-lg font-medium tracking-wide uppercase">WHAT THEY SAY</span>
          <h2 className="text-white text-4xl lg:text-5xl font-bold">Our User Kind Words</h2>
          <p className="text-gray-300 text-lg font-light max-w-2xl mx-auto">
            Here are some testimonials from our user after using Spend.In <br />
            to manage their business expenses.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="max-w-7xl mx-auto py-8 md:p-10 lg:p-12">
          {/* Mobile Carousel */}
          <div className="md:hidden">
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-300 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="w-full flex-shrink-0 px-2">
                    <TestimonialCard {...testimonial} />
                  </div>
                ))}
              </div>
            </div>
            
            {/* Mobile Navigation Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    currentSlide === index ? 'bg-purple-500' : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Desktop Grid */}
          <div className="hidden md:grid grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-10 lg:gap-16 xl:gap-20">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className={`w-full mx-auto ${
                  index === 2 ? 'md:col-span-2 lg:col-span-2 xl:col-span-1' : ''
                }`}
              >
                <TestimonialCard {...testimonial} />
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Buttons Desktop */}
        <div className="hidden lg:flex gap-6 justify-center items-center max-w-5xl mx-auto">
          <button
            onClick={prevSlide}
            className="h-12 w-12 hover:h-13 hover:w-13 bg-gray-600/10 hover:bg-purple-600 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/50 flex justify-center items-center rounded-full group"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path 
                d="M7.1775 4.44727L2.625 8.99977L7.1775 13.5523" 
                stroke="#C3D4E9" 
                strokeWidth="1.5" 
                strokeMiterlimit="10" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                className="group-hover:stroke-white transition-colors"
              />
              <path 
                d="M15.3749 9H2.75244" 
                stroke="#C3D4E9" 
                strokeWidth="1.5" 
                strokeMiterlimit="10" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                className="group-hover:stroke-white transition-colors"
              />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            className="h-12 w-12 hover:h-13 hover:w-13 bg-gray-600/10 hover:bg-purple-600 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/50 flex justify-center items-center rounded-full group"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path 
                d="M10.8225 4.44727L15.375 8.99977L10.8225 13.5523" 
                stroke="white" 
                strokeWidth="1.5" 
                strokeMiterlimit="10" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
              <path 
                d="M2.625 9H15.2475" 
                stroke="white" 
                strokeWidth="1.5" 
                strokeMiterlimit="10" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;