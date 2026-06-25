import React, { useEffect, useState } from "react";
import { T } from "@/theme";
import { getFacultyInitials } from "@/utils/facultyInitials";

const FacultyAvatar = ({
    name = "",
    image = "",
    className = "",
    imgClassName = "w-full h-full object-cover object-top",
    initialsClassName = "text-[2rem] sm:text-[2.5rem] md:text-[3rem]",
}) => {
    const [imageFailed, setImageFailed] = useState(false);
    const showPlaceholder = !image || imageFailed;
    const initials = getFacultyInitials(name) || "DR";

    useEffect(() => {
        setImageFailed(false);
    }, [image]);

    if (showPlaceholder) {
        return (
            <div
                className={`w-full h-full flex items-center justify-center bg-gradient-to-br from-[#DCE4F3] to-[#C9D4EA] ${className}`}
                aria-hidden
            >
                <span
                    className={`${T.font.family} text-[#223F7F] font-semibold ${initialsClassName}`}
                >
                    {initials}
                </span>
            </div>
        );
    }

    return (
        <img
            src={image}
            alt=""
            className={imgClassName}
            onError={() => setImageFailed(true)}
        />
    );
};

export default FacultyAvatar;
