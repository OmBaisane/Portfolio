"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "./ThemeProvider";

import {
  MagnifyingGlass,
  Moon,
  Sun,
  List,
  X,
  ArrowUpRight,
} from "@phosphor-icons/react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [search, setSearch] = useState("");

  const closeOverlays = useCallback(() => {
    setMenuOpen(false);
    setPaletteOpen(false);
    setSearch("");
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMenuOpen(false);
        setPaletteOpen((open) => !open);
      }

      if (event.key === "Escape") {
        closeOverlays();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeOverlays]);

  const filteredLinks = navLinks.filter((link) =>
    link.label.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed left-0 top-0 z-50 w-full border-b backdrop-blur-xl"
        style={{
          background: "color-mix(in srgb, var(--background) 85%, transparent)",
          borderColor: "var(--border)",
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <a
            href="#home"
            onClick={closeOverlays}
            aria-label="Om Baisane - Home"
            className="text-xl font-bold tracking-tight text-(--foreground)"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Om<span className="text-(--secondary)">Baisane</span>
          </a>

          <div className="hidden items-center gap-7 md:flex">
            {navLinks.slice(1).map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-(--muted) transition-colors hover:text-(--foreground)"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              title="Command palette (Ctrl+K)"
              className="hidden h-10 items-center gap-2 rounded-full border border-(--border) bg-(--surface) px-3 text-sm text-(--muted) transition-colors hover:text-(--foreground) sm:flex"
            >
              <MagnifyingGlass size={17} weight="regular" aria-hidden="true" />
              <span>Search</span>
              <kbd className="rounded border border-(--border) px-1.5 py-0.5 text-xs">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-(--border) bg-(--surface) text-(--accent) transition-transform hover:scale-105"
            >
              {theme === "dark" ? (
                <Sun size={18} weight="regular" aria-hidden="true" />
              ) : (
                <Moon size={18} weight="regular" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-(--border) bg-(--surface) text-(--foreground) md:hidden"
            >
              <span className="text-xl" aria-hidden="true">
                {menuOpen ? (
                  <X size={21} weight="regular" aria-hidden="true" />
                ) : (
                  <List size={21} weight="regular" aria-hidden="true" />
                )}
              </span>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-(--border) bg-(--background) px-6 py-4 md:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={closeOverlays}
                  className="rounded-xl px-4 py-3 text-sm text-(--muted) transition-colors hover:bg-(--surface) hover:text-(--foreground)"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setPaletteOpen(true);
                }}
                className="mt-2 rounded-xl border border-(--border) px-4 py-3 text-left text-sm text-(--accent)"
              >
                Open Command Palette · Ctrl K
              </button>
            </div>
          </div>
        )}
      </motion.nav>

      {paletteOpen && (
        <div
          className="fixed inset-0 z-60 flex items-start justify-center bg-black/60 px-4 pt-[15vh] backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeOverlays();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="command-palette-title"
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
                autoFocus
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search sections..."
                aria-label="Search navigation sections"
                className="w-full rounded-xl border border-(--border) bg-(--background) px-4 py-3 text-sm text-(--foreground) outline-none placeholder:text-(--muted) focus:border-(--accent)"
              />
            </div>

            <div className="max-h-64 overflow-y-auto p-2">
              {filteredLinks.length > 0 ? (
                filteredLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={closeOverlays}
                    className="block rounded-xl px-4 py-3 text-sm text-(--muted) transition-colors hover:bg-(--background) hover:text-(--foreground)"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={16}
                      weight="regular"
                      className="float-right text-(--accent)"
                      aria-hidden="true"
                    />
                  </a>
                ))
              ) : (
                <p className="px-4 py-6 text-center text-sm text-(--muted)">
                  No matching sections found.
                </p>
              )}
            </div>

            <div className="border-t border-(--border) px-4 py-3 text-xs text-(--muted)">
              ESC to close
            </div>
          </div>
        </div>
      )}
    </>
  );
}
