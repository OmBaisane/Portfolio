"use client";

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
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--accent)]";

export default function Footer() {
  return (
    <footer className="border-t border-(--border) px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <a
            href="#home"
            className={`text-lg font-bold tracking-tight text-(--foreground) ${focusStyles}`}
          >
            Om<span className="text-(--secondary)">Baisane</span>
          </a>

          <p className="mt-2 text-xs text-(--muted)">
            © {new Date().getFullYear()} Om Baisane. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={
                link.href.startsWith("mailto:")
                  ? undefined
                  : "noopener noreferrer"
              }
              className={`text-sm text-(--muted) transition-colors hover:text-(--accent) ${focusStyles}`}
            >
              <span className="inline-flex items-center gap-2">
                <link.icon
                  size={17}
                  weight={link.label === "Email" ? "regular" : "fill"}
                  aria-hidden="true"
                />
                {link.label}
              </span>
            </a>
          ))}
        </div>
      </div>

      <p className="mt-7 text-center text-xs text-(--muted)">
        Built with Next.js, TypeScript & Tailwind CSS
      </p>
    </footer>
  );
}
