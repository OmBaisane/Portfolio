"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { KeyboardEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from "./ThemeProvider";

import {
  MagnifyingGlass,
  Moon,
  Sun,
  List,
  X,
  ArrowUpRight,
  FilePdf,
} from "@phosphor-icons/react";

const sectionLinks = [
  { label: "Home", href: "/#home", searchLabel: "Home section" },
  { label: "Projects", href: "/#projects", searchLabel: "Projects section" },
  { label: "Skills", href: "/#skills", searchLabel: "Skills section" },
  { label: "About", href: "/#about", searchLabel: "About section" },
  { label: "Journey", href: "/#journey", searchLabel: "Journey section" },
  { label: "Contact", href: "/#contact", searchLabel: "Contact section" },
];

const pageLinks = [
  { label: "About Page", href: "/about", searchLabel: "About page" },
  { label: "Contact Page", href: "/contact", searchLabel: "Contact page" },
  { label: "Resume", href: "/resume", searchLabel: "Resume page" },
];

const focusStyles =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)";

const activeStyles = "bg-(--surface) text-(--foreground)";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const { theme, toggleTheme } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeSection, setActiveSection] = useState("home");

  const searchInputRef = useRef<HTMLInputElement>(null);
  const paletteTriggerRef = useRef<HTMLElement | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const closeOverlays = useCallback(() => {
    setMenuOpen(false);
    setPaletteOpen(false);
    setSearch("");
    setSelectedIndex(0);
  }, []);

  const openPalette = useCallback(() => {
    paletteTriggerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    setMenuOpen(false);
    setSearch("");
    setSelectedIndex(0);
    setPaletteOpen(true);
  }, []);

  const allLinks = useMemo(
    () => [
      ...sectionLinks.map((link) => ({
        ...link,
        type: "Section",
      })),
      ...pageLinks.map((link) => ({
        ...link,
        type: "Page",
      })),
    ],
    [],
  );

  const filteredLinks = allLinks.filter((link) => {
    const query = search.trim().toLowerCase();

    return (
      link.label.toLowerCase().includes(query) ||
      link.searchLabel.toLowerCase().includes(query)
    );
  });

  // Lock background scrolling while overlays are open.
  useEffect(() => {
    if (!menuOpen && !paletteOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen, paletteOpen]);

  // Observe the currently visible homepage section.
  useEffect(() => {
    if (pathname !== "/") return;

    const sections = sectionLinks
      .map((link) => document.getElementById(link.href.split("#")[1]))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.2, 0.5, 1],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [pathname]);

  // Command palette focus management.
  useEffect(() => {
    if (!paletteOpen) return;

    searchInputRef.current?.focus();

    return () => {
      if (paletteTriggerRef.current?.isConnected) {
        paletteTriggerRef.current.focus();
      }
    };
  }, [paletteOpen]);

  // Global keyboard shortcuts.
  useEffect(() => {
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();

        if (paletteOpen) {
          closeOverlays();
        } else {
          openPalette();
        }

        return;
      }

      if (event.key === "Escape") {
        closeOverlays();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeOverlays, openPalette, paletteOpen]);

  const handleSearchKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();

      setSelectedIndex((current) =>
        filteredLinks.length === 0 ? 0 : (current + 1) % filteredLinks.length,
      );
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      setSelectedIndex((current) =>
        filteredLinks.length === 0
          ? 0
          : (current - 1 + filteredLinks.length) % filteredLinks.length,
      );
    }

    if (event.key === "Enter") {
      event.preventDefault();

      const selectedLink = filteredLinks[selectedIndex];

      if (selectedLink) {
        closeOverlays();
        router.push(selectedLink.href);
      }
    }
  };

  const handleDialogKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;

    const focusableElements = event.currentTarget.querySelectorAll<HTMLElement>(
      'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
    );

    if (!focusableElements.length) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setSelectedIndex(0);
  };

  const isSectionActive = (href: string) => {
    const sectionId = href.split("#")[1];

    return pathname === "/" && activeSection === sectionId;
  };

  const isPageActive = (href: string) => {
    return pathname === href;
  };

  const navLinkClass = (active: boolean) =>
    `rounded-xl px-3 py-2 text-sm transition-colors ${
      active ? activeStyles : "text-(--muted) hover:text-(--foreground)"
    } ${focusStyles}`;

  return (
    <>
      <motion.nav
        initial={shouldReduceMotion ? false : { y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.4,
          ease: "easeOut",
        }}
        aria-label="Main navigation"
        className="fixed left-0 top-0 z-50 w-full border-b backdrop-blur-xl"
        style={{
          background: "color-mix(in srgb, var(--background) 85%, transparent)",
          borderColor: "var(--border)",
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 lg:px-10">
          {/* Brand */}
          <Link
            href="/#home"
            onClick={closeOverlays}
            aria-label="Om Baisane - Home"
            className={`shrink-0 text-lg font-bold tracking-tight text-(--foreground) sm:text-xl ${focusStyles}`}
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Om<span className="text-(--secondary)">Baisane</span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            {sectionLinks.slice(1).map((item) => (
              <Link
                key={item.label}
                href={item.href}
                aria-current={
                  isSectionActive(item.href) ? "location" : undefined
                }
                className={navLinkClass(isSectionActive(item.href))}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/resume"
              aria-current={isPageActive("/resume") ? "page" : undefined}
              className={`inline-flex items-center gap-2 rounded-xl border border-(--primary) bg-(--primary) px-3 py-2 text-sm font-medium text-(--background) shadow-md shadow-(--primary)/15 transition-all hover:brightness-110 ${focusStyles}`}
            >
              <FilePdf size={17} aria-hidden="true" />
              <span>Resume</span>
            </Link>

            <button
              type="button"
              onClick={openPalette}
              aria-label="Open command palette"
              title="Command palette (Ctrl+K)"
              className={`hidden h-10 items-center gap-2 rounded-full border border-(--border) bg-(--surface) px-3 text-sm text-(--muted) transition-colors hover:text-(--foreground) sm:flex ${focusStyles}`}
            >
              <MagnifyingGlass size={17} aria-hidden="true" />
              <span>Search</span>
              <kbd className="rounded border border-(--border) px-1.5 py-0.5 text-xs">
                Ctrl K
              </kbd>
            </button>

            {/* Theme toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${
                theme === "dark" ? "light" : "dark"
              } mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className={`flex h-10 w-10 items-center justify-center rounded-full border border-(--border) bg-(--surface) text-(--accent) transition-transform hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none ${focusStyles}`}
            >
              {theme === "dark" ? (
                <Sun size={18} aria-hidden="true" />
              ) : (
                <Moon size={18} aria-hidden="true" />
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className={`flex h-10 w-10 items-center justify-center rounded-full border border-(--border) bg-(--surface) text-(--foreground) lg:hidden ${focusStyles}`}
            >
              {menuOpen ? (
                <X size={21} aria-hidden="true" />
              ) : (
                <List size={21} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        {menuOpen && (
          <div
            id="mobile-navigation"
            ref={mobileMenuRef}
            className="max-h-[calc(100dvh-64px)] overflow-y-auto overscroll-contain border-t border-(--border) bg-(--background) px-4 py-4 sm:px-6 lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              <p className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-(--muted)">
                Navigation
              </p>

              {sectionLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeOverlays}
                  aria-current={
                    isSectionActive(item.href) ? "location" : undefined
                  }
                  className={navLinkClass(isSectionActive(item.href))}
                >
                  {item.label}
                </Link>
              ))}

              <div className="my-2 border-t border-(--border)" />

              <p className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-(--muted)">
                Pages
              </p>

              {pageLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeOverlays}
                  aria-current={isPageActive(item.href) ? "page" : undefined}
                  className={navLinkClass(isPageActive(item.href))}
                >
                  {item.label}
                </Link>
              ))}

              <button
                type="button"
                onClick={openPalette}
                className={`mt-2 flex items-center gap-3 rounded-xl border border-(--border) px-4 py-3 text-left text-sm text-(--accent) transition-colors hover:bg-(--surface) ${focusStyles}`}
              >
                <MagnifyingGlass size={18} aria-hidden="true" />
                Open Command Palette
              </button>
            </div>
          </div>
        )}
      </motion.nav>

      {/* Command Palette */}
      {paletteOpen && (
        <div
          className="fixed inset-0 z-60 flex items-start justify-center overflow-y-auto bg-black/60 px-4 py-[12vh] backdrop-blur-sm sm:py-[15vh]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeOverlays();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="command-palette-title"
            onKeyDown={handleDialogKeyDown}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-(--border) bg-(--surface) shadow-2xl"
          >
            <div className="border-b border-(--border) p-4">
              <h2
                id="command-palette-title"
                className="mb-3 text-sm font-semibold text-(--foreground)"
              >
                Navigate to
              </h2>

              <input
                ref={searchInputRef}
                type="text"
                value={search}
                onChange={(event) => handleSearchChange(event.target.value)}
                onKeyDown={handleSearchKeyDown}
                placeholder="Search sections or pages..."
                aria-label="Search navigation sections and pages"
                aria-controls="command-palette-results"
                aria-activedescendant={
                  filteredLinks[selectedIndex]
                    ? `command-result-${selectedIndex}`
                    : undefined
                }
                className="w-full rounded-xl border border-(--border) bg-(--background) px-4 py-3 text-sm text-(--foreground) outline-none placeholder:text-(--muted) focus:border-(--accent) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
              />
            </div>

            <div
              id="command-palette-results"
              className="max-h-80 overflow-y-auto overscroll-contain p-2"
            >
              {filteredLinks.length > 0 ? (
                filteredLinks.map((link, index) => (
                  <Link
                    id={`command-result-${index}`}
                    key={link.href}
                    href={link.href}
                    onMouseEnter={() => setSelectedIndex(index)}
                    onClick={closeOverlays}
                    aria-current={selectedIndex === index ? "true" : undefined}
                    className={`block rounded-xl px-4 py-3 text-sm transition-colors ${
                      selectedIndex === index
                        ? "bg-(--background) text-(--foreground)"
                        : "text-(--muted) hover:bg-(--background) hover:text-(--foreground)"
                    } ${focusStyles}`}
                  >
                    <span>{link.searchLabel}</span>

                    <span className="float-right text-xs text-(--muted)">
                      {link.type}
                      <ArrowUpRight
                        size={16}
                        className="ml-2 inline text-(--accent)"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                ))
              ) : (
                <p className="px-4 py-6 text-center text-sm text-(--muted)">
                  No matching sections or pages found.
                </p>
              )}
            </div>

            <div className="border-t border-(--border) px-4 py-3 text-xs text-(--muted)">
              ↑ ↓ Navigate · Enter Select · ESC Close
            </div>
          </div>
        </div>
      )}
    </>
  );
}
