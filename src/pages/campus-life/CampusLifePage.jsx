import React, { useLayoutEffect } from 'react';
import { useHero } from '@/context/HeroContext';
import TypedText from '@/components/common/TypedText';
import { useAccessibility } from '@/context/AccessibilityContext';


// Sections
import CampusOverview from './sections/CampusOverview';
import FeatureGridSection from './sections/FeatureGridSection';
import StudentLifeCommunity from './sections/StudentLifeCommunity';
import HostelAccommodation from './sections/HostelAccommodation';
import ClubsActivities from './sections/ClubsActivities';
import SportsWellbeing from './sections/SportsWellbeing';
import SafetyDiscipline from './sections/SafetyDiscipline';
import EventsWorkshops from './sections/EventsWorkshops';
import CampusGallery from './sections/CampusGallery';
import NursingDocSection from '@/components/nursing/NursingDocSection';
import { ACADEMICS } from '@/data/nursingWebsiteContent';

// Assets
const HeroBg = "/assets/campuslife/campuslifeherobg.png";
import StudentVoices from '../academics/StudentVoices';
import { useLocation } from 'react-router-dom';

const CampusLifePage = () => {
  const { setHero, hideHero } = useHero();
  const accessibility = useAccessibility();
  const location = useLocation();

  useLayoutEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const el = document.getElementById(id);

      if (el) {
        setTimeout(() => {
          el.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 100);
      }
    }
  }, [location]);


  useLayoutEffect(() => {
    setHero({
      title: (
        <TypedText
          text={"Campus Life"}
          className="font-montserrat font-bold text-[2rem] md:text-[3.75rem] leading-[3.375rem] text-white"
        />
      ),
      bgImage: HeroBg,
      isVisible: true,
      heightClass: "min-h-[300px] h-auto sm:h-[500px] md:h-[600px] lg:h-[620px]",
      children: (
        <>
          <p
            className="
              text-[1rem] sm:text-[1.125rem] leading-[1.5]
              md:text-[1.125rem] md:leading-[1.6]
              lg:text-[1.375rem]
              mb-6 opacity-90 font-medium
              max-w-[320px] sm:max-w-[500px]
            "
          >
            {"A modern, student-centered campus with clinical training, community engagement, and holistic development."}
          </p>
        </>
      ),
    });
    return () => hideHero();
  }, [setHero, hideHero]);

  return (
    <div className="w-full">
      <div
        className="asram-content-wrapper sectioned-page"
        data-scale={accessibility?.fontScale ?? 1}
        style={accessibility ? { "--cancercare-scale": accessibility.fontScale } : undefined}
      >
      <CampusOverview />

      <NursingDocSection
        id="community-health-activities"
        title="Community Health Activities"
        intro={ACADEMICS.communityActivities.intro}
        bullets={ACADEMICS.communityActivities.activities}
        footerNote={ACADEMICS.communityActivities.footer}
        bg="bg-[#EEF2F7]"
      />

      {/* <section id="academic-environment" className="scroll-mt-[60px]">
        <FeatureGridSection />
      </section> */}

      <section id="student-life-community" className="scroll-mt-[60px]">
        <StudentLifeCommunity />
      </section>

      <section id="student-resident-diner" className="scroll-mt-[60px]">
        <HostelAccommodation />
      </section>

      <section id="clubs-activities" className="scroll-mt-[60px]">
        <ClubsActivities />
      </section>

      <section id="sports-wellbeing" className="scroll-mt-[60px]">
        <SportsWellbeing />
      </section>

      <SafetyDiscipline />
      <EventsWorkshops />
      <CampusGallery />
      {/* <StudentVoices /> */}
      </div>
    </div>
  );
};

export default CampusLifePage;
