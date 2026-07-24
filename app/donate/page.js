import { DonateHero } from "@/components/sections/donate/DonateHero";
import { DonationOptions } from "@/components/sections/donate/DonationOptions";
import { FAQ } from "@/components/sections/donate/FAQ";
import { Divider } from "@/components/ui/Divider";

export const metadata = {
  title: "Donate - Chitrakoot Sewa Samiti",
  description: "Every contribution, big or small, helps us continue our seva.",
};

export default function DonatePage() {
  return (
    <>
      <DonateHero />
      <DonationOptions />
      <Divider />
      <FAQ />
    </>
  );
}
