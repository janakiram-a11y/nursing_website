import React from "react";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";
import InfoCardGrid from "@/components/common/InfoCardGrid";

const defaultAcademicItems = (departmentName) => [
    {
        title: "Undergraduate Teaching",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.001 7V21" stroke="#223F7F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M3 18C2.73478 18 2.48043 17.8946 2.29289 17.7071C2.10536 17.5196 2 17.2652 2 17V4C2 3.73478 2.10536 3.48043 2.29289 3.29289C2.48043 3.10536 2.73478 3 3 3H8C9.06087 3 10.0783 3.42143 10.8284 4.17157C11.5786 4.92172 12 5.93913 12 7C12 5.93913 12.4214 4.92172 13.1716 4.17157C13.9217 3.42143 14.9391 3 16 3H21C21.2652 3 21.5196 3.10536 21.7071 3.29289C21.8946 3.48043 22 3.73478 22 4V17C22 17.2652 21.8946 17.5196 21.7071 17.7071C21.5196 17.8946 21.2652 18 21 18H15C14.2044 18 13.4413 18.3161 12.8787 18.8787C12.3161 19.4413 12 20.2044 12 21C12 20.2044 11.6839 19.4413 11.1213 18.8787C10.5587 18.3161 9.79565 18 9 18H3Z" stroke="#223F7F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        description: "Clinical bedside clinics and theoretical lectures covering diagnostics and patient management for MBBS students."
    },
    {
        title: "Postgraduate Training",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 12H18L15 21L9 3L6 12H2" stroke="#223F7F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        description: `MD ${departmentName} residency program covering advanced clinical practice and evidence-based care.`
    },
    {
        title: "Bedside Clinical Teaching",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#223F7F" strokeWidth="1.5">
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" strokeLinecap="round" strokeLinejoin="round" /><circle cx="9" cy="7" r="4" />
            </svg>
        ),
        description: "Daily ward rounds helping students refine history taking, physical examination, and clinical diagnosis skills."
    },
    {
        title: "Internal Seminars & Case Discussions",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 21H21" stroke="#223F7F" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M5 21V10L12 3L19 10V21" stroke="#223F7F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        description: "Regular case presentations, mortality and morbidity reviews, and journal clubs to strengthen academic and clinical knowledge."
    },
    {
        title: "Specialty Rotation Exposure",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#223F7F" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 8v4l3 3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        description: "Rotations through related sub-specialties for comprehensive learning."
    },
    {
        title: "Assessments & Evaluations",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#223F7F" strokeWidth="1.5">
                <path d="M15 2H9C8.44772 2 8 2.44772 8 3V5C8 5.55228 8.44772 6 9 6H15C15.5523 6 16 5.55228 16 5V3C16 2.44772 15.5523 2 15 2Z" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M16 4H18C19.1046 4 20 4.89543 20 6V20C20 21.1046 19.1046 22 18 22H6C4.89543 22 4 21.1046 4 20V6C4 4.89543 4.89543 4 6 4H8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        description: "Regular theory exams, clinical assessments, viva voce, and OSCE-based evaluations throughout the academic program."
    }
];

const AcademicsSectionGeneric = ({ departmentName, items }) => {
    const academicItems = items || defaultAcademicItems(departmentName);
    return (
        <PageSection bg="bg-[#EEF2F7]" paddingClass="py-[40px] md:py-[80px]">
            <h2 className={`${T.font.family} font-bold text-[1.5rem] md:text-[2rem] text-[#223F7F] mb-6 md:mb-8 leading-[1.2] md:leading-[2.4375rem]`}>
                Academics in the Department
            </h2>
            <InfoCardGrid
                items={academicItems}
                gridClassName="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 [&>*]:min-w-0"
            />
        </PageSection>
    );
};

export default AcademicsSectionGeneric;
