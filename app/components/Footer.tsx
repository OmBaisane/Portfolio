"use client";

import Link from "next/link";
import {
  GithubLogo,
  LinkedinLogo,
  EnvelopeSimple,
} from "@phosphor-icons/react";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/OmBaisane",
    icon: GithubLogo,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/om-baisane-b96625346",
    icon: LinkedinLogo,
  },
  {
    label: "Email",
    href: "mailto:ombaisane29@gmail.com",
    icon: EnvelopeSimple,
  },
];

const focusStyles =
  "rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)";

export default function Footer() {
  return (
    <footer className="border-t border-(--border) px-5 py-10 sm:px-8 sm:py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-7 sm:flex-row sm:gap-6">
        <div className="text-center sm:text-left">
          <Link
            href="/"
            aria-label="Om Baisane — Homepage"
            className={`inline-block text-lg font-bold tracking-tight text-(--foreground) transition-colors hover:text-(--accent) ${focusStyles}`}
          >
            Om<span className="text-(--secondary)"> Baisane</span>
          </Link>

          <p className="mt-2 text-xs leading-5 text-(--muted)">
            © {new Date().getFullYear()} Om Baisane. All rights reserved.
          </p>
        </div>

        <nav aria-label="Social media links">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={
                    link.href.startsWith("mailto:") ? undefined : "_blank"
                  }
                  rel={
                    link.href.startsWith("mailto:")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  aria-label={
                    link.label === "Email"
                      ? "Send an email to Om Baisane"
                      : `Visit Om Baisane on ${link.label}`
                  }
                  className={`inline-flex items-center gap-2 text-sm font-medium text-(--muted) transition-colors duration-200 hover:text-(--accent) ${focusStyles}`}
                >
                  <link.icon size={18} weight="regular" aria-hidden="true" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-(--border) pt-5">
        <p className="text-center text-xs leading-6 text-(--muted)">
          Built with Next.js, TypeScript & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
