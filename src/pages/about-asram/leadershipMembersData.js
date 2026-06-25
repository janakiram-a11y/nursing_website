// Shared leadership member data for ASRAM Medical College
// Used by LeadershipGovernance section and LeadershipMemberPage detail view

/**
 * Same text shown in LeadershipMemberPage hero: non-empty `intro`, else first `bio` paragraph.
 * (`intro ?? bio[0]` is wrong when intro is "" — empty string is not nullish.)
 */
export function getLeadershipMemberHeroText(member) {
    if (!member) return "";
    const fromIntro = typeof member.intro === "string" ? member.intro.trim() : "";
    if (fromIntro) return fromIntro;
    const first = member.bio && member.bio[0];
    return typeof first === "string" ? first.trim() : "";
}

/** True when the leadership detail page has body copy under the title (not blank). */
export function hasLeadershipMemberProfileContent(member) {
    return getLeadershipMemberHeroText(member).length > 0;
}

export const coreLeaders = [
   
    {
        slug: "k-harannadha-rao",
        name: "Dr. K. Hanumantha Rao",
        role: "Chief Executive Officer (CEO)",
        img: "",
        subtitle: "Chief Executive Officer (CEO), ASRAM Medical College",
        intro: "",
        bio: [
            "",
            "He guides policy execution, financial planning, and interdepartmental coordination to maintain high standards in healthcare and education. His leadership supports innovation, accountability, and structured institutional growth.",
            "With a focus on ethical governance and performance excellence, he continues to strengthen ASRAM's position as a trusted center for medical education and healthcare services.",
        ],
        stats: [
            { value: "25+ Years", label: "Of Administrative Experience", desc: "Extensive leadership in healthcare and institutional management" },
            { value: "Institutional Role", label: "Chief Executive Officer (CEO)", desc: "Overseeing strategic direction and operational excellence" },
        ],
    },
    {
        slug: "rajarajan",
        name: "Rajarajan",
        role: "Chief Operating Officer (COO)",
        img: "",
        subtitle: "Principal & Head of Institution, ASRAM Medical College",
        intro: "",
        bio: [
            "",
            "He actively supports faculty development, student mentoring, and academic planning to maintain high educational standards. His leadership fosters a learning environment rooted in discipline, ethics, and professional responsibility.",
            "Through strategic direction and academic oversight, he continues to strengthen ASRAM's reputation in medical education and healthcare training.",
        ],
        stats: [
            { value: "25+ Years", label: "Of Academic Experience", desc: "Extensive leadership in medical education and institutional administration" },
            { value: "Institutional Role", label: "Chief Operating Officer (COO)", desc: "Overseeing operational efficiency and institutional development" },
        ],
    },
 
   
];

export const additionalLeaders = [
    {
        slug: "nirupama-t",
        name: "Dr. Nirupama T",
        role: "Dean",
        img: "",
        subtitle: "President, Executive Committee – ASRAM Medical College",
        bio: [
            "",
        ],
        stats: [{ value: "President", label: "Institutional Role", desc: "Executive committee leadership" }],
    },
    {
        slug: "tammiraju",
        name: "Dr. Tammiraju",
        role: "Dean",
        img: "",
        subtitle: "Vice President, Executive Committee – ASRAM Medical College",
        bio: [
            "",
        ],
        stats: [{ value: "Vice President", label: "Institutional Role", desc: "Institutional oversight and governance" }],
    },
    {
        slug: "raghavaram",
        name: "Dr. Raghavaram",
        role: "Dean",
        img: "",
        subtitle: "Secretary, Executive Committee – ASRAM Medical College",
        bio: [
            "",
        ],
        stats: [{ value: "Secretary", label: "Institutional Role", desc: "Administrative and committee management" }],
    },
    
];
