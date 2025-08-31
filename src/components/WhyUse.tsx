import React from 'react';

const WhyUse = () => {
  const features = [
    {
      id: 1,
      title: 'Automatic Invoice Payment',
      description:
        'Automatic payments help you to arrange payments on a certain date without doing it manually again.',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6 0a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      id: 2,
      title: 'Clear payment history',
      description:
        'Clear payment history helps you to track your business expenses on specific dates.',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-3-3v6m9-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      id: 3,
      title: 'Use of multi-card payments',
      description:
        'Have more than one debit or credit card? Don’t worry, we support payments using more than one card.',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 10h18M3 6h18M3 14h18M3 18h18"
          />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-purple-600 font-semibold text-sm uppercase tracking-wide">
            WHY USE SPEND.IN
          </p>
          <h2 className="mt-2 text-4xl lg:text-5xl font-bold text-gray-900">
            Easy, Simple, Affordable
          </h2>
          <p className="mt-4 text-gray-500 text-lg leading-relaxed">
            Our platform helps your business in managing expenses. These are
            some of the reasons why you should use our platform in managing
            business finances.
          </p>
        </div>

        {/* Content */}
        <div className="lg:flex lg:items-center lg:gap-16">
          {/* Left: Features list */}
          <div className="space-y-8 lg:w-1/2">
            {features.map((feature) => (
              <div key={feature.id} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-gray-500 text-base">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Image */}
          <div className="mt-12 lg:mt-0 lg:w-1/2 flex justify-center">
            <img
              src="Benefits\Content.svg"
              alt="Transaction History"
              className="rounded-xl shadow-lg w-full max-w-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUse;
