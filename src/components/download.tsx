"use client";
import React from "react";

interface CallToActionProps {
  className?: string;
}

const Download: React.FC<CallToActionProps> = ({ className = "" }) => {
  return (
    <section className={`bg-[#0A0D1C] py-20 ${className}`}>
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 items-center gap-12 px-6">
        {/* Colonne gauche : texte */}
        <div className="space-y-6">
          <span className="text-sm font-semibold text-indigo-400 tracking-wide uppercase">
            DOWNLOAD NOW!
          </span>

          <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-snug">
            Start Track Your <br /> Business Expenses Today
          </h2>

          <p className="text-gray-400 text-lg max-w-md">
            Are you ready to make your business more organized? <br />
            Download <span className="font-semibold text-white">Spend.In</span> now!
          </p>

          <button
            onClick={() => alert("Redirect to Free Demo")}
            className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-medium text-lg rounded-full shadow-lg transition"
          >
            Get a Free Demo
          </button>
        </div>

        {/* Colonne droite : image dashboard */}
        <div className="relative">
          <img
            src="Cta/CtaImage.svg"
            alt="Dashboard Spending Statistics"
            className="w-full max-w-lg mx-auto drop-shadow-2xl"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default Download;
