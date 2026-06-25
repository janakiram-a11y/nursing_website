/** First four Latest News cards — CMS / S3 imagery */
const imgApStateConference =
    "https://asram-s3.s3-ap-south-1.amazonaws.com/4/WhatsApp%20Image%202024-09-04%20at%204.55.35%20PM%20(1).jpeg";
const imgCmeGcpPharmacology =
    "https://asram-s3.s3-ap-south-1.amazonaws.com/24/pharmacology-123.jpg";
const imgReflectionWorkshop1 = "https://asram-s3.s3-ap-south-1.amazonaws.com/23/work-1.jpg";
const imgReflectionWorkshop2 = "https://asram-s3.s3-ap-south-1.amazonaws.com/23/work-2.jpg";
const imgReflectionWorkshop3 = "https://asram-s3.s3-ap-south-1.amazonaws.com/23/work-3.jpg";
/** Latest News card + related strip thumbnail for id 3 — same as work-1. */
const imgReflectionWorkshop = imgReflectionWorkshop1;
/** Inauguration of Stoma Care (id 4) — list card + Glimpses (official S3 photo). */
const imgStomaCare = "https://asram-s3.s3-ap-south-1.amazonaws.com/20/stomacare.jpeg";

/** Next four cards — local assets under `public/assets/news` */
const imgWomensDay = "/assets/news/womensdaycelebrations.jpeg";
/** Article detail Glimpses only — do not use for Latest News `image` (thumbnail stays `imgWomensDay`). */
const imgWomensDayGlimpse1 = "/assets/news/womensday1.jpeg";
const imgWomensDayGlimpse2 = "/assets/news/womensday2.jpeg";
/** Radiant Thinking & Mind Mapping (id 6) — `public/assets/news/radiantthinkingarticle*.jpeg`. */
const imgRadiantThinkingArticle1 = "/assets/news/radiantthinkingarticle1.jpeg";
const imgRadiantThinkingArticle2 = "/assets/news/radiantthinkingarticle2.jpeg";
/** Children's Day Celebrations (id 7) — `public/assets/news/childrensdayceleb*.JPG`. */
const imgChildrensDayCeleb1 = "/assets/news/childrensdayceleb1.JPG";
const imgChildrensDayCeleb2 = "/assets/news/childrensdayceleb2.JPG";
/** Lecture on Suturing Materials & Techniques (id 8) — `public/assets/news/lectureonsuturing*.jpeg`. */
const imgLectureSuturing = "/assets/news/lectureonsuturing.jpeg";
const imgLectureSuturing2 = "/assets/news/lectureonsuturing2.jpeg";
/** Latest News card + first Glimpse — `public/assets/news/Worldearthday.jpeg`. */
const imgWorldEarthDay = "/assets/news/Worldearthday.jpeg";
/** Second Glimpse (detail sidebar). */
const imgWorldEarthDayGlimpse2 = "/assets/news/world-earth-day-glimpse-2.png";
/** World Leprosy Day images from provided assets folder selection. */
const imgWorldLeprosyDay = "/assets/news/worldleprosyday.jpeg";
const imgWorldLeprosyDay2 = "/assets/news/worldleprosyday2.jpeg";

/** Lecture on Academic Research (id 9) — `public/assets/news/lectureonacademicresearch*.jpeg`. */
const imgLectureAcademicResearch = "/assets/news/lectureonacedemicresearch.jpg";
const imgLectureAcademicResearch2 = "/assets/news/lectureonacedemicresearch2.jpeg";

const imgBridgingMinds = "/assets/news/bridgingminds.jpg";
const imgBridgingMinds2 = "/assets/news/bridgingminds2.jpg";

/** Special Guest Lectures — card + Glimpses (`public/assets/news`). */
const imgSpecialGuestLectures = "/assets/news/specialgestures.jpeg";
const imgSpecialGuestLectures2 = "/assets/news/specialgestures2.jpeg";
/** World Health Day Celebration — card + Glimpses. */
const imgWorldHealthDay = "/assets/news/worldhealth.jpeg";
const imgWorldHealthDay2 = "/assets/news/worldhealth2.jpeg";
/**
 * Related strip at bottom of article pages (no self-link; excludes current id in UI).
 * Fourth “Stoma” teaser removed per request.
 */
