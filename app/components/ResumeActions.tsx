"use client";

import { useRef } from "react";
import { DownloadSimple, ArrowSquareOut, Printer } from "@phosphor-icons/react";

const actionStyles =
  "motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)";

export default function ResumeActions() {
  const printFrameRef = useRef<HTMLIFrameElement>(null);

  const handlePrint = () => {
    const frame = printFrameRef.current;

    if (!frame) return;

    const printPdf = () => {
      try {
        frame.contentWindow?.focus();
        frame.contentWindow?.print();
      } catch {
        window.open("/resume.pdf", "_blank", "noopener,noreferrer");
      }
    };

    if (frame.contentDocument?.readyState === "complete") {
      printPdf();
    } else {
      frame.onload = printPdf;
    }
  };

  return (
    <div className="flex flex-wrap justify-center gap-3">
      <a
        href="/resume.pdf"
        download="Om-Baisane-Resume.pdf"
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
        onClick={handlePrint}
        className={`inline-flex items-center justify-center gap-2 rounded-xl border border-(--border) bg-(--surface) px-5 py-3 text-sm font-semibold text-(--foreground) transition-all hover:border-(--accent) hover:bg-(--background) ${actionStyles}`}
      >
        <Printer size={18} aria-hidden="true" />
        Print Resume
      </button>

      <iframe
        ref={printFrameRef}
        src="/resume.pdf"
        title="Resume print frame"
        aria-hidden="true"
        tabIndex={-1}
        className="pointer-events-none fixed -left-2499.75 top-0 h-px w-px border-0"
      />
    </div>
  );
}
