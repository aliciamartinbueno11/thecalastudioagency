import { About } from "@/components/sections/About";
import { Area } from "@/components/sections/Area";
import { ContactSection } from "@/components/sections/ContactSection";
import { Difference } from "@/components/sections/Difference";
import { Hero } from "@/components/sections/Hero";
import { LaunchOffer } from "@/components/sections/LaunchOffer";
import { Method } from "@/components/sections/Method";
import { Positioning } from "@/components/sections/Positioning";
import { ServicesIndex } from "@/components/sections/ServicesIndex";
import { WorkShowcase } from "@/components/sections/WorkShowcase";
import { WeddingsTeaser } from "@/components/weddings/WeddingsTeaser";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Positioning />
      <ServicesIndex />
      <LaunchOffer />
      <Method />
      <WorkShowcase />
      <Area />
      <Difference />
      <WeddingsTeaser />
      <About />
      <ContactSection />
    </>
  );
}
