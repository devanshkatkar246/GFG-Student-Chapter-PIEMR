import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import StatsSection from "@/components/sections/StatsSection";
import FeaturedEvents from "@/components/sections/FeaturedEvents";
import TeamPreview from "@/components/sections/TeamPreview";
import CTASection from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <StatsSection />
      <FeaturedEvents />
      <TeamPreview />
      <CTASection />
    </>
  );
}
