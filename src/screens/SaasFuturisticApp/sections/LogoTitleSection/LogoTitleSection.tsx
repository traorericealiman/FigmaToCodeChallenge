import React from "react";

const logos = [
  { name: "DELL", src: "/images/1_45.svg", alt: "DELL Logo" },
  { name: "Zendesk", src: "/images/1_49.svg", alt: "Zendesk Logo" },
  { name: "Rakuten", src: "/images/1_59.svg", alt: "Rakuten Logo" },
  { name: "PACIFIC FUNDS", src: "/images/1_70.svg", alt: "Pacific Funds Logo" },
  { name: "NCR", src: "/images/1_86.svg", alt: "NCR Logo" },
  { name: "Lattice", src: "/images/1_104.svg", alt: "Lattice Logo" },
  { name: "TED", src: "/images/1_108.svg", alt: "TED Logo" }
];

export const LogoTitleSection = (): JSX.Element => {
  return (
    <section className="flex flex-col gap-6 sm:gap-8 lg:gap-10 px-4 sm:px-6 lg:px-5 py-8 sm:py-12 lg:py-[60px] w-full items-center">
      {/* Titre */}
      <p className="text-center [font-family:'Montserrat',Helvetica] font-normal text-base sm:text-lg lg:text-xl leading-[22px] sm:leading-[24px] lg:leading-[26px] text-[#ffffffcc] max-w-[280px] sm:max-w-[400px] lg:max-w-none">
        Trusted by teams at over <span className="font-medium">1,000</span> of
        the world&apos;s leading organizations
      </p>

      {/* Logos Grid */}
      {/* Logos Grid */}
      <div className="w-full max-w-[320px] sm:max-w-[600px] lg:max-w-[1200px]">
        {/* Layout pour petit écran - 2 lignes comme dans votre image */}
        <div className="lg:hidden">
          {/* Première ligne : DELL, Zendesk, Rakuten */}
          <div className="flex justify-center items-center gap-6 sm:gap-8 mb-6 sm:mb-8">
            <div className="flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity duration-300">
              <img
                src={logos[0].src}
                alt={logos[0].alt}
                className="h-8 sm:h-10 w-auto object-contain"
              />
            </div>
            <div className="flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity duration-300">
              <img
                src={logos[1].src}
                alt={logos[1].alt}
                className="h-8 sm:h-10 w-auto object-contain"
              />
            </div>
            <div className="flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity duration-300">
              <img
                src={logos[2].src}
                alt={logos[2].alt}
                className="h-8 sm:h-10 w-auto object-contain"
              />
            </div>
          </div>
          
          {/* Deuxième ligne : Pacific Funds, Lattice, NCR, TED */}
          <div className="flex justify-center items-center gap-4 sm:gap-6">
            <div className="flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity duration-300">
              <img
                src={logos[3].src}
                alt={logos[3].alt}
                className="h-8 sm:h-10 w-auto object-contain"
              />
            </div>
            <div className="flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity duration-300">
              <img
                src={logos[5].src}
                alt={logos[5].alt}
                className="h-8 sm:h-10 w-auto object-contain"
              />
            </div>
            <div className="flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity duration-300">
              <img
                src={logos[4].src}
                alt={logos[4].alt}
                className="h-8 sm:h-10 w-auto object-contain"
              />
            </div>
            <div className="flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity duration-300">
              <img
                src={logos[6].src}
                alt={logos[6].alt}
                className="h-8 sm:h-10 w-auto object-contain"
              />
            </div>
          </div>
        </div>

        {/* Layout pour grand écran - une seule ligne comme dans l'image 1 */}
        <div className="hidden lg:flex justify-center items-center gap-8 xl:gap-12">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity duration-300"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="h-20 xl:h-24 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
