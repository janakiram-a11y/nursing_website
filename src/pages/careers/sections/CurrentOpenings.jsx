import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";

const preloadRecruitmentForm = () => import("@/recruitmentform/RecruitmentForm");

/** Remove accidental leading USD marker (e.g. CMS text like "$ ₹4-6 LPA"). */
const formatSalaryForDisplay = (salary) =>
    String(salary ?? "")
        .replace(/^\s*(?:\$\s*)+/g, "")
        .trim();

const getDepartmentLabel = (department) => String(department || "").trim();

/**
 * @param {{
 *   openingsHeading: string,
 *   openingsSearchPlaceholder: string,
 *   openingsBlurb: string,
 *   jobs: { id: string, title: string, department: string, type: string, experience: string, salary: string, posted: string, description: string }[],
 * }} props
 */
const CurrentOpenings = ({ openingsHeading, openingsSearchPlaceholder, openingsBlurb, jobs }) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCollege, setSelectedCollege] = useState("");
    const list = Array.isArray(jobs) ? jobs : [];

    const colleges = useMemo(() => {
        const seen = new Set();
        const ordered = [];
        list.forEach((job) => {
            const label = getDepartmentLabel(job.department);
            if (label && !seen.has(label)) {
                seen.add(label);
                ordered.push(label);
            }
        });
        return ordered;
    }, [list]);

    const filteredJobs = useMemo(() => {
        let result = list;

        if (selectedCollege) {
            result = result.filter(
                (job) => getDepartmentLabel(job.department) === selectedCollege
            );
        }

        const q = searchTerm.trim().toLowerCase();
        if (q) {
            result = result.filter(
                (job) =>
                    String(job.title).toLowerCase().includes(q) ||
                    String(job.department).toLowerCase().includes(q) ||
                    String(job.description).toLowerCase().includes(q)
            );
        }

        return result;
    }, [list, searchTerm, selectedCollege]);

    const activeFiltersCount = Number(Boolean(searchTerm.trim())) + Number(Boolean(selectedCollege));

    const resultsCopy = useMemo(() => {
        if (!list.length) {
            return "No openings available right now.";
        }

        if (!filteredJobs.length) {
            return "No openings match the current search or college filter.";
        }

        const departmentLabel = selectedCollege || "all colleges";
        return `Showing ${filteredJobs.length} position${filteredJobs.length === 1 ? "" : "s"} in ${departmentLabel}`;
    }, [filteredJobs.length, list.length, selectedCollege]);

    const handleClearFilters = () => {
        setSearchTerm("");
        setSelectedCollege("");
    };

    return (
        <section className="py-[24px] sm:py-[40px] md:py-[80px] bg-[#FFF] w-full font-montserrat">
            <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-[120px]">
                <h2 className="text-[1.375rem] sm:text-[1.75rem] md:text-[2.5rem] font-bold text-[#223F7F] mb-[16px] sm:mb-[20px]">
                    {openingsHeading}
                </h2>

                {/* Search and Filters Row 1 */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-[12px] w-full">
                    <div className="flex-1 relative">
                        <input
                            type="text"
                            placeholder={openingsSearchPlaceholder}
                            className="w-full h-[40px] sm:h-[44px] pl-10 pr-4 rounded-[10px] bg-white border border-[rgba(7,7,7,0.2)] focus:outline-none focus:border-[#223F7F] text-[0.8125rem] sm:text-[0.875rem] text-[#191919] placeholder:text-[rgba(25,25,25,0.75)]"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <div className="absolute left-3 top-1/2 -translate-y-1/2">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M17.5005 17.4995L13.8838 13.8828" stroke="#191919" strokeOpacity="0.75" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M9.16667 15.8333C12.8486 15.8333 15.8333 12.8486 15.8333 9.16667C15.8333 5.48477 12.8486 2.5 9.16667 2.5C5.48477 2.5 2.5 5.48477 2.5 9.16667C2.5 12.8486 5.48477 15.8333 9.16667 15.8333Z" stroke="#191919" strokeOpacity="0.75" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                    </div>
                    <div className="w-full sm:w-[150px] relative">
                        <button
                            type="button"
                            onClick={handleClearFilters}
                            className="w-full h-[40px] sm:h-[44px] bg-white border border-[rgba(7,7,7,0.2)] rounded-[8px] flex items-center justify-center gap-2 hover:bg-gray-50 text-[#191919] text-[0.8125rem] sm:text-[0.875rem]"
                        >
                            {/* Filter Icon */}
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22 3H2L10 12.46V19L14 21V12.46L22 3Z" stroke="#333333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            {activeFiltersCount ? `Clear (${activeFiltersCount})` : "Filters"}
                        </button>
                    </div>
                </div>

                {/* Filters Row 2: College Dropdown */}
                <div className="w-full sm:w-[380px] relative mb-[12px]">
                    <select
                        className="w-full h-[40px] sm:h-[44px] px-4 sm:px-5 rounded-[9.4px] bg-white border border-[rgba(7,7,7,0.2)] focus:outline-none focus:border-[#223F7F] appearance-none cursor-pointer text-[0.8125rem] sm:text-[0.875rem] text-[#191919]"
                        value={selectedCollege}
                        onChange={(event) => setSelectedCollege(event.target.value)}
                    >
                        <option value="">College</option>
                        {colleges.map((college) => (
                            <option key={college} value={college}>
                                {college}
                            </option>
                        ))}
                    </select>
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                        <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1 1.5L6 6.5L11 1.5" stroke="#191919" strokeOpacity="0.75" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                </div>

                <div className="mb-[20px] text-[#191919] opacity-75 text-[0.8188rem] font-medium">
                    {activeFiltersCount ? resultsCopy : openingsBlurb || resultsCopy}
                </div>

                {/* Jobs List */}
                <div className="flex flex-col gap-3 sm:gap-[20px]">
                    {filteredJobs.length ? filteredJobs.map((job) => (
                        <div key={job.id} className="bg-[#eef2f7] p-4 sm:p-[20px] md:p-[30px] rounded-[7.5px] border-[0.9px] border-[#e0e0e0] flex flex-col md:flex-row justify-between items-start md:items-start gap-4 sm:gap-6">
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-3 sm:gap-4 mb-2 sm:mb-3">
                                    {job.department ? (
                                        <span className="bg-[#a66e00] text-white text-[0.6875rem] sm:text-[0.75rem] font-medium px-2.5 sm:px-3 py-1 rounded-[8px]">
                                            {job.department}
                                        </span>
                                    ) : null}
                                    <span className="text-[0.6875rem] sm:text-[0.75rem] text-[#191919] opacity-60">
                                        {job.posted}
                                    </span>
                                </div>
                                <h3 className="text-[1.0625rem] sm:text-[1.25rem] md:text-[1.375rem] font-semibold text-[#191919] mb-1.5 sm:mb-2">
                                    {job.title}
                                </h3>
                                <p className="text-[#191919] opacity-75 text-[0.8125rem] sm:text-[0.875rem] font-normal leading-[1.43] mb-3 sm:mb-4 w-full line-clamp-2 md:line-clamp-1">
                                    {job.description}
                                </p>
                                <div className="flex flex-col sm:flex-row flex-wrap sm:items-center gap-2 sm:gap-6 md:gap-8 text-[#191919] opacity-75 text-[0.75rem] sm:text-[0.8188rem]">
                                    <span className="flex items-center gap-[7.5px]">
                                        {/* Clock Icon */}
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#223F7F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M12 6V12L16 14" stroke="#223F7F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                        {job.type}
                                    </span>
                                    <span className="flex items-center gap-[7.5px]">
                                        {/* Briefcase Icon */}
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M20 7H4C2.89543 7 2 7.89543 2 9V19C2 20.1046 2.89543 21 4 21H20C21.1046 21 22 20.1046 22 19V9C22 7.89543 21.1046 7 20 7Z" stroke="#223F7F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M16 21V5C16 4.46957 15.7893 3.96086 15.4142 3.58579C15.0391 3.21071 14.5304 3 14 3H10C9.46957 3 8.96086 3.21071 8.58579 3.58579C8.21071 3.96086 8 4.46957 8 5V21" stroke="#223F7F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                        {job.experience}
                                    </span>
                                    <span className="flex items-center gap-[7.5px]">

                                        {formatSalaryForDisplay(job.salary)}
                                    </span>
                                </div>
                            </div>
                            <Link
                                to={`/careers/apply/${job.id}`}
                                onMouseEnter={preloadRecruitmentForm}
                                onFocus={preloadRecruitmentForm}
                                onTouchStart={preloadRecruitmentForm}
                                className="flex-shrink-0 w-full sm:w-[155px] h-[42px] sm:h-[47px] bg-[#223F7F] text-[0.8125rem] sm:text-[0.9375rem] text-white rounded-[8px] font-medium hover:bg-[#1a3266] transition-colors flex items-center justify-center gap-2"
                            >
                                Apply Now
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M3.12793 7.51562H11.8893" stroke="white" strokeWidth="0.938722" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M7.50977 3.13281L11.8905 7.51352L7.50977 11.8942" stroke="white" strokeWidth="0.938722" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </Link>
                        </div>
                    )) : (
                        <div className="rounded-[12px] border border-dashed border-[#223F7F]/30 bg-[#eef2f7] px-6 py-10 text-center">
                            <h3 className="text-[1.125rem] font-semibold text-[#223F7F]">
                                No matching openings found
                            </h3>
                            <p className="mt-2 text-[0.95rem] text-[#191919]/70">
                                Try a different search term or clear the selected college filter.
                            </p>
                            <div className="mt-5">
                                <button
                                    type="button"
                                    onClick={handleClearFilters}
                                    className="inline-flex h-[44px] items-center justify-center rounded-[8px] bg-[#223F7F] px-5 text-white transition-colors hover:bg-[#1a3266]"
                                >
                                    Clear filters
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default CurrentOpenings;
