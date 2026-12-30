"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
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
  category: "featured" | "client" | "supporting";
  slug?: string;
};

const projects: Project[] = [
  {
    title: "DevPostify Nova",
    desc: "A full-stack developer publishing platform where developers can publish technical articles, build professional profiles, engage with the community, and discover valuable developer insights.",
    image: "/DevPostify-Nova.png",
    live: "https://dev-postify-nova.vercel.app",
    github: "https://github.com/OmBaisane/DevPostify-Nova",
    features: [
      "Next.js 16",
      "TypeScript",
      "Express.js",
      "MongoDB",
      "Zod",
      "JWT Authentication",
    ],
    featured: true,
    category: "featured",
    slug: "devpostify-nova",
  },
  {
    title: "NeoCart Nova",
    desc: "A full-stack e-commerce platform with a responsive storefront, secure authentication, persistent shopping cart, transaction-based checkout, order management, product reviews, and a dedicated admin portal.",
    image: "/NeoCart-Nova.png",
    live: "https://neo-cart-nova.vercel.app",
    github: "https://github.com/OmBaisane/NeoCart-Nova",
    features: [
      "Next.js 16",
      "TypeScript",
      "TanStack Query",
      "Express.js",
      "MongoDB",
      "Zod",
    ],
    featured: true,
    category: "featured",
    slug: "neocart-nova",
  },
  {
    title: "CodeSage AI",
    slug: "codesage-ai",
    category: "featured",
    featured: true,
    desc: "An AI-powered code review platform with project management, ZIP uploads, asynchronous code analysis, review history and an administrative dashboard.",
    features: [
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Groq AI",
      "Role-Based Access",
    ],
    image: "/CodeSage-AI.png",
    live: "https://code-sage-ai-psi.vercel.app",
    github: "https://github.com/OmBaisane/CodeSage-AI",
  },
  {
    title: "PokeDev AI",
    slug: "pokedev-ai",
    category: "featured",
    featured: true,
    desc: "An AI-powered coding assistant combining JavaScript, TypeScript and Python debugging with coding challenges, XP progression, achievements and evolving Pokémon companions.",
    features: [
      "Next.js 16",
      "TypeScript",
      "MongoDB",
      "Groq AI",
      "AI Debugging",
      "Gamification",
    ],
    image: "/PokeDev-AI.png",
    live: "https://poke-dev-ai.vercel.app",
    github: "https://github.com/OmBaisane/PokeDev-AI",
  },
  {
    title: "Shiv Fashion Store",
    category: "client",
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
    category: "supporting",
    desc: "A modern task management application focused on organizing daily work through a clean interface, task operations and filtering.",
    features: ["TypeScript", "CRUD", "Filtering", "Local Storage"],
    image: "/TaskZen.png",
    live: "https://task-zen-omega.vercel.app/",
    github: "https://github.com/OmBaisane/TaskZen",
  },
  {
    title: "ClientBrief AI",
    category: "supporting",
    desc: "An AI-powered client message analyzer that transforms unstructured client messages into clear, structured project briefs and actionable insights.",
    features: [
      "Next.js",
      "TypeScript",
      "AI Integration",
      "Message Analysis",
      "Structured Briefs",
    ],
    image: "/ClientBrief-AI.png",
    live: "https://ai-client-message-analyzer.vercel.app",
    github: "https://github.com/OmBaisane/AI-Client-Message-Analyzer",
  },
  {
    title: "Streakify API",
    category: "supporting",
    desc: "A backend REST API for task management and daily streak tracking, built with authentication and structured API endpoints.",
    features: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT Authentication",
      "REST API",
    ],
    image: "/Streakify-API.svg",
    live: "https://streakify-api.onrender.com",
    github: "https://github.com/OmBaisane/Streakify-API",
  },
];

const sections = [
  {
    id: "featured",
    label: "Featured Projects",
    description:
      "Selected full-stack and AI-powered applications showcasing my core development work.",
  },
  {
    id: "client",
    label: "Client Work",
    description:
      "A real-world project built to address a client's business requirements.",
  },
  {
    id: "supporting",
    label: "Supporting Projects",
    description:
      "Additional projects demonstrating practical development experience.",
  },
] as const;

const focusStyles =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]";

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();

  const [activeFilter, setActiveFilter] = useState<
    "all" | "featured" | "client" | "supporting"
  >("all");

  const filters = [
    { id: "all", label: "All Projects" },
    { id: "featured", label: "Featured" },
    { id: "client", label: "Client Work" },
    { id: "supporting", label: "Supporting" },
  ] as const;

  return (
    <section id="projects" className="relative px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-10 text-center sm:mb-12">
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
              Projects & Experience
            </h2>

            <p
              className="mx-auto mt-4 max-w-xl text-sm leading-7 sm:text-base"
              style={{ color: "var(--muted)" }}
            >
              A collection of products, applications and practical development
              work built through continuous learning and hands-on experience.
            </p>
          </div>
        </Reveal>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {filters.map((filter) => {
            const isActive = activeFilter === filter.id;

            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                aria-pressed={isActive}
                className={`rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors motion-reduce:transition-none ${focusStyles}`}
                style={{
                  borderColor: isActive
                    ? "color-mix(in srgb, var(--primary) 85%, black)"
                    : "var(--border)",
                  background: isActive
                    ? "color-mix(in srgb, var(--primary) 85%, black)"
                    : "var(--surface)",
                  color: isActive ? "#ffffff" : "var(--foreground)",
                }}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="space-y-14">
          {sections
            .filter(
              (section) =>
                activeFilter === "all" || section.id === activeFilter,
            )
            .map((section) => {
              const sectionProjects = projects.filter(
                (project) => project.category === section.id,
              );

              if (sectionProjects.length === 0) return null;

              return (
                <div key={section.id}>
                  <Reveal>
                    <div className="mb-6">
                      <h3
                        className="text-xl font-semibold tracking-tight sm:text-2xl"
                        style={{ color: "var(--foreground)" }}
                      >
                        {section.label}
                      </h3>

                      <p
                        className="mt-2 text-sm leading-6"
                        style={{ color: "var(--muted)" }}
                      >
                        {section.description}
                      </p>
                    </div>
                  </Reveal>

                  <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
                    {sectionProjects.map((project, index) => (
                      <motion.article
                        key={project.title}
                        initial={
                          shouldReduceMotion ? false : { opacity: 0, y: 28 }
                        }
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: shouldReduceMotion ? 0 : 0.55,
                          delay: shouldReduceMotion ? 0 : (index % 2) * 0.12,
                        }}
                        viewport={{ once: true, amount: 0.15 }}
                        whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                        className="group overflow-hidden rounded-2xl border transition-colors duration-300 motion-reduce:transition-none"
                        style={{
                          background: "var(--surface)",
                          borderColor: "var(--border)",
                        }}
                      >
                        <div
                          className="relative overflow-hidden border-b"
                          style={{ borderColor: "var(--border)" }}
                        >
                          <Image
                            src={project.image}
                            alt={`${project.title} project preview`}
                            width={1440}
                            height={900}
                            sizes="(max-width: 1023px) calc(100vw - 3rem), (max-width: 1152px) calc(50vw - 1rem), 552px"
                            className="aspect-16/10 w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none"
                          />

                          <div
                            className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
                            style={{
                              background:
                                "linear-gradient(to top, rgba(11,13,25,0.35), transparent 55%)",
                            }}
                          />

                          {project.featured && (
                            <div className="absolute left-4 top-4">
                              <span className="rounded-full border border-white/15 bg-black/65 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                                Featured
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="p-6 sm:p-7">
                          <div className="flex items-start justify-between gap-4">
                            <h4
                              className="text-xl font-semibold tracking-tight sm:text-2xl"
                              style={{ color: "var(--foreground)" }}
                            >
                              {project.title}
                            </h4>

                            <ArrowUpRight
                              size={21}
                              className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transition-none"
                              style={{ color: "var(--accent)" }}
                              aria-hidden="true"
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
                              className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-(--primary) ${focusStyles}`}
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
                              className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-(--primary) ${focusStyles}`}
                              style={{ color: "var(--muted)" }}
                            >
                              <GithubLogo
                                size={18}
                                weight="fill"
                                aria-hidden="true"
                              />
                              GitHub
                            </a>

                            {project.slug && (
                              <Link
                                href={`/projects/${project.slug}`}
                                className={`text-sm font-semibold transition-colors hover:text-(--primary) ${focusStyles}`}
                                style={{ color: "var(--accent)" }}
                              >
                                Case Study →
                              </Link>
                            )}
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      <div
        className="mx-auto mt-10 h-px max-w-6xl"
        style={{
          background:
            "linear-gradient(to right, transparent, var(--border), transparent)",
        }}
      />
    </section>
  );
}
