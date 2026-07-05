import type { Metadata } from "next";
import DesignGalaxy from "@/components/designs/DesignGalaxy";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `Design Galaxy — ${site.name}`,
  description: `Graphic design work by ${site.name}: posters, invitations, certificates, and card sets created for real school events.`,
};

export default function DesignsPage() {
  return (
    <main>
      <DesignGalaxy />
    </main>
  );
}
