import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PROJECTS, PROFILE } from "@/data/portfolio";
import { CaseStudyView } from "@/components/case-study-view";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: PROFILE.name };

  return {
    title: `${project.title} — ${PROFILE.name}`,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return <CaseStudyView project={project} nextProject={nextProject} />;
}
