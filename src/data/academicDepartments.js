import { departmentsList as medicalDepartmentsList } from "@/data/departmentsList";

export const DEPARTMENT_COLLEGES = [
  {
    slug: "school-of-medicine",
    title: "Medical Sciences Departments",
    shortTitle: "Medical Sciences",
    path: "/departments/school-of-medicine",
    description:
      "Explore pre-clinical, para-clinical, and clinical departments under Medical Sciences.",
    image: "/assets/departments/generalmedicinebanner.png",
  },
  {
    slug: "school-of-nursing",
    title: "Nursing School Departments",
    shortTitle: "Nursing School",
    path: "/departments/school-of-nursing",
    description:
      "Browse core nursing departments supporting classroom learning, clinical exposure, and professional training.",
    image: "/assets/academics/nursingcareer.png",
  },
  {
    slug: "school-of-allied-sciences",
    title: "Allied Sciences Departments",
    shortTitle: "Allied Sciences",
    path: "/departments/school-of-allied-sciences",
    description:
      "Discover allied health departments focused on diagnostics, imaging, emergency support, and rehabilitation.",
    image: "/assets/asram/clinicalexposure.png",
  },
];

const nursingDepartments = [
  {
    slug: "nursing-foundation",
    title: "Nursing Foundation",
    image: "/assets/academics/nursingcareer.png",
    heroDescription:
      "Nursing Foundation builds the essentials of patient care, communication, ethics, and clinical readiness for aspiring nurses.",
    overview:
      "The Department of Nursing Foundation introduces students to the principles of nursing practice, fundamentals of patient care, safety, communication, and professional conduct. It supports strong first-year clinical preparation with supervised demonstrations and simulation-based learning.",
  },
  {
    slug: "medical-surgical-nursing",
    title: "Medical Surgical Nursing",
    image: "/assets/asram/clinicalexposure.png",
    heroDescription:
      "Medical Surgical Nursing prepares students for comprehensive adult care across acute, chronic, and perioperative settings.",
    overview:
      "The Department of Medical Surgical Nursing equips learners to assess, plan, and deliver care for adult patients with diverse medical and surgical needs. Students gain clinical confidence through ward postings, case discussions, procedural exposure, and evidence-based nursing practice.",
  },
  {
    slug: "community-health-nursing",
    title: "Community Health Nursing",
    image: "/assets/nursing/healthcamps.svg",
    heroDescription:
      "Community Health Nursing focuses on preventive, promotive, and population-based care in rural and urban outreach settings.",
    overview:
      "The Department of Community Health Nursing emphasizes public health principles, family welfare, health education, and community-based interventions. Students engage with outreach programs, field visits, and preventive healthcare services that strengthen real-world public health skills.",
  },
  {
    slug: "obstetrics-and-gynaecological-nursing",
    title: "Obstetrics and Gynaecological Nursing",
    image: "/assets/departments/gynaecologybanner.png",
    heroDescription:
      "This department develops competency in maternal, reproductive, and newborn care across clinical and academic settings.",
    overview:
      "The Department of Obstetrics and Gynaecological Nursing trains students in antenatal, intranatal, postnatal, and reproductive health nursing. It supports hands-on learning in maternity services, newborn care, patient counseling, and women-centered nursing practice.",
  },
  {
    slug: "child-health-nursing",
    title: "Child Health Nursing",
    image: "/assets/departments/pediatricsbanner.png",
    heroDescription:
      "Child Health Nursing prepares students to deliver safe, compassionate, and developmentally appropriate care for infants and children.",
    overview:
      "The Department of Child Health Nursing focuses on pediatric assessment, family-centered care, child growth and development, and neonatal and pediatric clinical practice. It helps students build confidence in caring for children across preventive and acute care contexts.",
  },
  {
    slug: "mental-health-nursing",
    title: "Mental Health Nursing",
    image: "/assets/departments/psychiatrybanner.png",
    heroDescription:
      "Mental Health Nursing strengthens knowledge and skills for therapeutic communication, psychiatric assessment, and holistic mental healthcare.",
    overview:
      "The Department of Mental Health Nursing trains students in psychiatric nursing principles, therapeutic relationships, counseling support, and mental health promotion. Learners gain exposure to structured clinical observation and patient-centered mental healthcare approaches.",
  },
];

