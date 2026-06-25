import React, { useLayoutEffect, useState, useMemo, useEffect, useCallback, useTransition } from "react";
import { useNavigate } from "react-router-dom";
import CustomDropdown from "@/components/common/CustomDropdown";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";
import { useHero } from "@/context/HeroContext";
import MotionSection from "@/components/common/MotionSection";
import { getContentList } from "@/services/contentApi";
import { dedupeFacultyMembers, mergeFacultySources } from "@/data/mergeFacultySources";

const IconEmailLocal = (props) => (
    <svg width="18" height="15" viewBox="0 0 18 15" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clipPath="url(#clip0_299_1384)">
            <path d="M16.9624 3.51953L9.70008 8.14542C9.45364 8.28856 9.17371 8.36396 8.88872 8.36396C8.60372 8.36396 8.32379 8.28856 8.07735 8.14542L0.807739 3.51953" stroke="#364153" strokeWidth="1.61547" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <path d="M0.807739 0.808594H16.9624V13.7323H0.807739V0.808594Z" stroke="#364153" strokeWidth="1.61547" strokeLinecap="round" strokeLinejoin="round" />
        <defs>
            <clipPath id="clip0_299_1384">
                <path d="M0.807739 0.808594H16.9624V13.7323H0.807739V0.808594Z" fill="white" />
            </clipPath>
        </defs>
    </svg>
);

const IconCap = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clipPath="url(#clip0_299_1364)">
            <path d="M17.3013 8.82275C17.4459 8.75896 17.5686 8.65415 17.6543 8.52131C17.7399 8.38847 17.7846 8.23342 17.783 8.07539C17.7814 7.91735 17.7334 7.76327 17.6451 7.63222C17.5567 7.50117 17.4319 7.39892 17.286 7.33814L10.3629 4.18474C10.1524 4.08874 9.9238 4.03906 9.69248 4.03906C9.46115 4.03906 9.23252 4.08874 9.02206 4.18474L2.09978 7.33491C1.95597 7.39789 1.83364 7.50141 1.74774 7.63281C1.66184 7.76421 1.61609 7.9178 1.61609 8.07479C1.61609 8.23178 1.66184 8.38537 1.74774 8.51677C1.83364 8.64817 1.95597 8.75169 2.09978 8.81467L9.02206 11.9713C9.23252 12.0673 9.46115 12.117 9.69248 12.117C9.9238 12.117 10.1524 12.0673 10.3629 11.9713L17.3013 8.82275Z" stroke="#191919" strokeOpacity="0.75" strokeWidth="1.61547" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M17.7698 8.07812V12.9245" stroke="#191919" strokeOpacity="0.75" strokeWidth="1.61547" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4.8446 10.0977V12.9247C4.8446 13.5674 5.35521 14.1838 6.26408 14.6382C7.17296 15.0926 8.40566 15.3479 9.69101 15.3479C10.9764 15.3479 12.2091 15.0926 13.1179 14.6382C14.0268 14.1838 14.5374 13.5674 14.5374 12.9247V10.0977" stroke="#191919" strokeOpacity="0.75" strokeWidth="1.61547" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
            <clipPath id="clip0_299_1364">
                <rect width="19.3856" height="19.3856" fill="white" />
            </clipPath>
        </defs>
    </svg>
);

const IconBook = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clipPath="url(#clip0_299_1371)">
            <path d="M9.69287 5.65625V16.9645" stroke="#191919" strokeOpacity="0.75" strokeWidth="1.61547" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2.42199 14.5379C2.20777 14.5379 2.00232 14.4528 1.85084 14.3013C1.69936 14.1498 1.61426 13.9444 1.61426 13.7302V3.22961C1.61426 3.01538 1.69936 2.80993 1.85084 2.65845C2.00232 2.50698 2.20777 2.42188 2.42199 2.42188H6.46066C7.31756 2.42188 8.13936 2.76228 8.74528 3.36819C9.3512 3.97411 9.6916 4.79591 9.6916 5.65281C9.6916 4.79591 10.032 3.97411 10.6379 3.36819C11.2438 2.76228 12.0656 2.42188 12.9225 2.42188H16.9612C17.1754 2.42188 17.3809 2.50698 17.5324 2.65845C17.6838 2.80993 17.7689 3.01538 17.7689 3.22961V13.7302C17.7689 13.9444 17.6838 14.1498 17.5324 14.3013C17.3809 14.4528 17.1754 14.5379 16.9612 14.5379H12.1148C11.4721 14.5379 10.8558 14.7932 10.4013 15.2476C9.9469 15.7021 9.6916 16.3184 9.6916 16.9611C9.6916 16.3184 9.4363 15.7021 8.98186 15.2476C8.52742 14.7932 7.91107 14.5379 7.2684 14.5379H2.42199Z" stroke="#191919" strokeOpacity="0.75" strokeWidth="1.61547" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
            <clipPath id="clip0_299_1371">
                <rect width="19.3856" height="19.3856" fill="white" />
            </clipPath>
        </defs>
    </svg>
);

