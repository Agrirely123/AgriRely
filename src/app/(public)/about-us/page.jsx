import WhoWeAreSection from "@/components/about/WhoWeAreSection";
import WhatWeDoSection from "@/components/about/WhatWeDoSection";
import GlobalReachSection from "@/components/about/GlobalReachSection";
import PhilosophySection from "@/components/about/PhilosophySection";
import OurPromiseSection from "@/components/about/OurPromiseSection";
import { aboutContent } from "@/data/aboutContent";

export default function AboutUsPage() {
  return (
    <>
      <WhoWeAreSection data={aboutContent} />
      <WhatWeDoSection data={aboutContent.whatWeDo} />
      <GlobalReachSection data={aboutContent.globalReach} />
      <PhilosophySection data={aboutContent.philosophy} />
      <OurPromiseSection data={aboutContent.ourPromise} />
    </>
  );
}
