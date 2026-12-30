"use client";

import Link from "next/link";
import Reveal from "./Reveal";
import { ArrowUpRight } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";

type AboutProps = {
  variant?: "preview" | "full";
};

export default function About({ variant = "preview" }: AboutProps) {
  const shouldReduceMotion = useReducedMotion();
  const isFullPage = variant === "full";

  return (
    <section id="about" className="px-5 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="mb-10 text-center sm:mb-12">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-(--accent)">
              {isFullPage ? "My Journey" : "A little about me"}
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-(--foreground) sm:text-4xl">
              About Me
            </h2>
          </div>
        </Reveal>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
          viewport={{ once: true, amount: 0.2 }}
          className="relative overflow-hidden rounded-3xl border border-(--border) bg-(--surface) p-6 sm:p-10 md:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-(--accent) opacity-[0.07] blur-3xl"
          />

          <div className="relative mx-auto max-w-4xl space-y-5 text-[15px] leading-8 text-(--muted) sm:space-y-6 sm:text-lg">
            <p>
              I&apos;m Om Baisane, a Full-Stack & AI Developer and BCA graduate
              from Veer Narmad South Gujarat University (VNSGU), Surat. I focus
              on building modern web applications and exploring practical
              AI-powered solutions.
            </p>

            <p>
              My hands-on development work spans responsive frontend
              experiences, backend APIs, authentication, database integration,
              input validation and AI integrations. I use technologies such as
              React, Next.js, TypeScript, Node.js, Express, NestJS, MongoDB and
              PostgreSQL across my projects.
            </p>

            {isFullPage ? (
              <>
                <p>
                  Through independent projects, I&apos;ve explored different
                  application domains, including developer platforms, e-commerce
                  systems, productivity applications and AI-powered developer
                  tools. These projects have helped me understand how frontend
                  interfaces, backend services, databases and external
                  integrations work together.
                </p>

                <p>
                  My development approach is hands-on and learning-driven. I
                  enjoy understanding the problem behind a feature, making
                  technical decisions, handling edge cases and improving
                  applications through practical implementation.
                </p>

                <p>
                  My independent projects represent my personal development
                  work, while Shiv Fashion Store is a separate client project. I
                  aim to present each experience accurately and transparently.
                </p>

                <p>
                  I&apos;m currently preparing for junior-level opportunities in
                  full-stack, frontend and backend development. I&apos;m looking
                  forward to contributing to real-world products, learning from
                  experienced developers and continuing to grow as a software
                  developer.
                </p>
              </>
            ) : (
              <p>
                I&apos;m continuously improving through practical projects,
                exploring full-stack and AI application development, and
                preparing for junior developer opportunities.
              </p>
            )}
          </div>

          <div className="relative mt-8 h-px w-full bg-(--border) sm:mt-9" />

          <div className="relative mt-5 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-sm font-medium text-(--accent)">
              Build. Innovate. Create.
            </p>

            {!isFullPage && (
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-(--accent) transition-colors hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent) motion-reduce:transition-none"
              >
                Read More About Me
                <ArrowUpRight size={17} weight="regular" aria-hidden="true" />
              </Link>
            )}
          </div>
        </motion.div>
      </div>

      <div className="mx-auto mt-8 h-px max-w-5xl bg-linear-to-r from-transparent via-(--border) to-transparent sm:mt-10" />
    </section>
  );
}