const IconRibbon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.5007 10.4102L13.7244 17.2969C13.7381 17.378 13.7267 17.4613 13.6918 17.5358C13.6568 17.6102 13.6 17.6722 13.5288 17.7135C13.4577 17.7548 13.3757 17.7734 13.2937 17.7668C13.2117 17.7602 13.1337 17.7287 13.0701 17.6765L10.1784 15.5062C10.0388 15.4019 9.86924 15.3455 9.69499 15.3455C9.52074 15.3455 9.35116 15.4019 9.21156 15.5062L6.31503 17.6757C6.25148 17.7278 6.17356 17.7592 6.09169 17.7658C6.00981 17.7724 5.92786 17.7539 5.85677 17.7128C5.78568 17.6716 5.72884 17.6098 5.69382 17.5354C5.6588 17.4611 5.64727 17.3779 5.66076 17.2969L6.88367 10.4102" stroke="#191919" strokeOpacity="0.75" strokeWidth="1.61547" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9.69101 11.3061C12.3676 11.3061 14.5374 9.13628 14.5374 6.45969C14.5374 3.78309 12.3676 1.61328 9.69101 1.61328C7.01441 1.61328 4.8446 3.78309 4.8446 6.45969C4.8446 9.13628 7.01441 11.3061 9.69101 11.3061Z" stroke="#191919" strokeOpacity="0.75" strokeWidth="1.61547" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

// --- New Icons for Filter Section ---

const SearchIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.5005 17.4995L13.8838 13.8828" stroke="#191919" strokeOpacity="0.75" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9.16667 15.8333C12.8486 15.8333 15.8333 12.8486 15.8333 9.16667C15.8333 5.48477 12.8486 2.5 9.16667 2.5C5.48477 2.5 2.5 5.48477 2.5 9.16667C2.5 12.8486 5.48477 15.8333 9.16667 15.8333Z" stroke="#191919" strokeOpacity="0.75" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const FilterIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8.33336 16.6667C8.33329 16.8215 8.37637 16.9733 8.45777 17.1051C8.53917 17.2368 8.65566 17.3433 8.79419 17.4125L10.4609 18.2458C10.5879 18.3093 10.7291 18.3393 10.8711 18.3329C11.013 18.3264 11.1509 18.2838 11.2717 18.2091C11.3925 18.1344 11.4922 18.03 11.5614 17.9059C11.6305 17.7818 11.6668 17.6421 11.6667 17.5V11.6667C11.6669 11.2537 11.8204 10.8554 12.0975 10.5492L18.1167 3.89167C18.2246 3.77213 18.2955 3.6239 18.3209 3.4649C18.3464 3.3059 18.3252 3.14294 18.2599 2.99573C18.1947 2.84851 18.0882 2.72335 17.9534 2.63538C17.8185 2.5474 17.661 2.50038 17.5 2.5H2.50003C2.33886 2.50006 2.18118 2.54685 2.04607 2.6347C1.91096 2.72255 1.80422 2.84769 1.73878 2.99497C1.67334 3.14225 1.65201 3.30534 1.67738 3.46449C1.70274 3.62364 1.77371 3.77203 1.88169 3.89167L7.90252 10.5492C8.17964 10.8554 8.33317 11.2537 8.33336 11.6667V16.6667Z" stroke="#3A3A3A" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const ChevronDownIcon = () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1.84013 5.95438C2.0511 5.74348 2.33719 5.625 2.6355 5.625C2.93381 5.625 3.21991 5.74348 3.43088 5.95438L8.99963 11.5231L14.5684 5.95438C14.7806 5.74946 15.0647 5.63606 15.3597 5.63863C15.6547 5.64119 15.9368 5.7595 16.1454 5.96809C16.354 6.17667 16.4723 6.45884 16.4749 6.75381C16.4774 7.04878 16.3641 7.33296 16.1591 7.54513L9.795 13.9093C9.58403 14.1202 9.29794 14.2386 8.99963 14.2386C8.70132 14.2386 8.41522 14.1202 8.20425 13.9093L1.84013 7.54513C1.62922 7.33417 1.51074 7.04807 1.51074 6.74976C1.51074 6.45145 1.62922 6.16535 1.84013 5.95438Z" fill="#3A3A3A" />
    </svg>
);


