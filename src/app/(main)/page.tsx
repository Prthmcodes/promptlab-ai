import { HeroSection } from "@/components/home/HeroSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { FeatureGrid } from "@/components/home/FeatureGrid";
import { TaskTypeBadges } from "@/components/home/TaskTypeBadges";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HowItWorksSection />
      <FeatureGrid />
      <TaskTypeBadges />
    </>
  );
}
