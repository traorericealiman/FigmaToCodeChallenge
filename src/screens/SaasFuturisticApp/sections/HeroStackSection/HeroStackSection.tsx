import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";

export const HeroStackSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-center gap-12 sm:gap-16 lg:gap-20 pt-12 sm:pt-20 lg:pt-[170px] pb-12 sm:pb-16 lg:pb-20 px-4 sm:px-6 lg:px-5 relative self-stretch w-full flex-[0_0_auto]" style={{ backgroundImage: "url('/images/3ddbb9e6a26b4b73490f5d424ac3fb2428cfbf19.png')", backgroundSize: "cover" }}>      <div className="flex flex-col w-full max-w-[320px] sm:max-w-[600px] lg:max-w-[960px] items-center gap-12 sm:gap-16 lg:gap-20 relative flex-[0_0_auto]">
        <div className="flex-col items-center gap-4 sm:gap-6 self-stretch w-full flex relative flex-[0_0_auto]">
          {/* Badge */}
          <Badge
            variant="outline"
            className="w-full max-w-[280px] sm:max-w-[350px] lg:max-w-[417.62px] items-center justify-center px-4 sm:px-[19.81px] py-2 sm:py-[9.91px] rounded-[61.91px] border border-solid border-[#ffffff4c] bg-transparent h-auto"
          >
            <span className="relative w-fit text-center [font-family:'Montserrat',Helvetica] font-normal text-[#f2f4f8] text-sm sm:text-base lg:text-[17px] tracking-[0] leading-[20px] sm:leading-[24px] lg:leading-[26.0px]">
              We just raised $20M in Series B. Learn more
            </span>
          </Badge>

          {/* Main Content */}
          <div className="flex flex-col items-center gap-4 sm:gap-6 relative self-stretch w-full flex-[0_0_auto]">
            {/* Main Title */}
            <h1 className="relative self-stretch mt-[-1.00px] bg-[linear-gradient(179deg,rgba(236,236,236,1)_0%,rgba(236,236,236,0)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Montserrat',Helvetica] font-medium text-transparent text-[32px] sm:text-[48px] lg:text-[80px] text-center tracking-[-1.2px] sm:tracking-[-1.8px] lg:tracking-[-2.40px] leading-[36px] sm:leading-[52px] lg:leading-[80px]">
              Modern analytics
              <br />
              for the modern world
            </h1>

            {/* Description */}
            <div className="flex w-full max-w-[280px] sm:max-w-[500px] lg:max-w-[600px] items-start justify-center relative flex-[0_0_auto]">
              <p className="relative flex-1 mt-[-1.00px] [font-family:'Montserrat',Helvetica] font-normal text-[#ebebeba6] text-sm sm:text-base lg:text-lg text-center tracking-[0] leading-[20px] sm:leading-[24px] lg:leading-[28.8px]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Suspendisse varius enim in eros elementum tristique.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 pt-2 sm:pt-4 relative flex-[0_0_auto] w-full sm:w-auto">
            <Button className="w-full sm:w-auto gap-2 px-6 py-3 bg-[#ebebeb] rounded-[60px] text-[#0b081c] [font-family:'Montserrat',Helvetica] font-normal text-base tracking-[0] leading-6 hover:bg-[#d4d4d4] h-auto transition-colors">
              Download the app
            </Button>

            <Button
              variant="outline"
              className="w-full sm:w-auto px-6 py-3 rounded-[60px] border border-solid border-[#ebebeb] text-[#ebebeb] [font-family:'Montserrat',Helvetica] font-normal text-base tracking-[0] leading-6 bg-transparent hover:bg-[#ebebeb] hover:text-[#0b081c] h-auto transition-colors"
            >
              Talk to an expert
            </Button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="flex flex-col h-[200px] sm:h-[300px] lg:h-[472px] items-center justify-center relative self-stretch w-full rounded-2xl lg:rounded-3xl shadow-[0px_-2px_40px_#bb9bff26,0px_-2px_10px_#e9dfff4c,inset_0px_0.5px_0px_#ffffff80] [background:url(../image-wrapper.png)_50%_50%_/_cover]">
         <img
            src="/images/0f363edb00a593c6b0409bf6415019e6783426c1.png"
            alt="Analytics dashboard showing charts and data"
            className="flex flex-col h-[200px] sm:h-[300px] lg:h-[472px] hero-image shadow-custom"
          />
        </div>
      </div>
    </section>
  );
};