const preloadFacultyProfileChunk = () => import("@/pages/faculty/FacultyProfilePage");

// Visual order: Principal(s) → Deans & Directors → HODs → Faculty.
const getRoleRank = (role) => {
    const r = String(role || "").toLowerCase().trim();
    if (!r) return 5;
    if (r === "principal" || /\bprincipal\b/.test(r)) {
        if (/\bvice[\s-]?principal\b/.test(r)) return 4;
        return 0;
    }
    if (r.includes("dean")) {
        if (r.includes("academic")) return 1;
        if (r.includes("admin") || r.includes("administration")) return 2;
        return 2.5;
    }
    if (r.includes("director")) return 2.3;
    if (
        r.includes("hod") ||
        r.includes("head of the department") ||
        r.includes("head of department") ||
        r.includes("head of dept")
    ) {
        return 3;
    }
    return 4;
};

const sortByRoleRank = (list) =>
    [...list].sort((a, b) => {
        const ra = getRoleRank(a?.role);
        const rb = getRoleRank(b?.role);
        if (ra !== rb) return ra - rb;
        return String(a?.name || "").localeCompare(String(b?.name || ""));
    });

// True when the role is "Dean (Academic)" or any equivalent variant.
const isDeanAcademicRole = (role) => {
    const r = String(role || "").toLowerCase().trim();
    if (!r) return false;
    return r.includes("dean") && r.includes("academic");
};

const isDeanAdministrationRole = (role) => {
    const r = String(role || "").toLowerCase().trim();
    if (!r) return false;
    return r.includes("dean") && (r.includes("admin") || r.includes("administration"));
};

/** API (or any) role: Principal — excludes Vice Principal. */
const isPrincipalRole = (role) => {
    const r = String(role || "").toLowerCase().trim();
    if (!r) return false;
    if (/\bvice[\s-]?principal\b/.test(r)) return false;
    return r === "principal" || /\bprincipal\b/.test(r);
};

/** Director-level roles for the Deans & Directors row (not Dean, not HOD, not Principal). */
const isDirectorOnlyRole = (role) => {
    const r = String(role || "").toLowerCase().trim();
    if (!r) return false;
    if (isHODRole(role)) return false;
    if (/\bvice[\s-]?principal\b/.test(r)) return false;
    if (/\bprincipal\b/.test(r)) return false;
    if (r.includes("dean")) return false;
    return r.includes("director");
};

// True when the role names this person as a Head of Department (incl. "Head of the Department" from CMS).
const isHODRole = (role) => {
    const r = String(role || "").toLowerCase().trim();
    if (!r) return false;
    return (
        r.includes("hod") ||
        r.includes("head of the department") ||
        r.includes("head of department") ||
        r.includes("head of dept")
    );
};

/** Featured CEO card + suppress duplicate CEO rows from API in Deans & Directors / Faculty grid. */
const isCeoHanumanthaProfile = (m) => {
    const name = String(m?.name || "").toLowerCase();
    if (!name.includes("hanumanth")) return false;
    const role = String(m?.role || "").toLowerCase();
    return role.includes("chief executive") || role.includes("ceo");
};

const omitApiCeoHanumanthaDup = (list) => (list || []).filter((m) => !isCeoHanumanthaProfile(m));

/** Hidden from Faculty grid only (may still appear in leadership sections if applicable). */
const isSivaPrabodhProfile = (m) => {
    const name = String(m?.name || "").toLowerCase();
    return name.includes("siva prabodh") || (name.includes("siva") && name.includes("prabodh"));
};

const STATIC_PRINCIPAL_NURSING = {
    id: "static-principal-nursing",
    name: "Dr. Changala Christopher",
    role: "Principal",
    department: "Asram College of Nursing",
    qualifications: "",
    specialty: "",
    experience: "",
    email: "",
    image: "",
};

const matchesPrincipalCollege = (department, pattern) => pattern.test(String(department || ""));

/** Prefer CMS/API principal for a college; otherwise use the static placeholder card. */
const resolveCollegePrincipal = (staticEntry, collegePattern, apiPrincipals) => {
    const fromApi = (apiPrincipals || []).find(
        (m) => isPrincipalRole(m?.role) && matchesPrincipalCollege(m?.department, collegePattern)
    );
    const base = fromApi || staticEntry;
    const staticName = String(staticEntry?.name || "").trim();
    return staticName ? { ...base, name: staticName } : base;
};

const buildPrincipalsList = (apiPrincipals) =>
    dedupeFacultyMembers([
        resolveCollegePrincipal(STATIC_PRINCIPAL_NURSING, /\bnursing\b/i, apiPrincipals),
    ]);

