"use client";

import Link from "next/link";
import Reveal from "./Reveal";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "@phosphor-icons/react";

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="contact" className="px-6 py-16 text-center sm:py-20">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-(--accent)">
            Get in touch
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-(--foreground) sm:text-4xl">
            Let&apos;s Connect
          </h2>
        </Reveal>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.5,
            delay: 0.1,
          }}
          viewport={{ once: true }}
          className="relative mt-10 overflow-hidden rounded-3xl border border-(--border) bg-(--surface) px-6 py-12 sm:px-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-20 h-64 w-64 rounded-full bg-(--accent) opacity-[0.07] blur-3xl"
          />

          <p className="relative mx-auto max-w-2xl leading-8 text-(--muted) sm:text-lg">
            I&apos;m currently preparing for junior-level opportunities in
            full-stack, frontend and backend development. I&apos;m interested in
            contributing to real-world applications, collaborating with
            development teams and continuing to grow as a developer. If you have
            a suitable opportunity or would like to connect professionally,
            I&apos;d be happy to hear from you.
          </p>

          <div className="relative mt-9">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 rounded-xl border border-(--accent) bg-(--surface) px-7 py-3.5 text-sm font-semibold text-(--foreground) transition-colors hover:border-(--secondary) hover:bg-(--background) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)"
            >
              Get in Touch
              <ArrowUpRight size={18} weight="regular" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="mx-auto mt-8 h-px max-w-6xl bg-linear-to-r from-transparent via-(--border) to-transparent sm:mt-10" />
    </section>
  );
}
