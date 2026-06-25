import React from "react";
import { T } from "@/theme";

const stats = [
    {
        value: "50,000+",
        label: "Print Books",
        icon: (
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 9.33594V28.0026" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M4.00033 24C3.6467 24 3.30756 23.8595 3.05752 23.6095C2.80747 23.3594 2.66699 23.0203 2.66699 22.6667V5.33333C2.66699 4.97971 2.80747 4.64057 3.05752 4.39052C3.30756 4.14048 3.6467 4 4.00033 4H10.667C12.0815 4 13.438 4.5619 14.4382 5.5621C15.4384 6.56229 16.0003 7.91885 16.0003 9.33333C16.0003 7.91885 16.5622 6.56229 17.5624 5.5621C18.5626 4.5619 19.9192 4 21.3337 4H28.0003C28.3539 4 28.6931 4.14048 28.9431 4.39052C29.1932 4.64057 29.3337 4.97971 29.3337 5.33333V22.6667C29.3337 23.0203 29.1932 23.3594 28.9431 23.6095C28.6931 23.8595 28.3539 24 28.0003 24H20.0003C18.9395 24 17.922 24.4214 17.1719 25.1716C16.4218 25.9217 16.0003 26.9391 16.0003 28C16.0003 26.9391 15.5789 25.9217 14.8288 25.1716C14.0786 24.4214 13.0612 24 12.0003 24H4.00033Z" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

        )
    },
    {
        value: "25,000+",
        label: "E-Books",
        icon: (
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.99967 29.3307C7.29243 29.3307 6.61415 29.0498 6.11406 28.5497C5.61396 28.0496 5.33301 27.3713 5.33301 26.6641V5.33073C5.33301 4.62349 5.61396 3.94521 6.11406 3.44512C6.61415 2.94502 7.29243 2.66407 7.99967 2.66407H18.6663C19.0884 2.66338 19.5065 2.7462 19.8964 2.90776C20.2863 3.06931 20.6404 3.30641 20.9383 3.6054L25.7223 8.3894C26.0221 8.68741 26.2599 9.04186 26.4219 9.43228C26.584 9.8227 26.667 10.2414 26.6663 10.6641V26.6641C26.6663 27.3713 26.3854 28.0496 25.8853 28.5497C25.3852 29.0498 24.7069 29.3307 23.9997 29.3307H7.99967Z" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M18.667 2.66406V9.33073C18.667 9.68435 18.8075 10.0235 19.0575 10.2735C19.3076 10.5236 19.6467 10.6641 20.0003 10.6641H26.667" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M13.3337 12H10.667" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M21.3337 17.3359H10.667" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M21.3337 22.6641H10.667" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

        )
    },
    {
        value: "10,000+",
        label: "Medical Journals",
        icon: (
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 24H18.6667" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M4 29.3359H28" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M18.6668 29.3307C21.1422 29.3307 23.5162 28.3474 25.2665 26.5971C27.0168 24.8467 28.0002 22.4727 28.0002 19.9974C28.0002 17.522 27.0168 15.1481 25.2665 13.3977C23.5162 11.6474 21.1422 10.6641 18.6668 10.6641H17.3335" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M12 18.6641H14.6667" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M12.0002 16C11.2929 16 10.6146 15.719 10.1145 15.219C9.61445 14.7189 9.3335 14.0406 9.3335 13.3333V8H17.3335V13.3333C17.3335 14.0406 17.0525 14.7189 16.5524 15.219C16.0524 15.719 15.3741 16 14.6668 16H12.0002Z" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M15.9998 7.9974V3.9974C15.9998 3.64377 15.8594 3.30464 15.6093 3.05459C15.3593 2.80454 15.0201 2.66406 14.6665 2.66406H11.9998C11.6462 2.66406 11.3071 2.80454 11.057 3.05459C10.807 3.30464 10.6665 3.64377 10.6665 3.9974V7.9974" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

        )
    },
    {
        value: "20+",
        label: "Databases",
        icon: (
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 10.6641C22.6274 10.6641 28 8.8732 28 6.66406C28 4.45492 22.6274 2.66406 16 2.66406C9.37258 2.66406 4 4.45492 4 6.66406C4 8.8732 9.37258 10.6641 16 10.6641Z" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M4 6.66406V25.3307C4 26.3916 5.26428 27.409 7.51472 28.1592C9.76516 28.9093 12.8174 29.3307 16 29.3307C19.1826 29.3307 22.2348 28.9093 24.4853 28.1592C26.7357 27.409 28 26.3916 28 25.3307V6.66406" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M4 16C4 17.0609 5.26428 18.0783 7.51472 18.8284C9.76516 19.5786 12.8174 20 16 20C19.1826 20 22.2348 19.5786 24.4853 18.8284C26.7357 18.0783 28 17.0609 28 16" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

        )
    },
    {
        value: "200+",
        label: "Theses & Dissertations",
        icon: (
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19.9997 24H13.333" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M23.9997 18.6641H13.333" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M5.33366 29.3307H26.667C27.3742 29.3307 28.0525 29.0498 28.5526 28.5497C29.0527 28.0496 29.3337 27.3713 29.3337 26.6641V5.33073C29.3337 4.62349 29.0527 3.94521 28.5526 3.44511C28.0525 2.94501 27.3742 2.66406 26.667 2.66406H10.667C9.95975 2.66406 9.28147 2.94501 8.78137 3.44511C8.28128 3.94521 8.00033 4.62349 8.00033 5.33073V26.6641C8.00033 27.3713 7.71937 28.0496 7.21928 28.5497C6.71918 29.0498 6.0409 29.3307 5.33366 29.3307ZM5.33366 29.3307C4.62641 29.3307 3.94814 29.0498 3.44804 28.5497C2.94794 28.0496 2.66699 27.3713 2.66699 26.6641V14.6641C2.66699 13.9568 2.94794 13.2785 3.44804 12.7784C3.94814 12.2783 4.62641 11.9974 5.33366 11.9974H8.00033" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M22.6663 8H14.6663C13.93 8 13.333 8.59695 13.333 9.33333V12C13.333 12.7364 13.93 13.3333 14.6663 13.3333H22.6663C23.4027 13.3333 23.9997 12.7364 23.9997 12V9.33333C23.9997 8.59695 23.4027 8 22.6663 8Z" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

        )
    },
    {
        value: "300+",
        label: "PC Terminals & Wi-Fi",
        icon: (
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.0003 29.3307C23.3641 29.3307 29.3337 23.3612 29.3337 15.9974C29.3337 8.6336 23.3641 2.66406 16.0003 2.66406C8.63653 2.66406 2.66699 8.6336 2.66699 15.9974C2.66699 23.3612 8.63653 29.3307 16.0003 29.3307Z" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M16.0003 2.66406C12.5766 6.25893 10.667 11.033 10.667 15.9974C10.667 20.9617 12.5766 25.7359 16.0003 29.3307C19.424 25.7359 21.3337 20.9617 21.3337 15.9974C21.3337 11.033 19.424 6.25893 16.0003 2.66406Z" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M2.66699 16H29.3337" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

        )
    },
    {
        value: "30+",
        label: "Newspapers",
        icon: (
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21.3335 8L26.6668 26.6667" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M16 8V26.6667" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M10.6665 10.6641V26.6641" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M5.3335 5.33594V26.6693" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

        )
    },
    {
        value: "15K+",
        label: "E-Journals",
        icon: (
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.00016 29.3307C7.29292 29.3307 6.61464 29.0498 6.11454 28.5497C5.61445 28.0496 5.3335 27.3713 5.3335 26.6641V5.33073C5.3335 4.62349 5.61445 3.94521 6.11454 3.44512C6.61464 2.94502 7.29292 2.66407 8.00016 2.66407H18.6668C19.0889 2.66338 19.5069 2.7462 19.8969 2.90776C20.2868 3.06931 20.6409 3.30641 20.9388 3.6054L25.7228 8.3894C26.0226 8.68741 26.2604 9.04186 26.4224 9.43228C26.5844 9.8227 26.6675 10.2414 26.6668 10.6641V26.6641C26.6668 27.3713 26.3859 28.0496 25.8858 28.5497C25.3857 29.0498 24.7074 29.3307 24.0002 29.3307H8.00016Z" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M18.6665 2.66406V9.33073C18.6665 9.68435 18.807 10.0235 19.057 10.2735C19.3071 10.5236 19.6462 10.6641 19.9998 10.6641H26.6665" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M13.3332 12H10.6665" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M21.3332 17.3359H10.6665" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M21.3332 22.6641H10.6665" stroke="#223F7F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

        )
    }
];

