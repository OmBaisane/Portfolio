"use client";

import Reveal from "./Reveal";
import { motion, useReducedMotion } from "framer-motion";
import { EnvelopeSimple, LinkedinLogo } from "@phosphor-icons/react";

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="contact" className="px-6 py-16 sm:py-20 text-center">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-(--accent)">
            Get in touch
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-(--foreground) sm:text-4xl">
            Let&apos;s Work Together
          </h2>
        </Reveal>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="relative mt-10 overflow-hidden rounded-3xl border border-(--border) bg-(--surface) px-6 py-12 sm:px-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-(--accent) opacity-[0.07] blur-3xl"
          />

          <p className="relative mx-auto max-w-2xl leading-8 text-(--muted) sm:text-lg">
            I&apos;m currently open to internships, freelance projects and
            frontend/full-stack development opportunities. Feel free to reach
            out.
          </p>

          <div className="relative mt-9 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:ombaisane29@gmail.com"
              className="inline-flex items-center gap-2.5 rounded-xl border border-(--accent) bg-(--surface) px-7 py-3.5 text-sm font-semibold text-(--foreground) transition-colors hover:border-(--secondary) hover:bg-(--background)"
            >
              <EnvelopeSimple size={19} weight="regular" aria-hidden="true" />
              Email Me
            </a>

            <a
              href="https://www.linkedin.com/in/om-baisane-b96625346"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl border border-(--border) bg-(--surface) px-7 py-3.5 text-sm font-semibold text-(--foreground) transition-colors hover:border-(--accent)"
            >
              <LinkedinLogo size={19} weight="fill" aria-hidden="true" />
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>

      <div className="mx-auto mt-8 sm:mt-10 h-px max-w-6xl bg-linear-to-r from-transparent via-(--border) to-transparent" />
    </section>
  );
}
