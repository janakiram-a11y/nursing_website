import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { useHero } from "@/context/HeroContext";
import { useAccessibility } from "@/context/AccessibilityContext";
const ResearchHerobg = import.meta.env.BASE_URL + "assets/research/asramresearchbanner.png";
import TypedText from "@/components/common/TypedText";

// Import from current folder (since this is in pages/research)
import ResearchOverview from "./sections/ResearchOverview";
import ResearchPriorities from "./sections/ResearchPriorities";
import ResearchGovernance from "./sections/ResearchGovernance";
import ResearchPolicies from "./sections/ResearchPolicies";
import ResearchProjects from "./sections/ResearchProjects";
import ResearchPublications from "./sections/ResearchPublications";
import ResearchGrantsAndFunds from "./sections/ResearchGrantsAndFunds";
import ResearchStudentResearch from "./sections/ResearchStudentResearch";
import ResearchConferences from "./sections/ResearchConferences";
import ResearchCollaborations from "./sections/ResearchCollaborations";
import ResearchPatentsAndInnovations from "./sections/ResearchPatentsAndInnovations";
import ResearchResources from "./sections/ResearchResources";
import ResearchContactAndSupport from "./sections/ResearchContactAndSupport";
import ResearchFeaturedList from "./sections/ResearchFeaturedList";
import { ABOUT, RESEARCH } from "@/data/nursingWebsiteContent";
import {
  getNursingPublicationsForYear,
  NURSING_PUBLICATION_YEARS,
  toPublicationCard,
} from "@/data/nursingPublications";

import {
  IconAiHealth,
  IconNcd,
  IconPublicHealth,
  IconClinicalTrials,
  IconGenomics,
  IconPatientSafety
} from "@/assets/icons";
import { getResearchByTheme } from "@/services/contentApi";
import { isPresentCmsImageUrl } from "@/utils/cmsImageUrl";

