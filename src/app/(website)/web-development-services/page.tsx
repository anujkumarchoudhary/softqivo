import React from "react";
import Banner from "@/src/components/common/Banner";
import AboutBanner from "@/src/components/AboutBanner";
import Feedback from "@/src/components/Feedback";
import Blog from "@/src/components/Blog";
import { staticData } from "@/src/utills/Data";
import Services from "@/src/components/Services";
import CaseStudies from "@/src/components/CaseStudies";
import FAQ from "@/src/components/FAQ";
import TeamSection from "@/src/components/TeamSection";
import FinalCTA from "@/src/components/FinalCTA";
import TechnologySection from "@/src/components/TechnologySection";
import { homePageSchema } from "@/@core/lib/schema/pages/homePageSchema";
import JsonLd from "@/@core/lib/schema/JsonLd";
import ProcessSection3 from "@/src/components/ProcessSection3";
import KeyStats from "@/src/components/KeyStats";
import ServiceBanner from "@/src/components/common/ServiceBanner";
const page = () => {
  const {banner, services, caseStudies, process, team, blogs, technologes, finalCta } =
    staticData?.service?.webDevelopment;

  return (
    <>
      <JsonLd data={homePageSchema} />
      <div>
        <ServiceBanner data={banner} />
        {/* <KeyStats/> */}
          <Services data={services} />
          <CaseStudies data={caseStudies} />
          <ProcessSection3 />
          <TeamSection data={team}/>
          <TechnologySection data={technologes} />
          <Feedback />
          <Blog data={blogs} />
          <FAQ />
          <FinalCTA />
      </div>
    </>
  );
};

export default page;
