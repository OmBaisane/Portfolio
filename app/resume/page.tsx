import Link from "next/link";
import type { Metadata } from "next";
import ResumeActions from "../components/ResumeActions";

export const metadata: Metadata = {
  title: "Resume | Om Baisane",
  description:
    "Explore Om Baisane's professional profile, technical skills, projects and education.",
};

const skills = [
  {
    category: "Frontend",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    category: "Database",
    items: ["MongoDB", "Mongoose", "MySQL"],
  },
  {
    category: "Tools & AI",
    items: ["Git", "GitHub", "Vercel", "AI Integration"],
  },
];

const projects = [
  {
    name: "DevPostify Nova",
    description:
      "A developer-focused platform for building and managing an online developer identity.",
    href: "https://dev-postify-nova.vercel.app",
  },
  {
    name: "NeoCart Nova",
    description: "A full-stack e-commerce application.",
    href: "https://neo-cart-nova.vercel.app",
  },
  {
    name: "PokeDev AI",
    description: "An AI-powered coding companion and learning experience.",
    href: "https://poke-dev-ai.vercel.app",
  },
  {
    name: "CodeSage AI",
    description:
      "An AI-focused development tool for code review and project workflows.",
    href: "https://code-sage-ai-psi.vercel.app",
  },
];

export default function ResumePage() {
  return (
    <main className="min-h-screen px-5 pb-20 pt-32 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <header className="mb-12 border-b border-(--border) pb-10">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-(--accent)">
            Professional Profile
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-(--foreground) sm:text-5xl">
            Om Baisane<span className="text-(--secondary)">.</span>
          </h1>

          <p className="mt-4 text-lg font-medium text-(--accent)">
            Full-Stack & AI Developer
          </p>

          <p className="mt-4 max-w-2xl leading-7 text-(--muted)">
            Building modern web applications and AI-powered products with a
            focus on usability, clean architecture and practical solutions.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <ResumeActions />
          </div>
        </header>

        <section className="mb-12">
          <h2 className="mb-5 text-xl font-bold text-(--foreground)">
            Professional Summary
          </h2>
          <p className="leading-8 text-(--muted)">
            Full-Stack JavaScript Developer focused on creating modern, scalable
            and user-friendly web applications. Experienced in building personal
            projects and client-facing applications using modern frontend and
            backend technologies. Currently expanding expertise in full-stack
            engineering and AI-powered application development.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="mb-6 text-xl font-bold text-(--foreground)">
            Technical Skills
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            {skills.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-(--border) bg-(--surface) p-5"
              >
                <h3 className="mb-3 font-semibold text-(--accent)">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-(--border) px-3 py-1.5 text-sm text-(--muted)"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-6 text-xl font-bold text-(--foreground)">
            Selected Projects
          </h2>

          <div className="space-y-4">
            {projects.map((project) => (
              <article
                key={project.name}
                className="rounded-2xl border border-(--border) bg-(--surface) p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-semibold text-(--foreground)">
                    {project.name}
                  </h3>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-(--accent) hover:underline"
                  >
                    Live Project ↗
                  </a>
                </div>
                <p className="mt-2 text-sm leading-7 text-(--muted)">
                  {project.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-4 text-xl font-bold text-(--foreground)">
            Client Work
          </h2>
          <div className="rounded-2xl border border-(--border) bg-(--surface) p-5 sm:p-6">
            <h3 className="font-semibold text-(--foreground)">
              Shiv Fashion Store
            </h3>
            <p className="mt-2 text-sm leading-7 text-(--muted)">
              A client-facing e-commerce website developed as a real-world
              project.
            </p>
            <a
              href="https://shiv-fashion-store.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm font-medium text-(--accent) hover:underline"
            >
              View Project ↗
            </a>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-4 text-xl font-bold text-(--foreground)">
            Education
          </h2>
          <div className="rounded-2xl border border-(--border) bg-(--surface) p-5 sm:p-6">
            <h3 className="font-semibold text-(--foreground)">
              Bachelor of Computer Applications (BCA)
            </h3>
            <p className="mt-2 text-sm text-(--muted)">Graduation completed</p>
          </div>
        </section>

        <footer className="border-t border-(--border) pt-7">
          <div className="flex flex-wrap gap-5 text-sm font-medium text-(--accent)">
            <a
              href="https://github.com/OmBaisane"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/om-baisane-b96625346"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
            <a href="mailto:ombaisane29@gmail.com">Email</a>
          </div>

          <Link
            href="/"
            className="mt-7 inline-block text-sm text-(--muted) hover:text-(--accent)"
          >
            ← Back to Portfolio
          </Link>
        </footer>
      </div>
    </main>
  );
}
