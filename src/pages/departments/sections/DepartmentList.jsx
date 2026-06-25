import React, { useEffect, useMemo, useState } from "react";
import DepartmentCard from "./DepartmentCard";
import { departmentsList } from "@/data/departmentsList";
import { canonicalProgramCollegeType, getDepartmentList } from "@/services/contentApi";
import PremiumSearchField from "@/components/common/PremiumSearchField";

const preloadDepartmentVisitChunk = () =>
    import("@/pages/healthcare/departments/generic-department/GenericDepartmentPage");

const DepartmentCardSkeleton = () => (
    <div
        className="department-card bg-white rounded-[12px] sm:rounded-[16px] lg:rounded-[20px] overflow-hidden w-full flex flex-col gap-2 sm:gap-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
        aria-hidden="true"
    >
        <div className="w-full h-[140px] sm:h-[160px] md:h-[193px] sk-dept-bone relative overflow-hidden bg-[#E5E7EB]" />
        <div className="flex flex-col gap-3 px-5 py-5">
            <div className="sk-dept-bone relative overflow-hidden h-5 w-[75%] bg-[#E5E7EB] rounded" />
            <div className="sk-dept-bone relative overflow-hidden h-4 w-[40%] bg-[#E5E7EB] rounded" />
        </div>
    </div>
);

const normalizeInitialItems = (items = []) =>
    items.map((item, index) => ({
        key: item.key ?? item.slug ?? item.link ?? item.path ?? index,
        title: item.title || "Department",
        link: item.link || item.path || "/departments",
        image: item.image || "",
    }));

const DepartmentList = ({
    initialItems = null,
    searchPlaceholder = "Search departments by name...",
    searchAriaLabel = "Search departments",
    emptyMessage = "No departments available.",
    loadingEnabled = true,
    collegeType = "",
}) => {
    const filterCollegeType = canonicalProgramCollegeType(collegeType);
    const usingInitialItems = Array.isArray(initialItems);
    const [cmsDepartments, setCmsDepartments] = useState(usingInitialItems ? [] : null);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        if (!loadingEnabled || usingInitialItems) return undefined;

        let mounted = true;

        const loadDepartments = async () => {
            try {
                const items = await getDepartmentList();
                if (!mounted) return;
                setCmsDepartments(Array.isArray(items) ? items : []);
            } catch {
                if (!mounted) return;
                setCmsDepartments([]);
            }
        };

        loadDepartments();
        return () => {
            mounted = false;
        };
    }, [loadingEnabled, usingInitialItems]);

    const fallbackByLink = useMemo(() => {
        const map = new Map();
        departmentsList.forEach((d) => map.set(d.link, d));
        return map;
    }, []);

    const cardItems = useMemo(() => {
        if (usingInitialItems) return normalizeInitialItems(initialItems);
        if (cmsDepartments === null) return null;

        const scoped = filterCollegeType
            ? cmsDepartments.filter(
                  (dept) => canonicalProgramCollegeType(dept?.collegeType) === filterCollegeType
              )
            : cmsDepartments;

        if (scoped.length === 0) return [];

        return scoped.map((dept) => {
            const link = `/departments/${dept.slug}`;
            const fallback = fallbackByLink.get(`/departments/${dept.slug}`);
            const image =
                dept.heroImageUrl ||
                dept.overviewImageUrl ||
                fallback?.image ||
                "";

            return {
                key: dept.id || dept.slug || link,
                title: dept.title || fallback?.title || "Department",
                link,
                image,
            };
        });
    }, [cmsDepartments, fallbackByLink, filterCollegeType, initialItems, usingInitialItems]);

    const filteredItems = useMemo(() => {
        if (!cardItems) return null;
        const q = searchTerm.trim().toLowerCase();
        if (!q) return cardItems;
        return cardItems.filter((d) => String(d.title || "").toLowerCase().includes(q));
    }, [cardItems, searchTerm]);

    const isListLoading = filteredItems === null;
    const hasNoResults = Array.isArray(filteredItems) && filteredItems.length === 0;
    const hasSourceItems = Array.isArray(cardItems) && cardItems.length > 0;
    const showSearch = isListLoading || hasSourceItems;

    return (
        <section className="py-8 sm:py-12 md:py-16 lg:py-[80px] bg-[#eef2f7]">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-[120px]">
                {showSearch && (
                    <div className="mb-6 sm:mb-8 md:mb-10">
                        <PremiumSearchField
                            value={searchTerm}
                            onChange={setSearchTerm}
                            placeholder={searchPlaceholder}
                            ariaLabel={searchAriaLabel}
                            resultCount={Array.isArray(filteredItems) ? filteredItems.length : 0}
                            totalCount={Array.isArray(cardItems) ? cardItems.length : 0}
                            resultNounSingular="department"
                            resultNounPlural="departments"
                        />
                    </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[20px] relative">
                    {isListLoading ? (
                        Array.from({ length: 6 }, (_, i) => <DepartmentCardSkeleton key={`sk-${i}`} />)
                    ) : hasNoResults ? (
                        <p className="col-span-full text-center text-[#64748b] text-sm py-8">
                            {searchTerm.trim()
                                ? `No departments match "${searchTerm.trim()}".`
                                : emptyMessage}
                        </p>
                    ) : (
                        filteredItems.map((dept, index) => {
                            const key = dept.key ?? dept.link ?? index;

                            return (
                                <div
                                    key={key}
                                    className="relative transition-all duration-200"
                                    onMouseEnter={preloadDepartmentVisitChunk}
                                    onFocusCapture={preloadDepartmentVisitChunk}
                                    onTouchStart={preloadDepartmentVisitChunk}
                                >
                                    <DepartmentCard
                                        title={dept.title}
                                        link={dept.link}
                                        image={dept.image}
                                        ctaVariant="link"
                                    />
                                </div>
                            );
                        })
                    )}
                </div>
            </div>

            <style>{`
                @keyframes skDeptShimmer { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
                .sk-dept-bone::after {
                    content: "";
                    position: absolute;
                    inset: 0;
                    background-image: linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.65) 50%, rgba(255,255,255,0) 100%);
                    animation: skDeptShimmer 1.4s ease-in-out infinite;
                }
                @media (prefers-reduced-motion: reduce) {
                    .sk-dept-bone::after { animation: none; background-image: none; }
                }
            `}</style>
        </section>
    );
};

export default DepartmentList;