const STATIC_DEAN_NURSING_KANAKAMAHALAKSHMI = {
    id: "static-dean-nursing-kanakamahalakshmi",
    name: "Dr. Kanakamahalakshmi",
    role: "Dean",
    department: "Asram College of Nursing",
    qualifications: "",
    specialty: "",
    experience: "",
    email: "",
    image: "",
};

const isDeanRole = (role) => String(role || "").toLowerCase().includes("dean");

/** Prefer CMS/API nursing dean; otherwise use the static placeholder card. */
const resolveNursingDean = (staticEntry, apiFaculty) => {
    const fromApi = (apiFaculty || []).find(
        (m) => isDeanRole(m?.role) && matchesPrincipalCollege(m?.department, /\bnursing\b/i)
    );
    const base = fromApi || staticEntry;
    const staticName = String(staticEntry?.name || "").trim();
    return staticName ? { ...base, name: staticName } : base;
};

const buildDeansList = (apiFaculty) =>
    dedupeFacultyMembers([resolveNursingDean(STATIC_DEAN_NURSING_KANAKAMAHALAKSHMI, apiFaculty)]);

const isNursingDeanFeatured = (m) => {
    if (m?.id === STATIC_DEAN_NURSING_KANAKAMAHALAKSHMI.id) return true;
    const name = String(m?.name || "").toLowerCase();
    if (name.includes("kanakamahalakshmi") || (name.includes("kanaka") && name.includes("mahalakshmi"))) {
        return true;
    }
    return isDeanRole(m?.role) && matchesPrincipalCollege(m?.department, /\bnursing\b/i);
};

