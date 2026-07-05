import Hero from "@/components/sections/Hero";
import CosmicTimeline from "@/components/timeline/CosmicTimeline";
import SkillsConstellation from "@/components/sections/SkillsConstellation";
import ContactTransmission from "@/components/sections/ContactTransmission";

export default function Home() {
  return (
    <main>
      <Hero />
      <CosmicTimeline />
      <SkillsConstellation />
      <ContactTransmission />
    </main>
  );
}
