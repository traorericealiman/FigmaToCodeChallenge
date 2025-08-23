import React, { useState } from "react";
import { Button } from "../../../../components/ui/button";
import { Menu, X } from "lucide-react";

export const NavbarSection = (): JSX.Element => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigationItems = [
    { label: "Features" },
    { label: "Pricing" },
    { label: "About us" },
  ];

  return (
    <>
      <nav className="flex items-center justify-center px-4 sm:px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-[#0b0121]">
        <div className="flex w-full max-w-[1200px] items-center justify-between relative">
          {/* Logo */}
          <div className="inline-flex items-center relative flex-[0_0_auto]">
            <div className="flex items-center gap-2">
            <img 
              src="/images/4d55e289cb4fe08cdc5de9735740b222959eac46.png" 
              alt="Vaultflow icon" 
              className="w-5 h-5 block"
              style={{ margin: 0, padding: 0, display: 'block' }}
            />
              <div className="[font-family:'Montserrat',Helvetica] font-bold text-[#ebebeb] text-lg sm:text-[22px] tracking-[-0.66px] leading-[22px] whitespace-nowrap">
                Vaultflow
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:inline-flex items-center gap-8 relative flex-[0_0_auto]">
            {navigationItems.map((item, index) => (
              <div
                key={index}
                className="inline-flex items-start px-3 py-6 relative flex-[0_0_auto] cursor-pointer hover:opacity-80 transition-opacity"
              >
                <div className="relative w-fit mt-[-1.00px] [font-family:'Montserrat',Helvetica] font-normal text-[#ebebeb] text-base tracking-[0] leading-6 whitespace-nowrap">
                  {item.label}
                </div>
              </div>
            ))}

            <Button className="gap-2 px-5 py-2 bg-[#ebebeb] rounded-[50px] border border-solid inline-flex items-center justify-center relative flex-[0_0_auto] h-auto hover:bg-[#d4d4d4] transition-colors">
              <div className="relative w-fit mt-[-1.00px] ml-[-1.00px] [font-family:'Montserrat',Helvetica] font-normal text-[#0b081c] text-base tracking-[0] leading-6 whitespace-nowrap">
                Download the app
              </div>
            </Button>

            <Button
              variant="outline"
              className="gap-2 px-5 py-2 rounded-[50px] border border-solid border-[#ebebeb] inline-flex items-center justify-center relative flex-[0_0_auto] h-auto bg-transparent hover:bg-[#ebebeb]/10 transition-colors"
            >
              <div className="relative w-fit mt-[-1.00px] [font-family:'Montserrat',Helvetica] font-normal text-[#ebebeb] text-base tracking-[0] leading-6 whitespace-nowrap">
                Talk to an expert
              </div>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="lg:hidden p-2 text-[#ebebeb] hover:opacity-80 transition-opacity rounded-lg"
            style={{ backgroundColor: 'rgba(32, 3, 94, 1)' }}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(false)}
          />
          
          {/* Menu Panel */}
          <div className="absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-[#0b0121] border-l border-[#ffffff1a] flex flex-col animate-in slide-in-from-right duration-300">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#ffffff1a]">
              <div className="flex items-center gap-2">
              <img 
                src="/images/4d55e289cb4fe08cdc5de9735740b222959eac46.png" 
                alt="Vaultflow icon" 
                className="w-5 h-5 block"
                style={{ margin: 0, padding: 0, display: 'block' }}
              />                
              <div className="[font-family:'Montserrat',Helvetica] font-bold text-[#ebebeb] text-lg tracking-[-0.66px]">
                Vaultflow
              </div>
              </div>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 text-[#ebebeb] hover:opacity-80 transition-opacity rounded-lg"
                style={{ backgroundColor: 'rgba(32, 3, 94, 1)' }}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Navigation Items */}
            <div className="flex-1 py-6">
              {navigationItems.map((item, index) => (
                <div key={index}>
                  <button
                    className="w-full text-left px-6 py-4 [font-family:'Montserrat',Helvetica] font-normal text-[#ebebeb] text-lg hover:bg-[#ffffff0a] transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </button>
                  {index < navigationItems.length - 1 && (
                    <div className="mx-6 h-px bg-[#ffffff1a]" />
                  )}
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="p-6 space-y-3 border-t border-[#ffffff1a]">

              <Button
                variant="outline"
                className="w-full gap-2 px-5 py-3 rounded-[50px] border border-solid border-[#ebebeb] inline-flex items-center justify-center h-auto bg-transparent hover:bg-[#ebebeb]/10 transition-colors"
              >
                <span className="[font-family:'Montserrat',Helvetica] font-normal text-[#ebebeb] text-base tracking-[0] leading-6">
                  Talk to an expert
                </span>
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};