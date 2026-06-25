import React from "react";
import { T } from "@/theme";

const services = [
    {
        title: "Book Lending",
        desc: "Borrow books for specified periods with easy renewal options",
        icon: (
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14 8.16406V24.4974" stroke="#223F7F" stroke-width="2.33333" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M3.49967 21C3.19026 21 2.89351 20.8771 2.67472 20.6583C2.45592 20.4395 2.33301 20.1428 2.33301 19.8333V4.66667C2.33301 4.35725 2.45592 4.0605 2.67472 3.84171C2.89351 3.62292 3.19026 3.5 3.49967 3.5H9.33301C10.5707 3.5 11.7577 3.99167 12.6328 4.86683C13.508 5.742 13.9997 6.92899 13.9997 8.16667C13.9997 6.92899 14.4913 5.742 15.3665 4.86683C16.2417 3.99167 17.4287 3.5 18.6663 3.5H24.4997C24.8091 3.5 25.1058 3.62292 25.3246 3.84171C25.5434 4.0605 25.6663 4.35725 25.6663 4.66667V19.8333C25.6663 20.1428 25.5434 20.4395 25.3246 20.6583C25.1058 20.8771 24.8091 21 24.4997 21H17.4997C16.5714 21 15.6812 21.3687 15.0248 22.0251C14.3684 22.6815 13.9997 23.5717 13.9997 24.5C13.9997 23.5717 13.6309 22.6815 12.9745 22.0251C12.3182 21.3687 11.4279 21 10.4997 21H3.49967Z" stroke="#223F7F" stroke-width="2.33333" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

        )
    },
    {
        title: "Remote Access",
        desc: "Access digital resources from anywhere with your credentials",
        icon: (
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.9997 25.6693C20.443 25.6693 25.6663 20.4459 25.6663 14.0026C25.6663 7.55928 20.443 2.33594 13.9997 2.33594C7.55635 2.33594 2.33301 7.55928 2.33301 14.0026C2.33301 20.4459 7.55635 25.6693 13.9997 25.6693Z" stroke="#223F7F" stroke-width="2.33333" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M13.9997 2.33594C11.0039 5.48145 9.33301 9.6588 9.33301 14.0026C9.33301 18.3464 11.0039 22.5238 13.9997 25.6693C16.9954 22.5238 18.6663 18.3464 18.6663 14.0026C18.6663 9.6588 16.9954 5.48145 13.9997 2.33594Z" stroke="#223F7F" stroke-width="2.33333" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M2.33301 14H25.6663" stroke="#223F7F" stroke-width="2.33333" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

        )
    },
    {
        title: "Research Support",
        desc: "Expert librarian assistance for research and literature reviews",
        icon: (
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.6668 24.5V22.1667C18.6668 20.929 18.1752 19.742 17.3 18.8668C16.4248 17.9917 15.2378 17.5 14.0002 17.5H7.00016C5.76249 17.5 4.5755 17.9917 3.70033 18.8668C2.82516 19.742 2.3335 20.929 2.3335 22.1667V24.5" stroke="#223F7F" stroke-width="2.33333" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M18.6665 3.64844C19.6672 3.90787 20.5535 4.49225 21.1861 5.30984C21.8188 6.12744 22.1621 7.13197 22.1621 8.16577C22.1621 9.19957 21.8188 10.2041 21.1861 11.0217C20.5535 11.8393 19.6672 12.4237 18.6665 12.6831" stroke="#223F7F" stroke-width="2.33333" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M25.6665 24.4968V22.1634C25.6657 21.1295 25.3216 20.125 24.6881 19.3078C24.0546 18.4906 23.1677 17.9069 22.1665 17.6484" stroke="#223F7F" stroke-width="2.33333" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M10.5002 12.8333C13.0775 12.8333 15.1668 10.744 15.1668 8.16667C15.1668 5.58934 13.0775 3.5 10.5002 3.5C7.92283 3.5 5.8335 5.58934 5.8335 8.16667C5.8335 10.744 7.92283 12.8333 10.5002 12.8333Z" stroke="#223F7F" stroke-width="2.33333" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

        )
    },
    {
        title: "Information Literacy",
        desc: "Training programs on using library resources effectively",
        icon: (
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24.9903 12.7454C25.1991 12.6532 25.3763 12.5018 25.5 12.31C25.6237 12.1181 25.6883 11.8941 25.686 11.6659C25.6836 11.4376 25.6143 11.2151 25.4867 11.0258C25.3591 10.8365 25.1788 10.6888 24.9681 10.601L14.9686 6.04635C14.6646 5.90769 14.3344 5.83594 14.0003 5.83594C13.6661 5.83594 13.3359 5.90769 13.0319 6.04635L3.03359 10.5964C2.82588 10.6873 2.64919 10.8368 2.52511 11.0266C2.40104 11.2164 2.33496 11.4383 2.33496 11.665C2.33496 11.8918 2.40104 12.1136 2.52511 12.3034C2.64919 12.4932 2.82588 12.6427 3.03359 12.7337L13.0319 17.293C13.3359 17.4317 13.6661 17.5034 14.0003 17.5034C14.3344 17.5034 14.6646 17.4317 14.9686 17.293L24.9903 12.7454Z" stroke="#223F7F" stroke-width="2.33333" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M25.6665 11.6641V18.6641" stroke="#223F7F" stroke-width="2.33333" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M7 14.5859V18.6693C7 19.5975 7.7375 20.4878 9.05025 21.1441C10.363 21.8005 12.1435 22.1693 14 22.1693C15.8565 22.1693 17.637 21.8005 18.9497 21.1441C20.2625 20.4878 21 19.5975 21 18.6693V14.5859" stroke="#223F7F" stroke-width="2.33333" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

        )
    }
];

const LibraryServices = () => {
    return (
        <section className="py-10 sm:py-14 md:py-16 lg:py-[80px] w-full bg-white">
            <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-[120px]">
                <h2 className={`font-montserrat font-bold text-[1.5rem] sm:text-[2rem] md:text-[2.25rem] text-[#223F7F] mb-6 sm:mb-8 md:mb-[40px]`}>
                    Library Services
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-[20px] justify-center">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="w-full min-h-0 sm:min-h-[200px] lg:min-h-[228px] bg-[#EEF2F7] rounded-[10px] sm:rounded-[12px] p-4 sm:p-5 md:p-[24px] flex flex-col items-start gap-2 sm:gap-3 lg:gap-[12px]"
                        >
                            <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-[56px] lg:h-[56px] bg-white rounded-[6px] sm:rounded-[8px] flex items-center justify-center text-[#223F7F] shrink-0 [&>svg]:w-6 [&>svg]:h-6 sm:[&>svg]:w-7 sm:[&>svg]:h-7">
                                {service.icon}
                            </div>
                            <h3 className={`font-montserrat font-medium text-[1.125rem] sm:text-[1.25rem] text-[#191919]`}>
                                {service.title}
                            </h3>
                            <p className={`font-montserrat text-[0.875rem] sm:text-[1rem] lg:text-[1.125rem] text-[#191919BF] leading-[1.44]`}>
                                {service.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LibraryServices;