export const relatedArticles = [
    {
        id: 1,
        image: imgApStateConference,
        tag: "Events",
        title: "29th AP State Joint Conference of IAPSM & IPHA,",
        date: "August 31, 2024",
        category: "Events",
    },
    {
        id: 3,
        image: imgReflectionWorkshop,
        tag: "Events",
        title: "State-Level Workshop on 'Reflection in Medical Education'",
        date: "June 8, 2024",
        category: "Events",
    },
    {
        id: 5,
        image: imgWomensDay,
        tag: "Events",
        title: "Women's Day Celebrations",
        date: "March 8, 2024",
        category: "Events",
    },
];

/**
 * Each item’s `image` is the Latest News / card thumbnail. Do not change these URLs for
 * existing stories when editing titles, body copy, or `glimpseImages` — add or adjust
 * gallery photos only in `glimpseImages` (article detail sidebar).
 */
export const mockNews = [
    {
        id: 1,
        image: imgApStateConference,
        tags: ["Medical Sciences", "Events"],
        title: "29th AP State Joint Conference of IAPSM & IPHA,",
        desc: "Acted as a Chair Person for a Scientific session in the 29th AP State Joint Conference of IAPSM & IPHA, conducted at Tirupati on 30th and 31st of August, 2024.",
        date: "August 31, 2024",
        detailDateIso: "2024-08-31",
        glimpseImages: [imgApStateConference],
        category: "Events",
    },
    {
        id: 2,
        image: imgCmeGcpPharmacology,
        tags: ["Medical Sciences", "Events"],
        title: "CME on Good Clinical Practices (GCP) & Medical Ethics",
        desc: "Good Clinical Practices (GCP) training empowers researchers to follow ethical and scientific regulatory standards. Held at the Mini Auditorium on 28 July 2024.",
        date: "July 28, 2024",
        category: "Events",
        detailTitle:
            "CME ON GOOD CLINICAL PRACTICES (GCP) & MEDICAL ETHICS at Mini Auditorium on 28 July 2024.",
        detailDateIso: "2024-07-28",
        detailTimeRange: "8:30 am to 4:30 pm",
        detailIntro:
            "Good Clinical Practices (GCP) training will empower the researchers to follow the ethical and scientific regulatory standards. Following Good Clinical Practices make your work globally acceptable and ensure safety of study participants. In the current situation, it is important for all the researchers to learn about GCP, NDCT 2019 rules and Medical Ethics.",
        detailBlocks: [
            { type: "spacer" },
            {
                type: "subheading",
                text: "CME ON GOOD CLINICAL PRACTICES (GCP) & MEDICAL ETHICS",
            },
            { type: "subtext", text: "Date: 28 July 2024" },
            { type: "subtext", text: "Venue: Mini-Auditorium, B Module, ASRAMS." },
            {
                type: "link",
                href: "https://docs.google.com/forms/d/1juhcuMbkMn1vW9PKS6OSahv7F-qAaS41v0ql8JVJqSg/closedform",
                text: "https://docs.google.com/forms/d/1juhcuMbkMn1vW9PKS6OSahv7F-qAaS41v0ql8JVJqSg/closedform",
            },
        ],
        glimpseImages: [imgCmeGcpPharmacology],
    },
    {
        id: 3,
        image: imgReflectionWorkshop,
        tags: ["Medical Sciences", "Events"],
        title: "State-Level Workshop on 'Reflection in Medical Education'",
        desc: "Organized by the Department of Physiology in collaboration with the Medical Education Unit (MEU) and IQAC. Two credit hours by Andhra Pradesh Medical Council (applied). Scheduled for June 8th, 2024, from 8:30 AM to 4:00 PM at MEU Hall, Ground Floor, B-Module.",
        date: "June 8, 2024",
        category: "Events",
        detailTitle:
            "STATE-LEVEL WORKSHOP ON “REFLECTION IN MEDICAL EDUCATION” Organized by Department of Physiology in collaboration with Medical Education Unit and IQAC",
        detailDateIso: "2024-06-08",
        detailTimeRange: "08:30 am to 05:00 pm",
        detailIntro: "",
        detailBlocks: [
            {
                type: "subheading",
                text: "“STATE-LEVEL WORKSHOP ON “REFLECTION IN MEDICAL EDUCATION”",
            },
            {
                type: "paragraph",
                text: "Organized by Department of Physiology in collaboration with Medical Education Unit and IQAC.",
            },
            {
                type: "paragraph",
                text: "8th June 2024, 8:30 AM to 5 PM MEU Hall, Ground floor, B-Module",
            },
            {
                type: "register",
                label: "CLICK BELOW LINK TO REGISTER",
                url: "https://forms.gle/KBd4WkjdampDjtvk7",
            },
            {
                type: "paragraph",
                text: "+91-8812288288 www.asram.edu.in Eluru, West Godavari District, AP – 534 005",
            },
            {
                type: "emphasis",
                text: "ALLURI SITARAMA RAJU ACADEMY OF MEDICAL SCIENCES TWO (2) CREDIT HOURS BY ANDHRA PRADESH MEDICAL COUNCIL (APPLIED)*",
            },
            {
                type: "small",
                text: "*Department of Physiology in collaboration with Medical Education Unit and IQAC of ASRAMS is organizing a state level workshop on \"Reflection in Medical Education\" - 8th June 2024 (Saturday), with Two Credit-hours by AP Medical Council.",
            },
        ],
        glimpseImages: [imgReflectionWorkshop1, imgReflectionWorkshop2, imgReflectionWorkshop3],
    },
    {
        id: 4,
        image: imgStomaCare,
        tags: ["Medical Sciences", "Announcements"],
        title: "Inauguration of Stoma Care",
        desc: "On March 23rd, ASRAM Medical College inaugurated the Stoma Care Clinic, a significant addition to its comprehensive care facilities. The ceremony was graced by the Director of ASRE Society, G. Rathi Devi, with guests of honour including Dr. K. Anji Reddy, Academic Director, Dr. Chebroly Srinivas, Principal, Dr. K. Hanumantharao, CEO, Dr. K. Santhaiah, Medical Superintendent, and Dr. S. Venugopala Raju, Vice Principal.",
        date: "March 23, 2024",
        category: "Announcements",
        detailTitle: "Inauguration of Stoma Care",
        detailDateIso: "2024-03-23",
        detailIntro:
            "On March 23, ASRAM Medical College inaugurated the Stoma Care Clinic—a significant addition to its comprehensive care facilities. The ceremony was graced by the Director of ASRE Society, G. Rathi Devi, with guests of honour including Dr. K. Anji Reddy, Academic Director; Dr. Chebroly Srinivas, Principal; Dr. K. Hanumantharao, CEO; Dr. K. Santhaiah, Medical Superintendent; and Dr. S. Venugopala Raju, Vice Principal.",
        detailBlocks: [
            {
                type: "paragraph",
                text: "The new clinic strengthens support for patients living with ostomies through dedicated counselling, skilled nursing care, and follow-up, aligned with the institution’s mission to deliver compassionate, multidisciplinary care.",
            },
            {
                type: "paragraph",
                text: "ASRAM thanks the leadership, faculty, staff, and everyone who contributed to launching this service and reaffirms its commitment to patient-centred innovation in surgical and supportive care.",
            },
        ],
        glimpseImages: [imgStomaCare, imgStomaCare],
    },
    {
        id: 5,
        image: imgWomensDay,
        tags: ["Medical Sciences", "Events"],
        title: "Women's Day Celebrations",
        desc: "The Department of Gynaecology at ASRAM Medical College celebrated International Women's Day on March 8, 2024, with great enthusiasm. Faculty, students, and staff participated in workshops, talks, and sessions highlighting women's health and advances in gynecological care.",
        date: "March 8, 2024",
        category: "Events",
        detailTitle: "Women's Day Celebrations",
        detailDateIso: "2024-03-08",
        detailIntro:
            "On March 8, 2024, the Department of Gynaecology at ASRAM Medical College celebrated International Women's Day with workshops, informative talks, and interactive sessions focused on women's achievements and strengths, women's health, and related themes. Faculty, students, and staff joined in with enthusiasm, making the day a meaningful tribute to the role of women in healthcare and the community.",
        glimpseImages: [imgWomensDayGlimpse1, imgWomensDayGlimpse2],
    },
    {
        id: 6,
        image: imgRadiantThinkingArticle1,
        tags: ["Medical Sciences", "Events"],
        title: "Radiant Thinking & Mind Mapping",
        desc: "The Department of Physiology arranged a guest lecture for first MBBS students on January 12, 2024, at 8:15 AM in the Yellapragada Lecture Hall, B Module, 2nd floor. Dr. M. Anthony David, Professor of Physiology from Prathima Institute of Medical Sciences, Karimnagar, delivered the session; faculty members were welcome to attend.",
        date: "January 12, 2024",
        category: "Events",
        detailTitle: "Radiant Thinking & Mind Mapping",
        detailDateIso: "2024-01-12",
        detailTimeRange: "8:15 AM",
        detailIntro:
            "The Department of Physiology at ASRAM Medical College organized a guest lecture for first-year MBBS students on January 12, 2024, at 8:15 AM in the Yellapragada Lecture Hall (B Module, 2nd floor). Dr. M. Anthony David, Professor of Physiology from Prathima Institute of Medical Sciences, Karimnagar, was the resource person. Faculty members were welcome to attend.",
        detailBlocks: [
            {
                type: "paragraph",
                text: "Radiant thinking reflects the natural, non-linear, multidimensional way the human mind works. Mind mapping is a graphic technique that helps medical students organize their thoughts, improve memory retention, and map out complex information with clarity.",
            },
            {
                type: "paragraph",
                text: "The institution thanks Dr. David for sharing his expertise and enriching the academic experience of students and colleagues at ASRAM.",
            },
        ],
        glimpseImages: [imgRadiantThinkingArticle1, imgRadiantThinkingArticle2],
    },
    {
        id: 7,
        image: imgChildrensDayCeleb1,
        tags: ["Medical Sciences", "Events"],
        title: "Children's Day Celebrations",
        desc: "On November 14, 2023, the Pediatrics Department celebrated Children's Day with activities honouring children—decorations, performances, and games—with faculty, staff, and students contributing to a day focused on children's health and happiness.",
        date: "November 14, 2023",
        category: "Events",
        detailTitle: "Children's day celebrations",
        detailDateIso: "2023-11-14",
        detailIntro:
            "On November 14, 2023, the Pediatrics Department at ASRAM Medical College celebrated Children's Day with a vibrant mix of activities honouring children—decorations, performances, and games—with faculty, staff, and students coming together for a day centred on children's health and happiness.",
        detailBlocks: [
            {
                type: "paragraph",
                text: "The programme also included health education sessions for parents on pediatric health awareness and preventive care, reinforcing the department's commitment to families and community well-being.",
            },
        ],
        glimpseImages: [imgChildrensDayCeleb1, imgChildrensDayCeleb2],
    },
    {
        id: 8,
        image: imgLectureSuturing,
        tags: ["Medical Sciences", "Events"],
        title: "Lecture on Suturing Materials & Techniques",
        desc: "The workshop began with a welcome note and official inauguration at 9:00 AM, introducing facilitators and the agenda for intensive hands-on sessions on suturing materials and techniques for participants.",
        date: "November 20, 2023",
        category: "Events",
        detailTitle: "Lecture on Suturing Materials & Techniques",
        detailDateIso: "2023-11-20",
        detailTimeRange: "9:00 AM – 4:00 PM",
        detailIntro:
            "The workshop began with an inviting welcome note and the official inauguration at 9:00 AM, setting the stage for a day dedicated to skill enhancement and knowledge sharing. This introductory portion was essential in acquainting participants with the facilitators and outlining the workshop's comprehensive agenda, ensuring everyone was primed for the intensive sessions ahead.",
        detailBlocks: [
            {
                type: "paragraph",
                text: "From 9:30 AM to 10:30 AM, a detailed lecture on suturing materials and techniques was delivered, providing the attendees with a robust understanding of the different suturing options and the contexts in which they are most effectively utilized. The expertise shared during this lecture laid the groundwork for the practical application that followed. A well-deserved tea break at 10:30 AM gave participants the opportunity to digest the information and engage in thoughtful discussion before moving on to the hands-on portion of the workshop.",
            },
            {
                type: "paragraph",
                text: "The post-break session, running from 10:45 AM until 1:00 PM, allowed participants to engage in hands-on practice on suture pads, applying their theoretical learning to realistic scenarios. After a lunch interlude, the afternoon was devoted to an intensive workshop on wet models from 2:00 PM to 3:45 PM. This session focused on the intricate procedures of intestinal anastomosis and tendon repair, providing invaluable practical experience. The workshop concluded with a session for feedback and a vote of thanks from 3:45 PM to 4:00 PM, acknowledging the hard work and participation of all involved.",
            },
        ],
        glimpseImages: [imgLectureSuturing, imgLectureSuturing2],
    },
    {
        id: 9,
        image: imgWorldEarthDay,
        tags: ["Medical Sciences", "Events"],
        title: "World Earth Day Celebration",
        desc: "ASRAM Medical College marked World Earth Day on April 20, 2024, with tree plantation, seminars on eco-friendly medical practice, and workshops on reducing the carbon footprint of healthcare facilities.",
        date: "April 20, 2024",
        category: "Events",
        detailTitle: "World Earth Day Celebration",
        detailDateIso: "2024-04-20",
        detailIntro:
            "ASRAM Medical College celebrated World Earth Day on April 20, 2024, with a series of events that underscored its commitment to environmental consciousness and sustainability in healthcare. The college organized activities that included tree plantation drives, seminars on eco-friendly medical practices, and workshops on reducing the carbon footprint within medical facilities. Students and faculty came together to pledge for a greener future, highlighting the critical role the medical community plays in leading environmental stewardship. This celebration not only reflected ASRAM's dedication to ecological preservation but also reinforced the importance of integrating sustainability into the ethos of medical education and practice.",
        glimpseImages: [imgWorldEarthDay, imgWorldEarthDayGlimpse2],
    },
    {
        id: 10,
        image: imgWorldLeprosyDay,
        tags: ["Medical Sciences", "Events"],
        title: "World Leprosy Day",
        desc: "ASRAM Medical College's Department of Dermatology, Venereology, and Leprosy commemorates World Leprosy Day with a dedicated Continuing Medical Education (CME) session on January 30, 2024. From 2 PM to 4 PM, the Old Susrutha Lecture Hall. This served as a gathering place for a thoughtful exploration of leprosy-related issues, inviting all faculty members, postgraduate students, and interns to enrich their knowledge and join in solidarity against this disease.",
        date: "January 30, 2024",
        category: "Events",
        detailTitle: "World Leprosy Day",
        detailDateIso: "2024-01-30",
        detailTimeRange: "2:00 PM - 4:00 PM",
        detailIntro:
            "ASRAM Medical College's Department of Dermatology, Venereology, and Leprosy commemorates World Leprosy Day with a dedicated Continuing Medical Education (CME) session on January 30, 2024. From 2 PM to 4 PM, the Old Susrutha Lecture Hall. This served as a gathering place for a thoughtful exploration of leprosy-related issues, inviting all faculty members, postgraduate students, and interns to enrich their knowledge and join in solidarity against this disease.",
        detailBlocks: [
            {
                type: "paragraph",
                text: "In conjunction with the CME, the department is also spearheaded a poster competition for all undergraduate and postgraduate students, held the previous day, January 29 2024, between 2 PM and 4 PM. The competion, themed \"Ending Stigma, Embracing Dignity,\" aims to foster a creative and educational response to the social challenges faced by individuals affected by leprosy. It will take place in the D.V.L Department Seminar Hall, offering students a platform to express their support and advocacy through art.",
            },
        ],
        glimpseImages: [imgWorldLeprosyDay, imgWorldLeprosyDay2],
    },
    {
        id: 11,
        image: imgLectureAcademicResearch,
        tags: ["Medical Sciences", "Events"],
        title: "Lecture on Academic Research in Medical Education",
        desc: "On February 21, 2024, ASRAM Medical College had the privilege of hosting a lecture titled \"Academic Research in Medical Education,\" led by Dr. Nagesh Vadparthi, a distinguished Professor from the Department of Information Technology at MVGR College of Engineering, Vizianagaram. This event was held in the venerable Old Susrutha Lecture Hall, B Module, with the full participation of the college's teaching faculty.",
        date: "February 21, 2024",
        category: "Events",
        detailTitle: "Lecture on Academic Research in Medical Education",
        detailDateIso: "2024-02-21",
        detailIntro:
            "On February 21, 2024, ASRAM Medical College had the privilege of hosting a lecture titled \"Academic Research in Medical Education,\" led by Dr. Nagesh Vadparthi, a distinguished Professor from the Department of Information Technology at MVGR College of Engineering, Vizianagaram. This event was held in the venerable Old Susrutha Lecture Hall, B Module, with the full participation of the college's teaching faculty.",
        detailBlocks: [
            {
                type: "paragraph",
                text: "Dr. Vadparthi's lecture delved into the critical role that cutting-edge research methodologies and data analytics play in enhancing medical education. He emphasized the importance of adopting interdisciplinary approaches, particularly the integration of IT solutions into medical research, to improve the accuracy and efficiency of clinical trials and patient data management. His discussion included practical examples of how machine learning and artificial intelligence can predict patient outcomes, personalize treatment plans, and streamline hospital operations.",
            },
            {
                type: "paragraph",
                text: "Moreover, Dr. Vadparthi explored the potential of big data in identifying patterns in disease prevalence and treatment efficacy, highlighting its implications for public health policies. His engaging presentation not only illuminated the current trends in academic research but also sparked a lively debate among faculty members about the opportunities and challenges of incorporating technology into their curricula and research activities.",
            },
            {
                type: "paragraph",
                text: "The session concluded with a collaborative discussion on potential projects and research grants, aimed at fostering a more technologically advanced research environment within ASRAM Medical College. Dr. Vadparthi's insights left a lasting impression, inspiring the faculty to explore innovative research avenues that bridge technology and medicine.",
            },
        ],
        glimpseImages: [imgLectureAcademicResearch, imgLectureAcademicResearch2],
    },
    {
        id: 12,
        image: imgBridgingMinds,
        tags: ["Medical Sciences", "Events"],
        title: "BRIDGING MINDS",
        desc: "FOSTERING UNDERSTANDING BETWEEN TEACHERS AND STUDENTS ON MENTAL WELLNESS' - A program conducted by the Department of Psychiatry, On Thursday, 29TH FEBRUARY our Department of Psychiatry, ASRAM, conducted an awareness program on Mental Wellness for all the members of the teaching faculty concerned with Undergraduate and Postgraduate students.",
        date: "February 29, 2024",
        category: "Events",
        detailTitle: "BRIDGING MINDS",
        detailDateIso: "2024-02-29",
        detailIntro: "",
        detailBlocks: [
            {
                type: "subheading",
                text: "FOSTERING UNDERSTANDING BETWEEN TEACHERS AND STUDENTS ON MENTAL WELLNESS' - A program conducted by the Department of Psychiatry.",
            },
            {
                type: "paragraph",
                text: "On Thursday, 29TH FEBRUARY our Department of Psychiatry, ASRAM, conducted an awareness program on Mental Wellness for all the members of the teaching faculty concerned with Undergraduate and Postgraduate students.",
            },
            {
                type: "paragraph",
                text: "The main agenda for this initiative was to sensitize the faculty regarding various mental health concerns faced by the student community as well as how they could promote Mental Wellness among students. Flyers were circulated before hand announcing the program which was called 'Bridging Minds: fostering understanding between teachers and student son Mental Wellness'. All the members of the faculty, both clinical and para-clinical were invited to participate in this event. Held at Old Susrutha Hall, the event began with an introductory speech given by Dr. Rupa Lakshmi H, Senior Resident who highlighted the many issues faced by students.",
            },
            {
                type: "paragraph",
                text: "Dr. Srinivas Chebrolu, our respected Principal presided over the event as a Special Guest and has given a very relevant talk about the challenges faced by medical students in the current scenario. Dr. Chandrahaas K, Assistant Professor conducted an Interactive session in which there was active participation from all the faculty members leading to an engaging discussion. After this, Dr. Pavan Kumar K Professor of Psychiatry gave a presentation on 'What is Stress?' where he spoke about the various aspects of Stress i.e. types of stress and its impact on Mental Health and Illness. Dr. Rupa Lakshmi H, Senior Resident presented some relevant statistical data particularly related to student Suicides and Depression in the past five years as well as how to identify signs and symptoms of Mental Illnesses in students – especially Depression, Anxiety, and Substance Abuse.",
            },
            {
                type: "paragraph",
                text: "The Department of Psychiatry conducted an anonymous survey to assess the mental health needs of our students as a part of the awareness program. The survey assessed perceived stress and relational empathy among UG, Interns, and PG students. Dr. Manasa M Assistant Professor, made a lucid presentation of the survey results, leading to a productive and healthy debate. The final talk, given by Professor of Psychiatry, Dr. P. Ranjith, put forth the honest comments given by students in the Survey and more importantly, suggested remedies to address the gap between the needs of students. Some evidence-based recommendations for improving the student-teacher interface put forth by Dr. P. Ranjith included setting up of Student Support Unit (SSU) and 'CREATE Circle': Culture of openness Report Awareness Training Education which if implemented could lead to a better mental health, coping skills and overall academic performance.",
            },
            {
                type: "paragraph",
                text: "The event concluded with a Vote of Thanks given by Dr. Karthik, Post-graduate in Psychiatry.",
            },
        ],
        glimpseImages: [imgBridgingMinds, imgBridgingMinds2],
    },
    {
        id: 13,
        image: imgSpecialGuestLectures,
        tags: ["Medical Sciences", "Events"],
        title: "Special Guest Lectures",
        desc: "ASRAM Medical College has hosted an enriching series of guest lectures, featuring distinguished experts from various medical fields. Dr. M Madhavi, a renowned Pediatrician, delivered an insightful lecture on neonatal resuscitation, sharing vital techniques and advancements. Dr. AV Dakshina Murty, an esteemed specialist in Orthopedics, discussed the \"Approach to Bone Tumors,\" providing a deeper understanding of diagnostic and treatment strategies. Dr. Sailaja, a respected Oncologist, focused on \"Colon Cancer,\" highlighting prevention, early detection, and management options.",
        date: "April 3, 2023",
        category: "Events",
        detailTitle: "Special Guest Lectures",
        detailDateIso: "2023-04-03",
        detailIntro:
            "ASRAM Medical College has hosted an enriching series of guest lectures, featuring distinguished experts from various medical fields. Dr. M Madhavi, a renowned Pediatrician, delivered an insightful lecture on neonatal resuscitation, sharing vital techniques and advancements. Dr. AV Dakshina Murty, an esteemed specialist in Orthopedics, discussed the \"Approach to Bone Tumors,\" providing a deeper understanding of diagnostic and treatment strategies. Dr. Sailaja, a respected Oncologist, focused on \"Colon Cancer,\" highlighting prevention, early detection, and management options.",
        detailBlocks: [
            {
                type: "paragraph",
                text: "Further enhancing the series, Dr. Akash Teja, a noted Cardiologist, presented on recent breakthroughs in cardiac care. Additionally, Dr. Indla Rama Subba Reddy, a prominent Psychiatrist, captivated the audience with his lecture on the \"Mysteries of Mind,\" exploring complex neurological and psychological interactions. These sessions not only broadened the knowledge of attendees but also sparked lively discussions and learning among students and faculty alike.",
            },
        ],
        glimpseImages: [imgSpecialGuestLectures, imgSpecialGuestLectures2],
    },
    {
        id: 14,
        image: imgWorldHealthDay,
        tags: ["Medical Sciences", "Events"],
        title: "World Health Day Celebration",
        desc: "The Department of Community Medicine at ASRAM Medical College marked World Health Day by organizing a spirited elocution competition, focusing on pressing global health challenges and the role of community initiatives in enhancing public health. This event saw enthusiastic participation from a diverse group of students, each bringing unique perspectives and solutions to the forefront. The competition not only showcased their oratory skills but also their deep understanding of health issues. The winners were celebrated for their exceptional presentations, which were both informative and inspiring, reflecting the high standard of discourse and engagement among the participants.",
        date: "April 7, 2023",
        category: "Events",
        detailTitle: "World Health Day Celebration",
        detailDateIso: "2023-04-07",
        detailIntro:
            "The Department of Community Medicine at ASRAM Medical College marked World Health Day by organizing a spirited elocution competition, focusing on pressing global health challenges and the role of community initiatives in enhancing public health. This event saw enthusiastic participation from a diverse group of students, each bringing unique perspectives and solutions to the forefront. The competition not only showcased their oratory skills but also their deep understanding of health issues. The winners were celebrated for their exceptional presentations, which were both informative and inspiring, reflecting the high standard of discourse and engagement among the participants.",
        glimpseImages: [imgWorldHealthDay, imgWorldHealthDay2],
    },
];

export const colleges = [
    { label: "All Colleges", value: "All" },
    { label: "School of Medicine", value: "Medical" },
    { label: "School of Nursing", value: "Nursing" },
    { label: "College of Paramedical Sciences", value: "Paramedical" },
];

export const categories = [
    { label: "All Categories", value: "All" },
    { label: "Achievements", value: "Achievements" },
    { label: "Events", value: "Events" },
    { label: "Admissions", value: "Admissions" },
    { label: "Research", value: "Research" },
    { label: "Placements", value: "Placements" },
    { label: "Announcements", value: "Announcements" },
];
