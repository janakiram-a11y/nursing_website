import React, { useLayoutEffect, useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useHero } from "@/context/HeroContext";
import { getDepartmentByRouteParam } from "@/services/contentApi";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";
import { getDepartmentHeroImage, isPresentDepartmentImageUrl } from "@/data/departmentsList";
import { getAcademicDepartmentBySlug } from "@/data/academicDepartments";

import DepartmentOverviewSection from "./sections/DepartmentOverviewSection";
import AcademicsSectionGeneric from "./sections/AcademicsSectionGeneric";
import ConferencesSectionGeneric from "./sections/ConferencesSectionGeneric";
import FacilitiesSectionGeneric from "./sections/FacilitiesSectionGeneric";
import ResearchSectionGeneric from "./sections/ResearchSectionGeneric";
import FacultySpotlightSection from "@/pages/nursing/FacultySpotlight";

/** Faculty card when no photo — matches legacy department faculty placeholders. */
const DEFAULT_FACULTY_IMAGE = "/assets/departments/departfac.png";
const DEFAULT_CONFERENCE_IMAGE = "/assets/departments/conferences.png";
const UUID_RE = /[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}/i;

const EnvelopeIcon = ({ width = "24", height = "24", color = "currentColor", strokeWidth = "1.5" }) => (
    <svg width={width} height={height} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 8L10.89 13.26C11.2187 13.4793 11.6087 13.5964 12.0031 13.5964C12.3975 13.5964 12.7875 13.4793 13.1162 13.26L21 8M5.25 19.5H18.75C19.9926 19.5 21 18.4926 21 17.25V6.75C21 5.50736 19.9926 4.5 18.75 4.5H5.25C4.00736 4.5 3 5.50736 3 6.75V17.25C3 18.4926 4.00736 19.5 5.25 19.5Z" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const HatIcon = ({ width = "20", height = "20", color = "#191919", strokeWidth = "1.6" }) => (
    <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clipPath="url(#clip0_621_1341)">
            <path d="M17.3012 8.82275C17.4458 8.75896 17.5685 8.65415 17.6541 8.52131C17.7398 8.38847 17.7845 8.23342 17.7829 8.07539C17.7812 7.91735 17.7333 7.76327 17.6449 7.63222C17.5566 7.50117 17.4318 7.39892 17.2859 7.33814L10.3628 4.18474C10.1523 4.08874 9.92368 4.03906 9.69236 4.03906C9.46103 4.03906 9.23240 4.08874 9.02194 4.18474L2.09966 7.33491C1.95585 7.39789 1.83352 7.50141 1.74762 7.63281C1.66172 7.76421 1.61597 7.91780 1.61597 8.07479C1.61597 8.23178 1.66172 8.38537 1.74762 8.51677C1.83352 8.64817 1.95585 8.75169 2.09966 8.81467L9.02194 11.9713C9.23240 12.0673 9.46103 12.1170 9.69236 12.1170C9.92368 12.1170 10.1523 12.0673 10.3628 11.9713L17.3012 8.82275Z" stroke={color} strokeOpacity="0.75" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M17.7698 8.07812V12.9245" stroke={color} strokeOpacity="0.75" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4.84473 10.0938V12.9208C4.84473 13.5635 5.35533 14.1798 6.26421 14.6343C7.17308 15.0887 8.40578 15.3440 9.69113 15.3440C10.9765 15.3440 12.2092 15.0887 13.1181 14.6343C14.0269 14.1798 14.5375 13.5635 14.5375 12.9208V10.0938" stroke={color} strokeOpacity="0.75" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
            <clipPath id="clip0_621_1341">
                <rect width="19.3856" height="19.3856" fill="white" />
            </clipPath>
        </defs>
    </svg>
);

