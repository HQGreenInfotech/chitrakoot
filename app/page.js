import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Testimonial } from "@/components/sections/Testimonial";
import { CTA } from "@/components/sections/CTA";
import { Divider } from "@/components/ui/Divider";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      
      <Divider />
      
      <Services />
      <Testimonial />
      <CTA />
    </>
  );
}
