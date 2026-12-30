"use client";

import { motion, useReducedMotion, useScroll } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 top-0 z-9999 h-0.5 w-full origin-left bg-(--secondary)"
      style={{
        scaleX: scrollYProgress,
        transformOrigin: "0%",
      }}
      initial={false}
      transition={
        shouldReduceMotion ? { duration: 0 } : { duration: 0.1, ease: "linear" }
      }
    />
  );
}
