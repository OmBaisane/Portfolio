import { notFound } from "next/navigation";
import type { Metadata } from "next";
import CaseStudyLayout from "@/app/components/projects/CaseStudyLayout";
import { caseStudies } from "@/app/data/case-studies";
import type { ProjectSlug } from "@/app/data/case-studies";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;

  if (!Object.hasOwn(caseStudies, slug)) {
    notFound();
  }

  const project = caseStudies[slug as ProjectSlug];
  const pageUrl = `/projects/${slug}`;
  const socialTitle = `${project.title} | Om Baisane`;

  return {
    title: project.title,
    description: project.description,

    alternates: {
      canonical: pageUrl,
    },

    openGraph: {
      title: socialTitle,
      description: project.description,
      url: pageUrl,
      siteName: "Om Baisane Portfolio",
      type: "website",
      images: [
        {
          url: project.image,
          alt: `${project.title} project preview`,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: project.description,
      images: [
        {
          url: project.image,
          alt: `${project.title} project preview`,
        },
      ],
    },
  };
}

export default async function ProjectCaseStudy({ params }: ProjectPageProps) {
  const { slug } = await params;

  if (!Object.hasOwn(caseStudies, slug)) {
    notFound();
  }

  const project = caseStudies[slug as ProjectSlug];

  return <CaseStudyLayout project={project} />;
}
