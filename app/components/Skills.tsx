"use client";

import { motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";

const skills = [
  {
    title: "Frontend",
    number: "01",
    items: [
      "React.js",
      "Next.js App Router",
      "TypeScript",
      "JavaScript ES6+",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend & APIs",
    number: "02",
    items: [
      "Node.js",
      "Express.js",
      "NestJS",
      "REST APIs",
      "JWT Authentication",
      "Zod Validation",
    ],
  },
  {
    title: "Databases",
    number: "03",
    items: ["MongoDB", "Mongoose", "PostgreSQL", "Prisma"],
  },
  {
    title: "AI & Integrations",
    number: "04",
    items: ["Groq API", "Gemini API", "AI Integration", "Cloudinary"],
  },
  {
    title: "Tools & Platforms",
    number: "05",
    items: ["Git", "GitHub", "Thunder Client", "VS Code", "Vercel", "Render"],
  },
];

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skills" className="px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-(--accent)">
              What I work with
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-(--foreground) sm:text-4xl">
              Skills & Technologies
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-(--muted) sm:text-base">
              Technologies and tools I&apos;ve worked with while building
              full-stack applications and AI-powered projects.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, index) => (
            <motion.div
              key={group.title}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.5,
                delay: shouldReduceMotion ? 0 : index * 0.1,
              }}
              viewport={{ once: true, amount: 0.2 }}
              className={`group rounded-2xl border border-(--border) bg-(--surface) p-6 transition-colors duration-300 hover:border-(--accent)/50 motion-reduce:transition-none sm:p-7 ${
                shouldReduceMotion ? "" : "motion-safe:hover:-translate-y-1"
              }`}
            >
              <div className="mb-7 flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-(--foreground) sm:text-xl">
                  {group.title}
                </h3>

                <span className="font-mono text-sm text-(--accent)">
                  {group.number}
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-(--border) bg-(--background) px-3.5 py-2 text-sm text-(--muted) transition-colors duration-200 hover:border-(--accent)/60 hover:text-(--foreground) motion-reduce:transition-none"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-8 h-px w-full bg-(--border) transition-colors duration-300 group-hover:bg-(--accent)/40 motion-reduce:transition-none" />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-8 h-px max-w-6xl bg-linear-to-r from-transparent via-(--border) to-transparent sm:mt-10" />
    </section>
  );
}
