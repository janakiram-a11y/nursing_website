
import ContentImageSection from "@/components/common/ContentImageSection";
const PlaceholderImg = "/assets/campuslife/campuslifeatAsram.png";

const CampusOverview = () => {
    return (
        <ContentImageSection
            title={"Campus Life at ASRAM"}
            description={"ASRAM College of Nursing provides a modern, student-centered academic environment supported by excellent infrastructure facilities that promote effective learning, clinical competency, research, and holistic student development within the 100-acre ASRAM campus at Eluru."}
            description2={"The campus offers separate hostel facilities, recreation and sports facilities, Wi-Fi enabled connectivity, hygienic food courts, banking and ATM facilities, and a safe, secure, and eco-friendly environment — continuously upgraded to meet evolving educational and healthcare standards."}
            image={PlaceholderImg}
            showButton={false}
            reverse={false}
        />
    );
};

export default CampusOverview;
