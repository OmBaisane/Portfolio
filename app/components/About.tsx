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
    <section id="about" className="px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="mb-12 text-center">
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
          className="relative overflow-hidden rounded-3xl border border-(--border) bg-(--surface) p-7 sm:p-10 md:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-(--accent) opacity-[0.07] blur-3xl"
          />

          <div className="relative space-y-6 text-base leading-8 text-(--muted) sm:text-lg">
            <p>
              I&apos;m a Full-Stack JavaScript Developer focused on building
              modern, scalable and user-friendly web applications using
              technologies like React, Next.js, TypeScript and MongoDB.
            </p>

            <p>
              My development journey has involved building projects across
              different areas, including task management applications,
              full-stack social platforms, e-commerce solutions and AI-powered
              applications.
            </p>

            {isFullPage ? (
              <>
                <p>
                  Through these projects, I&apos;ve been learning how to
                  structure applications, work with APIs and databases, improve
                  user experiences, and consider performance and maintainability
                  while developing software.
                </p>

                <p>
                  I enjoy taking an idea, breaking it into smaller problems and
                  gradually turning it into a working application. I believe
                  consistent learning and hands-on practice are important parts
                  of becoming a better developer.
                </p>

                <p>
                  I&apos;m currently focused on growing as a developer and
                  preparing for professional opportunities in frontend and
                  full-stack development, where I can contribute, learn from
                  experienced teammates and work on real-world products.
                </p>
              </>
            ) : (
              <p>
                I&apos;m continuously improving my development skills through
                hands-on projects and preparing for professional opportunities
                in frontend and full-stack development.
              </p>
            )}
          </div>

          <div className="relative mt-9 h-px w-full bg-(--border)" />

          <div className="relative mt-5 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm font-medium text-(--accent)">
              Build. Innovate. Create.
            </p>

            {!isFullPage && (
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-(--accent) transition-colors hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)"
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
