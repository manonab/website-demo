// src/app/portfolio/[slug]/page.tsx
import { projectsData } from "@/lib/projectData";
import ProjectDetail from "@/components/ProjectDetail";
import type { Metadata } from "next";

export function generateStaticParams() {
  return Object.keys(projectsData).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const name = slug.replace(/-/g, " ");
  return { title: `Portfolio — ${name}`, description: name };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectsData[slug as keyof typeof projectsData] ?? null;

  return <ProjectDetail project={project} />;
}