const LibraryStats = () => {
    return (
        <section className="py-10 sm:py-14 md:py-16 lg:py-[80px] bg-[#EEF2F7] w-full">
            <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-5 md:px-6 lg:px-8">
                <h2 className={`font-montserrat font-bold text-[1.5rem] sm:text-[2rem] md:text-[2.25rem] text-[#223F7F] mb-6 sm:mb-8 md:mb-[40px]`}>
                    Library at a Glance
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-[20px]">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-[12px] sm:rounded-[16px] w-full min-h-0 sm:min-h-[180px] lg:min-h-[203px] pt-5 px-4 pb-5 sm:pt-6 sm:px-5 sm:pb-6 lg:pt-[32px] lg:px-[31px] lg:pb-[32px] flex flex-col items-center justify-start gap-2 sm:gap-3 lg:gap-[12px] shadow-[0_2px_4px_-2px_rgba(0,0,0,0.1),0_4px_6px_-1px_rgba(0,0,0,0.1)]"
                        >
                            <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-[64px] lg:h-[64px] shrink-0 rounded-full bg-[rgba(34,63,127,0.1)] flex items-center justify-center text-[#223F7F] [&>svg]:w-6 [&>svg]:h-6 sm:[&>svg]:w-8 sm:[&>svg]:h-8 lg:[&>svg]:w-8 lg:[&>svg]:h-8">
                                {stat.icon}
                            </div>
                            <div className="flex flex-col items-center gap-0 min-w-0">
                                <h3 className={`font-montserrat text-[1.125rem] sm:text-[1.25rem] lg:text-[1.375rem] font-semibold text-[#223F7F] mb-0 sm:mb-[4px]`}>
                                    {stat.value}
                                </h3>
                                <p className={`font-montserrat text-[0.875rem] sm:text-[1rem] lg:text-[1.125rem] text-[rgba(25,25,25,0.75)] font-normal text-center leading-[1.44]`}>
                                    {stat.label}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LibraryStats;
