"use client";

import Reveal from "./Reveal";
import { ArrowUpRight } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";

const achievements = [
  { value: "293", label: "Deployments" },
  { value: "15", label: "Projects Created" },
  { value: "Top 12%", label: "Vercel Deployers" },
  { value: "48", label: "Days Deployed" },
  { value: "7 Days", label: "Longest Deployment Streak" },
  { value: "59,063", label: "Requests Served" },
  { value: "306.5 MB", label: "Data Served" },
  { value: "88", label: "Deployments in October" },
];

const githubRepositories = [
  "DevPostify Nova",
  "NeoCart Nova",
  "CodeSage AI",
  "PokeDev AI",
];

export default function Journey() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="journey" className="px-5 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-10 text-center sm:mb-12">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-(--accent)">
              Progress & Milestones
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-(--foreground) sm:text-4xl">
              Developer Journey
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-(--muted) sm:text-base">
              Every project, deployment and experiment is part of the journey of
              becoming a better developer.
            </p>
          </div>
        </Reveal>

        <div className="space-y-6">
          {/* Development Experience */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Independent Development */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
              viewport={{ once: true, amount: 0.15 }}
              className="relative overflow-hidden rounded-3xl border border-(--border) bg-(--surface) p-6 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-(--accent) opacity-[0.08] blur-3xl"
              />

              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--accent)">
                  Independent Development
                </p>

                <h3 className="mt-3 text-xl font-bold text-(--foreground) sm:text-2xl">
                  Independent Full-Stack Developer
                </h3>

                <p className="mt-2 text-sm text-(--muted)">
                  November 2025 – Present
                </p>

                <span className="mt-4 inline-flex rounded-full border border-(--border) bg-(--background) px-3 py-1.5 text-xs font-semibold text-(--accent)">
                  1+ Year of Hands-on Experience
                </span>

                <p className="mt-5 text-sm leading-7 text-(--muted)">
                  Building practical development experience through
                  independently planned and developed full-stack web
                  applications and AI-powered projects.
                </p>

                <p className="mt-3 text-sm leading-7 text-(--muted)">
                  Working across frontend development, backend APIs, databases,
                  authentication, validation, deployment and AI integrations.
                </p>

                <p className="mt-4 border-t border-(--border) pt-4 text-xs leading-6 text-(--muted)">
                  Independent personal projects and development work. Not
                  company employment.
                </p>
              </div>
            </motion.div>

            {/* InternPe Internship */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.6,
                delay: shouldReduceMotion ? 0 : 0.1,
              }}
              viewport={{ once: true, amount: 0.15 }}
              className="relative overflow-hidden rounded-3xl border border-(--border) bg-(--surface) p-6 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-(--secondary) opacity-[0.08] blur-3xl"
              />

              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--accent)">
                  Internship Experience
                </p>

                <h3 className="mt-3 text-xl font-bold text-(--foreground) sm:text-2xl">
                  Web Development Intern
                </h3>

                <p className="mt-2 text-sm text-(--muted)">
                  InternPe · December 2025 – February 2026
                </p>

                <span className="mt-4 inline-flex rounded-full border border-(--border) bg-(--background) px-3 py-1.5 text-xs font-semibold text-(--accent)">
                  Internship
                </span>

                <p className="mt-5 text-sm leading-7 text-(--muted)">
                  Completed web development internship tasks using HTML, CSS and
                  JavaScript, building practical foundations in frontend
                  development.
                </p>

                <p className="mt-3 text-sm leading-7 text-(--muted)">
                  Project tasks included a To-Do App, Calculator and Rock Paper
                  Scissors game.
                </p>

                <p className="mt-4 border-t border-(--border) pt-4 text-xs leading-6 text-(--muted)">
                  Remote internship · Surat, Gujarat, India
                </p>
              </div>
            </motion.div>
          </div>

          {/* Vercel Wrapped */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
            viewport={{ once: true, amount: 0.15 }}
            className="relative overflow-hidden rounded-3xl border border-(--border) bg-(--surface) p-6 sm:p-9 md:p-12"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-(--accent) opacity-[0.08] blur-3xl"
            />

            <div className="relative">
              <div className="flex flex-col justify-between gap-5 border-b border-(--border) pb-7 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--accent)">
                    Annual Achievement
                  </p>

                  <h3 className="mt-2 text-2xl font-bold text-(--foreground) sm:text-3xl">
                    Vercel Wrapped 2026
                  </h3>

                  <p className="mt-2 text-sm text-(--muted)">
                    January 1 – November 30, 2026 (UTC)
                  </p>
                </div>

                <span className="w-fit rounded-full border border-(--border) bg-(--background) px-4 py-2 text-xs font-medium text-(--accent)">
                  2026 Highlights
                </span>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.label}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.4,
                      delay: shouldReduceMotion ? 0 : index * 0.06,
                    }}
                    viewport={{ once: true }}
                    className="min-w-0 rounded-2xl border border-(--border) bg-(--background) p-3 transition-colors duration-300 hover:border-(--accent)/50 sm:p-5"
                  >
                    <p className="whitespace-nowrap text-lg font-bold tracking-tight text-(--foreground) sm:text-2xl">
                      {achievement.value}
                    </p>

                    <p className="mt-2 text-xs leading-5 text-(--muted) sm:text-sm">
                      {achievement.label}
                    </p>
                  </motion.div>
                ))}
              </div>

              <p className="mt-7 text-xs leading-6 text-(--muted)">
                Official Vercel Wrapped 2026 metrics, covering the reporting
                period shown above.
              </p>
            </div>
          </motion.div>

          {/* GitHub Activity */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
            viewport={{ once: true, amount: 0.15 }}
            className="relative overflow-hidden rounded-3xl border border-(--border) bg-(--surface) p-6 sm:p-9 md:p-12"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-(--secondary) opacity-[0.07] blur-3xl"
            />

            <div className="relative">
              <div className="flex flex-col justify-between gap-5 border-b border-(--border) pb-7 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--accent)">
                    Development Activity
                  </p>

                  <h3 className="mt-2 text-2xl font-bold text-(--foreground) sm:text-3xl">
                    GitHub Activity
                  </h3>

                  <p className="mt-2 text-sm text-(--muted)">
                    2026 Annual Snapshot
                  </p>
                </div>

                <span className="w-fit rounded-full border border-(--border) bg-(--background) px-4 py-2 text-xs font-medium text-(--accent)">
                  GitHub Highlights
                </span>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col justify-center rounded-2xl border border-(--border) bg-(--background) p-6 sm:p-8">
                  <p className="text-sm font-medium text-(--muted)">
                    Contributions · Current Snapshot
                  </p>

                  <p className="mt-3 text-4xl font-bold tracking-tight text-(--foreground) sm:text-5xl">
                    570
                  </p>

                  <p className="mt-3 text-sm leading-6 text-(--muted)">
                    Contribution activity captured with 2026 selected on GitHub.
                    The final 2026 count will be updated after the year-end
                    snapshot.
                  </p>
                </div>

                <div className="rounded-2xl border border-(--border) bg-(--background) p-6 sm:p-8">
                  <p className="text-sm font-medium text-(--muted)">
                    Featured repositories
                  </p>

                  <div className="mt-5 space-y-4">
                    {githubRepositories.map((repository) => (
                      <div key={repository} className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 shrink-0 rounded-full bg-(--accent)"
                        />

                        <p className="text-sm font-semibold text-(--foreground)">
                          {repository}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 border-t border-(--border) pt-5">
                    <p className="text-sm text-(--muted)">
                      Also contributed to{" "}
                      <span className="font-semibold text-(--foreground)">
                        14 other repositories
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3 border-t border-(--border) pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-6 text-(--muted)">
                  Based on the GitHub contribution overview with 2026 selected.
                </p>

                <a
                  href="https://github.com/OmBaisane"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 rounded-sm text-sm font-semibold text-(--accent) transition-colors hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent) motion-reduce:transition-none"
                >
                  View GitHub Profile
                  <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto mt-8 h-px max-w-6xl bg-linear-to-r from-transparent via-(--border) to-transparent sm:mt-10" />
    </section>
  );
}
