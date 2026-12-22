import Hero from "@/app/components/Hero";
import Projects from "@/app/components/Projects";
import Skills from "./components/Skills";
import About from "./components/About";
import Journey from "./components/Journey";
import Contact from "./components/Contact";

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
