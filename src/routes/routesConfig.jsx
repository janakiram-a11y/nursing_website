import React, { lazy } from "react";
import { Navigate } from "react-router-dom";
import DepartmentPagesGate from "@/routes/DepartmentPagesGate";

const NursingPage = lazy(() => import("@/pages/nursing/NursingPage"));
const AcademicsPage = lazy(() => import("@/pages/academics/AcademicsPage"));
const ResearchPage = lazy(() => import("@/pages/research/ResearchPage"));
const CollegeDepartmentsPage = lazy(() => import("@/pages/departments/CollegeDepartmentsPage"));
const NewsPage = lazy(() => import("@/pages/news/NewsPage"));
const NewsArticlePage = lazy(() => import("@/pages/news/NewsArticlePage"));
const FacultyPage = lazy(() => import("@/pages/faculty/FacultyMainPage"));
const FacultyProfilePage = lazy(() => import("@/pages/faculty/FacultyProfilePage"));
const AboutAsramPage = lazy(() => import("@/pages/about-asram/AboutAsramPage"));
const SocietyMemberPage = lazy(() => import("@/pages/about-asram/SocietyMemberPage"));
const LeadershipMemberPage = lazy(() => import("@/pages/about-asram/LeadershipMemberPage"));
const NaacCorner = lazy(() => import("@/pages/accreditation/NaacCorner"));
const NablCertificationPage = lazy(() => import("@/pages/accreditation/NablCertificationPage"));
const AccreditedStaticCertificationPage = lazy(() => import("@/pages/accreditation/AccreditedStaticCertificationPage"));
const IsoCertificationPage = lazy(() => import("@/pages/accreditation/IsoCertificationPage"));
const IqacPage = lazy(() => import("@/pages/iqac/IqacPage"));
const NursingProgramDynamicPage = lazy(() => import("@/pages/academics/NursingProgramDynamicPage"));
const CommitteesPage = lazy(() => import("@/pages/committees/CommitteesPage"));
const AntiRaggingCommitteePage = lazy(() => import("@/pages/committees/AntiRaggingCommitteePage"));
const GrievanceRedressalCommitteePage = lazy(() => import("@/pages/committees/GrievanceRedressalCommitteePage"));
const GenderHarassmentCommitteePage = lazy(() => import("@/pages/committees/GenderHarassmentCommitteePage"));
const ScientificResearchCommitteePage = lazy(() => import("@/pages/committees/ScientificResearchCommitteePage"));
const InternalComplaintsCommitteePage = lazy(() => import("@/pages/committees/InternalComplaintsCommitteePage"));
const McContactUsPage = lazy(() => import("@/pages/contact/McContactUsPage"));
const NursingAdmissionsPage = lazy(() => import("@/pages/admissions/NursingAdmissionsPage"));
const CampusLifePage = lazy(() => import("@/pages/campus-life/CampusLifePage"));
const LibraryPage = lazy(() => import("@/pages/library/LibraryPage"));
const CareersPage = lazy(() => import("@/pages/careers/CareersPage"));
const RecruitmentForm = lazy(() => import("@/recruitmentform/RecruitmentForm"));

