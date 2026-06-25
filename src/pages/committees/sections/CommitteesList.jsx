import React from "react";
import CommitteesGrid from "./CommitteesGrid";

const CommitteesList = () => {
  const medicalBlue = "#223F7F";
  const medicalRed = "#C0392B";
  const committeesData = [
    {
      title: "Anti-Ragging Committee",
      acronym: "(ARC)",
      desc: "Prevents and addresses incidents of ragging on campus and enforces anti-ragging measures.",
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" stroke="#C0392B" strokeWidth="2" /><path d="M9 12L11 14L15 10" stroke="#C0392B" strokeWidth="2" /></svg>,
      headerBg: "#FFEFEF",
      route: "/antiragging-committee",
    },
    {
      title: "Grievance Redressal Committee",
      acronym: "(GRC)",
      desc: "Provides a platform for students and staff to voice concerns and seek timely resolution.",
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M6 22C5 22 4 21 4 20V4C4 3 5 2 6 2H14L20 8V20C20 21 19 22 18 22H6Z" stroke="#C0392B" strokeWidth="2" /></svg>,
      headerBg: "#FFEFEF",
      route: "/grievance-redressal-committee",
    },
    {
      title: "Gender Harassment Committee",
      acronym: "(GHC)",
      desc: "Addresses complaints related to gender-based harassment and ensures a safe campus.",
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M17 21V19C17 16.8 15.2 15 13 15H5C2.8 15 1 16.8 1 19V21" stroke="#C0392B" strokeWidth="2" /><path d="M9 11C11.2 11 13 9.2 13 7C13 4.8 11.2 3 9 3C6.8 3 5 4.8 5 7C5 9.2 6.8 11 9 11Z" stroke="#C0392B" strokeWidth="2" /></svg>,
      headerBg: "#FFEFEF",
      route: "/gender-harassment-committee",
    },
    {
      title: "Scientific Research Committee",
      acronym: "(SRC)",
      desc: "Reviews research proposals and ensures scientific and ethical standards.",
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M10 2V7L3 13V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V13L14 7V2" stroke="#C0392B" strokeWidth="2" /></svg>,
      headerBg: "#FFEFEF",
      route: "/scientific-research-committee",
    },
    {
      title: "Internal Complaints Committee",
      acronym: "(ICC)",
      desc: "Addresses workplace harassment complaints through a confidential redressal process.",
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M21 11.5C21 16.2 17.2 20 12.5 20C10.8 20 9.2 19.5 7.8 18.6L3 21L4.4 16.2C3.5 14.8 3 13.2 3 11.5C3 6.8 6.8 3 11.5 3H12.5C17.2 3 21 6.8 21 11.5Z" stroke="#C0392B" strokeWidth="2" /></svg>,
      headerBg: "#FFEFEF",
      route: "/internal-complaints-committee",
    },
  ];

  return (
    <div className="w-full bg-white">
      <CommitteesGrid
        title="Committees Nursing"
        iconConfig={{
          bg: "white",
          color: medicalRed,
          iconFilter: "brightness(0) saturate(100%) invert(27%) sepia(51%) saturate(2878%) hue-rotate(346deg) brightness(104%) contrast(97%)",
          sizeClass: "w-[48px] h-[48px]",
          radiusClass: "rounded-[8.57px]",
          iconSizeClass: "w-[24px] h-[24px]",
        }}
        headerBg="#C0392B1A"
        governanceData={committeesData}
        accentColor={medicalBlue}
        gridGap="gap-[25px]"
      />
    </div>
  );
};

export default CommitteesList;
