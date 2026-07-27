import { AboutHero } from "@/components/sections/about/AboutHero";
import { OurStory } from "@/components/sections/about/OurStory";
import { MissionVision } from "@/components/sections/about/MissionVision";
import { Trustees } from "@/components/sections/about/Trustees";
import { Transparency } from "@/components/sections/about/Transparency";
import { WorkingSectors } from "@/components/sections/about/WorkingSectors";
import { CTA } from "@/components/sections/CTA";
import { Divider } from "@/components/ui/Divider";

export const metadata = {
  title: "About Us - Chitrakoot Sewa Samiti",
  description: "Learn about our story, mission, and the people behind Chitrakoot Sewa Samiti.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <OurStory />
      <Divider />
      <MissionVision />
      <WorkingSectors />
      <Trustees />
      <Transparency />
      <Divider />
      <CTA />
    </>
  );
}
