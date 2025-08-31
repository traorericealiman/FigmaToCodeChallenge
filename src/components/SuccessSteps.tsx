import React from 'react';

const SuccessSteps: React.FC = () => {
  return (
    <section className="w-full bg-[#0d1421] py-20 flex justify-center">
      <div className="max-w-7xl flex flex-col lg:flex-row items-center gap-20 px-6">
        {/* Image à gauche */}
        <div className="flex-1">
          <div className="w-[588px] h-[536px]">
            <img
              src="/HowItWorks/WorkTwoRight.svg"
              alt="Spend.In Dashboard Interface"
              className="w-full h-full object-cover rounded-xl shadow-xl"
            />
          </div>
        </div>

        {/* Contenu texte à droite */}
        <div className="flex-1 text-white max-w-lg">
          <span className="text-purple-400 uppercase tracking-wider text-sm font-medium">
            HOW IT WORKS
          </span>
          <h2 className="text-5xl font-bold mt-4 mb-6 leading-tight">
            Few Easy Steps and Done
          </h2>
          <p className="text-gray-300 text-lg mb-10 leading-relaxed">
            In just few easy step, you are all set to manage your business finances. 
            Manage all expenses with Spend.In all in one place.
          </p>

          {/* Steps avec ligne de connexion */}
          <div className="bg-[#1a202c] rounded-lg p-8">
            <div className="relative">
              {/* Ligne continue entre 1 et 2 */}
              <div className="absolute left-4 top-8 w-0.5 h-12 bg-white"></div>
              {/* Ligne en tirets entre 2 et 3 */}
              <div className="absolute left-4 top-32 w-0.5 h-12 bg-white" style={{backgroundImage: 'repeating-linear-gradient(to bottom, white 0, white 4px, transparent 4px, transparent 8px)'}}></div>
              
              <div className="space-y-12">
                <div className="flex items-center gap-6">
                  <div className="relative z-10 w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-sm">
                    1
                  </div>
                  <p className="text-white text-base">Register your Spend.In account.</p>
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="relative z-10 w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-sm">
                    2
                  </div>
                  <p className="text-white text-base">Fill in the list of your business expenses.</p>
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="relative z-10 w-8 h-8 rounded-full bg-white text-gray-900 flex items-center justify-center font-bold text-sm">
                    3
                  </div>
                  <p className="text-white text-base">Done, let's continue the work.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessSteps;