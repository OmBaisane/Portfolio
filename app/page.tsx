import type { Metadata } from "next";

import Hero from "@/app/components/Hero";
import Projects from "@/app/components/Projects";
import Skills from "./components/Skills";
import About from "./components/About";
import Journey from "./components/Journey";
import Contact from "./components/Contact";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <Projects />
      <Skills />
      <About />
      <Journey />
      <Contact />
    </main>
  );
}
