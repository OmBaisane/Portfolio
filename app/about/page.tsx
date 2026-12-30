import Link from "next/link";
import type { Metadata } from "next";
import PortfolioIcon from "../components/PortfolioIcon";
import About from "../components/About";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Om Baisane, a Full-Stack & AI Developer, his development journey, technical skills and software projects.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About | Om Baisane",
    description:
      "Learn about Om Baisane, a Full-Stack & AI Developer, his development journey, technical skills and software projects.",
    url: "/about",
    siteName: "Om Baisane Portfolio",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        alt: "Om Baisane — Full-Stack & AI Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About | Om Baisane",
    description:
      "Learn about Om Baisane, a Full-Stack & AI Developer, his development journey, technical skills and software projects.",
    images: ["/og-image.jpg"],
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-24">
      <div className="mx-auto max-w-5xl px-6 pt-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-sm text-sm font-medium text-(--muted) transition-colors hover:text-(--accent) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)"
        >
          <PortfolioIcon name="arrow-left" size={17} />
          Back to Portfolio
        </Link>
      </div>

      <About variant="full" />
    </main>
  );
}

