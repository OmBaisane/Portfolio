import Link from "next/link";
import type { Metadata } from "next";
import PortfolioIcon from "@/app/components/PortfolioIcon";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Om Baisane for junior full-stack, frontend and backend developer opportunities, professional discussions and collaborations.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | Om Baisane",
    description:
      "Contact Om Baisane for junior full-stack, frontend and backend developer opportunities, professional discussions and collaborations.",
    url: "/contact",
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
    title: "Contact | Om Baisane",
    description:
      "Contact Om Baisane for junior full-stack, frontend and backend developer opportunities, professional discussions and collaborations.",
    images: ["/og-image.jpg"],
  },
};

const contactMethods = [
  {
    title: "Email",
    description:
      "For job opportunities, interview discussions and professional communication.",
    value: "ombaisane29@gmail.com",
    href: "mailto:ombaisane29@gmail.com",
    external: false,
    icon: "envelope-simple",
  },
  {
    title: "LinkedIn",
    description:
      "Connect with me professionally and explore my development journey.",
    value: "Connect on LinkedIn",
    href: "https://www.linkedin.com/in/om-baisane-b96625346",
    external: true,
    icon: "linkedin-logo",
  },
  {
    title: "GitHub",
    description: "Explore my projects, repositories and development work.",
    value: "Visit GitHub Profile",
    href: "https://github.com/OmBaisane",
    external: true,
    icon: "github-logo",
  },
] as const;

export default function ContactPage() {
  return (
    <main className="min-h-screen px-5 pb-20 pt-32 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 rounded-sm text-sm font-medium text-(--muted) transition-colors hover:text-(--accent) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)"
        >
          <PortfolioIcon name="arrow-left" size={17} />
          Back to Portfolio
        </Link>

        <header className="mb-12 max-w-3xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-(--accent)">
            Contact
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-(--foreground) sm:text-5xl">
            Let&apos;s Start a Conversation
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-(--muted) sm:text-lg sm:leading-8">
            I&apos;m preparing for junior-level opportunities in full-stack,
            frontend and backend development. I&apos;m open to professional
            opportunities, technical discussions and meaningful collaborations.
            Feel free to reach out through any of the channels below.
          </p>
        </header>

        <section
          aria-label="Contact methods"
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {contactMethods.map((method) => (
            <article
              key={method.title}
              className="flex min-w-0 flex-col rounded-2xl border border-(--border) bg-(--surface) p-6 transition-colors duration-200 hover:border-(--accent)"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-(--border) bg-(--background) text-(--accent)">
                  <PortfolioIcon
                    name={method.icon}
                    size={23}
                    weight="regular"
                  />
                </div>

                <h2 className="text-lg font-semibold text-(--foreground)">
                  {method.title}
                </h2>
              </div>

              <p className="mt-5 flex-1 text-sm leading-7 text-(--muted)">
                {method.description}
              </p>

              <a
                href={method.href}
                target={method.external ? "_blank" : undefined}
                rel={method.external ? "noopener noreferrer" : undefined}
                className="mt-6 inline-flex w-fit max-w-full items-center gap-2 break-all text-sm font-semibold text-(--accent) transition-colors hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)"
              >
                {method.value}
                <PortfolioIcon name="arrow-up-right" size={16} />
              </a>
            </article>
          ))}
        </section>

        <div className="mt-12 border-t border-(--border) pt-7">
          <p className="text-sm leading-7 text-(--muted)">
            Thank you for visiting my portfolio. I look forward to connecting
            with you.
          </p>
        </div>
      </div>
    </main>
  );
}

