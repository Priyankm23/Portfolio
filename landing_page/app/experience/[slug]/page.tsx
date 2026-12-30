import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EXPERIENCE } from "@/data/portfolio";
import { ExperienceDetailView } from "@/components/experience-detail-view";

export function generateStaticParams() {
  return EXPERIENCE.map((exp) => ({ slug: exp.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const exp = EXPERIENCE.find((e) => e.id === slug);
  if (!exp) {
    return { title: "Experience — Priyank Moradiya" };
  }
  return {
    title: `${exp.role} at ${exp.company} — Priyank Moradiya`,
    description: exp.summary,
  };
}

export default async function ExperienceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = EXPERIENCE.findIndex((e) => e.id === slug);
  if (index === -1) notFound();

  const exp = EXPERIENCE[index];
  const nextExp = EXPERIENCE[(index + 1) % EXPERIENCE.length];

  return <ExperienceDetailView exp={exp} nextExp={nextExp} />;
}
