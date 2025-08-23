import React from "react";

const contactData = {
  title: "Contact",
  items: [
    "Work inquires: work@vaultflow.com",
    "PR and speaking: press@vaultflow.com",
    "New business: newbusiness@vaultflow.com",
  ],
};

const careersData = {
  title: "Careers",
  email: "Careers@vaultflow.com",
};

const addressData = {
  title: "Address",
  address: "398 11th Street, Floor 2\nSan Francisco, CA 94103",
};

const socialData = {
  title: "Social",
  platforms: ["Twitter", "Instagram", "Tik Tok"],
};

export const FooterSection = () => {
  return (
    <footer className="flex flex-col items-center px-6 py-10 w-full bg-transparent">
      <div className="w-full max-w-[1200px] flex flex-col gap-12">
        
        {/* Main Content - 2 colonnes sur grand écran */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Colonne gauche */}
          <div className="flex flex-col gap-10">
            {/* Contact */}
            <div className="flex flex-col gap-3">
              <h3 className="text-white text-lg sm:text-xl font-medium">{contactData.title}</h3>
              <div className="flex flex-col gap-1">
                {contactData.items.map((item, index) => (
                  <p key={index} className="text-white text-sm sm:text-base font-light">{item}</p>
                ))}
              </div>
            </div>

            {/* Careers */}
            <div className="flex flex-col gap-3">
              <h3 className="text-white text-lg sm:text-xl font-medium">{careersData.title}</h3>
              <p className="text-white text-sm sm:text-base font-light">{careersData.email}</p>
              
              {/* Copyright sous Careers sur desktop */}
              <p className="hidden lg:block text-sm font-light mt-4" style={{color: 'rgba(147, 147, 147, 1)'}}>
                © 2023 Vaultflow. All Rights Reserved.
              </p>
            </div>
          </div>

          {/* Colonne droite */}
          <div className="flex flex-col gap-10">
            {/* Address */}
            <div className="flex flex-col gap-3">
              <h3 className="text-white text-lg sm:text-xl font-medium">{addressData.title}</h3>
              <p className="text-white text-sm sm:text-base font-light">
                {addressData.address.split("\n").map((line, index) => (
                  <React.Fragment key={index}>
                    {line}
                    {index < addressData.address.split("\n").length - 1 && <br />}
                  </React.Fragment>
                ))}
              </p>
            </div>

            {/* Social */}
            <div className="flex flex-col gap-3">
              <h3 className="text-white text-lg sm:text-xl font-medium">{socialData.title}</h3>
              <div className="flex flex-col gap-1">
                {socialData.platforms.map((platform, index) => (
                  <p key={index} className="text-white text-sm sm:text-base font-light">{platform}</p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Logo desktop (BOTTOM RIGHT) */}
        <div className="hidden lg:flex w-full justify-end">
          <div className="flex items-center gap-2.5">
            <img 
              src="/images/4d55e289cb4fe08cdc5de9735740b222959eac46.png" 
              alt="Vaultflow icon" 
              className="w-5 h-5"
            />
            <span className="text-white font-bold text-xl font-montserrat">
              Vaultflow
            </span>
          </div>
        </div>

        {/* Logo + copyright mobile (centered) */}
        <div className="flex flex-col items-center text-center gap-3 mt-10 lg:hidden">
          <a href="#" className="flex items-center gap-2.5">
            <img 
              src="/images/4d55e289cb4fe08cdc5de9735740b222959eac46.png" 
              alt="Vaultflow icon" 
              className="w-5 h-5"
            />
            <span className="text-white font-bold text-xl font-montserrat">
              Vaultflow
            </span>
          </a>
          <p className="text-sm font-light" style={{color: 'rgba(147, 147, 147, 1)'}}>
            © 2023 Vaultflow. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};