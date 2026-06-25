
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";
import InfoCardGrid from "@/components/common/InfoCardGrid";
import { ShieldIcon, CleanIcon, WifiIcon, MealIcon, LibraryIcon, RoutineIcon } from "../components/CampusIcons";




const HostelAccommodation = () => {
    const items = [
        {
            icon: <ShieldIcon />,
            title: "Separate Hostel Facilities",
            description: "Spacious hostel facilities for students with essential amenities, security, and recreation within the campus",
        },
        {
            icon: <CleanIcon />,
            title: "Clean Facilities",
            description: "Well-maintained rooms with regular housekeeping services",
        },
        {
            icon: <WifiIcon />,
            title: "Study Resources",
            description: "High-speed internet and dedicated study areas for academic work",
        },
        {
            icon: <MealIcon />,
            title: "Hygienic Food Courts",
            description: "Hygienic food courts and cafeteria facilities with balanced, health-focused meals for students",
        },
        {
            icon: <LibraryIcon />,
            title: "Library Access",
            description: "Extended library hours for hostel residents",
        },
        {
            icon: <RoutineIcon />,
            title: "Structured Routine",
            description: "Regulated timings promoting discipline and study habits",
        },
    ];

    return (
        <PageSection bg="bg-[#EEF2F7]" paddingClass="py-[60px] md:py-[80px]">
            <h1 className={`${T.font.family} font-bold text-[1.75rem] md:text-[2rem] lg:text-[2.625rem] text-[#223F7F] mb-10`}>
                {"Student Residences & Diners"}
            </h1>

            <InfoCardGrid
                items={items}
                gridClassName="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px] mb-[40px]"
                cardClassName="bg-white rounded-[12px] p-[30px] border border-[#d0d7e2] h-full flex flex-col items-start transition-all duration-300"
                iconContainerClassName="icon-wrap-light-in-dark w-[45.1px] h-[45.1px] bg-[rgba(34,63,127,0.1)] rounded-[7.5px] flex items-center justify-center text-[#223F7F] mb-[12px] flex-shrink-0"
                titleClassName="text-[#223F7F] font-medium text-[1.375rem] leading-[1.2] mb-[12px] font-montserrat"
                descriptionClassName="text-[rgba(25,25,25,0.75)] text-[1.125rem] leading-[1.44] font-montserrat flex-1"
            />

            {/* Info Box */}
            <div className="bg-white border-l-[5px] border-[#223F7F] p-[30px] rounded-[12px] flex flex-col items-start gap-[12px] shadow-sm">
                <h5 className={`${T.font.family} font-medium text-[1.375rem] text-[#223F7F]`}>
                    {"Parent-Focused Accommodation Standards"}
                </h5>
                <p className={T.typography.sectionBody}>
                    {"We maintain transparent communication with parents regarding hostel rules, student conduct, and safety protocols. Regular updates and an open-door policy ensure that parents remain informed about their child’s accommodation and well-being. Our commitment extends beyond academics, creating a safe, supportive, and home-away-from-home environment with zero tolerance for any form of misconduct."}
                </p>
            </div>
        </PageSection>
    );
};

export default HostelAccommodation;
