import { CampaignsHero } from "@/components/sections/campaigns/CampaignsHero";
import { CampaignsList } from "@/components/sections/campaigns/CampaignsList";
import { CTA } from "@/components/sections/CTA";
import { Divider } from "@/components/ui/Divider";

export const metadata = {
  title: "Campaigns - Chitrakoot Sewa Samiti",
  description: "Join us in our ongoing efforts to make a meaningful difference across communities.",
};

export default function CampaignsPage() {
  return (
    <>
      <CampaignsHero />
      <CampaignsList />
      <Divider />
      <CTA />
    </>
  );
}
