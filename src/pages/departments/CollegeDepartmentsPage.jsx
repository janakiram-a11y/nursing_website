import React, { useLayoutEffect, useMemo } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { useHero } from "@/context/HeroContext";
import { useAccessibility } from "@/context/AccessibilityContext";
import DepartmentList from "@/pages/departments/sections/DepartmentList";
import {
  getDepartmentCollege,
} from "@/data/academicDepartments";

const COLLEGE_TYPE_BY_SLUG = {
  "school-of-medicine": "medical",
  "school-of-nursing": "nursing",
  "school-of-allied-sciences": "allied_sciences",
};

const HeroBg = "/assets/departments/departmentshero.png";

const CollegeDepartmentsPage = () => {
  const { collegeSlug: routeCollegeSlug = "" } = useParams();
  const location = useLocation();
  const { setHero, hideHero } = useHero();
  const accessibility = useAccessibility();

  const collegeSlug = useMemo(() => {
    if (routeCollegeSlug) return routeCollegeSlug;
    const parts = String(location.pathname || "").split("/").filter(Boolean);
    return parts[1] || "";
  }, [location.pathname, routeCollegeSlug]);

  const college = useMemo(() => getDepartmentCollege(collegeSlug), [collegeSlug]);
  useLayoutEffect(() => {
    if (!college) {
      hideHero();
      return undefined;
    }

    setHero({
      title: (
        <span className="font-montserrat font-normal text-[1.375rem] sm:text-[1.75rem] md:text-[2.5rem] leading-[1.35]">
          <span className="font-bold">Departments</span>
        </span>
      ),
      bgImage: HeroBg,
      isVisible: true,
      heightClass: "min-h-[260px] sm:min-h-[380px] h-auto sm:h-[500px] md:h-[600px] lg:h-[620px]",
      children: (
        <div className="max-w-[570px] w-full text-white">
          <p className="font-montserrat font-medium text-[0.875rem] sm:text-[1rem] md:text-[1.375rem] leading-[1.36] mb-4 sm:mb-6 md:mb-8 text-white">
            Explore our comprehensive range of medical departments. Select a department to learn more about programs, faculty, and career opportunities.
          </p>
        </div>
      ),
    });

    return () => hideHero();
  }, [college, setHero, hideHero]);

  if (!college) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center bg-[#f8fafc]">
        <div className="text-center px-6">
          <p className="text-[1.1rem] text-[#475569]">College department page not found.</p>
          <Link to="/departments" className="inline-flex mt-4 text-[#223F7F] font-semibold hover:underline">
            Back to Departments
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      className="asram-content-wrapper sectioned-page w-full bg-white font-montserrat overflow-x-hidden"
      data-scale={accessibility?.fontScale ?? 1}
      style={accessibility ? { "--cancercare-scale": accessibility.fontScale } : undefined}
    >
      <DepartmentList collegeType={COLLEGE_TYPE_BY_SLUG[collegeSlug] || ""} />
    </div>
  );
};

export default CollegeDepartmentsPage;
