import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const featuresData = [
  {
    id: 1,
    icon: "/images/ead09d5c345680088f5e8b54d962f12a02e5ead7.png",
    iconShadow: "shadow-[0px_0px_36.45px_#591dddbf]",
    title: "Analytics Dashboard",
    description:
      "Our Analytics Dashboard provides a clear and intuitive interface for you to easily analyze your data. From customizable graphs to real-time data updates, our dashboard offers everything you need to gain valuable insights.",
    linkText: "View dashboard",
  },
  {
    id: 2,
    icon: "/images/449e1adf88b7c8fdf07f5851e859e7c693e5399d.png",
    iconShadow: "shadow-[0px_0px_36.45px_#9525c9bf]",
    title: "Digital Credit Tokens",
    description:
      "Reward your customers and incentivize engagement with our innovative digital credit tokens. Our tokens can be customized to match your branding, and are a flexible and scalable way to drive customer loyalty and encourage repeat business.",
    linkText: "View tokens",
  },
];

export const FeaturesSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-center gap-12 sm:gap-16 lg:gap-20 px-4 sm:px-6 lg:px-5 py-0 relative self-stretch w-full flex-[0_0_auto]">
      {/* Header */}
      <header className="flex flex-col w-full max-w-[320px] sm:max-w-[400px] lg:max-w-[470px] items-center gap-4 sm:gap-6 px-0 py-4 sm:py-6 relative flex-[0_0_auto] [background:url(..//section-title.png)_50%_50%_/_cover]">
        <div className="w-full items-start justify-center gap-2.5 p-2.5 flex relative flex-[0_0_auto]">
          <h2 className="relative flex-1 mt-[-1.00px] [font-family:'Montserrat',Helvetica] font-medium text-[#ebebeb] text-[28px] sm:text-[36px] lg:text-5xl text-center tracking-[-0.24px] sm:tracking-[-0.28px] lg:tracking-[-0.32px] leading-[32px] sm:leading-[40px] lg:leading-[57.6px]">
            Features that work for your future.
          </h2>
        </div>

        <p className="relative self-stretch [font-family:'Montserrat',Helvetica] font-normal text-[#ebebeb] text-sm sm:text-base lg:text-lg text-center tracking-[0] leading-[20px] sm:leading-[24px] lg:leading-[28.8px]">
          Check out our amazing features and experience the power of Vaultflow
          for yourself.
        </p>
      </header>

      {/* Features Content */}
      <div className="flex flex-col w-full max-w-[320px] sm:max-w-[768px] lg:max-w-[1200px] items-start gap-12 sm:gap-16 lg:gap-20 p-2.5 relative flex-[0_0_auto]">
        {/* Top Features Row */}
        <div className="flex flex-col lg:flex-row items-start gap-6 relative self-stretch w-full flex-[0_0_auto]">
          {featuresData.map((feature) => (
            <Card
              key={feature.id}
              className="flex flex-col items-center relative flex-1 w-full border-0 bg-transparent"
            >
              <CardContent className="gap-4 sm:gap-6 p-6 sm:p-8 lg:p-[60px] rounded-[20px] shadow-[inset_0px_0.5px_0px_#ffffff80,0px_-2px_40px_#bb9bff26,0px_-2px_10px_#e9dfff4c] bg-[linear-gradient(180deg,rgba(255,255,255,0.05)_0%,rgba(255,255,255,0)_100%)] flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                <div
                  className={`flex items-center justify-center ${feature.iconShadow} w-[40px] h-[40px] sm:w-[50px] sm:h-[50px] relative`}
                >
                  <img
                    className="object-cover w-[40px] h-[40px] sm:w-[50px] sm:h-[50px] relative"
                    alt="Icon image"
                    src={feature.icon}
                  />
                </div>

                <div className="gap-2.5 flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                  <h3 className="relative self-stretch mt-[-1.00px] [font-family:'Montserrat',Helvetica] font-medium text-[#ebebeb] text-[20px] sm:text-[24px] lg:text-[32px] tracking-[-0.12px] sm:tracking-[-0.14px] lg:tracking-[-0.16px] leading-[24px] sm:leading-[28px] lg:leading-[41.6px]">
                    {feature.title}
                  </h3>

                  <p className="relative self-stretch [font-family:'Montserrat',Helvetica] font-normal text-[#ebebeb] text-xs sm:text-sm tracking-[0] leading-[18px] sm:leading-[21px]">
                    {feature.description}
                  </p>

                  <div className="flex self-stretch w-full items-start gap-4 pt-3 sm:pt-4 pb-0 px-0 relative flex-[0_0_auto]">
                    <Button
                      variant="link"
                      className="inline-flex items-center justify-center gap-2 relative flex-[0_0_auto] p-0 h-auto"
                    >
                      <span className="relative w-fit [font-family:'Montserrat',Helvetica] font-medium text-white text-sm sm:text-base tracking-[0] leading-6 underline whitespace-nowrap">
                        {feature.linkText}
                      </span>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Code Collaboration Feature */}
        <Card className="flex flex-col lg:flex-row items-start gap-4 sm:gap-6 p-6 sm:p-8 lg:p-[60px] relative self-stretch w-full flex-[0_0_auto] rounded-[20px] shadow-[inset_0px_0.5px_0px_#ffffff80,0px_-2px_40px_#bb9bff26,0px_-2px_10px_#e9dfff4c] bg-[linear-gradient(180deg,rgba(255,255,255,0.05)_0%,rgba(255,255,255,0)_100%)] border-0">
          <CardContent className="flex-col w-full lg:w-[460px] items-start gap-4 sm:gap-6 flex relative p-0">
            <div className="shadow-[0px_0px_36.45px_#c925abbf] flex w-[40px] h-[40px] sm:w-[50px] sm:h-[50px] items-center justify-center relative">
              <img
                className="object-cover w-[40px] h-[40px] sm:w-[50px] sm:h-[50px] relative"
                alt="Icon image"
                src="/images/f7b33a31b58e93488a4dbaebe2c575c3fb4e71ae.png"
              />
            </div>

            <div className="gap-2.5 flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
              <h3 className="relative self-stretch mt-[-1.00px] [font-family:'Montserrat',Helvetica] font-medium text-[#ebebeb] text-[20px] sm:text-[24px] lg:text-[32px] tracking-[-0.12px] sm:tracking-[-0.14px] lg:tracking-[-0.16px] leading-[24px] sm:leading-[28px] lg:leading-[41.6px]">
                Code collaboration
              </h3>

              <p className="relative self-stretch [font-family:'Montserrat',Helvetica] font-normal text-[#ebebeb] text-xs sm:text-sm tracking-[0] leading-[18px] sm:leading-[21px]">
                Our advanced code synchronization technology ensures that your
                data is always up-to-date and accurate, no matter where it's
                coming from. Whether you're integrating data from multiple
                sources or working with a team of developers, our
                synchronization technology makes it easy to collaborate and
                ensure that your data is consistent and reliable.
              </p>

              <div className="inline-flex items-start gap-4 pt-3 sm:pt-4 pb-0 px-0 relative flex-[0_0_auto]">
                <Button
                  variant="link"
                  className="relative w-fit mt-[-1.00px] [font-family:'Montserrat',Helvetica] font-medium text-white text-sm sm:text-base tracking-[0] leading-6 underline whitespace-nowrap p-0 h-auto"
                >
                  View code collaboration
                </Button>
              </div>
            </div>
          </CardContent>

          <div className="flex-col items-end flex-1 w-full flex relative">
            <div className="flex flex-col w-full max-w-[467px] items-start relative flex-[0_0_auto] rounded-[20px] shadow-[0px_0px_0px_1.17px_#ffffff1a,0px_0px_0px_2.33px_#0000000d,0px_-2px_40px_#bb9bff26,0px_-2px_10px_#e9dfff4c,inset_0px_0.58px_0px_#ffffff80,inset_0px_0.5px_0px_#ffffff80]">
              <img
                className="relative w-full h-[200px] sm:h-[250px] lg:h-[300px] rounded-[20px] object-cover"
                alt="Image"
                src="/images/7a3d4155410171e1739582d217da5c91269ad6c3.png"
              />
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};