import React from "react";
import { T } from "@/theme";

export default function InfoCard({
    icon,
    title,
    description,
    ctafontweight,
    years,
    seats,
    variant = "program",
    buttonText,
    onClick,
    className = "",
    iconBg,
    cardBg,
    badgeBg,
    badgeClassName,
    iconContainerClassName,
    cardBorder,
    borderColor,
    titleClassName = "",
    titleColor,
    borderRadius,
}) {
    const isProgram = variant === "program";

    // -------------------------
    // VARIANT DEFINITIONS (Responsive)
    // -------------------------
    const variants = {
        program: {
            wrapper: `
      w-full             
      h-full
      flex flex-col items-start justify-start
      rounded-[12px]
      ${className}
      `,
            wrapperStyle: {
                backgroundColor: cardBg || "#EEF2F7",
                border: "1px solid rgba(7, 7, 7, 0.2)",
                padding: "30px", // Uniform padding as per Figma
                gap: "20px",     // Gap between elements as per Figma
                borderRadius: "12px",
            },

            title: `
        ${T.font.family}
        ${T.font.weight.semibold}
        text-[1.375rem] md:text-[1.5rem] leading-[1.3]
        text-left
      `,
            paragraph: `
        w-full
        ${T.font.family} text-[1rem] leading-[1.5rem] text-left
      `,
        },


        vmv: {
            wrapper: `
    w-full                 /* allow responsive width */
    h-full
    flex flex-col items-start justify-start
    rounded-[12px]
    ${className}
  `,
            wrapperStyle: {
                backgroundColor: cardBg || "#FFFFFF",
                border: "1px solid rgba(7, 7, 7, 0.2)",
                padding: "30px",
                gap: "20px",
            },
            title: `
    ${T.font.family}
    ${T.font.weight.semibold}
    text-[1.75rem] leading-[1.75rem] text-left
  `,
            paragraph: `
    w-full
    ${T.typography.sectionBody}
  `,
        },


        whychoose: {
            wrapper: `
        w-full max-w-[380px]
        flex flex-col items-start justify-start
        rounded-[8px]
        bg-white
      `,
            wrapperStyle: {
                padding: "30px",
                border: `1px solid ${T.color.border}`,
                borderRadius: "8px",
                gap: "18px",
            },
            title: `
    ${T.font.family}
    ${T.font.weight.semibold}
    text-[1.25rem]
    leading-[1.75rem]
    text-left
    text-[#191919]
  `,
            paragraph: `
    ${T.font.family}
    font-normal
    text-[1.125rem]
    leading-[1.625rem]
    text-left
  `,
        },

        feature: {
            wrapper: `
        w-full
        max-w-[282.2px]
        min-h-[296.1px]
        flex flex-col items-start justify-start
        rounded-[12px]
        bg-[#EEF2F7]
        mx-auto
      `,
            wrapperStyle: {
                paddingTop: "23.7px",
                paddingLeft: "23.7px",
                paddingRight: "23.7px",
                paddingBottom: "23.7px",
                border: `1px solid ${T.color.border}`,
                boxShadow:
                    "0px 8px 16px rgba(0, 140, 140, 0.04), 0px 4px 8px rgba(0, 140, 140, 0.08)",
                gap: "16.8px",
            },
            title: `
        ${T.font.family}
        ${T.font.weight.semibold}
        text-[1.25rem] leading-[1.75rem]
        text-left
        w-full
      `,
            paragraph: `
        ${T.font.family}
        font-regular
        text-[1.125rem] leading-[1.5rem]
        text-left
        w-full
      `,
        },

        featureLeft: {
            wrapper: `
    w-[259.2px]
    h-[270.1px]
    flex flex-col items-start justify-start
    rounded-[9.87px]
    bg-white
  `,
            wrapperStyle: {
                paddingTop: "23.7px",
                paddingLeft: "23.7px",
                paddingRight: "23.7px",
                paddingBottom: "23.7px",
                border: `1px solid ${T.color.border}`,
                boxShadow:
                    "0px 8px 16px rgba(0, 140, 140, 0.04), 0px 4px 8px rgba(0, 140, 140, 0.08)",
                gap: "16.8px",
            },
            title: `
    ${T.font.family}
    ${T.font.weight.semibold}
    text-[1.25rem] leading-[1.75rem]
    text-left
    w-full
  `,
            paragraph: `
    ${T.font.family}
    text-[1rem] leading-[1.5rem]
    text-left
    w-full
  `,
        },

        keystrength: {
            wrapper: `
    w-full
    h-full
    flex flex-col items-start justify-start
    rounded-[9.87px]
    bg-[#F7F9FC]
  `,
            wrapperStyle: {
                backgroundColor: "#FFF",
                padding: "30px",
                gap: "12px",

                /* ⭐ Only bottom stroke */
                borderBottom: `4px solid ${borderColor || "#008C8C"}`,

                /* ⭐ Ensure NO borders anywhere else */
                borderTop: "none",
                borderLeft: "none",
                borderRight: "none",

                /* ⭐ Smooth rounded inner look like Figma */
                borderRadius: "12px",
                boxShadow: "0px 1px 2px -1px rgba(0, 0, 0, 0.1), 0px 1px 3px 0px rgba(0, 0, 0, 0.1)"
            },

            title: `
    ${T.font.family}
    ${T.font.weight.semibold}
    text-[1.375rem] leading-[2.075rem]
    text-left w-full
  `,

            paragraph: `
    ${T.font.family}
    text-[0.9869rem] leading-[1.725rem]
    text-left
    w-full
  `,
        },

        research: {
            wrapper: `
    w-full
    h-full
    flex flex-col justify-start items-start
    rounded-[12px]
    bg-white
  `,
            wrapperStyle: {
                border: "1px solid #e5e7eb",
                padding: "20px",
                gap: "14px",
            },
            title: `
    ${T.font.family}
    ${T.font.weight.semibold}
    text-[1.25rem] leading-[1.75rem]
    text-left
    text-[#223f7f]
  `,
            paragraph: `
    ${T.font.family}
    ${T.font.weight.regular}
    text-[1.125rem] leading-[1.625rem]
    text-left
    w-full
    text-[#191919BF]
  `,
        },

        socialCommitment: {
            wrapper: `
    w-full
    h-full
    flex flex-col items-start justify-start
    rounded-[12px]
    bg-[#EEF2F7]
  `,
            wrapperStyle: {
                backgroundColor: "#EEF2F7",
                padding: "24px",
                gap: "12px",
                /* No border, using shadow matching image snippet */
                boxShadow: "0px 8px 16px 0px rgba(0, 140, 140, 0.04), 0px 0px 4px 0px rgba(0, 140, 140, 0.04), 0px 0px 4px 0px rgba(0, 140, 140, 0.08)",
            },
            title: `
    ${T.font.family}
    ${T.font.weight.semibold}
    text-[1.25rem] leading-[1.75rem]
    text-left
    w-full
    text-[#223f7f]
  `,
            paragraph: `
    ${T.font.family}
    font-normal
    text-[1rem] leading-[1.5rem]
    text-left
    w-full
    text-[rgba(25,25,25,0.75)]
  `,
        },

        studentExperience: {
            wrapper: `
            w-full
            flex flex-col items-start justify-start 
            ${className}
            `,
            wrapperStyle: {
                backgroundColor: cardBg || "#FFFFFF",
                borderRadius: "12px",
                padding: "20px",
                gap: "12px",
                border: cardBorder || "none",
                /* No border as per visual/snippet, relying on shadow/bg */
                boxShadow: "0px 8px 16px 0px rgba(0, 140, 140, 0.04), 0px 0px 4px 0px rgba(0, 140, 140, 0.04), 0px 0px 4px 0px rgba(0, 140, 140, 0.08)",
            },
            title: `
    ${T.font.family}
    ${T.font.weight.semibold}
    text-[1.375rem] leading-[1.2]
    text-left
    w-full
    ${titleClassName}
  `,
            paragraph: `
    ${T.font.family}
    font-normal
    text-[1.125rem] leading-[1.44]
    text-left
    w-full
  `,
        },

    };

    const v = variants[variant] || variants.program;

    // -------------------------
    // ICON RENDER
    // -------------------------
    const renderIcon = () => {
        const isSvgComponent = typeof icon !== "string";

        // =====================
        // RESEARCH (SVG JSX)
        // =====================
        if (variant === "research") {
            return (
                <div className="w-[40px] h-[40px] flex items-center justify-center shrink-0">
                    {isSvgComponent ? (
                        icon
                    ) : (
                        <img
                            loading="lazy"
                            decoding="async"
                            src={icon}
                            alt=""
                            className="w-[38px] h-[38px] object-contain"
                        />
                    )}
                </div>
            );
        }

        // =====================
        // KEY STRENGTH
        // =====================
        if (variant === "keystrength") {
            return (
                <div
                    className={`
                        flex items-center justify-center shrink-0
                        ${iconContainerClassName || "w-[55.26px] h-[55.26px] rounded-[9.87px]"}
                    `}
                    style={{ backgroundColor: iconBg || T.color.primary }}
                >
                    {isSvgComponent ? (
                        icon
                    ) : (
                        <img
                            loading="lazy"
                            decoding="async"
                            src={icon}
                            alt=""
                            className="w-[28px] h-[28px] object-contain"
                        />
                    )}
                </div>
            );
        }

        // =====================
        // WHY CHOOSE
        // =====================
        if (variant === "whychoose") {
            return (
                <div
                    className="flex items-center justify-center shrink-0"
                    style={{
                        width: "55.26px",
                        height: "55.26px",
                        borderRadius: "16.18px",
                        backgroundColor: "#223F7F1A",
                    }}
                >
                    {isSvgComponent ? (
                        icon
                    ) : (
                        <img
                            loading="lazy"
                            decoding="async"
                            src={icon}
                            alt=""
                            className="w-[28px] h-[28px] object-contain"
                        />
                    )}
                </div>
            );
        }

        // =====================
        // DEFAULT (program, vmv, feature, featureLeft, etc.)
        // =====================
        return (
            <div
                className={`
          flex items-center justify-center
          rounded-[9.9px]
          shrink-0
          ${iconContainerClassName || "w-[55.3px] h-[55.3px]"}
        `}
                style={{ backgroundColor: iconBg || T.color.primary }}
            >
                {isSvgComponent ? (
                    icon
                ) : (
                    <img
                        loading="lazy"
                        decoding="async"
                        src={icon}
                        alt=""
                        className="w-[28px] h-[28px] object-contain"
                    />
                )}
            </div>
        );
    };


    // -------------------------
    // RENDER COMPONENT
    // -------------------------
    return (
        <div
            className={`content-card ${v.wrapper}`}
            style={{
                ...v.wrapperStyle,
                ...(cardBg ? { backgroundColor: cardBg } : {}),
                ...(cardBorder ? { border: cardBorder, boxShadow: 'none' } : {}),
                ...(borderRadius ? { borderRadius: borderRadius } : {})
            }}
        >
            {/* ICON */}
            {renderIcon()}

            {/* TITLE */}
            <h4
                className={v.title}
                style={{ color: titleColor || T.color.text.secondary }}
            >
                {title}
            </h4>

            {/* BADGES FOR PROGRAM VARIANT */}
            {isProgram && (
                <div className="flex items-center gap-[10px]">
                    <span
                        className={`
              flex items-center justify-center
              rounded-[4px]
              ${ctafontweight}
              font-montserrat text-[0.875rem] leading-[1.43]
              ${badgeClassName || "h-[30px] px-[12px]"}
            `}
                        style={{ backgroundColor: badgeBg || T.color.primary, color: "#FFFFFF" }}
                    >
                        {years}
                    </span>
                </div>
            )
            }

            {/* DESCRIPTION */}
            <p
                className={v.paragraph}
                style={{
                    color:
                        variant === "whychoose"
                            ? "rgba(25, 25, 25, 0.75)"
                            : variant === "research"
                                ? "#191919BF" : variant === "program" ? "#6B7280"
                                    : "#6B7280",
                }}
            >
                {description}
            </p>

            {/* BUTTON (Added for Research Variant compatibility) */}
            {
                buttonText && (
                    <button
                        onClick={onClick}
                        className="mt-4 flex items-center gap-2 text-[#008C8C] font-semibold text-[0.875rem] hover:underline"
                    >
                        {buttonText} <span>→</span>
                    </button>
                )
            }
        </div >
    );
}
