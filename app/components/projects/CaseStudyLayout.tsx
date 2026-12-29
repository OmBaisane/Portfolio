import Image from "next/image";
import Link from "next/link";
import PortfolioIcon from "@/app/components/PortfolioIcon";
import type { CaseStudyProject } from "@/app/types/case-study";

type CaseStudyLayoutProps = {
  project: CaseStudyProject;
};

const focusStyles =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--accent)]";

export default function CaseStudyLayout({ project }: CaseStudyLayoutProps) {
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

        {project.overview && (
          <section className="mt-14">
            <h2
              className="text-2xl font-bold"
              style={{ color: "var(--foreground)" }}
            >
              Project Overview
            </h2>
            <p
              className="mt-4 text-base leading-8"
              style={{ color: "var(--muted)" }}
            >
              {project.overview}
            </p>
          </section>
        )}

        {project.purpose && (
          <section className="mt-12">
            <h2
              className="text-2xl font-bold"
              style={{ color: "var(--foreground)" }}
            >
              Problem & Purpose
            </h2>
            <p
              className="mt-4 text-base leading-8"
              style={{ color: "var(--muted)" }}
            >
              {project.purpose}
            </p>
          </section>
        )}

        {project.features && (
          <section className="mt-12">
            <h2
              className="text-2xl font-bold"
              style={{ color: "var(--foreground)" }}
            >
              Key Features
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {project.features.map((feature) => (
                <article
                  key={feature.title}
                  className="rounded-xl border p-5"
                  style={{
                    borderColor: "var(--border)",
                    background: "var(--surface)",
                  }}
                >
                  <h3
                    className="text-base font-semibold"
                    style={{ color: "var(--foreground)" }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="mt-2 text-sm leading-7"
                    style={{ color: "var(--muted)" }}
                  >
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}

        {project.implementation && (
          <section className="mt-12">
            <h2
              className="text-2xl font-bold"
              style={{ color: "var(--foreground)" }}
            >
              Technical Implementation
            </h2>
            <div className="mt-6 space-y-4">
              {project.implementation.map((item) => (
                <article
                  key={item.title}
                  className="rounded-xl border p-5"
                  style={{
                    borderColor: "var(--border)",
                    background: "var(--surface)",
                  }}
                >
                  <h3
                    className="font-semibold"
                    style={{ color: "var(--foreground)" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="mt-2 text-sm leading-7"
                    style={{ color: "var(--muted)" }}
                  >
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}

        {project.engineeringHighlights && (
          <section className="mt-12">
            <h2
              className="text-2xl font-bold"
              style={{ color: "var(--foreground)" }}
            >
              Engineering Highlights
            </h2>
            <ul className="mt-5 space-y-3">
              {project.engineeringHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-7"
                  style={{ color: "var(--muted)" }}
                >
                  <PortfolioIcon
                    name="check-circle"
                    size={19}
                    className="mt-1 shrink-0"
                    style={{ color: "var(--accent)" }}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        )}

        {project.status && (
          <section
            className="mt-12 rounded-xl border p-5"
            style={{
              borderColor: "var(--border)",
              background: "var(--surface)",
            }}
          >
            <h2
              className="text-lg font-bold"
              style={{ color: "var(--foreground)" }}
            >
              Project Status
            </h2>
            <p
              className="mt-2 text-sm leading-7"
              style={{ color: "var(--muted)" }}
            >
              {project.status}
            </p>
          </section>
        )}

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
