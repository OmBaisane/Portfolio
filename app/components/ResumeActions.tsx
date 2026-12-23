"use client";

import { DownloadSimple, ArrowSquareOut, Printer } from "@phosphor-icons/react";

const actionStyles =
  "motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--accent)]";

export default function ResumeActions() {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href="/resume.pdf"
        download
        className={`inline-flex items-center justify-center gap-2 rounded-xl border border-(--primary) bg-(--primary) px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-(--primary)/20 transition-all duration-300 hover:brightness-110 hover:shadow-(--primary)/30 ${actionStyles}`}
      >
        <DownloadSimple size={18} aria-hidden="true" />
        Download Resume
      </a>

      <a
        href="/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2 rounded-xl border border-(--border) bg-(--surface) px-5 py-3 text-sm font-semibold text-(--foreground) transition-all hover:border-(--accent) hover:bg-(--background) ${actionStyles}`}
      >
        <ArrowSquareOut size={18} aria-hidden="true" />
        Open PDF
      </a>

      <button
        type="button"
        onClick={() => window.print()}
        className={`inline-flex items-center justify-center gap-2 rounded-xl border border-(--border) bg-(--surface) px-5 py-3 text-sm font-semibold text-(--foreground) transition-all hover:border-(--accent) hover:bg-(--background) ${actionStyles}`}
      >
        <Printer size={18} aria-hidden="true" />
        Print Resume
      </button>
    </div>
  );
}
