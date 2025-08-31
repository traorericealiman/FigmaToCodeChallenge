import React, { useState, useEffect } from 'react';
import { ChevronDown, Menu } from 'lucide-react';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [darkModeNeeded, setDarkModeNeeded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    // Vérifier la couleur du fond de la page au tout début
    const bgColor = window.getComputedStyle(document.body).backgroundColor;
    // Si le fond est clair (rgb proche du blanc), on force un header plus sombre
    const isLight = (() => {
      const rgb = bgColor.match(/\d+/g)?.map(Number) || [255, 255, 255];
      const brightness = (rgb[0]*0.299 + rgb[1]*0.587 + rgb[2]*0.114);
      return brightness > 180; // seuil : >180 = clair
    })();
    setDarkModeNeeded(isLight);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headerBgClass = scrolled
    ? "bg-[rgba(0,0,0,0.6)]"             // si on a scrollé, header sombre
    : darkModeNeeded
      ? "bg-[rgba(0,0,0,0.6)]"           // page claire dès le départ → header sombre
      : "bg-transparent";                // page sombre → header transparent

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b border-slate-700 animate-in slide-in-from-top duration-700 backdrop-blur-sm ${headerBgClass}`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2 animate-in fade-in duration-1000 delay-200">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300 hover:rotate-12">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="text-white font-semibold text-xl hover:text-purple-300 transition-colors duration-300">
              Spend.In
            </span>
          </div>

          {/* Navigation Desktop */}
          <nav className="hidden lg:flex items-center space-x-8 animate-in fade-in duration-1000 delay-300">
            <div className="flex items-center space-x-1 text-gray-300 hover:text-white cursor-pointer transition-all duration-300 hover:scale-105 group">
              <span>Products</span>
              <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
            </div>
            <a href="#" className="text-gray-300 hover:text-white transition-all duration-300 hover:scale-105 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-purple-500 hover:after:w-full after:transition-all after:duration-300">
              Benefit
            </a>
            <a href="#" className="text-gray-300 hover:text-white transition-all duration-300 hover:scale-105 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-purple-500 hover:after:w-full after:transition-all after:duration-300">
              How it Works
            </a>
            <a href="#" className="text-gray-300 hover:text-white transition-all duration-300 hover:scale-105 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-purple-500 hover:after:w-full after:transition-all after:duration-300">
              Pricing
            </a>
            <div className="flex items-center space-x-1 text-gray-300 hover:text-white cursor-pointer transition-all duration-300 hover:scale-105 group">
              <span>Company</span>
              <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
            </div>
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center space-x-4 animate-in fade-in duration-1000 delay-500">
            <button className="text-gray-300 hover:text-white transition-all duration-300 hover:scale-105 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-purple-500 hover:after:w-full after:transition-all after:duration-300">
              Login
            </button>
            <button className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-6 py-2 rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-110 hover:shadow-lg hover:shadow-purple-500/25 active:scale-95">
              Get Demo
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden text-white hover:scale-110 transition-transform duration-300 animate-in fade-in duration-1000 delay-400">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