const RibbonIcon = ({ width = "20", height = "20", color = "#191919", strokeWidth = "1.6" }) => (
    <svg width={width} height={height} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="8" r="7" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8.21094 13.8896L7 23L12 20L17 23L15.789 13.8896" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const BookIcon = ({ width = "28", height = "28", color = "#223F7F", strokeWidth = "2" }) => (
    <svg width={width} height={height} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 8.16797V24.5013" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3.49967 21C3.19026 21 2.89351 20.8771 2.67472 20.6583C2.45592 20.4395 2.33301 20.1428 2.33301 19.8333V4.66667C2.33301 4.35725 2.45592 4.0605 2.67472 3.84171C2.89351 3.62292 3.19026 3.5 3.49967 3.5H9.33301C10.5707 3.5 11.7577 3.99167 12.6328 4.86683C13.508 5.742 13.9997 6.92899 13.9997 8.16667C13.9997 6.92899 14.4913 5.742 15.3665 4.86683C16.2417 3.99167 17.4287 3.5 18.6663 3.5H24.4997C24.8091 3.5 25.1058 3.62292 25.3246 3.84171C25.5434 4.0605 25.6663 4.35725 25.6663 4.66667V19.8333C25.6663 20.1428 25.5434 20.4395 25.3246 20.6583C25.1058 20.8771 24.8091 21 24.4997 21H17.4997C16.5714 21 15.6812 21.3687 15.0248 22.0251C14.3684 22.6815 13.9997 23.5717 13.9997 24.5C13.9997 23.5717 13.6309 22.6815 12.9745 22.0251C12.3182 21.3687 11.4279 21 10.4997 21H3.49967Z" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const mapFaculty = (items = []) =>
    items
        .filter((f) => f?.name || f?.role || f?.department || f?.qualifications || f?.specialty || f?.experience)
        .map((f, i) => ({
            id: `${f.name || "faculty"}-${i}`,
            profileId:
                (typeof f.profileId === "string" && f.profileId) ||
                (typeof f.facultyId === "string" && f.facultyId) ||
                (typeof f.profileUrl === "string" ? (f.profileUrl.match(UUID_RE)?.[0] || "") : ""),
            img:
                [f.imageUrl, f.image, f.profileImage, f.avatar, f.thumbnail].find((u) =>
                    isPresentDepartmentImageUrl(u),
                ) || DEFAULT_FACULTY_IMAGE,
            name: f.name || "Faculty",
            role: f.role || "",
            qualification: f.qualifications || f.department || "",
            details: [
                ...(f.qualifications ? [{ icon: <HatIcon />, text: f.qualifications }] : []),
                ...(f.specialty ? [{ icon: <BookIcon width="20" height="20" color="#191919" strokeWidth="1.6" />, text: f.specialty }] : []),
                ...(f.experience ? [{ icon: <RibbonIcon />, text: f.experience }] : []),
            ],
        }));

const mapBottomStats = (items = []) =>
    items
        .filter((s) => s?.value || s?.label || s?.sublabel)
        .map((s) => ({ value: s.value || "-", label: s.label || "", desc: s.sublabel || "" }));

const mapResearchStats = (items = []) =>
    items
        .filter((s) => s?.value || s?.label)
        .map((s) => ({ value: s.value || "-", label: s.label || "" }));

const mapResearchItems = (items = []) =>
    items
        .filter((r) => r?.title || r?.principalInvestigators || r?.funding || r?.duration || r?.studyStatus)
        .map((r) => ({
            title: r.title || "",
            status: r.status || "",
            pi: r.principalInvestigators || "",
            funding: r.funding || "",
            duration: r.duration || "",
            studyStatus: r.studyStatus || "",
        }));

const toAcademicsItems = (items = []) => items.map((a) => ({ title: a.title || "", description: a.description || "" }));
const toFacilitiesItems = (items = []) => items.map((f) => ({ title: f.title || "", description: f.description || "" }));

const SkeletonBone = ({ className = "" }) => (
    <div className={`sk-bone-dept relative overflow-hidden bg-[#E5E7EB] rounded ${className}`} aria-hidden />
);

const GenericDepartmentPageSkeleton = () => (
    <div className="flex flex-col w-full min-w-0 bg-white" aria-busy="true" aria-live="polite">
        <div className="relative w-full h-[260px] sm:h-[380px] md:h-[500px] lg:h-[620px] bg-gradient-to-br from-[#1a3163] via-[#223f7f] to-[#223f7f]/80 overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(289deg,rgba(255,255,255,0)_0%,rgba(71,71,71,0.20)_51%,rgba(34,63,127,0.4)_89%)]" />
            <div className="relative h-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-[120px] flex flex-col justify-center gap-5">
                <SkeletonBone className="h-6 sm:h-8 md:h-10 w-[180px] sm:w-[220px] md:w-[280px] !bg-white/25" />
                <SkeletonBone className="h-8 sm:h-12 md:h-16 w-[70%] max-w-[520px] !bg-white/35" />
                <SkeletonBone className="h-4 md:h-5 w-[60%] max-w-[480px] mt-4 !bg-white/25" />
                <SkeletonBone className="h-4 md:h-5 w-[45%] max-w-[360px] !bg-white/25" />
            </div>
        </div>

        <PageSection paddingClass="py-12 md:py-[80px]">
            <div className="flex flex-col lg:flex-row gap-[30px] items-start">
                <div className="flex-1 flex flex-col gap-5 w-full">
                    <SkeletonBone className="h-8 md:h-10 w-[55%] max-w-[420px]" />
                    <div className="flex flex-col gap-3">
                        <SkeletonBone className="h-4 w-full" />
                        <SkeletonBone className="h-4 w-[95%]" />
                        <SkeletonBone className="h-4 w-[88%]" />
                        <SkeletonBone className="h-4 w-[75%]" />
                    </div>
                </div>
                <SkeletonBone className="w-full lg:w-[440px] h-[240px] md:h-[320px] rounded-[12px] shrink-0" />
            </div>
        </PageSection>

        <PageSection paddingClass="py-12 md:py-[60px]" bg="bg-[#EEF2F7]">
            <div className="flex flex-col gap-6">
                <SkeletonBone className="h-7 md:h-9 w-[40%] max-w-[320px]" />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="bg-white border border-[#E5E7EB] rounded-[12px] p-5 flex flex-col gap-3">
                            <SkeletonBone className="h-5 w-[70%]" />
                            <SkeletonBone className="h-4 w-full" />
                            <SkeletonBone className="h-4 w-[85%]" />
                            <SkeletonBone className="h-4 w-[60%]" />
                        </div>
                    ))}
                </div>
            </div>
        </PageSection>

        <PageSection paddingClass="py-12 md:py-[60px]">
            <div className="flex flex-col gap-6">
                <SkeletonBone className="h-7 md:h-9 w-[35%] max-w-[280px]" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {[0, 1, 2].map((i) => (
                        <div key={i} className="bg-white border border-[#D0D7E2] rounded-[9.4px] overflow-hidden flex flex-col">
                            <SkeletonBone className="w-full h-[240px] rounded-none" />
                            <div className="p-5 flex flex-col gap-3">
                                <SkeletonBone className="h-5 w-[70%]" />
                                <SkeletonBone className="h-4 w-[50%]" />
                                <SkeletonBone className="h-4 w-[85%]" />
                                <div className="flex gap-3 mt-2">
                                    <SkeletonBone className="h-10 w-[45%] rounded-[9px]" />
                                    <SkeletonBone className="h-10 w-[45%] rounded-[9px]" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </PageSection>

        <style>{`
            @keyframes skBoneDeptShimmer {
                0% { transform: translateX(-100%); }
                100% { transform: translateX(100%); }
            }
            .sk-bone-dept::after {
                content: "";
                position: absolute;
                inset: 0;
                background-image: linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.65) 50%, rgba(255,255,255,0) 100%);
                animation: skBoneDeptShimmer 1.4s ease-in-out infinite;
            }
            @media (prefers-reduced-motion: reduce) {
                .sk-bone-dept::after { animation: none; background-image: none; }
            }
        `}</style>
    </div>
);

const GenericDepartmentPage = () => {
    const { setHero, hideHero } = useHero();
    const navigate = useNavigate();
    const { collegeSlug = "", slug: legacySlug = "", departmentSlug = "" } = useParams();
    const routeSlug = departmentSlug || legacySlug;
    const [department, setDepartment] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const fallbackDepartment = useMemo(
        () => getAcademicDepartmentBySlug(routeSlug, collegeSlug),
        [routeSlug, collegeSlug]
    );

    useEffect(() => {
        let mounted = true;
        const load = async () => {
            setIsLoading(true);
            try {
                const data = await getDepartmentByRouteParam(routeSlug);
                if (mounted) setDepartment(data);
            } catch {
                if (mounted) setDepartment(null);
            } finally {
                if (mounted) setIsLoading(false);
            }
        };
        load();
        return () => {
            mounted = false;
        };
    }, [routeSlug]);

    const title = useMemo(
        () => department?.title?.replace(/^Department of\s+/i, "") || "",
        [department?.title]
    );
    const heroImage = useMemo(() => {
        const api = department?.heroImageUrl;
        if (isPresentDepartmentImageUrl(api)) return api;
        if (fallbackDepartment?.image) return fallbackDepartment.image;
        const routeKey = department?.slug || routeSlug;
        return getDepartmentHeroImage(routeKey);
    }, [department?.heroImageUrl, department?.slug, fallbackDepartment?.image, routeSlug]);
    const overviewBody = String(department?.overview || "").trim();
    const facultyData = mapFaculty(department?.faculty || []);
    const footerStats = mapBottomStats(department?.bottomStats || []);
    const researchStats = mapResearchStats(department?.researchStats || []);
    const researchItems = mapResearchItems(department?.researchItems || []);
    const academicsItems = toAcademicsItems(department?.academics || []).filter(
        (a) => (a.title || "").trim() || (a.description || "").trim()
    );
    const facilitiesItems = toFacilitiesItems(department?.facilities || []).filter(
        (f) => (f.title || "").trim() || (f.description || "").trim()
    );
    const conferenceParts = String(department?.conferencesText || "").split(/\n\n+/).filter(Boolean);
    const conferenceLine1 = conferenceParts[0] || "";
    const conferenceLine2 = conferenceParts.slice(1).join(" ");

    const heroTitlePrefix = useMemo(() => {
        const p = String(department?.heroTitlePrefix ?? "").trim();
        return p || "Department of";
    }, [department?.heroTitlePrefix]);

    const heroDescription = useMemo(() => {
        const raw = String(
            department?.heroDescription ||
            department?.tagline ||
            overviewBody ||
            ""
        ).trim();
        if (!raw) return "";
        return raw.length > 500 ? `${raw.slice(0, 497)}…` : raw;
    }, [department?.heroDescription, department?.tagline, overviewBody]);

    const overviewSectionImage = useMemo(() => {
        const apiUrl = department?.overviewImageUrl;
        return isPresentDepartmentImageUrl(apiUrl) ? apiUrl : undefined;
    }, [department?.overviewImageUrl]);

    const showOverviewSection = Boolean(
        overviewBody || (department && isPresentDepartmentImageUrl(department?.overviewImageUrl))
    );

    useLayoutEffect(() => {
        if (isLoading || !department) {
            hideHero();
            return undefined;
        }
        setHero({
            stackedDepartmentHero: true,
            title: (
                <>
                    <span className="block font-montserrat font-normal text-[1.5rem] sm:text-[1.75rem] md:text-[2rem] lg:text-[2.375rem] leading-none text-white">
                        {heroTitlePrefix}
                    </span>
                    <span className="block font-montserrat font-bold text-[2.25rem] sm:text-[2.75rem] md:text-[3rem] lg:text-[3.75rem] leading-[0.95] lg:leading-[54px] text-white mt-3 sm:mt-4 md:mt-5">
                        {title}
                    </span>
                </>
            ),
            bgImage: heroImage,
            isVisible: true,
            heightClass: "min-h-[260px] sm:min-h-[380px] h-auto sm:h-[500px] md:h-[600px] lg:h-[620px]",
            children: heroDescription ? (
                <div className="max-w-[520px] text-left mt-6 sm:mt-8 md:mt-10">
                    <p className="font-montserrat font-medium text-[1.125rem] sm:text-[1.25rem] md:text-[1.375rem] leading-[30px] text-white">
                        {heroDescription}
                    </p>
                </div>
            ) : null,
        });
        return () => hideHero();
    }, [isLoading, department, setHero, hideHero, title, heroTitlePrefix, heroDescription, heroImage]);

    if (isLoading) {
        return <GenericDepartmentPageSkeleton />;
    }

    if (!department) {
        return (
            <div className="bg-[#F9FAFB] min-h-[50vh] flex items-center justify-center">
                <PageSection paddingClass="py-[40px]">
                    <p className={`${T.font.family} text-[1.125rem] text-[#4a5565]`}>Department not found.</p>
                    <button
                        type="button"
                        onClick={() => navigate("/departments")}
                        className={`mt-4 ${T.font.family} text-[#223F7F] font-medium hover:underline`}
                    >
                        Back to Departments
                    </button>
                </PageSection>
            </div>
        );
    }

    return (
        <div className="flex flex-col w-full min-w-0">
            {showOverviewSection && (
                <DepartmentOverviewSection
                    description={overviewBody}
                    image={overviewSectionImage}
                    imageAlt={`${title} overview`}
                />
            )}
            {academicsItems.length > 0 && <AcademicsSectionGeneric departmentName={title} items={academicsItems} />}
            {(conferenceLine1 || conferenceLine2) && (
                <ConferencesSectionGeneric
                    departmentName={title}
                    image={DEFAULT_CONFERENCE_IMAGE}
                    description={conferenceLine1}
                    description2={conferenceLine2}
                />
            )}
            {facilitiesItems.length > 0 && <FacilitiesSectionGeneric facilities={facilitiesItems} />}
            {(researchStats.length > 0 || researchItems.length > 0) && (
                <ResearchSectionGeneric stats={researchStats} researchItems={researchItems} />
            )}
            {(facultyData.length > 0 || footerStats.length > 0) && (
                <FacultySpotlightSection
                    heading={facultyData.length > 0 ? "Department Faculty" : "Department highlights"}
                    facultyData={facultyData}
                    footerStats={footerStats}
                    showCta={false}
                    iconConfig={{ color: "#191919", width: "20", height: "20", strokeWidth: "1.6" }}
                    primaryButtonConfig={{
                        text: "Email",
                        icon: <EnvelopeIcon width="16" height="16" color="#364153" strokeWidth="1.6" />,
                        className: "min-w-0 min-h-[3.125rem] py-2 px-4 rounded-[9.04px] text-[1.0175rem] font-medium bg-[#EEF2F7] text-[#364153] border border-none hover:bg-[#E0E5EC] gap-[7px]"
                    }}
                    secondaryButtonConfig={{
                        text: "View Profile",
                        className: "min-w-0 min-h-[3.125rem] py-2 px-4 rounded-[9.69px] text-[1.0175rem] font-normal bg-[#223F7F] text-white hover:bg-[#1a3163]"
                    }}
                    roleConfig={{ color: "#223F7F", fontSize: "text-[1.0175rem]", fontWeight: "font-normal" }}
                    ctaConfig={{
                        bg: "#223F7F",
                        color: "#FFFFFF",
                        textSize: "text-[0.9869rem]",
                        className: "rounded-[10px] min-h-[48px] py-2 px-4",
                        width: "179px",
                        height: "48px",
                        fontWeight: "font-semibold"
                    }}
                    spacingConfig={{
                        paddingClass: "px-[24px] py-[26px]",
                        headerGap: "gap-[10.9px]",
                        nameMb: "mb-[10.9px]",
                        roleMb: "mb-[10.9px]",
                        qualificationMt: "mt-0",
                        detailsMt: "mt-0",
                        detailsGap: "gap-[10.9px]",
                        buttonsMt: "mt-[21px]",
                        buttonsPt: "pt-0",
                        borderClass: "border-none"
                    }}
                    cardBorder="border border-[#D0D7E2]"
                />
            )}
        </div>
    );
};

export default GenericDepartmentPage;
