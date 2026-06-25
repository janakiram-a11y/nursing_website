import React from "react";
import { T } from "@/theme";
import { LIBRARY } from "@/data/nursingWebsiteContent";

const AboutImg = "/assets/library/aboutasramlibrary.png";

const AboutLibrary = () => {
  return (
    <section id="about-library" className="py-10 sm:py-14 md:py-16 lg:py-[80px] w-full bg-white scroll-mt-[60px]">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-[120px]">
        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-[60px] items-center">
          <div className="flex-1 flex flex-col gap-4 sm:gap-5 lg:gap-[20px]">
            <h2 className={`font-montserrat font-bold text-[1.5rem] sm:text-[2rem] md:text-[2.5rem] text-[#223F7F] leading-[1.2]`}>
              College Library
            </h2>
            <div className={`flex flex-col gap-3 sm:gap-4 lg:gap-[16px] ${T.typography.sectionBody}`}>
              <p>{LIBRARY.intro}</p>
              <p>{LIBRARY.access}</p>
            </div>
          </div>

          <div className="flex-1 w-full relative min-w-0">
            <img
              src={AboutImg}
              alt="ASRAM Library Shelves"
              className="w-full h-auto rounded-[12px] object-cover"
              onError={(e) => {
                e.target.style.display = "none";
                e.target.parentNode.style.backgroundColor = "#ccc";
                e.target.parentNode.style.height = "300px";
                e.target.parentNode.style.borderRadius = "12px";
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutLibrary;
