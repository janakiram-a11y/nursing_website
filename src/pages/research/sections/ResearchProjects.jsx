import React from "react";
import ResearchFeaturedList from "./ResearchFeaturedList";

const defaultProjects = [
  {
    title: "AI-Assisted Diabetic Retinopathy Screening in Rural India",
    details: "ICMR Funded | PI: Dr. Rajesh Patel | Collaborator: IIT Madras",
  },
  {
    title: "Genomic Markers for Cardiovascular Disease Risk",
    details: "DST Funded | PI: Dr. Sunita Iyer | Collaborator: Stanford University",
  },
  {
    title: "Mobile Health Platform for Maternal Care",
    details: "Gates Foundation | PI: Dr. Priya Sharma | Collaborator: UNICEF",
  },
];

const projectHasContent = (p) => {
  const t = String(p?.title ?? "").trim();
  const d = String(p?.details ?? "").trim();
  return t.length > 0 || d.length > 0;
};

const filterFilledProjects = (list) => (Array.isArray(list) ? list.filter(projectHasContent) : []);

const ResearchProjects = ({
  sectionTitle,
  cardTitle,
  footerNote,
  id,
  bulletColor = "#008C8C",
  headerColor = "#223F7F",
  titleColor = "#191919",
  projects,
  fallbackProjects,
}) => {
  let projectsToRender;
  if (projects === undefined || projects === null) {
    projectsToRender = filterFilledProjects(defaultProjects);
  } else {
    const filled = filterFilledProjects(projects);
    projectsToRender =
      filled.length > 0 ? filled : filterFilledProjects(fallbackProjects ?? []);
  }

  return (
    <ResearchFeaturedList
      id={id}
      sectionTitle={sectionTitle ?? "Research Projects"}
      cardTitle={cardTitle ?? "Featured Projects"}
      footerNote={footerNote}
      bulletColor={bulletColor}
      headerColor={headerColor}
      titleColor={titleColor}
      items={projectsToRender}
    />
  );
};

export default ResearchProjects;
