import React from "react";
import ContentImageSection from "@/components/common/ContentImageSection";
const WhoWeAreImg = "/assets/about/aboutsection.png";
const WhoWeAre = () => {
    return (
        <ContentImageSection
            title={"Who We Are"}
            description={"ASRAM College of Nursing, established in 2005 under the prestigious Alluri Sitarama Raju Educational Society, is a leading institution dedicated to excellence in nursing education, clinical practice, research, and community healthcare service. The institution was founded with the vision of preparing professionally competent, compassionate, and globally competitive nursing professionals capable of meeting the evolving healthcare needs of society."}
            description2={"Located within the serene and eco-friendly 100-acre ASRAM campus at Malkapuram, Eluru, and attached to ASRAM Medical College Hospital, a 1300-bedded multi and super speciality teaching hospital, the college is approved by the Indian Nursing Council, Andhra Pradesh Nurses and Midwives Council, Government of Andhra Pradesh, and affiliated to Dr. NTR University of Health Sciences. Through academic excellence, practical exposure, research, ethics, leadership, and community engagement, the institution shapes future nursing professionals for national and global healthcare systems."}
            image={WhoWeAreImg}
            showButton={false}
            reverse={false}
        />
    );
};

export default WhoWeAre;
