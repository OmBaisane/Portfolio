import Link from "next/link";
import { House } from "@phosphor-icons/react/dist/ssr";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-(--background) px-5 py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--primary)/10 blur-[100px]"
      />

      <section className="relative z-10 mx-auto w-full max-w-xl text-center">
        <h1 className="bg-linear-to-r from-(--primary) via-(--secondary) to-(--accent) bg-clip-text text-8xl font-bold tracking-tighter text-transparent sm:text-9xl">
          404
        </h1>

        <h2 className="mt-6 text-2xl font-bold text-(--foreground) sm:text-3xl">
          Lost in the digital space?
        </h2>

        <p className="mx-auto mt-4 max-w-md text-base leading-7 text-(--muted)">
          The page you&apos;re looking for doesn&apos;t exist or may have been
          moved. Let&apos;s get you back on track.
        </p>

        <div className="mt-9 flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-(--primary) bg-(--primary) px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-(--primary)/20 transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-(--primary)/30"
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
