import React, { useState } from 'react';

const ProductivityComparison: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'with' | 'without'>('with');

  const withSpendInData = {
    title: "Track Business Expenses until its Millisecond",
    points: [
      {
        text: "Analyze your business cost easily with group transaction through tagging feature."
      },
      {
        text: "Add more than one card for payment. Integrated with more than 50+ payment method and support bulk payment."
      },
      {
        text: "Arrange your business expenses by date, name, etc., with just one click."
      }
    ],
    chart: "/successStories/greenChart.svg"
  };

  const withoutSpendInData = {
    title: "Taking too long to tidy up administrative files makes it unproductive",
    points: [
      {
        text: "Complex recording process due to every administrative file in a different place."
      },
      {
        text: "Need more effort to pay manually one by one invoice because there is no payment accommodation."
      },
      {
        text: "Manual data arranging needs a long time because the different months/years are not in the same place."
      }
    ],
    chart: "/successStories/redChart.svg"
  };

  const currentData = activeTab === 'with' ? withSpendInData : withoutSpendInData;

  return (
    <section className="w-full bg-gray-50 py-20 flex justify-center">
      <div className="max-w-7xl flex flex-col lg:flex-row items-center gap-16 px-6">
        {/* Contenu texte à gauche */}
        <div className="flex-1">
          <div className="border border-purple-500 rounded-md inline-block px-3 py-1 mb-6">
            <span className="text-purple-600 uppercase tracking-wide text-sm font-medium">
              INCREASE PRODUCTIVITY
            </span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-8 leading-tight">
            Reduce Time in Doing Manual Work Managing Expenses
          </h2>

          {/* Tabs */}
          <div className="flex gap-1 mb-8">
            <button
              onClick={() => setActiveTab('with')}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeTab === 'with'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
              }`}
            >
              With Spend.In
            </button>
            <button
              onClick={() => setActiveTab('without')}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeTab === 'without'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
              }`}
            >
              Without Spend.In
            </button>
          </div>

          {/* Contenu dynamique */}
          <div className="transition-all duration-300">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              {currentData.title}
            </h3>

            <div className="space-y-4">
              {currentData.points.map((point, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    activeTab === 'with' ? 'bg-green-500' : 'bg-red-500'
                  }`}>
                    {activeTab === 'with' ? (
                      <span className="text-white text-xs">✓</span>
                    ) : (
                      <span className="text-white text-xs">✕</span>
                    )}
                  </div>
                  <p className="text-gray-700 text-base leading-relaxed">
                    {point.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Image à droite */}
        <div className="flex-1">
          <div className="w-[486px] h-[434px]">
            <img
              src={currentData.chart}
              alt={`${activeTab === 'with' ? 'Positive' : 'Negative'} Chart`}
              className="w-full h-full object-cover rounded-xl shadow-xl transition-all duration-300"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductivityComparison;