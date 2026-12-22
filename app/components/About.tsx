"use client";

import { motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-(--accent)">
              A little about me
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
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-(--accent) opacity-[0.07] blur-3xl"
          />

          <div className="relative space-y-6 text-base leading-8 text-(--muted) sm:text-lg">
            <p>
              I&apos;m a Full-Stack JavaScript Developer focused on building
              modern, scalable and user-friendly web applications with React,
              Next.js, TypeScript and MongoDB.
            </p>

            <p>
              I&apos;ve developed real-world projects ranging from task
              management applications to full-stack social platforms and
              client-facing e-commerce solutions, with a strong focus on clean
              architecture, performance and user experience.
            </p>

            <p>
              Currently, I&apos;m advancing my expertise in full-stack
              development while building production-ready applications and
              preparing for professional software engineering opportunities.
            </p>
          </div>

          <div className="relative mt-9 h-px w-full bg-(--border)" />

          <p className="relative mt-5 text-sm font-medium text-(--accent)">
            Build. Innovate. Create.
          </p>
        </motion.div>
      </div>

      <div className="mx-auto mt-8 sm:mt-10 h-px max-w-5xl bg-linear-to-r from-transparent via-(--border) to-transparent" />
    </section>
  );
}