const FacultyPage = () => {
    const { hideHero } = useHero();
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCollege, setActiveCollege] = useState("all");
    const [activeDepartment, setActiveDepartment] = useState("all");
    const [activeDesignation, setActiveDesignation] = useState("all");
    const [apiFaculty, setApiFaculty] = useState([]);
    /** CMS API rows only (no fallback) — used for the HODs section and faculty grid. */
    const [cmsFaculty, setCmsFaculty] = useState([]);
    const [isLoadingFaculty, setIsLoadingFaculty] = useState(true);
    const [pendingMemberId, setPendingMemberId] = useState(null);
    const [, startTransition] = useTransition();

    useLayoutEffect(() => {
        hideHero();
    }, [hideHero]);

    useEffect(() => {
        let mounted = true;
        const fetchFaculty = async () => {
            try {
                const items = await getContentList();
                if (mounted) {
                    setCmsFaculty(items);
                    setApiFaculty(mergeFacultySources(items));
                }
            } catch (error) {
                if (mounted) {
                    setCmsFaculty([]);
                    setApiFaculty([]);
                }
            } finally {
                if (mounted) setIsLoadingFaculty(false);
            }
        };
        fetchFaculty();
        return () => {
            mounted = false;
        };
    }, []);

    const handleViewProfile = useCallback(
        (member) => {
            if (!member?.id) return;
            setPendingMemberId(member.id);
            preloadFacultyProfileChunk().finally(() => {
                startTransition(() => {
                    navigate(`/faculty/${member.id}`, { state: { member } });
                });
            });
        },
        [navigate]
    );

    const sourceLeadership = useMemo(
        () => apiFaculty.filter((m) => m.group === "leadership"),
        [apiFaculty]
    );
    const sourceFaculty = useMemo(
        () => apiFaculty.filter((m) => m.group !== "leadership"),
        [apiFaculty]
    );

    const allFacultySource = useMemo(
        () => [...sourceLeadership, ...sourceFaculty],
        [sourceLeadership, sourceFaculty]
    );

    // Derive Dropdown Options
    const colleges = useMemo(() => [
        { value: "medical", label: "College of Medicine" },
        { value: "nursing", label: "College of Nursing" },
        { value: "allied", label: "College of Allied Health Sciences" },
    ], []);

    const departments = useMemo(() => {
        const allDepts = allFacultySource
            .map(m => m.department)
            .filter(Boolean);
        const unique = [...new Set(allDepts)].sort();
        return unique.map(d => ({ value: d, label: d }));
    }, [allFacultySource]);

    const designations = useMemo(() => {
        const allRoles = allFacultySource
            .map(m => m.role)
            .filter(Boolean);
        const unique = [...new Set(allRoles)].sort();
        return unique.map(r => ({ value: r, label: r }));
    }, [allFacultySource]);

    // Filter Logic
    const filterFaculty = (data) => {
        return data.filter(member => {
            // Search
            const matchesSearch = !searchQuery.trim() ||
                member.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                member.specialty?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                member.department?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                member.role?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                member.email?.toLowerCase().includes(searchQuery.toLowerCase());

            // College - Simple check if department contains college keyword (approximate)
            let matchesCollege = true;
            if (activeCollege !== "all") {
                if (activeCollege === 'nursing') matchesCollege = member.department?.toLowerCase().includes('nursing');
                else if (activeCollege === 'medical') matchesCollege = (
                    member.department?.toLowerCase().includes('medical') ||
                    member.department?.toLowerCase().includes('medicine')
                );
                else if (activeCollege === 'allied') matchesCollege = (
                    member.department?.toLowerCase().includes('allied') ||
                    member.department?.toLowerCase().includes('paramedical')
                );
                else matchesCollege = false;
            }

            // Department
            const matchesDepartment = activeDepartment === "all" || member.department === activeDepartment;

            // Designation
            const matchesDesignation = activeDesignation === "all" || member.role === activeDesignation;

            return matchesSearch && matchesCollege && matchesDepartment && matchesDesignation;
        });
    };

    const dynamicPrincipalsFromApi = useMemo(
        () => apiFaculty.filter((m) => isPrincipalRole(m?.role)),
        [apiFaculty]
    );

    // HODs: CMS API only (no static placeholders or fallback snapshot rows).
    const dynamicHODs = useMemo(
        () =>
            sortByRoleRank(dedupeFacultyMembers(cmsFaculty.filter((m) => isHODRole(m?.role)))),
        [cmsFaculty]
    );

    const filteredPrincipals = useMemo(
        () => buildPrincipalsList(dynamicPrincipalsFromApi),
        [dynamicPrincipalsFromApi]
    );

    const filteredDeansAndDirectors = useMemo(
        () => buildDeansList(apiFaculty),
        [apiFaculty]
    );

    const filteredHODs = dynamicHODs;

    const isRajarajanCooFeatured = (m) => {
        if (m?.id === "static-dean-rajarajan") return true;
        const name = String(m?.name || "").toLowerCase();
        const role = String(m?.role || "").toLowerCase();
        return name.includes("rajarajan") && (role.includes("chief operating") || role.includes("coo"));
    };

    // Faculty Members: exclude principals, deans, directors, and HODs (shown in their own sections).
    const isShownInTopSections = (m) =>
        isPrincipalRole(m?.role) ||
        isNursingDeanFeatured(m) ||
        isDeanAcademicRole(m?.role) ||
        isDeanAdministrationRole(m?.role) ||
        isDirectorOnlyRole(m?.role) ||
        isHODRole(m?.role) ||
        isRajarajanCooFeatured(m) ||
        isCeoHanumanthaProfile(m);

    // Faculty grid: CMS API only (no fallback snapshot rows).
    const filteredFaculty = useMemo(
        () =>
            sortByRoleRank(
                dedupeFacultyMembers(
                    filterFaculty(cmsFaculty).filter(
                        (m) => !isShownInTopSections(m) && !isSivaPrabodhProfile(m)
                    )
                )
            ),
        [cmsFaculty, searchQuery, activeCollege, activeDepartment, activeDesignation]
    );

    const hasResults =
        filteredPrincipals.length > 0 ||
        filteredDeansAndDirectors.length > 0 ||
        filteredHODs.length > 0 ||
        filteredFaculty.length > 0;

    return (
        <PageSection bg="bg-white" paddingClass="py-10 md:py-[80px] px-6 md:px-[60px] lg:px-[120px]">
            {/* Header */}
            <MotionSection>
                <div className="mb-8 md:mb-[40px]">
                    {/* Breadcrumb */}
                    <div className="mb-4">
                        <p className={`${T.font.family} text-[0.875rem] text-[#191919BF]`}>
                            Home / <span className="text-[#223F7F] font-medium">Faculty</span>
                        </p>
                    </div>

                    <h1 className={`${T.font.family} font-bold text-[1.75rem] sm:text-[2rem] md:text-[2.625rem] leading-[1.2] text-[#223F7F] mb-4 md:mb-[20px]`}>
                        Meet Our Distinguished Faculty
                    </h1>
                    <p className={`${T.font.family} text-[1rem] md:text-[1.125rem] font-regular text-[#4A5565] leading-[1.5] md:leading-[1.75rem] max-w-[1440px]`}>
                        ASRAM College of Nursing faculty are experienced educators and clinicians dedicated to excellence in nursing education, research, and compassionate patient-centred care.
                    </p>
                </div>

                {/* FILTERS SECTION */}
                <div className="flex flex-col gap-[20px] mb-[40px]">

                    {/* Row 1: Search + Filter Button */}
                    <div className="flex flex-col lg:flex-row gap-[20px] w-full">
                        {/* Search Bar */}
                        {/* Search Bar */}
                        <div className="flex-1 !h-[50px] min-h-[50px] md:!h-[44px] md:min-h-[44px] rounded-[10px] border border-[#07070733] bg-white flex items-center px-[16px] md:px-[20px] gap-[10px] shadow-sm hover:border-[#223F7F] focus-within:border-[#223F7F] transition-all">
                            <div className="flex-shrink-0">
                                <SearchIcon />
                            </div>
                            <input
                                type="text"
                                placeholder="Search faculty..."
                                className={`flex-1 h-full border-none outline-none bg-transparent ${T.font.family} text-[1rem] text-[#191919] placeholder-[#6B7280] font-medium`}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        {/* Filters Button */}
                        <button className="hidden lg:flex w-[162px] h-[44px] rounded-[9.4px] border border-[#07070733] bg-white items-center justify-center gap-[10px] hover:bg-gray-50 transition-colors">
                            <FilterIcon />
                            <span className={`${T.font.family} font-medium text-[1rem] text-[#3A3A3A]`}>Filters</span>
                        </button>
                    </div>

                    {/* Row 2: Dropdowns */}
                    <div className="flex flex-col sm:flex-row gap-[20px] w-full">
                        {/* College Dropdown */}
                        <CustomDropdown
                            options={[{ value: "all", label: "Select College" }, ...colleges]}
                            value={activeCollege}
                            onChange={setActiveCollege}
                            placeholder="Select College"
                            className="w-full flex-1"
                        />

                        {/* Department Dropdown */}
                        <CustomDropdown
                            options={[{ value: "all", label: "Select Department" }, ...departments]}
                            value={activeDepartment}
                            onChange={setActiveDepartment}
                            placeholder="Select Department"
                            className="w-full flex-1"
                        />

                        {/* Designation Dropdown */}
                        <CustomDropdown
                            options={[{ value: "all", label: "Select Designation" }, ...designations]}
                            value={activeDesignation}
                            onChange={setActiveDesignation}
                            placeholder="Select Designation"
                            className="w-full flex-1"
                        />
                    </div>

                </div>
            </MotionSection>

            {/* Search Results / Sections */}
            {isLoadingFaculty ? (
                <MotionSection>
                    <div className="py-20 text-center">
                        <p className={`${T.font.family} text-[1.25rem] text-[#4A5565] mb-4`}>
                            Loading faculty...
                        </p>
                    </div>
                </MotionSection>
            ) : !hasResults ? (
                <MotionSection>
                    <div className="py-20 text-center">
                        <p className={`${T.font.family} text-[1.25rem] text-[#4A5565] mb-4`}>
                            No faculty members found matching your search.
                        </p>
                        <button
                            onClick={() => {
                                setSearchQuery("");
                                setActiveCollege("all");
                                setActiveDepartment("all");
                                setActiveDesignation("all");
                            }}
                            className="text-[#223F7F] font-semibold hover:underline"
                        >
                            Clear filters and show all
                        </button>
                    </div>
                </MotionSection>
            ) : (
                <>
                    {[
                        { heading: "Deans and Directors", list: filteredDeansAndDirectors, type: "DeanDirector", isLast: false, alwaysShow: false },
                        { heading: "Principal", list: filteredPrincipals, type: "Principal", isLast: false, alwaysShow: false },
                        { heading: "HODs", list: filteredHODs, type: undefined, isLast: false, alwaysShow: false },
                        { heading: "Faculty", list: filteredFaculty, type: undefined, isLast: true, alwaysShow: false },
                    ].map((section, idx) =>
                        section.list.length > 0 || section.alwaysShow ? (
                            <MotionSection key={section.heading} delay={0.1 + idx * 0.05}>
                                <div className={section.isLast ? "" : "mb-[40px] md:mb-[60px]"}>
                                    <h2 className={`${T.font.family} font-bold text-[1.75rem] sm:text-[2.125rem] md:text-[2.6875rem] text-[#223F7F] mb-6 md:mb-[40px]`}>
                                        {section.heading}
                                    </h2>
                                    {section.list.length > 0 ? (
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-[18px]">
                                            {section.list.map((member) => (
                                                <FacultyCard
                                                    key={member.id}
                                                    member={member}
                                                    type={section.type}
                                                    onViewProfile={() => handleViewProfile(member)}
                                                    isPending={pendingMemberId === member.id}
                                                    isDisabled={Boolean(pendingMemberId) && pendingMemberId !== member.id}
                                                />
                                            ))}
                                        </div>
                                    ) : null}
                                </div>
                            </MotionSection>
                        ) : null
                    )}
                </>
            )}

        </PageSection>
    );
};

