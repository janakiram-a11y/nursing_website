/** Asset base from original office profile export (Anima). */
const IMG = "https://c.animaapp.com/mno8b6l2CsVZim/img";

const defaultSupportIcons = {
  a: `${IMG}/container-7.svg`,
  b: `${IMG}/container-5.svg`,
  c: `${IMG}/container-6.svg`,
};

/**
 * @typedef {Object} OfficeProfile
 * @property {string} pageTitle
 * @property {string} supportSectionTitle
 * @property {string} name
 * @property {string} role
 * @property {string} bio
 * @property {string} image
 * @property {string} phoneTel E.164-style digits for tel:
 * @property {string} phoneDisplay
 * @property {string} email
 * @property {string} separator
 * @property {string} phoneIcon
 * @property {string} emailIcon
 * @property {{ icon: string, title: string, desc: string }[]} supportItems
 */

/** @type {Record<string, OfficeProfile>} */
export const officeProfilesBySlug = {
  principal: {
    pageTitle: "Principal Office",
    supportSectionTitle: "Principal’s Office Support",
    name: "Dr. Chebrolu Srinivas",
    role: "Principal",
    bio: "The Principal’s Office provides academic leadership, student support, and institutional guidance across ASRAM Medical College.",
    image: `${IMG}/imagewithfallback.png`,
    phoneTel: "+918812345678",
    phoneDisplay: "+91 8812 345678",
    email: "info@asram.edu.in",
    separator: `${IMG}/line-9.svg`,
    phoneIcon: `${IMG}/ic-sharp-call.svg`,
    emailIcon: `${IMG}/ic-baseline-email.svg`,
    supportItems: [
      {
        icon: defaultSupportIcons.a,
        title: "Academic Support",
        desc: "Guidance on academic concerns, curriculum issues, and overall performance improvement.",
      },
      {
        icon: defaultSupportIcons.b,
        title: "Discipline & Student Welfare",
        desc: "Maintaining campus discipline while supporting student well-being and growth.",
      },
      {
        icon: defaultSupportIcons.c,
        title: "Career & Mentorship Guidance",
        desc: "Providing direction for higher studies, internships, and medical career paths.",
      },
    ],
  },
  hr: {
    pageTitle: "HR Office",
    supportSectionTitle: "HR Office Support",
    name: "—",
    role: "Head, Human Resources",
    bio: "The HR office manages recruitment, employee welfare, and organizational development. Contact the team for staffing, policies, and personnel services.",
    image: `${IMG}/imagewithfallback.png`,
    phoneTel: "+918812345678",
    phoneDisplay: "+91 8812 345678",
    email: "info@asram.edu.in",
    separator: `${IMG}/line-9.svg`,
    phoneIcon: `${IMG}/ic-sharp-call.svg`,
    emailIcon: `${IMG}/ic-baseline-email.svg`,
    supportItems: [
      {
        icon: defaultSupportIcons.a,
        title: "Recruitment & onboarding",
        desc: "Support for hiring processes and new employee orientation.",
      },
      {
        icon: defaultSupportIcons.b,
        title: "Employee welfare",
        desc: "Assistance with benefits, grievances, and workplace policies.",
      },
      {
        icon: defaultSupportIcons.c,
        title: "Training & development",
        desc: "Programs that strengthen skills and institutional capacity.",
      },
    ],
  },
  administration: {
    pageTitle: "Administration Office",
    supportSectionTitle: "Administration Support",
    name: "—",
    role: "Chief Administrative Officer",
    bio: "The administration office ensures smooth day-to-day operations and campus management, coordinating facilities, services, and institutional processes.",
    image: `${IMG}/imagewithfallback.png`,
    phoneTel: "+918812345678",
    phoneDisplay: "+91 8812 345678",
    email: "info@asram.edu.in",
    separator: `${IMG}/line-9.svg`,
    phoneIcon: `${IMG}/ic-sharp-call.svg`,
    emailIcon: `${IMG}/ic-baseline-email.svg`,
    supportItems: [
      {
        icon: defaultSupportIcons.a,
        title: "Campus operations",
        desc: "Coordination of day-to-day institutional and facility services.",
      },
      {
        icon: defaultSupportIcons.b,
        title: "Process & records",
        desc: "Guidance on administrative procedures and documentation.",
      },
      {
        icon: defaultSupportIcons.c,
        title: "Stakeholder liaison",
        desc: "Connecting departments, visitors, and external partners.",
      },
    ],
  },
  "academic-affairs": {
    pageTitle: "Academic Affairs Office",
    supportSectionTitle: "Academic Affairs Support",
    name: "—",
    role: "Dean / Academic Affairs",
    bio: "Academic affairs oversees curriculum, teaching standards, assessments, and accreditation alignment across programs.",
    image: `${IMG}/imagewithfallback.png`,
    phoneTel: "+918812345678",
    phoneDisplay: "+91 8812 345678",
    email: "info@asram.edu.in",
    separator: `${IMG}/line-9.svg`,
    phoneIcon: `${IMG}/ic-sharp-call.svg`,
    emailIcon: `${IMG}/ic-baseline-email.svg`,
    supportItems: [
      {
        icon: defaultSupportIcons.a,
        title: "Curriculum & scheduling",
        desc: "Support for academic calendars, courses, and program structure.",
      },
      {
        icon: defaultSupportIcons.b,
        title: "Quality assurance",
        desc: "Standards, assessments, and continuous improvement in education.",
      },
      {
        icon: defaultSupportIcons.c,
        title: "Faculty & student academic queries",
        desc: "First point of contact for academic policy and procedures.",
      },
    ],
  },
  accounts: {
    pageTitle: "Accounts & Finance Office",
    supportSectionTitle: "Accounts & Finance Support",
    name: "—",
    role: "Chief Finance Officer",
    bio: "Accounts and finance handles budgets, fee processing, payroll support, and financial reporting for the institution.",
    image: `${IMG}/imagewithfallback.png`,
    phoneTel: "+918812345678",
    phoneDisplay: "+91 8812 345678",
    email: "info@asram.edu.in",
    separator: `${IMG}/line-9.svg`,
    phoneIcon: `${IMG}/ic-sharp-call.svg`,
    emailIcon: `${IMG}/ic-baseline-email.svg`,
    supportItems: [
      {
        icon: defaultSupportIcons.a,
        title: "Fee & payments",
        desc: "Information on fee structures, receipts, and payment channels.",
      },
      {
        icon: defaultSupportIcons.b,
        title: "Budgets & approvals",
        desc: "Support for departmental budgets and financial approvals.",
      },
      {
        icon: defaultSupportIcons.c,
        title: "Reporting & compliance",
        desc: "Financial records and statutory compliance guidance.",
      },
    ],
  },
  legal: {
    pageTitle: "Legal & Compliance Office",
    supportSectionTitle: "Legal & Compliance Support",
    name: "—",
    role: "Legal Officer",
    bio: "Legal and compliance ensures adherence to regulations, contracts, policies, and risk management across the institution.",
    image: `${IMG}/imagewithfallback.png`,
    phoneTel: "+918812345678",
    phoneDisplay: "+91 8812 345678",
    email: "info@asram.edu.in",
    separator: `${IMG}/line-9.svg`,
    phoneIcon: `${IMG}/ic-sharp-call.svg`,
    emailIcon: `${IMG}/ic-baseline-email.svg`,
    supportItems: [
      {
        icon: defaultSupportIcons.a,
        title: "Regulatory compliance",
        desc: "Guidance on laws, licenses, and institutional obligations.",
      },
      {
        icon: defaultSupportIcons.b,
        title: "Contracts & agreements",
        desc: "Review and coordination of MoUs, vendor contracts, and partnerships.",
      },
      {
        icon: defaultSupportIcons.c,
        title: "Policy & governance",
        desc: "Institutional policies, ethics, and dispute-resolution frameworks.",
      },
    ],
  },
};

export function getOfficeProfile(slug) {
  if (!slug || typeof slug !== "string") return undefined;
  return officeProfilesBySlug[slug];
}
