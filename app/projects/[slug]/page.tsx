import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PortfolioIcon from "@/app/components/PortfolioIcon";

const caseStudies = {
  "pokedev-ai": {
    title: "PokeDev AI",
    category: "AI-Powered Application",
    description:
      "An AI-powered developer companion combining coding assistance, interactive challenges and a gamified learning experience.",
    image: "/PokeDev-AI.png",
    technologies: ["Next.js", "TypeScript", "MongoDB", "Groq AI"],
    live: "https://poke-dev-ai.vercel.app",
    github: "https://github.com/OmBaisane/PokeDev-AI",
  },
  "codesage-ai": {
    title: "CodeSage AI",
    category: "AI-Powered Development Workspace",
    description:
      "An AI-powered coding workspace designed to support code reviews, project workflows and developer productivity.",
    image: "/CodeSage-AI.png",
    technologies: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "Groq AI"],
    live: "https://code-sage-ai-psi.vercel.app",
    github: "https://github.com/OmBaisane/CodeSage-AI",
  },
  "devpostify-nova": {
    title: "DevPostify Nova",
    category: "Full-Stack Web Application",
    description:
      "A developer-first publishing platform for sharing technical knowledge, articles and implementations, built with a decoupled Next.js and Express architecture.",
    image: "/DevPostify-Nova.png",
    technologies: [
      "Next.js",
      "TypeScript",
      "Express.js",
      "MongoDB",
      "JWT Auth",
    ],
    live: "https://dev-postify-nova.vercel.app",
    github: "https://github.com/OmBaisane/DevPostify-Nova",
  },
  "neocart-nova": {
    title: "NeoCart Nova",
    category: "Full-Stack E-Commerce",
    description:
      "A full-stack e-commerce platform featuring secure authentication, product management, stock-aware checkout, order processing and an admin portal.",
    image: "/NeoCart-Nova.png",
    technologies: [
      "Next.js 16",
      "TypeScript",
      "TanStack Query",
      "Express.js",
      "MongoDB",
    ],
    live: "https://neo-cart-nova.vercel.app",
    github: "https://github.com/OmBaisane/NeoCart-Nova",
  },
};

type ProjectSlug = keyof typeof caseStudies;

const focusStyles =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--accent)]";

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

  return (
    <main className="min-h-screen px-6 pb-20 pt-32">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/#projects"
          className={`inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-(--primary) ${focusStyles}`}
          style={{ color: "var(--muted)" }}
        >
          <PortfolioIcon name="arrow-left" size={17} />
          Back to Projects
        </Link>

        <header className="mt-10">
          <p
            className="text-xs font-semibold uppercase tracking-[0.25em]"
            style={{ color: "var(--accent)" }}
          >
            {project.category}
          </p>

          <h1
            className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl"
            style={{ color: "var(--foreground)" }}
          >
            {project.title}
          </h1>

          <p
            className="mt-6 max-w-3xl text-base leading-8 sm:text-lg"
            style={{ color: "var(--muted)" }}
          >
            {project.description}
          </p>
        </header>

        <div
          className="relative mt-12 overflow-hidden rounded-2xl border"
          style={{
            borderColor: "var(--border)",
            background: "var(--surface)",
          }}
        >
          <Image
            src={project.image}
            alt={`${project.title} application preview`}
            width={1440}
            height={900}
            priority
            sizes="(max-width: 768px) 100vw, 1024px"
            className="h-auto w-full object-cover object-top"
          />
        </div>

        <section className="mt-12">
          <h2
            className="text-2xl font-bold"
            style={{ color: "var(--foreground)" }}
          >
            Technologies Used
          </h2>

          <div className="mt-5 flex flex-wrap gap-3">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border px-4 py-2 text-sm"
                style={{
                  borderColor: "var(--border)",
                  background: "var(--surface)",
                  color: "var(--muted)",
                }}
              >
                {technology}
              </span>
            ))}
          </div>
        </section>

        <div className="mt-12 flex flex-wrap gap-4">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all hover:brightness-110 ${focusStyles}`}
            style={{ background: "var(--primary)" }}
          >
            View Live Project
            <PortfolioIcon name="arrow-up-right" size={18} />
          </a>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-xl border px-6 py-3 text-sm font-semibold transition-colors hover:border-(--primary) ${focusStyles}`}
            style={{
              borderColor: "var(--border)",
              color: "var(--foreground)",
              background: "var(--surface)",
            }}
          >
            <PortfolioIcon name="github-logo" size={18} weight="fill" />
            View Source Code
            <PortfolioIcon name="arrow-up-right" size={16} />
          </a>
        </div>
      </div>
    </main>
  );
}
