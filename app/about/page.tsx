import type { Metadata } from "next";
import About from "../components/About";

export const metadata: Metadata = {
  title: "About | Om Baisane",
  description:
    "Learn more about Om Baisane, a Full-Stack & AI Developer, his skills, approach and development journey.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-20">
      <About />
    </main>
  );
}
