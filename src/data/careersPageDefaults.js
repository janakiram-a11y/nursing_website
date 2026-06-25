/**
 * Public careers page fallback when CMS has no approved CAREER row (same shape as CMS `contentData`).
 */
export const DEFAULT_CAREERS_PAGE_DATA = {
    documentTitle: "ASRAM Careers",
    heroBgImage: "/assets/careers/asramcareershero.png",
    heroTitle: "Placement & Career Guidance",
    heroIntro:
        "The Placement & Career Guidance Cell of ASRAM College of Nursing supports students in career planning, professional development, employability enhancement, and placement opportunities in India and abroad.",
    stats: [
        { value: "500+", label: "Faculty Members" },
        { value: "5,000+", label: "Students Annually" },
        { value: "3", label: "Medical Colleges" },
        { value: "12", label: "Specializations" },
    ],
    benefits: [
        {
            title: "Career Counseling",
            description:
                "Personalized career guidance and counselling to help students identify career paths in hospitals, educational institutions, research centres, and public health sectors.",
        },
        {
            title: "Placement Training",
            description:
                "Campus recruitment drives, resume writing sessions, and interview preparation programmes to strengthen employability and professional readiness.",
        },
        {
            title: "Soft Skills Development",
            description:
                "Communication training, finishing school activities, and professional development workshops to build confidence and workplace readiness.",
        },
        {
            title: "Higher Education Guidance",
            description:
                "Guidance for M.Sc. Nursing, Ph.D. Nursing, nurse practitioner programmes, hospital administration, and public health management courses.",
        },
        {
            title: "Industry Interaction",
            description:
                "Facilitated interaction with healthcare institutions, multispeciality hospitals, corporate hospitals, and international healthcare organizations.",
        },
        {
            title: "Career Opportunities",
            description:
                "Graduates placed in government hospitals, corporate hospitals, educational institutions, community health centres, and international healthcare sectors.",
        },
    ],
    whyWorkHeading: "Placement & Career Support",
    whyWorkImageOne: "/assets/careers/careerssectionone.png",
    whyWorkImageTwo: "/assets/careers/careerssectiontwo.png",
    openingsHeading: "Current Openings",
    openingsSearchPlaceholder: "Search faculty by name, specialization, or department...",
    openingsBlurb: "Campus recruitment drives and placement opportunities are coordinated through the Placement & Career Guidance Cell. Current recruitment listings will be updated periodically.",
    jobs: [],
    processHeading: "Placement Support Process",
    processSubtitle:
        "The Placement & Career Guidance Cell supports students through structured career development and recruitment activities.",
    applicationSteps: [
        {
            title: "Career Counseling",
            description:
                "Personalized career guidance and counselling to help students identify career paths in hospitals, educational institutions, and public health sectors.",
        },
        {
            title: "Placement Training",
            description: "Resume writing, interview preparation, and campus recruitment drives to strengthen employability.",
        },
        {
            title: "Professional Development",
            description: "Finishing school activities, communication training, and workshops for workplace readiness.",
        },
        {
            title: "Higher Education Guidance",
            description: "Guidance for M.Sc. Nursing, Ph.D. Nursing, nurse practitioner programmes, and healthcare management courses.",
        },
    ],
    facultyStoriesHeading: "Faculty Stories",
    stories: [
        {
            name: "Neha Kapoor",
            role: "B.Sc. Nursing 2015 | Pandemic Hero",
            image: "https://randomuser.me/api/portraits/women/44.jpg",
            text: "Joining ASRAM was the best decision of my career. The collaborative environment, world-class facilities, and genuine commitment to student success make every day rewarding.",
        },
        {
            name: "Dr. Vikram Singh",
            role: "MBBS 2010 | Rural Healthcare Champion",
            image: "https://randomuser.me/api/portraits/men/32.jpg",
            text: "ASRAM values work-life balance unlike anywhere I've worked before. The administration truly cares about faculty well-being. I'm able to mentor students while pursuing my PhD, and the support has been incredible.",
        },
        {
            name: "Neha Kapoor",
            role: "B.Sc. Nursing 2015 | Pandemic Hero",
            image: "https://randomuser.me/api/portraits/women/44.jpg",
            text: "The professional development opportunities are outstanding. ASRAM sponsored my certification courses and regularly sends me to industry conferences. The students are motivated, and teaching here is genuinely fulfilling",
        },
    ],
};

/** ~52 chars fits one row at max-w-[600px] with hero intro typography (md:text-[1.375rem]). */
const CAREERS_HERO_LINE_MAX = 58;

export const CAREERS_HERO_INTRO_TWO_LINES = [
    "Placement & Career Guidance for nursing graduates.",
    "Career counseling, training, and recruitment support in India and abroad.",
];

const isLongCareersHeroSecondLine = (line) =>
    /\b(seeking|professionals to shape|next generation)\b/i.test(String(line || ""));

/** Keep each logical line on one visual row inside max-w-[600px]. */
function condenseCareersHeroLines(lines) {
    const first = String(lines[0] || "").trim() || CAREERS_HERO_INTRO_TWO_LINES[0];
    const second = String(lines[1] || "").trim();
    if (!second || second.length <= CAREERS_HERO_LINE_MAX) {
        return [first, second].filter(Boolean);
    }
    if (isLongCareersHeroSecondLine(second)) {
        return [first, CAREERS_HERO_INTRO_TWO_LINES[1]];
    }
    return [first, second.slice(0, CAREERS_HERO_LINE_MAX).replace(/\s+\S*$/, "").trim() || second];
}

/** Hero banner intro: two meaningful lines (newline in CMS/default, or split on first sentence). */
export function getCareersHeroIntroLines(intro) {
    const text = String(intro ?? "").trim();
    if (!text) return [];
    let lines;
    if (text.includes("\n")) {
        lines = text
            .split(/\n+/)
            .map((line) => line.trim())
            .filter(Boolean)
            .slice(0, 2);
    } else {
        const sentences = text.match(/^(.+?[.!?])\s+(.+)$/s);
        lines = sentences ? [sentences[1].trim(), sentences[2].trim()] : [text];
    }
    return condenseCareersHeroLines(lines);
}
