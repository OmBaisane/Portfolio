import Link from "next/link";
import type { Metadata } from "next";
import About from "../components/About";

export const metadata: Metadata = {
  title: "About | Om Baisane",
  description:
    "Learn more about Om Baisane, his full-stack development journey, projects and professional goals.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-24">
      <div className="mx-auto max-w-5xl px-6 pt-4">
        <Link
          href="/"
          className="inline-flex items-center text-sm font-medium text-(--muted) transition-colors hover:text-(--accent) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)"
        >
          <span aria-hidden="true" className="mr-2">
            ←
          </span>
          Back to Portfolio
        </Link>
      </div>

      <About variant="full" />
    </main>
  );
}
