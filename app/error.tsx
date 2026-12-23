"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ArrowClockwise, House } from "@phosphor-icons/react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-(--background) px-5 py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--primary)/10 blur-[100px]"
      />

      <section className="relative z-10 mx-auto w-full max-w-xl text-center">
        <p className="text-sm font-semibold tracking-[0.25em] text-(--secondary)">
          SOMETHING WENT WRONG
        </p>

        <h1 className="mt-5 bg-linear-to-r from-(--primary) via-(--secondary) to-(--accent) bg-clip-text text-7xl font-bold tracking-tighter text-transparent sm:text-8xl">
          Oops!
        </h1>

        <h2 className="mt-6 text-2xl font-bold text-(--foreground) sm:text-3xl">
          An unexpected error occurred.
        </h2>

        <p className="mx-auto mt-4 max-w-md text-base leading-7 text-(--muted)">
          Something didn&apos;t work as expected. You can try again or return to
          the homepage.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 rounded-xl border border-(--primary) bg-(--primary) px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-(--primary)/20 transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)"
          >
            <ArrowClockwise size={18} aria-hidden="true" />
            Try Again
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-(--border) px-6 py-3.5 text-sm font-semibold text-(--foreground) transition-all duration-300 hover:-translate-y-0.5 hover:border-(--primary) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)"
          >
            <House size={18} aria-hidden="true" />
            Back to Home
          </Link>
        </div>

        <p className="mt-12 text-xs tracking-wide text-(--muted)">
          BUILD. INNOVATE. CREATE.
        </p>
      </section>
    </main>
  );
}
