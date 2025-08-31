import React, { useEffect, useRef } from 'react';

const Benefits = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const featureRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0', 'translate-x-0');
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observe header elements
    const headerElements = sectionRef.current?.querySelectorAll('.opacity-0');
    headerElements?.forEach((el) => observer.observe(el));

    // Observe feature articles
    featureRefs.current.forEach((el) => el && observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      id: 'auto-payment',
      title: 'Automatic Invoice Payment',
      description:
        "No need to pay manually. Set a payment schedule and you're done — it's that easy!",
      image: '/Benefits/BenefitOneTest.svg',
      delay: '0s',
    },
    {
      id: 'payment-history',
      title: 'Clear Payment History',
      description:
        'Break down every expense in detail, down to the millisecond, with full transparency.',
      image: '/Benefits/BenefitTwoTest.svg',
      delay: '0.2s',
    },
    {
      id: 'multi-card',
      title: 'Multi-Card Payments',
      description:
        'Easily manage multiple bank accounts or cards with worldwide integration.',
      image: '/Benefits/BenefitThreeTest.svg',
      delay: '0.4s',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-gray-50"
      aria-labelledby="features-heading"
    >
      <div className="max-w-7xl mx-auto px-8 lg:px-16">
        {/* Header */}
        <header className="grid lg:grid-cols-5 gap-12 items-start mb-24">
          <div className="lg:col-span-2 space-y-6 opacity-0 -translate-x-6 transition-all duration-700">
            <span className="text-purple-600 font-semibold text-sm uppercase tracking-wide">
              Why Use Spend.in
            </span>
            <h1
              id="features-heading"
              className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
            >
              Easy, Simple,<br />
              <span className="text-gray-800">Affordable</span>
            </h1>
          </div>
          <div className="lg:col-span-3 lg:pt-12 opacity-0 translate-y-6 transition-all duration-700 delay-150">
            <p className="text-lg text-gray-600 leading-relaxed">
              Our platform helps your business manage expenses effortlessly.
              Here are three reasons why companies trust Spend.in to simplify
              their finances.
            </p>
          </div>
        </header>

        {/* Features */}
        <div className="grid lg:grid-cols-3 gap-12">
          {features.map((feature, i) => (
            <article
              key={feature.id}
              ref={(el) => (featureRefs.current[i] = el)}
              className="flex flex-col opacity-0 translate-y-6 transition-all duration-700"
              style={{ transitionDelay: feature.delay }}
            >
              <div className="w-full aspect-[4/3] overflow-hidden rounded-xl mb-6">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h2>
              <p className="text-gray-600 leading-relaxed text-base">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