const alliedDepartments = [
  {
    slug: "medical-laboratory-technology",
    title: "Medical Laboratory Technology",
    image: "/assets/departments/doctor-using-microscope-check-covid-sample.jpg",
    heroDescription:
      "Medical Laboratory Technology supports accurate diagnostics through pathology, microbiology, biochemistry, and specimen analysis training.",
    overview:
      "The Department of Medical Laboratory Technology develops practical competency in sample collection, processing, analysis, reporting workflows, and laboratory quality standards. Students learn the diagnostic backbone of modern healthcare through supervised lab exposure.",
  },
  {
    slug: "radiology-and-imaging-technology",
    title: "Radiology and Imaging Technology",
    image: "/assets/departments/radiologybanner.png",
    heroDescription:
      "Radiology and Imaging Technology prepares students for imaging workflows, patient positioning, safety, and diagnostic support.",
    overview:
      "The Department of Radiology and Imaging Technology trains students in core imaging procedures, radiation safety, equipment handling, and diagnostic support services. The program combines classroom learning with guided hospital-based exposure.",
  },
  {
    slug: "operation-theatre-technology",
    title: "Operation Theatre Technology",
    image: "/assets/departments/generalsurgerybanner.png",
    heroDescription:
      "Operation Theatre Technology focuses on perioperative assistance, sterile practices, equipment readiness, and surgical support.",
    overview:
      "The Department of Operation Theatre Technology equips students to support safe and efficient operating room environments. Training includes asepsis, instrumentation support, OT coordination, and familiarity with surgical workflows and emergency readiness.",
  },
  {
    slug: "emergency-medical-technology",
    title: "Emergency Medical Technology",
    image: "/assets/healthcare/emergency.png",
    heroDescription:
      "Emergency Medical Technology develops skills for rapid assessment, stabilization, transport support, and emergency response systems.",
    overview:
      "The Department of Emergency Medical Technology prepares students to assist in urgent and critical care settings through structured exposure to emergency response, triage support, first-line care processes, and coordinated patient management.",
  },
  {
    slug: "dialysis-technology",
    title: "Dialysis Technology",
    image: "/assets/departments/generaloverview.png",
    heroDescription:
      "Dialysis Technology trains students in renal support procedures, patient monitoring, and dialysis unit operations.",
    overview:
      "The Department of Dialysis Technology introduces students to the clinical and technical workflows involved in renal replacement therapy. Learners build practical understanding of equipment preparation, infection control, patient observation, and unit coordination.",
  },
  {
    slug: "physiotherapy",
    title: "Physiotherapy",
    image: "/assets/asram/lab1.png",
    heroDescription:
      "Physiotherapy emphasizes rehabilitation, mobility restoration, exercise therapy, and patient-centered functional recovery.",
    overview:
      "The Department of Physiotherapy supports learning in rehabilitation sciences, movement assessment, therapeutic exercise, and recovery planning. Students gain exposure to multidisciplinary care that promotes mobility, pain management, and functional independence.",
  },
];

const normalizeMedicalEntry = (item) => {
  const slug = String(item.link || "").split("/").filter(Boolean).pop() || "";
  return {
    slug,
    title: item.title?.trim() || "Department",
    image: item.heroImage ? `/assets/departments/${item.heroImage}` : "/assets/departments/departmentsgallery.png",
    heroDescription: `${item.title?.trim() || "Department"} at ASRAM offers focused academic, clinical, and research exposure for student development.`,
    overview: `The Department of ${item.title?.trim() || "this discipline"} supports structured teaching, clinical exposure, and faculty-guided learning across undergraduate and advanced academic pathways.`,
  };
};

export const ACADEMIC_DEPARTMENTS_BY_COLLEGE = {
  "school-of-medicine": medicalDepartmentsList.map(normalizeMedicalEntry),
  "school-of-nursing": nursingDepartments,
  "school-of-allied-sciences": alliedDepartments,
};

export const ACADEMIC_DEPARTMENTS = DEPARTMENT_COLLEGES.flatMap((college) =>
  (ACADEMIC_DEPARTMENTS_BY_COLLEGE[college.slug] || []).map((department) => ({
    ...department,
    collegeSlug: college.slug,
    collegeTitle: college.title,
    path: `/departments/${college.slug}/${department.slug}`,
  }))
);

export const getDepartmentCollege = (collegeSlug) =>
  DEPARTMENT_COLLEGES.find((college) => college.slug === collegeSlug) || null;

export const getCollegeDepartments = (collegeSlug) =>
  (ACADEMIC_DEPARTMENTS_BY_COLLEGE[collegeSlug] || []).map((department) => ({
    ...department,
    collegeSlug,
    path: `/departments/${collegeSlug}/${department.slug}`,
  }));

export const getAcademicDepartmentBySlug = (departmentSlug, collegeSlug) => {
  const normalizedSlug = String(departmentSlug || "").trim();
  if (!normalizedSlug) return null;

  if (collegeSlug) {
    return getCollegeDepartments(collegeSlug).find((department) => department.slug === normalizedSlug) || null;
  }

  return ACADEMIC_DEPARTMENTS.find((department) => department.slug === normalizedSlug) || null;
};

export const getAcademicDepartmentPath = (departmentSlug, collegeSlug) => {
  const department = getAcademicDepartmentBySlug(departmentSlug, collegeSlug);
  return department?.path || null;
};
