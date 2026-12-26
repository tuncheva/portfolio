import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectGalaxy from "@/components/projects/ProjectGalaxy";
import { galaxies, getGalaxy } from "@/data/galaxies";
import { site } from "@/data/site";

interface Props {
  params: Promise<{ slug: string }>;
}

/** Only the projects in galaxies.ts have a page; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return galaxies.map((galaxy) => ({ slug: galaxy.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const galaxy = getGalaxy((await params).slug);
  if (!galaxy) return {};
  return {
    title: `${galaxy.name} — ${site.name}`,
    description: `${galaxy.headline} ${galaxy.description}`,
  };
}

export default async function ProjectPage({ params }: Props) {
  const galaxy = getGalaxy((await params).slug);
  if (!galaxy) notFound();

  return (
    <main>
      <ProjectGalaxy key={galaxy.id} galaxy={galaxy} />
    </main>
  );
}
