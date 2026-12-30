import type { Metadata } from "next";
import ResumeActions from "../components/ResumeActions";
import PortfolioIcon from "../components/PortfolioIcon";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "View or download Om Baisane's resume, featuring full-stack development skills, AI application projects, technical experience and education.",
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    title: "Resume | Om Baisane",
    description:
      "View or download Om Baisane's resume, featuring full-stack development skills, AI application projects, technical experience and education.",
    url: "/resume",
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
    title: "Resume | Om Baisane",
    description:
      "View or download Om Baisane's resume, featuring full-stack development skills, AI application projects, technical experience and education.",
    images: ["/og-image.jpg"],
  },
};

export default function ResumePage() {
  return (
    <main className="min-h-screen px-5 pb-20 pt-32 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <header className="mb-12 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-(--accent)">
            Resume
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-(--foreground) sm:text-5xl">
            Om<span className="text-(--secondary)"> Baisane</span>
          </h1>

          <p className="mt-4 text-lg font-medium text-(--accent)">
            Full-Stack & AI Developer
          </p>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-(--muted) sm:text-base">
            Explore my technical skills, development projects and professional
            journey in my latest resume.
          </p>
        </header>

        <section
          aria-label="Resume document"
          className="overflow-hidden rounded-3xl border border-(--border) bg-(--surface)"
        >
          <div className="relative flex flex-col items-center px-6 py-12 text-center sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-(--accent) opacity-[0.07] blur-3xl"
            />

            <div className="relative flex size-20 items-center justify-center rounded-2xl border border-(--border) bg-(--background) text-(--accent) shadow-lg sm:size-24">
              <PortfolioIcon name="file-pdf" size={46} weight="regular" />
            </div>

            <h2 className="relative mt-7 text-xl font-bold text-(--foreground) sm:text-2xl">
              Om-Baisane-Resume.pdf
            </h2>

            <p className="relative mt-3 max-w-md text-sm leading-7 text-(--muted)">
              My professional resume, covering my development skills, technical
              projects, education and experience.
            </p>

            <div className="relative mt-5 flex flex-wrap justify-center gap-2">
              <span className="rounded-full border border-(--border) bg-(--background) px-3 py-1.5 text-xs text-(--muted)">
                PDF Document
              </span>
              <span className="rounded-full border border-(--border) bg-(--background) px-3 py-1.5 text-xs text-(--muted)">
                Latest Resume
              </span>
            </div>

            <div className="relative mt-9 w-full">
              <ResumeActions />
            </div>
          </div>
        </section>

        <p className="mt-7 text-center text-xs leading-6 text-(--muted)">
          For the best viewing experience, open the PDF in your browser or
          download it to your device.
        </p>
      </div>
    </main>
  );
}

