"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowSquareOut,
  ArrowUpRight,
  GithubLogo,
} from "@phosphor-icons/react";
import Reveal from "./Reveal";

type Project = {
  title: string;
  desc: string;
  image: string;
  live: string;
  github: string;
  features: string[];
  featured?: boolean;
  client?: boolean;
};

const projects: Project[] = [
  {
    title: "DevPostify Nova",
    featured: true,
    desc: "A developer-first publishing platform for sharing technical knowledge, articles and implementations, built with a decoupled Next.js and Express architecture.",
    features: ["Next.js", "TypeScript", "Express.js", "MongoDB", "JWT Auth"],
    image: "/DevPostify-Nova.png",
    live: "https://dev-postify-nova.vercel.app",
    github: "https://github.com/OmBaisane/DevPostify-Nova",
  },
  {
    title: "NeoCart Nova",
    featured: true,
    desc: "A full-stack e-commerce platform featuring secure authentication, product management, stock-aware checkout, order processing and an admin portal.",
    features: [
      "Next.js 16",
      "TypeScript",
      "TanStack Query",
      "Express.js",
      "MongoDB",
    ],
    image: "/NeoCart-Nova.png",
    live: "https://neo-cart-nova.vercel.app",
    github: "https://github.com/OmBaisane/NeoCart-Nova",
  },
  {
    title: "Shiv Fashion Store",
    featured: true,
    client: true,
    desc: "A client-facing fashion e-commerce application with authentication, product management, order management, Cloudinary uploads and an admin dashboard.",
    features: [
      "React",
      "Node.js",
      "Authentication",
      "Cloudinary",
      "E-commerce",
    ],
    image: "/ShivFashion.png",
    live: "https://shiv-fashion-store.vercel.app/",
    github: "https://github.com/OmBaisane/shiv-fashion-store",
  },
  {
    title: "TaskZen",
    desc: "A modern task management application focused on organizing daily work through a clean interface, task operations and filtering.",
    features: ["TypeScript", "CRUD", "Filtering", "Local Storage"],
    image: "/TaskZen.png",
    live: "https://task-zen-omega.vercel.app/",
    github: "https://github.com/OmBaisane/TaskZen",
  },
];

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="projects" className="relative px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-10 sm:mb-12 text-center">
            <span
              className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.25em]"
              style={{ color: "var(--accent)" }}
            >
              Selected Work
            </span>

            <h2
              className="text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--foreground)" }}
            >
              Featured Projects
            </h2>

            <p
              className="mx-auto mt-4 max-w-xl text-sm leading-7 sm:text-base"
              style={{ color: "var(--muted)" }}
            >
              A selection of applications and products I&apos;ve built while
              exploring modern web development.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.55,
                delay: shouldReduceMotion ? 0 : (index % 2) * 0.12,
              }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={shouldReduceMotion ? undefined : { y: -5 }}
              className="group overflow-hidden rounded-2xl border transition-colors duration-300"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              {/* Project preview */}
              <div
                className="relative overflow-hidden border-b"
                style={{ borderColor: "var(--border)" }}
              >
                <Image
                  src={project.image}
                  alt={`${project.title} project preview`}
                  width={1440}
                  height={900}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="aspect-16/10 w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.035]"
                />

                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(11,13,25,0.35), transparent 55%)",
                  }}
                />

                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  {project.featured && (
                    <span className="rounded-full border border-white/15 bg-black/65 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                      Featured
                    </span>
                  )}

                  {project.client && (
                    <span className="rounded-full border border-white/15 bg-black/65 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                      Client Project
                    </span>
                  )}
                </div>
              </div>

              {/* Project details */}
              <div className="p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <h3
                    className="text-xl font-semibold tracking-tight sm:text-2xl"
                    style={{ color: "var(--foreground)" }}
                  >
                    {project.title}
                  </h3>

                  <ArrowUpRight
                    size={21}
                    className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    style={{ color: "var(--accent)" }}
                  />
                </div>

                <p
                  className="mt-3 min-h-18 text-sm leading-7"
                  style={{ color: "var(--muted)" }}
                >
                  {project.desc}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.features.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-lg border px-3 py-1.5 text-xs font-medium"
                      style={{
                        borderColor: "var(--border)",
                        background: "var(--background)",
                        color: "var(--muted)",
                      }}
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <div
                  className="mt-7 flex flex-wrap items-center gap-5 border-t pt-5"
                  style={{ borderColor: "var(--border)" }}
                >
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-(--primary)"
                    style={{ color: "var(--foreground)" }}
                  >
                    <ArrowSquareOut
                      size={16}
                      weight="regular"
                      aria-hidden="true"
                    />
                    Live Demo
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-(--primary)"
                    style={{ color: "var(--muted)" }}
                  >
                    <GithubLogo size={18} weight="fill" aria-hidden="true" />
                    GitHub
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <div
        className="mx-auto mt-8 sm:mt-10 h-px max-w-6xl"
        style={{
          background:
            "linear-gradient(to right, transparent, var(--border), transparent)",
        }}
      />
    </section>
  );
}
