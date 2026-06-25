import React from "react";

/**
 * @param {{
 *   processHeading: string,
 *   processSubtitle: string,
 *   applicationSteps: { title: string, description: string }[],
 * }} props
 */
const ApplicationProcess = ({ processHeading, processSubtitle, applicationSteps }) => {
    const steps = Array.isArray(applicationSteps) ? applicationSteps : [];

    return (
        <section className="bg-[#eef2f7] w-full font-montserrat py-[24px] sm:py-[40px]">
            <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-[120px]">
                <div className="bg-white p-4 sm:p-[20px] md:p-[40px] rounded-[12px] flex flex-col gap-4 sm:gap-[20px]">
                    <div className="text-center">
                        <h2 className="text-[1.375rem] sm:text-[1.75rem] md:text-[2.5rem] font-bold text-[#223F7F] mb-[6px] sm:mb-[8px]">
                            {processHeading}
                        </h2>
                        <p className="text-[0.8125rem] sm:text-[0.875rem] md:text-[1rem] text-[#666666]">
                            {processSubtitle}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-[20px]">
                        {steps.map((step, index) => (
                            <div key={index} className="bg-white p-3 sm:p-[20px] rounded-[10px] border-[0.9px] border-[rgba(7,7,7,0.2)] min-h-0 md:min-h-[216.1px] h-full flex flex-col items-center justify-start text-center">
                                <div className="w-[40px] sm:w-[50px] md:w-[60.1px] h-[40px] sm:h-[50px] md:h-[60.1px] rounded-full bg-[#223F7F] text-white text-[1rem] sm:text-[1.25rem] md:text-[1.5rem] font-bold flex items-center justify-center mb-2 sm:mb-[12px] flex-shrink-0">
                                    {index + 1}
                                </div>
                                <h3 className="text-[0.875rem] sm:text-[1.125rem] md:text-[1.25rem] font-bold text-[#191919] mb-1.5 sm:mb-[12px] leading-[1.2]">
                                    {step.title}
                                </h3>
                                <p className="text-[0.75rem] sm:text-[0.8125rem] md:text-[0.875rem] leading-[1.5] text-[#666666]">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ApplicationProcess;
