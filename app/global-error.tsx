"use client";

import "./globals.css";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-(--background) px-5 py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--primary)/10 blur-[100px]"
          />

          <section className="relative z-10 mx-auto w-full max-w-xl text-center">
            <p className="text-sm font-semibold tracking-[0.25em] text-(--secondary)">
              APPLICATION ERROR
            </p>

            <h1 className="mt-5 bg-linear-to-r from-(--primary) via-(--secondary) to-(--accent) bg-clip-text text-7xl font-bold tracking-tighter text-transparent sm:text-8xl">
              Sorry!
            </h1>

            <h2 className="mt-6 text-2xl font-bold text-(--foreground) sm:text-3xl">
              Something went wrong.
            </h2>

            <p className="mx-auto mt-4 max-w-md text-base leading-7 text-(--muted)">
              The application encountered an unexpected problem. Please try
              reloading this page.
            </p>

            <button
              type="button"
              onClick={() => reset()}
              className="mt-9 inline-flex items-center gap-2 rounded-xl border border-(--primary) bg-(--primary) px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-(--primary)/20 transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)"
            >
              Try Again
            </button>

            <p className="mt-12 text-xs tracking-wide text-(--muted)">
              BUILD. INNOVATE. CREATE.
            </p>
          </section>
        </main>
      </body>
    </html>
  );
}
