import type { Metadata } from "next";
import AboutContent from "@/components/about/AboutContent";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `About — ${site.name}`,
  description: `Who ${site.name} is: ${site.role.toLowerCase()} at ${site.company}, student, and builder of things that see, compute, and glow.`,
};

export default function AboutPage() {
  return (
    <main>
      <AboutContent />
    </main>
  );
}
