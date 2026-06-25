// Shared society member data — used by AsramSociety grid and SocietyMemberPage detail view

function societyIntroFieldPresent(v) {
    return typeof v === "string" && v.trim().length > 0;
}

/**
 * True when SocietyMemberPage hero shows at least one intro paragraph.
 * Use to disable "View Profile" when there is nothing to read on the detail page.
 */
export function hasSocietyMemberProfileContent(member) {
    if (!member) return false;
    return (
        societyIntroFieldPresent(member.introTop) ||
        societyIntroFieldPresent(member.introMiddle) ||
        societyIntroFieldPresent(member.intro) ||
        societyIntroFieldPresent(member.introBio) ||
        societyIntroFieldPresent(member.introTail)
    );
}

export const societyMembers = [
    {
        slug: "dr-gokaraju-ganga-raju",
        nameKey: "aboutAsramPage.society.names.gangaRaju",
        name: "Dr. Gokaraju Ganga Raju",
        roleKey: "aboutAsramPage.society.roles.chairman",
        role: "Chairman",
        img: "/assets/society/societlead1.png",
        subtitle: "Chairman",
        introTop:
            "Dr. Gokaraju Ganga Raju is a distinguished educationist, industrialist, and philanthropist whose vision and leadership have shaped ASRAM into a center of academic and clinical excellence in healthcare,  medical, nursing, and allied sciences",
            introBio:
            "",
            introMiddle: " Under his guidance, ASRAM has developed into a leading institution with advanced hospitals, including cancer care and super speciality services, producing skilled professionals committed to serving society with compassion and integrity. His commitment to holistic development has strengthened academic systems, clinical standards, and research initiatives across diverse healthcare and educational domains.", 
            introTail:
            "",
        bio: [
            "Dr. Gokaraju Ganga Raju is widely recognized for his contributions to industry, education, and public service, including his tenure as a Member of Parliament.",
            "As founder and chairman of the Laila Group of Industries, he has built a diversified business portfolio spanning pharmaceuticals, paper, agribusiness, textiles, and exports.",
            "His passion for education and for developing a qualified workforce supports his vision for building the next generation of India.",
        ],
        stats: [
            { value: "32+ Years", label: "Of Service", desc: "Dedicated experience across industry, education, and public life" },
            { value: "Institutional Role", label: "Chairman", desc: "Leadership across ASRAM and the Laila Group of Industries" },
        ],
    },
      {
        slug: "gvk-ranga-raju",
        nameKey: "aboutAsramPage.society.names.gvkRangaRaju",
        name: "Sri G.V.K.Ranga Raju",
        roleKey: "aboutAsramPage.society.roles.viceChairman",
        role: "Vice Chairman",
        img: "/assets/society/gvkranga.png",
        introBio: "",
        bio: [
            "Sri G.V.K.Ranga Raju serves as Vice Chairman of the ASRAM Society and plays a key role in shaping institutional policy. He is known for his strategic thinking and commitment to advancing medical education in Andhra Pradesh.",
            "His leadership supports the expansion of ASRAM's academic and healthcare services. He works closely with the Chairman and board members to ensure institutional growth and operational excellence.",
            "His vision for a stronger ASRAM continues to drive improvements in governance, academic quality, and community outreach across the institution.",
        ],
        stats: [
            { value: "Vice Chairman", label: "Institutional Role", desc: "Strategic leadership in institutional governance and growth" },
        ],
    },
    {
        slug: "rama-raju-secretary",
        nameKey: "aboutAsramPage.society.names.ramaRaju",
        name: "Sri G.Rama Raju",
        roleKey: "aboutAsramPage.society.roles.secretary",
        role: "Secretary",
        img: "/assets/society/ramaraju.png",
        introBio: "",
        bio: [
            "Sri G Ramaraju serves as the Director of ASRAM Medical College and plays a pivotal role in institutional planning and administration. He is known for his practical leadership approach and commitment to maintaining high academic and operational standards.",
            "He actively contributes to policy implementation, infrastructure development, and academic coordination. His strategic decisions support the continuous growth of medical education and healthcare services within the institution.",
        "With a focus on discipline, transparency, and efficiency, he ensures smooth institutional functioning. His leadership reinforces ASRAM’s dedication to quality education, ethical governance, and service to society.",
        ],
        stats: [
                        { value: "32+ Years", label: "Of Service", desc: "Extensive experience in institutional management and academic administration" },
            { value: "Institutional Role", label: "Director", desc: "Overseeing strategic operations and institutional development" },
        ],
    },
     {
        slug: "subba-raju",
        nameKey: "aboutAsramPage.society.names.subbaRaju",
        name: "Sri M.Subba Raju",
        roleKey: "aboutAsramPage.society.roles.treasurer",
        role: "Treasurer",
        img: "",
        introBio: "",
        bio: [
            "Sri M.Subba Raju serves as Treasurer of the ASRAM Society and is responsible for financial oversight and fiscal governance. His careful management of institutional resources has supported ASRAM's continued development.",
            "He ensures that financial systems are transparent, well-managed, and aligned with institutional goals. His work contributes to the long-term financial sustainability of ASRAM.",
            "His commitment to sound financial governance reflects the institution's dedication to accountability, efficiency, and responsible management of resources.",
        ],
        stats: [
            { value: "Treasurer", label: "Institutional Role", desc: "Financial leadership and fiscal management" },
        ],
    },
    //    {
    //     slug: "kanji-reddy",
    //     nameKey: "aboutAsramPage.society.names.anjiReddy",
    //     name: "Dr. K. Anjireddy",
    //     roleKey: "aboutAsramPage.society.roles.medicalDirector",
    //     role: "Medical Director",
    //     img: "/assets/society/anjireddy.png",
    //     introBio: "",
    //     bio: [
    //         "Dr. K. Anjireddy serves as the Medical Director of ASRAM Medical College and oversees clinical governance and hospital administration. He is recognized for his dedication to maintaining high standards in patient care and medical education.",
    //         "He actively guides departmental coordination, clinical protocols, and quality assurance practices. His leadership supports the seamless integration of academic training with real-world medical service.",
    //         "With a strong emphasis on ethics, compassion, and efficiency, he ensures that ASRAM continues to deliver reliable and advanced healthcare services to the community.",
    //     ],
    //     stats: [
    //         { value: "20+ Years", label: "Of Clinical Experience", desc: "Extensive experience in patient care and hospital administration" },
    //         { value: "Institutional Role", label: "Medical Director", desc: "Overseeing clinical excellence and healthcare operations" },
    //     ],
    // },
    {
        slug: "rathi-devi",
        nameKey: "aboutAsramPage.society.names.rathiDevi",
        name: "Sri G.Rathi Devi",
        roleKey: "aboutAsramPage.society.roles.director",
        role: "Director",
        img: "/assets/society/rathidevi.png",
        introBio: "",
        bio: [
            "Sri G.Rathi Devi serves as Director on the ASRAM Society Board, playing an active role in institutional policy and governance. Her leadership style is marked by dedication, integrity, and a deep commitment to the institution's mission.",
            "She actively supports educational initiatives and administrative reform within ASRAM. Her contributions span academic governance, healthcare policy, and institutional oversight.",
            "Her continued engagement with ASRAM's strategic direction reinforces the institution's commitment to quality medical education and service to society.",
        ],
        stats: [
            { value: "Director", label: "Institutional Role", desc: "Active board leadership driving institutional excellence" },
        ],
    },
  
 
    {
        slug: "vani-raju",
        nameKey: "aboutAsramPage.society.names.vaniRaju",
        name: "Sri G.Vani Raju",
        roleKey: "aboutAsramPage.society.roles.director",
        role: "Director",
        img: "",
        introBio: "",
        bio: [
            "Sri G.Vani Raju serves as Director on the ASRAM Society Board, contributing to institutional planning and governance. Her leadership is characterized by diligence and a commitment to academic and healthcare excellence.",
            "She participates actively in board discussions and strategic decision-making. Her contributions have helped shape ASRAM's approach to quality medical education and community health.",
            "Her ongoing involvement with ASRAM reflects a deep commitment to the institution's values of service, integrity, and educational excellence.",
        ],
        stats: [
            { value: "Director", label: "Institutional Role", desc: "Board leadership and strategic direction" },
        ],
    },
    {
        slug: "laila",
        nameKey: "aboutAsramPage.society.names.lalita",
        name: "Sri G.Lalita",
        roleKey: "aboutAsramPage.society.roles.director",
        role: "Director",
        img: "",
        introBio: "",
        bio: [
            "Sri G.Lalita serves as Director on the ASRAM Society Board, providing guidance and oversight to support the institution's academic and administrative functions.",
            "Her contributions to board governance reflect a commitment to ASRAM's mission and a dedication to advancing healthcare and educational standards.",
            "Her leadership within the ASRAM Society continues to support institutional growth and the delivery of quality medical education.",
        ],
        stats: [
            { value: "Director", label: "Institutional Role", desc: "Board leadership and institutional governance" },
        ],
    },
    {
        slug: "ma-rahim",
        nameKey: "aboutAsramPage.society.names.rahim",
        name: "Sri M.A.Rahim",
        roleKey: "aboutAsramPage.society.roles.director",
        role: "Director",
        img: "",
        introBio: "",
        bio: [
            "Sri M.A.Rahim serves as Director on the ASRAM Society Board, contributing his experience and expertise to institutional planning and governance.",
            "His involvement in board affairs supports ASRAM's ongoing commitment to educational quality and operational improvement.",
            "His leadership reflects a dedication to the values of service, integrity, and institutional excellence that define ASRAM's mission.",
        ],
        stats: [
            { value: "Director", label: "Institutional Role", desc: "Board leadership and institutional governance" },
        ],
    },
 
    
   
];
