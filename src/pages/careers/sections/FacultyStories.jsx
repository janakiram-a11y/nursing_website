import React from "react";

/**
 * @param {{
 *   facultyStoriesHeading: string,
 *   stories: { name: string, role: string, image: string, text: string }[],
 * }} props
 */
const FacultyStories = ({ facultyStoriesHeading, stories }) => {
    const list = Array.isArray(stories) ? stories : [];

    return (
        <section className="py-[24px] sm:py-[40px] lg:py-[80px] bg-white w-full font-montserrat">
            <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-[120px]">
                <h2 className="text-[1.375rem] sm:text-[1.75rem] md:text-[2.5rem] font-bold text-[#223F7F] mb-[20px] sm:mb-[30px] lg:mb-[40px]">
                    {facultyStoriesHeading}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-[20px]">
                    {list.map((story, index) => (
                        <div key={`${story.name}-${index}`} className="bg-[#eef2f7] p-4 sm:p-[20px] md:p-[30px] rounded-[7.5px] h-full md:min-h-[336px] flex flex-col justify-start">
                            <div className="flex items-center gap-3 sm:gap-[15px] mb-3 sm:mb-[20px] min-h-[48px] sm:min-h-[60px]">
                                <img
                                    src={story.image}
                                    alt={story.name}
                                    className="w-[40px] h-[40px] sm:w-[48px] sm:h-[48px] rounded-full object-cover flex-shrink-0"
                                />
                                <div className="flex flex-col gap-[2px] sm:gap-[4px]">
                                    <h4 className="text-[0.8125rem] sm:text-[0.9375rem] font-semibold text-[#191919] leading-[1.4]">{story.name}</h4>
                                    <p className="text-[0.75rem] sm:text-[0.8188rem] font-medium text-[#191919] opacity-75 leading-[1.43]">{story.role}</p>
                                </div>
                            </div>
                            <p className="text-[0.875rem] sm:text-[1rem] md:text-[1.125rem] leading-[1.44] text-[#191919] opacity-75 text-left">
                                {story.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FacultyStories;