const ResearchPage = () => {
  const { setHero, hideHero } = useHero();
  const accessibility = useAccessibility();
  const [research, setResearch] = useState(null);

  const medicalBlue = "#223F7F";
  const nursingTeal = "#008C8C";

  // Common dimension config for Medical Research (48x48 container, 8.57 radius, 24x24 icon)
  const medicalDims = {
    sizeClass: "w-[48px] h-[48px]",
    radiusClass: "rounded-[8.57px]",
    iconSizeClass: "w-[24px] h-[24px]"
  };

  // Config for sections with White Icon Container (Vision, Contact, Patents, Conferences, Grants)
  // Filter to turn icon to #223F7F
  const whiteIconConfig = {
    bg: "white",
    iconFilter: "brightness(0) saturate(100%) invert(18%) sepia(37%) saturate(3439%) hue-rotate(210deg) brightness(95%) contrast(93%)",
    isBoxed: true // For Grants
  };

  // Config for sections with Colored (Blue) Icon Container (Governance typical)
  const blueIconConfig = {
    bg: medicalBlue,
    iconFilter: "brightness(0) invert(1)",
    ...medicalDims
  };


  const tiltwhiteIconConfig = {
    bg: " #FFF",
    iconFilter: "brightness(0) invert(1)",
    ...medicalDims
  };

  // Config for Transparent Teal Icon Container (Priorities, Policies, Pubs, Student, Collabs, Resources)
  // BG: #008C8C1A (Teal 10%)
  // Icon: #008C8C (Teal)
  const transparentTealIconConfig = {
    bg: "#008C8C1A", // 10% Opacity Teal
    color: "#008C8C", // Teal Color for SVGs
    iconFilter: "brightness(0) saturate(100%) invert(29%) sepia(91%) saturate(1883%) hue-rotate(162deg) brightness(94%) contrast(103%)", // For img tags (Teal)
    ...medicalDims
  };

  // Config specifically for ResearchOverview (Vision/Mission) with 58.3x58.3 container and 29.17x29.17 icon
  const nursingOverviewIconConfig = {
    bg: "#008C8C1A",
    color: "#008C8C",
    iconFilter: "brightness(0) saturate(100%) invert(29%) sepia(91%) saturate(1883%) hue-rotate(162deg) brightness(94%) contrast(103%)",
    sizeClass: "w-[58.3px] h-[58.3px]",
    radiusClass: "rounded-[8.57px]",
    iconSizeClass: "w-[29.17px] h-[29.17px]"
  };

  // Config for White Icon Container with Teal Icons (Vision, Mission, Governance)
  const whiteTealIconConfig = {
    bg: "white",
    color: nursingTeal, // For SVG components
    iconFilter: "brightness(0) saturate(100%) invert(29%) sepia(91%) saturate(1883%) hue-rotate(162deg) brightness(94%) contrast(103%)", // For img tags (Teal)
    ...medicalDims
  };

  const patentIconConfig = {
    bg: "#008C8C1A",
    color: nursingTeal, // For SVG components
    iconFilter: "brightness(0) saturate(100%) invert(29%) sepia(91%) saturate(1883%) hue-rotate(162deg) brightness(94%) contrast(103%)", // For img tags (Teal)
    ...medicalDims
  };


  // Config specifically for Grants section (Teal Icon, Boxed)
  const grantsIconConfig = {
    bg: "#008C8C1A",
    isBoxed: true,
    iconFilter: "brightness(0) saturate(100%) invert(29%) sepia(91%) saturate(1883%) hue-rotate(162deg) brightness(94%) contrast(103%)"
  };

  // Config specifically for Conferences section (Teal Icon, 48x48 box, 24x24 icon)
  const conferencesIconConfig = {
    bg: "#008C8C1A",
    iconFilter: "brightness(0) saturate(100%) invert(29%) sepia(91%) saturate(1883%) hue-rotate(162deg) brightness(94%) contrast(103%)",
    sizeClass: "w-[48px] h-[48px]",
    radiusClass: "rounded-[8.57px]", // Matching medicalDims standard
    iconSizeClass: "w-[24px] h-[24px]"
  };

  const buttonConfig = { bg: medicalBlue };

  const hasText = (v) => typeof v === "string" && v.trim().length > 0;
  const normalizeList = (list) => (Array.isArray(list) ? list : []);

  const dynamicPriorities = useMemo(
    () =>
      normalizeList(research?.priorities)
        .filter((x) => hasText(x?.title) || hasText(x?.desc))
        .map((x, i) => ({
          title: x.title || "",
          desc: x.desc || "",
          icon: [<IconAiHealth key="p1" />, <IconNcd key="p2" />, <IconPublicHealth key="p3" />, <IconClinicalTrials key="p4" />, <IconGenomics key="p5" />, <IconPatientSafety key="p6" />][i % 6],
        })),
    [research]
  );

  const dynamicGovernance = useMemo(
    () =>
      normalizeList(research?.governance)
        .filter((x) => hasText(x?.title) || hasText(x?.desc))
        .map((x, i) => ({
          title: x.title || "",
          acronym: x.acronym || "",
          desc: x.desc || "",
          members: x.members || "",
          icon: [
            <img key="g1" src={import.meta.env.BASE_URL + "assets/icons/IconBookGovernance.svg"} className="w-[25px] h-[25px]" alt="" />,
            <img key="g2" src={import.meta.env.BASE_URL + "assets/icons/IconUsersGovernance.svg"} className="w-[25px] h-[25px]" alt="" />,
            <img key="g3" src={import.meta.env.BASE_URL + "assets/icons/IconShieldGovernance.svg"} className="w-[25px] h-[25px]" alt="" />,
          ][i % 3],
        })),
    [research]
  );

  const dynamicStudentPrograms = useMemo(() => {
    const icons = [
      <img key="ic1" src={import.meta.env.BASE_URL + "assets/icons/IconIcmrSts.svg"} className="w-[27px] h-[27px]" alt="" />,
      <img key="ic2" src={import.meta.env.BASE_URL + "assets/icons/IconUgDissertation.svg"} className="w-[27px] h-[27px]" alt="" />,
      <img key="ic3" src={import.meta.env.BASE_URL + "assets/icons/IconPgThesis.svg"} className="w-[27px] h-[27px]" alt="" />,
      <img key="ic4" src={import.meta.env.BASE_URL + "assets/icons/IconResearchMentorship.svg"} className="w-[27px] h-[27px]" alt="" />,
    ];
    return normalizeList(research?.studentPrograms)
      .filter((x) => hasText(x?.title) || hasText(x?.desc))
      .map((x, i) => ({
        title: x.title || "",
        desc: x.desc || "",
        icon: icons[i % icons.length],
      }));
  }, [research]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const data = await getResearchByTheme("nursing");
        if (active) setResearch(data);
      } catch (e) {
        console.error("Failed to load nursing research content", e);
        if (active) setResearch(null);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  useLayoutEffect(() => {
    const heroBg = isPresentCmsImageUrl(research?.heroImageUrl) ? research.heroImageUrl : ResearchHerobg;
    const heroTitleTop = research?.heroTitleTop?.trim();
    setHero({
      title: (
        <div className="font-montserrat text-[2rem] md:text-[2.5rem] leading-[1.35] text-white">
          {heroTitleTop ? (
            <>
              <TypedText text={heroTitleTop} className="font-normal" />
              {" "}
            </>
          ) : null}
          <TypedText
            text={research?.heroTitleBottom || "ASRAM College of Nursing"}
            className="font-bold"
            delay={heroTitleTop ? 0.5 : 0}
          />
        </div>
      ),
      bgImage: heroBg,
      isVisible: true,
      heightClass: "min-h-[300px] h-auto sm:h-[500px] md:h-[600px] lg:h-[620px]", // 80% height
      children: (
        <>
          <p className="font-montserrat font-medium text-[1rem] md:text-[1.375rem] leading-[1.36] text-white max-w-[520px] mb-6">
            {research?.heroDescription || "ASRAM College of Nursing promotes research-oriented learning, evidence-based nursing practice, and academic research activities among faculty and students as part of professional development."}
          </p>
        </>
      ),
    });
    return () => hideHero();
  }, [setHero, hideHero, research]);

  const nursingPriorities = [
    {
      title: "Nursing Education",
      desc: "Research-oriented academic activities, scientific paper presentations, and evidence-based nursing practice initiatives.",
      icon: <IconAiHealth />
    },
    {
      title: "Clinical Nursing Practice",
      desc: "Clinical nursing studies, nursing care studies, case studies, and patient care quality improvement research.",
      icon: <IconNcd />
    },
    {
      title: "Community Health Nursing",
      desc: "Community-based surveys, health assessment studies, health camps, and outreach programme research.",
      icon: <IconPublicHealth />
    },
    {
      title: "Maternal & Child Health",
      desc: "Research in obstetrics, gynaecological nursing, maternal health services, and child health nursing.",
      icon: <IconClinicalTrials />
    },
    {
      title: "Mental Health Nursing",
      desc: "Studies in mental health nursing, psychiatric care, and evidence-based interventions for patient wellbeing.",
      icon: <IconGenomics />
    },
    {
      title: "Medical-Surgical Nursing",
      desc: "Dissertation work, clinical assignments, and research in medical-surgical specialty nursing practice.",
      icon: <IconPatientSafety />
    }
  ];

  const nursingGovernanceData = [
    {
      title: "Institutional Research Committee",
      acronym: "(IRC)",
      desc: "Oversees nursing research activities, ensures compliance with institutional policies, and monitors research projects for quality and professional standards.",
      members: "5 Members",
      icon: <img src={import.meta.env.BASE_URL + "assets/icons/IconBookGovernance.svg"} className="w-[25px] h-[25px]" alt="" />,
    },
    {
      title: "Scientific & Academic Research Committee",
      acronym: "(SARC)",
      desc: "Provides academic and methodological guidance for nursing research initiatives and promotes evidence-based research practices.",
      members: "5 Members",
      icon: <img src={import.meta.env.BASE_URL + "assets/icons/IconUsersGovernance.svg"} className="w-[25px] h-[25px]" alt="" />,
    },
    {
      title: "Institutional Ethics Committee",
      acronym: "(IEC)",
      desc: "Ensures nursing research involving human participants adheres to ethical guidelines and complies with institutional and national standards.",
      members: "6 Members",
      icon: <img src={import.meta.env.BASE_URL + "assets/icons/IconShieldGovernance.svg"} className="w-[25px] h-[25px]" alt="" />,
    },
  ];



  const nursingProjects = (RESEARCH.completedProjects2025 ?? []).map((p) => ({
    title: p.investigator,
    details: `${p.title} | Status: Awaiting publication`,
  }));

  const nursingPublicationYearGroups = NURSING_PUBLICATION_YEARS.map((year) => ({
    year,
    title: `Publications (${year})`,
    publications: getNursingPublicationsForYear(year).map(toPublicationCard),
  }));

  const nursingPubsDesc = RESEARCH.publicationsNote;

  const nursingOtherProjectItems = (RESEARCH.otherActivities2025 ?? []).map((p) => ({
    title: p.investigator,
    details: `${p.title} | ${p.status}`,
  }));

  const nursingInitiativeItems = (RESEARCH.newInitiatives2025 ?? []).map((title) => ({
    title,
    details: "",
  }));

  const nursingTrainingItems = (RESEARCH.trainingPrograms2025 ?? []).map((title) => ({
    title,
    details: "",
  }));

  const nursingStudentPrograms = [
    {
      title: "Dissertation & Thesis Work",
      desc: "Undergraduate and postgraduate students participate in dissertation work and nursing research projects under faculty guidance.",
      icon: <img src={import.meta.env.BASE_URL + "assets/icons/IconIcmrSts.svg"} className="w-[27px] h-[27px]" alt="" />
    },
    {
      title: "Clinical Nursing Studies",
      desc: "Clinical nursing studies, nursing care studies, case studies, and clinical learning assignments across specialty departments.",
      icon: <img src={import.meta.env.BASE_URL + "assets/icons/IconUgDissertation.svg"} className="w-[27px] h-[27px]" alt="" />
    },
    {
      title: "Community Health Research",
      desc: "Community-based surveys, health assessment studies, and community health projects as part of experiential learning.",
      icon: <img src={import.meta.env.BASE_URL + "assets/icons/IconPgThesis.svg"} className="w-[27px] h-[27px]" alt="" />
    },
    {
      title: "Evidence-Based Practice",
      desc: "Evidence-based nursing practice studies, health education activities, and research mentorship for professional development.",
      icon: <img src={import.meta.env.BASE_URL + "assets/icons/IconResearchMentorship.svg"} className="w-[27px] h-[27px]" alt="" />
    }
  ];

  const nursingForumStats = [
    { value: "250+", label: "Active Members" },
    { value: "12+", label: "Annual Workshops" },
    { value: "Monthly", label: "Journal Clubs", isText: true }
  ];

  const nursingConferencesEvents = [];

  const nursingHighlightEvent = {
    title: "Conferences & Academic Events",
    desc: "The institution participates in seminars, workshops, conferences, and continuing nursing education programmes. Event schedules will be updated periodically on the website.",
    date: "Academic Year",
    theme: "Research & Professional Development"
  };

  const nursingPatentsList = [
    {
      title: "Research Innovations & Scholarly Activities",
      authors: "Faculty and student research initiatives",
      status: "Updated periodically",
      statusColor: "bg-[#223F7F1A] text-[#223F7F]"
    },
  ];

  const nursingInnovationsList = [
    {
      title: "Evidence-Based Nursing Practice Initiatives",
      category: "Clinical Innovation",
      badge: "Ongoing"
    },
  ];


  return (
    <div
      className="asram-content-wrapper sectioned-page"
      data-scale={accessibility?.fontScale ?? 1}
      style={accessibility ? { "--cancercare-scale": accessibility.fontScale } : undefined}
    >
      <ResearchOverview
        iconConfig={nursingOverviewIconConfig}
        visionText={research?.visionText}
        missionText={research?.missionText}
        deanMessage={research?.directorMessage || ABOUT.deanMessage.paragraphs.join(" ")}
        deanName={research?.directorName || ABOUT.deanMessage.name}
        deanTitle={research?.directorTitle || ABOUT.deanMessage.title}
      />

      <ResearchPriorities
        iconConfig={transparentTealIconConfig}
        priorities={dynamicPriorities.length > 0 ? dynamicPriorities : nursingPriorities}
      />

      <ResearchGovernance
        iconConfig={whiteTealIconConfig}
        headerBg="#008C8C1A"
        governanceData={dynamicGovernance.length > 0 ? dynamicGovernance : nursingGovernanceData}
        buttonConfig={buttonConfig}
      />


      <ResearchPolicies
        iconConfig={transparentTealIconConfig}
        buttonConfig={buttonConfig}
        linkColor={medicalBlue}
        variant="medical"
        gridGap="gap-[20px]"
        policiesData={research ? normalizeList(research?.policies) : undefined}
      />

      <ResearchProjects
        id="completed-projects-2025"
        sectionTitle="Completed Projects (2025)"
        cardTitle="Faculty-Guided Research Projects"
        footerNote={RESEARCH.projectsNote}
        projects={research != null ? normalizeList(research?.projects) : nursingProjects}
        fallbackProjects={nursingProjects}
        buttonConfig={buttonConfig}
      />

      {nursingOtherProjectItems.length > 0 && (
        <ResearchFeaturedList
          id="other-research-activities-2025"
          sectionTitle="Other Research Activities"
          cardTitle="Additional Completed Work"
          items={nursingOtherProjectItems}
          bg="#EEF2F7"
        />
      )}

      <ResearchPublications
        yearGroups={research ? undefined : nursingPublicationYearGroups}
        publications={research ? normalizeList(research?.recentPublications) : undefined}
        footerDescription={research?.publicationsFooterDescription || nursingPubsDesc}
        recentPublicationsTitle={research ? "Recent Publications" : undefined}
      />

      {nursingInitiativeItems.length > 0 && (
        <ResearchFeaturedList
          id="new-initiatives-2025"
          sectionTitle="New Initiatives"
          cardTitle="Research Initiatives"
          items={nursingInitiativeItems}
        />
      )}

      {nursingTrainingItems.length > 0 && (
        <ResearchFeaturedList
          id="training-programs-2025"
          sectionTitle="Training / Capacity Building"
          cardTitle="Programmes Attended (2025)"
          items={nursingTrainingItems}
          bg="#EEF2F7"
        />
      )}

      <ResearchGrantsAndFunds
        iconConfig={grantsIconConfig} // Special config with boxed
        iconArrowColor="#223F7F"
        buttonConfig={buttonConfig}
        statsData={research ? normalizeList(research?.grantStats).map((x, i) => ({ ...x, icon: ["/assets/icons/IconMoney.svg", "/assets/icons/IconTrendUp.svg", "/assets/icons/IconDocGrants.svg"][i % 3] ? <img src={["/assets/icons/IconMoney.svg", "/assets/icons/IconTrendUp.svg", "/assets/icons/IconDocGrants.svg"][i % 3]} className="w-[50px] h-[50px]" alt="" /> : null })) : undefined}
        extramuralFundingData={research ? normalizeList(research?.extramuralFunding) : undefined}
        internalSchemesData={research ? normalizeList(research?.internalSchemes) : undefined}
      />

      <ResearchStudentResearch
        iconConfig={transparentTealIconConfig}
        programs={research ? (dynamicStudentPrograms.length > 0 ? dynamicStudentPrograms : nursingStudentPrograms) : nursingStudentPrograms}
        forumTitle={research?.forumTitle || "ASRAM Student Research Forum"}
        forumDesc={research?.forumDesc || "Faculty and students participate in seminars, workshops, conferences, and continuing nursing education programmes to strengthen research culture and evidence-based practice."}
        forumStats={research ? normalizeList(research?.forumStats) : nursingForumStats}
      />

      <ResearchConferences
        iconConfig={conferencesIconConfig}
        whiteIconConfig={whiteIconConfig} // For the section tag icon
        events={research ? normalizeList(research?.conferenceEvents) : nursingConferencesEvents}
        highlightEvent={research && hasText(research?.conferenceHighlight?.title) ? research.conferenceHighlight : nursingHighlightEvent}
      />

      <ResearchCollaborations
        iconConfig={transparentTealIconConfig}
        statsData={research ? normalizeList(research?.collaborationStats).map((x, i) => ({ ...x, icon: [<img src="/assets/icons/IconBuilding.svg" className="w-[32px] h-[32px]" alt="" />, <img src="/assets/icons/IconGlobe.svg" className="w-[32px] h-[32px]" alt="" />, <img src="/assets/icons/IconHandshake.svg" className="w-[32px] h-[32px]" alt="" />][i % 3] })) : undefined}
        nationalCollabsData={research ? normalizeList(research?.nationalCollabs) : undefined}
        internationalCollabsData={research ? normalizeList(research?.internationalCollabs) : undefined}
      />

      <ResearchPatentsAndInnovations
        iconConfig={patentIconConfig}
        whiteIconConfig={whiteIconConfig}
        stats={[]}
        patents={research ? normalizeList(research?.patents) : nursingPatentsList}
        innovations={research ? normalizeList(research?.innovations) : nursingInnovationsList}
        badgeConfig={{ bg: "#223F7F1A", text: "#223F7F" }}
        incubationDesc={research?.incubationDesc || "The ASRAM Innovation Center supports nursing-led innovations through mentorship, academic validation, and industry collaboration."}
      />

      <ResearchResources
        iconConfig={transparentTealIconConfig}
        arrowFilter="brightness(0) saturate(100%) invert(18%) sepia(37%) saturate(3439%) hue-rotate(210deg) brightness(95%) contrast(93%)"
        resources={research ? normalizeList(research?.resources).map((x, i) => ({ ...x, icon: [<img src={import.meta.env.BASE_URL + "assets/icons/IconMicroscope.svg"} className="w-[27px] h-[27px]" alt="" />, <img src={import.meta.env.BASE_URL + "assets/icons/IconChartWhite.svg"} className="w-[27px] h-[27px]" alt="" />, <img src={import.meta.env.BASE_URL + "assets/icons/IconLaptop.svg"} className="w-[27px] h-[27px]" alt="" />][i % 3] })) : undefined}
        footerContent={{
          title: research?.resourcesFooterTitle || "Book Resources & Training",
          desc: research?.resourcesFooterDesc || "Use the institutional resource management system to reserve laboratory access, software tools, and consultation support. Scheduled training sessions are provided for nursing faculty and students.",
          btn1Text: "Access Resource Portal",
          btn2Text: "View Training Schedule"
        }}
      />

      <ResearchContactAndSupport
        iconConfig={patentIconConfig}
        buttonConfig={buttonConfig}
        contactInfoData={research ? [
          { label: "Phone", value: research?.contactPhone || "", icon: <img src="/assets/icons/IconPhoneWhite.svg" className="w-[23px] h-[23px]" alt="" /> },
          { label: "Email", value: research?.contactEmail || "", icon: <img src="/assets/icons/IconEmailWhite.svg" className="w-[23px] h-[23px]" alt="" /> },
          { label: "Location", value: research?.contactLocation || "", icon: <img src="/assets/icons/IconLocationWhite.svg" className="w-[23px] h-[23px]" alt="" /> },
          { label: "Office Hours", value: research?.contactHours || "", icon: <img src="/assets/icons/IconClockWhite.svg" className="w-[23px] h-[23px]" alt="" /> },
        ].filter((x) => hasText(x.value)) : undefined}
        helpdeskTitle={research?.helpdeskTitle}
        helpdeskDesc={research?.helpdeskDesc}
        feedbackTitle={research?.feedbackTitle}
        feedbackDesc={research?.feedbackDesc}
        rdCellTitle={research?.rdCellTitle}
        rdCellDesc={research?.rdCellDesc}
      />
    </div>
  );
};

export default ResearchPage;
