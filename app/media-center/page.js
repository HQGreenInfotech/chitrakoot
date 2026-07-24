import { MediaHero } from "@/components/sections/media/MediaHero";
import { MediaGallery } from "@/components/sections/media/MediaGallery";
import { CTA } from "@/components/sections/CTA";
import { Divider } from "@/components/ui/Divider";

export const metadata = {
  title: "Media Center - Chitrakoot Sewa Samiti",
  description: "Explore our photo gallery capturing the essence of our seva across communities.",
};

export default function MediaCenterPage() {
  return (
    <>
      <MediaHero />
      <MediaGallery />
      <Divider />
      <CTA />
    </>
  );
}
