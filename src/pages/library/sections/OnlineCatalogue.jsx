const CatalogueBg = "/assets/library/explore.png";

const OnlineCatalogue = () => {
  return (
    <section id="explore-print-resources" className="bg-[#eef2f7] py-10 sm:py-14 md:py-16 lg:py-[80px] px-4 sm:px-6 md:px-10 lg:px-[120px] scroll-mt-[60px]">
      <div className="max-w-[1200px] mx-auto">

        <div
          className="relative w-full min-h-[320px] sm:min-h-[340px] md:h-[364px] rounded-[12px] sm:rounded-[16px] md:rounded-[20px] overflow-hidden shadow-[0_23.5px_46.9px_-11.3px_rgba(0,0,0,0.25)]"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(34, 63, 127, 0.95), rgba(34, 63, 127, 0.85) 50%, rgba(34, 63, 127, 0.7)), url("${CatalogueBg}")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat"
          }}
        >

          {/* Content */}
          <div className="relative z-10 flex flex-col justify-center min-h-[320px] sm:min-h-[340px] md:h-full py-8 sm:py-10 md:py-0 px-4 sm:px-6 md:px-10 lg:px-[60px] max-w-full">

            <div className="flex items-center gap-3 sm:gap-4 md:gap-[16px] mb-4 sm:mb-5 md:mb-[24px]">
              <div className="w-10 h-10 sm:w-[52.6px] sm:h-[52.6px] bg-white/20 backdrop-blur-sm rounded-[7.5px] flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-5 h-5 sm:w-[24px] sm:h-[24px] text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </div>

              <h2 className="text-[1rem] sm:text-[1.125rem] md:text-[1.25rem] font-medium text-white leading-normal font-montserrat">
                Explore Print Resources – OPAC
              </h2>
            </div>

            <p className="text-white/90 text-[0.875rem] sm:text-[1rem] md:text-[1.125rem] leading-[1.44] mb-5 sm:mb-6 md:mb-[32px] font-montserrat max-w-full md:max-w-[602.7px]">
              Search, locate, and access the physical collection of ASRAM Library
              with ease using our Online Public Access Catalogue.
            </p>

            <a
              href="https://asramopac.2cqrkoha.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-[218.5px] h-12 sm:h-[56.3px] bg-white text-[#223f7f] font-medium text-[0.875rem] sm:text-[0.9375rem] rounded-[7.5px] shadow-[0_3.8px_5.6px_-3.8px_rgba(0,0,0,0.1),0_9.4px_14.1px_-2.8px_rgba(0,0,0,0.1)] hover:shadow-lg transition-all duration-300 hover:-translate-y-[2px] flex items-center justify-center gap-2 sm:gap-[10px] font-montserrat"
            >
              Search Catalogue
              <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.91211 9.39062H14.8639" stroke="#223F7F" strokeWidth="1.56454" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9.38672 3.91016L14.8626 9.38604L9.38672 14.8619" stroke="#223F7F" strokeWidth="1.56454" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>

          </div>

        </div>
      </div>
    </section>
  );
};

export default OnlineCatalogue;
