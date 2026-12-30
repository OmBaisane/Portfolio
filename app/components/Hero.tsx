"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  GithubLogo,
  LinkedinLogo,
} from "@phosphor-icons/react";

const focusStyles =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--accent)]";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.65,
      delay: shouldReduceMotion ? 0 : delay,
      ease: "easeOut" as const,
    },
  });

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[90vh] items-center overflow-hidden px-6 pb-20 pt-32"
    >
      {/* Aurora background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div
          className="absolute -right-40 -top-40 h-120 w-120 rounded-full blur-[120px]"
          style={{ background: "var(--primary)", opacity: 0.16 }}
        />
        <div
          className="absolute -bottom-48 left-0 h-100 w-100 rounded-full blur-[120px]"
          style={{ background: "var(--secondary)", opacity: 0.12 }}
        />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
        {/* Introduction */}
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <motion.div
            {...reveal(0.1)}
            className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm"
            style={{
              borderColor: "var(--border)",
              background: "var(--surface)",
              color: "var(--muted)",
            }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: "var(--accent)" }}
            />
            Full-Stack & AI Developer
          </motion.div>

          <motion.h1
            {...reveal(0.2)}
            className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-7xl"
            style={{ color: "var(--foreground)" }}
          >
            Hi, I&apos;m Om.
            <span
              className="mt-2 block"
              style={{
                background:
                  "linear-gradient(100deg, var(--primary), var(--secondary), var(--accent))",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              I build digital experiences.
            </span>
          </motion.h1>

          <motion.p
            {...reveal(0.3)}
            className="mx-auto mt-6 max-w-xl text-base leading-8 sm:text-lg lg:mx-0"
            style={{ color: "var(--muted)" }}
          >
            I&apos;m a Full-Stack & AI Developer focused on building modern web
            applications and AI-powered products. Through hands-on projects, I
            work across frontend interfaces, backend APIs, databases and AI
            integrations to turn ideas into practical digital experiences.
          </motion.p>

          <motion.div
            {...reveal(0.4)}
            className="mt-9 flex flex-wrap justify-center gap-4 lg:justify-start"
          >
            <Link
              href="#projects"
              className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 font-medium transition-transform hover:-translate-y-1 motion-reduce:transition-none motion-reduce:transform-none ${focusStyles}`}
              style={{
                background: "var(--primary)",
                color: "#ffffff",
              }}
            >
              Explore Projects
              <ArrowUpRight size={18} />
            </Link>

            <Link
              href="#contact"
              className={`inline-flex items-center gap-2 rounded-xl border px-6 py-3 font-medium transition-colors hover:border-(--primary) ${focusStyles}`}
              style={{
                borderColor: "var(--border)",
                color: "var(--foreground)",
                background: "var(--surface)",
              }}
            >
              Let&apos;s Connect
              <ArrowDown size={17} />
            </Link>
          </motion.div>

          <motion.div
            {...reveal(0.5)}
            className="mt-9 flex items-center justify-center gap-6 lg:justify-start"
          >
            <a
              href="https://github.com/OmBaisane"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-(--primary) ${focusStyles}`}
              style={{ color: "var(--muted)" }}
            >
              <GithubLogo size={19} weight="fill" aria-hidden="true" />
              GitHub
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            <a
              href="https://www.linkedin.com/in/om-baisane-b96625346"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-(--primary) ${focusStyles}`}
              style={{ color: "var(--muted)" }}
            >
              <LinkedinLogo size={19} weight="fill" aria-hidden="true" />
              LinkedIn
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        {/* Profile portrait */}
        <motion.div
          initial={shouldReduceMotion ? false : { scale: 0.98 }}
          animate={{ scale: 1 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.8,
            delay: shouldReduceMotion ? 0 : 0.2,
          }}
          className="order-1 mx-auto w-full max-w-85 lg:order-2 lg:max-w-105"
        >
          <div
            className="relative rounded-4xl p-px"
            style={{
              background:
                "linear-gradient(145deg, var(--primary), var(--secondary), transparent 75%)",
            }}
          >
            <div
              className="relative overflow-hidden rounded-4xl border"
              style={{
                borderColor: "var(--border)",
                background: "var(--surface)",
              }}
            >
              <Image
                src="/images/om-baisane-portrait.webp"
                alt="Om Baisane - Full-Stack and AI Developer"
                width={900}
                height={1100}
                preload
                fetchPriority="high"
                sizes="(max-width: 768px) 85vw, 420px"
                className="aspect-4/5 w-full object-cover"
              />

              <div
                className="absolute inset-x-0 bottom-0 h-1/3"
                style={{
                  background:
                    "linear-gradient(to top, rgba(11,13,25,0.45), transparent)",
                }}
              />
            </div>

            <div
              aria-hidden="true"
              className="absolute -bottom-4 -right-4 -z-10 h-32 w-32 rounded-full blur-3xl"
              style={{ background: "var(--secondary)", opacity: 0.3 }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
