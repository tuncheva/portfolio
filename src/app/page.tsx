import BentoHero from "@/components/bento/BentoHero";
import CosmicTimeline from "@/components/timeline/CosmicTimeline";
import SkillsConstellation from "@/components/sections/SkillsConstellation";
import ContactTransmission from "@/components/sections/ContactTransmission";

export default function Home() {
  return (
    <main>
      <BentoHero />
      <CosmicTimeline />
      <SkillsConstellation />
      <ContactTransmission />
    </main>
  );
}
