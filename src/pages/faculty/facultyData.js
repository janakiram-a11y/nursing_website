
const Facultyimg = "/assets/faculty/faculty.png";
const leadership1 = "/assets/faculty/facultyleadership1.png";
const leadership2 = "/assets/faculty/facultyleadership2.png";
const leadership3 = "/assets/faculty/facultyleadership3.png";

// Faculty Members section images (fac1–fac6 in public/assets/faculty)
const fac1 = "/assets/faculty/Priyadarshini.jpeg";
const fac2 = "/assets/faculty/hari.jpeg";
const fac3 = "/assets/faculty/ravichitra.jpeg";
const fac4 = "/assets/faculty/VASUNDHARA.jpeg";
const fac5 = "/assets/faculty/fac4.JPG";
const fac6 = "/assets/faculty/fac6.JPG";

// Leadership section images (fac7–fac15 in public/assets/faculty)
const fac7 = "/assets/faculty/fac7.JPG";
const fac8 = "/assets/faculty/fac8.JPG";
const fac9 = "/assets/faculty/fac9.JPG";
const fac10 = "/assets/faculty/fac10.JPG";
const fac11 = "/assets/faculty/fac11.JPG";
const fac12 = "/assets/faculty/fac12.JPG";
const fac13 = "/assets/faculty/fac13.JPG";
const fac14 = "/assets/faculty/fac14.JPG";
const fac15 = "/assets/faculty/fac15.JPG";

// Mock Data for "Leadership" (fac7–fac15: Indian names by image gender – adjust if photo differs)
export const leadershipData = [
    {
        id: 1,
        name: "Dr. Madhuri",
        role: "Associate Professor & HOD",
        qualifications: "MBBS, MD, FICP",
        specialty: "Medical Education & Administration",
        department: "School of Medicine",
        experience: "28+ years Experience",
        image: fac7,
        email: "madhuri@asram.edu.in",
    },
    {
        id: 2,
        name: "Dr. Priya Sharma",
        role: "Professor & Dean",
        qualifications: "MD (Pathology), PhD",
        specialty: "Hematopathology",
        department: "Department of Pathology",
        experience: "22+ years Experience",
        image: fac8,
        email: "priya.sharma@asram.edu.in",
    },
    {
        id: 3,
        name: "Mrs. Deepa Krishnan",
        role: "Professor & Principal",
        qualifications: "MSc (Nursing), PhD",
        specialty: "Medical-Surgical Nursing",
        department: "School of Nursing",
        experience: "20+ years Experience",
        image: fac9,
        email: "deepa.krishnan@asram.edu.in",
    },
    {
        id: 4,
        name: "Dr. Priyanka Nair",
        role: "Professor & HOD",
        qualifications: "MD, DM (Cardiology), FACC",
        specialty: "Interventional Cardiology",
        department: "Department of General Medicine",
        experience: "26+ years Experience",
        image: fac10,
        email: "priyanka.nair@asram.edu.in",
    },
    {
        id: 5,
        name: "Dr. Vikram Singh",
        role: "Associate Professor & HOD",
        qualifications: "MS (Ortho), DNB, MRCS",
        specialty: "Joint Replacement & Sports Medicine",
        department: "Department of Orthopedics",
        experience: "16+ years Experience",
        image: fac11,
        email: "vikram.singh@asram.edu.in",
    },
    {
        id: 6,
        name: "Dr. Suresh Iyer",
        role: "Professor & HOD",
        qualifications: "MBBS, MD (Anatomy), PhD",
        specialty: "Neuroanatomy",
        department: "Department of Anatomy",
        experience: "24+ years Experience",
        image: fac12,
        email: "suresh.iyer@asram.edu.in",
    },
    {
        id: 7,
        name: "Dr. Amit Desai",
        role: "Professor & HOD",
        qualifications: "MBBS, MD, PhD",
        specialty: "Clinical Pharmacology",
        department: "Department of Pharmacology",
        experience: "23+ years Experience",
        image: fac13,
        email: "amit.desai@asram.edu.in",
    },
    {
        id: 8,
        name: "Mr. Karthik Menon",
        role: "Associate Professor & HOD",
        qualifications: "MD (Pathology), PhD",
        specialty: "Medical Laboratory Technology",
        department: "School of Allied Sciences",
        experience: "14+ years Experience",
        image: fac14,
        email: "karthik.menon@asram.edu.in",
    },
    {
        id: 9,
        name: "Dr. Meera Pillai",
        role: "Professor & HOD",
        qualifications: "MBBS, MD (Anatomy), PhD",
        specialty: "Neuroanatomy",
        department: "Department of Anatomy",
        experience: "24+ years Experience",
        image: fac15,
        email: "meera.pillai@asram.edu.in",
    },
];

// Mock Data for "Faculty Members" (fac1–fac6: Indian names by image gender – adjust if photo differs)
export const facultyMembersData = [
    {
        id: 101,
        name: "Dr. S Priyadarshini",
        role: "Professor & HOD",
        qualifications: "MD, DGO, FICOG",
        specialty: "High-Risk Pregnancy & Infertility",
        department: "Department of Anatomy",
        experience: "19+ years Experience",
        image: fac1,
        email: "sanjay.reddy@asram.edu.in",
    },
    {
        id: 102,
        name: "Dr. GADDAM HARI JAGANNADHA RAO",
        role: "Professor & HOD",
        qualifications: "MS, MCh (Surgical Oncology)",
        specialty: "Laparoscopic & Oncological Surgery",
        department: "Department of Pharmacology",
        experience: "18+ years Experience",
        image: fac2,
        email: "arun.kumar@asram.edu.in",
    },
    {
        id: 103,
        name: "Dr. RAVICHITRA KN",
        role: "Professor",
        qualifications: "MBBS, MD (Physiology)",
        specialty: "Cardiovascular Physiology",
        department: "Department of Microbiology",
        experience: "15+ years Experience",
        image: fac3,
        email: "kavita.nair@asram.edu.in",
    },
    {
        id: 104,
        name: "Dr. VASUNDHARA ARIGELA",
        role: "Professor",
        qualifications: "MBBS, MD (Physiology)",
        specialty: "Cardiovascular Physiology",
        department: "Department of Paediatrics",
        experience: "15+ years Experience",
        image: fac4,
        email: "renuka.sharma@asram.edu.in",
    },
    {
        id: 105,
        name: "Dr. Sunita Menon",
        role: "Associate Professor",
        qualifications: "MBBS, MD (Physiology)",
        specialty: "Cardiovascular Physiology",
        department: "Department of Physiology",
        experience: "15+ years Experience",
        image: fac5,
        email: "sunita.menon@asram.edu.in",
    },
    {
        id: 106,
        name: "Dr. Venkatesh Iyer",
        role: "Associate Professor",
        qualifications: "MBBS, MD (Physiology)",
        specialty: "Cardiovascular Physiology",
        department: "Department of Physiology",
        experience: "15+ years Experience",
        image: fac6,
        email: "venkatesh.iyer@asram.edu.in",
    },
];
