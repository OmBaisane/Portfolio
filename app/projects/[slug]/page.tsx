import { notFound } from "next/navigation";
import CaseStudyLayout from "@/app/components/projects/CaseStudyLayout";
import { caseStudies } from "@/app/data/case-studies";
import type { ProjectSlug } from "@/app/data/case-studies";

export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }));
}

export default async function ProjectCaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!Object.hasOwn(caseStudies, slug)) {
    notFound();
  }

  const project = caseStudies[slug as ProjectSlug];

  return <CaseStudyLayout project={project} />;
}