const routesConfig = [
  {
    path: "/",
    label: "Nursing",
    element: <NursingPage />,
    layout: "nursing",
  },
  {
    path: "/nursing",
    label: "Nursing",
    element: <NursingPage />,
    layout: "nursing",
  },
  {
    path: "/nursing-academics",
    label: "Nursing Academics",
    element: <AcademicsPage />,
    layout: "academics",
  },
  {
    path: "/nursing-acdemics",
    label: "Nursing Academics Alias",
    element: <Navigate to="/nursing-academics" replace />,
    layout: "academics",
  },
  {
    path: "/nursing-academics/:slug",
    label: "Nursing Program",
    element: <NursingProgramDynamicPage />,
    layout: "academics",
  },
  {
    path: "/nursing-acdemics/:slug",
    label: "Nursing Program Alias",
    element: <NursingProgramDynamicPage />,
    layout: "academics",
  },
  {
    path: "/nursing-research",
    label: "Nursing Research",
    element: <ResearchPage />,
    layout: "research",
  },
  {
    path: "/departments/school-of-nursing",
    label: "Nursing School Departments",
    element: (
      <DepartmentPagesGate>
        <CollegeDepartmentsPage />
      </DepartmentPagesGate>
    ),
    layout: "departments",
  },
  {
    path: "/news",
    label: "News",
    element: <NewsPage />,
    layout: "news",
  },
  {
    path: "/news/:id",
    label: "News Article",
    element: <NewsArticlePage />,
    layout: "news",
  },
  {
    path: "/library",
    label: "Library",
    element: <LibraryPage />,
    layout: "nursing",
  },
  {
    path: "/careers",
    label: "Careers",
    element: <CareersPage />,
    layout: "nursing",
  },
  {
    path: "/careers/apply",
    label: "Apply",
    element: <RecruitmentForm />,
    layout: "nursing",
  },
  {
    path: "/careers/apply/:jobId",
    label: "Apply",
    element: <RecruitmentForm />,
    layout: "nursing",
  },
  {
    path: "/faculty",
    label: "Faculty",
    element: <FacultyPage />,
    layout: "faculty",
  },
  {
    path: "/faculty/:id",
    label: "Faculty Profile",
    element: <FacultyProfilePage />,
    layout: "faculty",
  },
  {
    path: "/campus-life",
    label: "Campus Life",
    element: <CampusLifePage />,
    layout: "nursing",
  },
  {
    path: "/about-nursing",
    label: "About Nursing",
    element: <AboutAsramPage />,
    layout: "nursing",
  },
  {
    path: "/society-member/:slug",
    label: "Society Member",
    element: <SocietyMemberPage />,
    layout: "nursing",
  },
  {
    path: "/leadership-member/:slug",
    label: "Leadership Member",
    element: <LeadershipMemberPage />,
    layout: "nursing",
  },
  {
    path: "/iqac-naac",
    label: "IQAC - NAAC",
    element: <IqacPage />,
    layout: "iqac",
  },
  {
    path: "/nursing-committees",
    label: "Committees Nursing",
    element: <CommitteesPage />,
    layout: "committees",
  },
  {
    path: "/antiragging-committee",
    label: "Anti-Ragging Committee",
    element: <AntiRaggingCommitteePage />,
    layout: "committees",
  },
  {
    path: "/grievance-redressal-committee",
    label: "Grievance Redressal Committee",
    element: <GrievanceRedressalCommitteePage />,
    layout: "committees",
  },
  {
    path: "/gender-harassment-committee",
    label: "Gender Harassment Committee",
    element: <GenderHarassmentCommitteePage />,
    layout: "committees",
  },
  {
    path: "/scientific-research-committee",
    label: "Scientific Research Committee",
    element: <ScientificResearchCommitteePage />,
    layout: "committees",
  },
  {
    path: "/internal-complaints-committee",
    label: "Internal Complaints Committee",
    element: <InternalComplaintsCommitteePage />,
    layout: "committees",
  },
  {
    path: "/naac-corner",
    label: "NAAC Corner",
    element: <NaacCorner />,
    layout: "nmc",
  },
  {
    path: "/nabl-certification",
    label: "NABL Certification",
    element: <NablCertificationPage />,
    layout: "nmc",
  },
  {
    path: "/iso-certification",
    label: "ISO Certification",
    element: <IsoCertificationPage />,
    layout: "nmc",
  },
  {
    path: "/nabh-certification",
    label: "NABH Certification",
    element: <AccreditedStaticCertificationPage />,
    layout: "nmc",
  },
  {
    path: "/mou-certification",
    label: "MOU Certification",
    element: <AccreditedStaticCertificationPage />,
    layout: "nmc",
  },
  {
    path: "/mcContactUs",
    label: "Contact Us",
    element: <McContactUsPage />,
    layout: "nursing",
  },
  {
    path: "/admissions",
    element: <Navigate to="/nursing-admissions" replace />,
    layout: "nursing",
  },
  {
    path: "/nursing-admissions",
    label: "Admissions",
    element: <NursingAdmissionsPage />,
    layout: "nursing",
  },
];

export default routesConfig;
