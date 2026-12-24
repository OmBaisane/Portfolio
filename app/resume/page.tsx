import type { Metadata } from "next";
import ResumeActions from "../components/ResumeActions";

export const metadata: Metadata = {
  title: "Resume | Om Baisane",
  description: "View or download Om Baisane's resume in PDF format.",
};

export default function ResumePage() {
  return (
    <main className="min-h-screen px-5 pb-20 pt-32 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <header className="mb-10 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-(--accent)">
            Resume
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-(--foreground) sm:text-5xl">
            Om<span className="text-(--secondary)"> Baisane</span>
          </h1>

          <p className="mt-4 text-lg font-medium text-(--accent)">
            Full-Stack & AI Developer
          </p>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-(--muted)">
            View my resume or download the PDF for a detailed overview of my
            professional profile and experience.
          </p>

          <div className="mt-7 flex justify-center">
            <ResumeActions />
          </div>
        </header>

        <section aria-label="Resume PDF preview">
          <div className="overflow-hidden rounded-2xl border border-(--border) bg-(--surface)">
            <iframe
              src="/resume.pdf"
              title="Om Baisane Resume PDF"
              className="h-[75vh] min-h-150 w-full"
            />
          </div>

          <p className="mt-4 text-center text-sm text-(--muted)">
            If the PDF preview is unavailable, use the download or open option
            above.
          </p>
        </section>
      </div>
    </main>
  );
}
