import { WorkHero } from "@/components/sections/work/WorkHero";
import { Initiatives } from "@/components/sections/work/Initiatives";
import { Gallery } from "@/components/sections/work/Gallery";
import { ImpactStats } from "@/components/sections/work/ImpactStats";
import { CTA } from "@/components/sections/CTA";
import { Divider } from "@/components/ui/Divider";

export const metadata = {
  title: "Our Work - Chitrakoot Sewa Samiti",
  description: "From relief drives to education — see how we serve the community across Bengal.",
};

export default function WorkPage() {
  return (
    <>
      <WorkHero />
      <Initiatives />
      <Gallery />
      <ImpactStats />
      <Divider />
      <CTA />
    </>
  );
}