const TITLE_PREFIXES = /^(dr|prof|mr|mrs|ms|shri|smt)\.?$/i;

/** Initials for avatar placeholder when no profile image (e.g. Dr. Chanagala Christopher → CC). */
const getFacultyInitials = (name) => {
    const parts = String(name || "")
        .replace(/\./g, " ")
        .trim()
        .split(/\s+/)
        .filter((part) => part && !TITLE_PREFIXES.test(part));

    if (parts.length === 0) return "?";
    if (parts.length === 1) {
        const word = parts[0];
        return word.length >= 2 ? word.slice(0, 2).toUpperCase() : word[0].toUpperCase();
    }

    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const getDeanDirectorBadgeLabel = (member) => {
    const role = String(member?.role || "").toLowerCase();
    const name = String(member?.name || "").toLowerCase();
    if (member?.id === "static-dean-hanumantha-rao" || (name.includes("hanumanth") && (role.includes("chief executive") || role.includes("ceo")))) {
        return "CEO";
    }
    if (
        member?.id === "static-dean-rajarajan" ||
        (name.includes("rajarajan") && (role.includes("chief operating") || role.includes("coo")))
    ) {
        return "COO";
    }
    return "Dean";
};

const FacultyCard = ({ member, onViewProfile, type, isPending = false, isDisabled = false }) => {
    return (
        <div
            className={`bg-white border border-[#E5E7EB] rounded-[9.4px] overflow-hidden flex flex-col transition-shadow relative ${isPending ? "ring-2 ring-[#223F7F]/40 shadow-lg" : ""} ${isDisabled ? "opacity-60" : ""}`}
        >
            {isPending ? (
                <div
                    className="absolute inset-0 bg-white/60 backdrop-blur-[1px] z-10 flex items-center justify-center"
                    aria-hidden
                >
                    <div className="flex items-center gap-2 bg-white/95 border border-[#E5E7EB] rounded-[9px] px-4 py-2 shadow-sm">
                        <svg className="w-5 h-5 animate-spin text-[#223F7F]" viewBox="0 0 24 24" fill="none" aria-hidden>
                            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
                            <path d="M22 12a10 10 0 0 1-10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                        </svg>
                        <span className="font-montserrat text-[0.875rem] font-medium text-[#223F7F]">
                            Opening profile…
                        </span>
                    </div>
                </div>
            ) : null}
            <div className="h-[280px] sm:h-[310px] w-full bg-gray-100 overflow-hidden relative">
                {member.image && type !== "Principal" ? (
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover object-top" />
                ) : (
                    <div
                        className="w-full h-full flex items-center justify-center bg-[#E8EDF5]"
                        aria-label={`${member.name} profile placeholder`}
                    >
                        <span
                            className={`${T.font.family} flex h-[7.5rem] w-[7.5rem] items-center justify-center rounded-full bg-[#223F7F] text-[2.25rem] font-semibold tracking-wide text-white sm:h-[8.5rem] sm:w-[8.5rem] sm:text-[2.5rem]`}
                        >
                            {getFacultyInitials(member.name)}
                        </span>
                    </div>
                )}
                {type === "Principal" && (
                    <div className="absolute top-4 sm:top-[18px] right-4 sm:right-[18px] bg-[#223F7F] text-white text-[0.6875rem] sm:text-[0.75rem] font-regular px-4 sm:px-[18.09px] py-1.5 sm:py-[7.23px] rounded-[9.04px] uppercase tracking-wider">
                        Principal
                    </div>
                )}
                {type === "DeanDirector" && (
                    <div className="absolute top-4 sm:top-[18px] right-4 sm:right-[18px] bg-[#223F7F] text-white text-[0.6875rem] sm:text-[0.75rem] font-semibold px-4 sm:px-[18.09px] py-1.5 sm:py-[7.23px] rounded-[9.04px] tracking-wide">
                        {getDeanDirectorBadgeLabel(member)}
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="p-5 sm:p-[27px] flex flex-col flex-1 min-w-0">
                <h3 className={`${T.font.family} font-semibold text-[1.375rem] sm:text-[1.125rem] md:text-[1.45rem] leading-tight sm:leading-[1.4] text-[#223F7F] mb-[4px] break-words`}>
                    {member.name}
                </h3>
                <p className={`${T.font.family} text-[0.875rem] sm:text-[0.9688rem] leading-snug sm:leading-[1.55rem] font-regular text-[#223F7F] mb-[2px]`}>
                    {member.role}
                </p>
                <p className={`${T.font.family} text-[0.9375rem] sm:text-[1.0175rem] leading-relaxed sm:leading-[1.4688rem] text-[#4A5565] mb-[12px]`}>
                    {member.department}
                </p>

                {/* Info Rows */}
                <div className="flex flex-col gap-[11px] mb-[24px]">
                    {/* Qualifications */}
                    {member.qualifications && (
                        <div className="flex items-start gap-[10px]">
                            <div className="flex-shrink-0 text-[#6B7280] mt-[3px]">
                                <IconCap />
                            </div>
                            <span className={`${T.font.family} text-[1.0175rem] text-[#191919BF] leading-[1.4688rem]`}>
                                {member.qualifications}
                            </span>
                        </div>
                    )}

                    {/* Specialty / Area */}
                    {member.specialty && (
                        <div className="flex items-start gap-[10px]">
                            <div className="flex-shrink-0 text-[#6B7280] mt-[3px]">
                                <IconBook />
                            </div>
                            <span className={`${T.font.family} text-[1.0175rem] text-[#191919BF] leading-[1.4688rem]`}>
                                {member.specialty}
                            </span>
                        </div>
                    )}

                    {/* Experience */}
                    {member.experience && (
                        <div className="flex items-start gap-[10px]">
                            <div className="flex-shrink-0 text-[#6B7280] mt-[3px]">
                                <IconRibbon />
                            </div>
                            <span className={`${T.font.family} text-[1.0175rem] text-[#191919BF] leading-[1.4688rem]`}>
                                {member.experience}
                            </span>
                        </div>
                    )}

                    {/* Email */}
                    {member.email && (
                        <div className="flex items-start gap-[10px]">
                            <div className="flex-shrink-0 text-[#6B7280] mt-[3px]">
                                <IconEmailLocal />
                            </div>
                            <a
                                href={`mailto:${member.email}`}
                                className={`${T.font.family} text-[1.0175rem] text-[#223F7F] leading-[1.4688rem] hover:underline break-all`}
                            >
                                {member.email}
                            </a>
                        </div>
                    )}
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row items-center gap-3 md:gap-[12px] mt-auto">
                    {/* Email / No Email — hidden per request
                    <a
                        href={member.email ? `mailto:${member.email}` : undefined}
                        aria-disabled={!member.email}
                        className={`w-full sm:flex-1 flex items-center justify-center gap-[7px] border border-[rgba(7,7,7,0.2)] text-[#364153] h-[46px] sm:h-[50px] rounded-[9px] text-[0.9375rem] sm:text-[1.0175rem] leading-[1.0188rem] font-regular transition-colors ${
                            member.email
                                ? "bg-[#EEF2F7] hover:bg-[#E5E7EB]"
                                : "bg-[#F3F4F6] opacity-60 pointer-events-none"
                        }`}
                    >
                        <IconEmailLocal />
                        {member.email ? "Email" : "No Email"}
                    </a>
                    */}
                    {(() => {
                        const hasProfileData = !String(member?.id || "").startsWith("static-");
                        const profileDisabled = !hasProfileData || isPending || isDisabled;
                        return (
                            <button
                                onClick={hasProfileData ? onViewProfile : undefined}
                                onMouseEnter={hasProfileData ? preloadFacultyProfileChunk : undefined}
                                onFocus={hasProfileData ? preloadFacultyProfileChunk : undefined}
                                onTouchStart={hasProfileData ? preloadFacultyProfileChunk : undefined}
                                disabled={profileDisabled}
                                aria-busy={isPending || undefined}
                                aria-disabled={!hasProfileData || undefined}
                                title={!hasProfileData ? "Profile not available" : undefined}
                                className={`w-full flex items-center justify-center gap-[7px] h-[46px] sm:h-[50px] rounded-[9px] text-[0.9375rem] sm:text-[1.0175rem] leading-[1.0188rem] font-regular transition-colors ${
                                    !hasProfileData
                                        ? "bg-[#223F7F]/40 text-white/80 cursor-not-allowed"
                                        : `bg-[#223F7F] hover:bg-[#1a3266] text-[#FFF] ${
                                            isPending || isDisabled ? "opacity-80 cursor-wait" : ""
                                        }`
                                }`}
                            >
                                {isPending ? (
                                    <>
                                        <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden>
                                            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.35" strokeWidth="3" />
                                            <path d="M22 12a10 10 0 0 1-10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                                        </svg>
                                        <span>Loading…</span>
                                    </>
                                ) : (
                                    "View Profile"
                                )}
                            </button>
                        );
                    })()}
                </div>
            </div>
        </div>
    );
};

export default FacultyPage;
