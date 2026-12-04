"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Menu, Moon, Sun, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";
import { ResumeModal } from "./ResumeModal";

export function Navbar() {
  const { theme, toggleTheme, mounted } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "glass-panel shadow-lg shadow-black/5"
            : "bg-bg-primary/70 backdrop-blur-md border-b border-transparent"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
        >
          {/* Left: Custom Monogram Logo */}
          <a
            href="#top"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary rounded-lg py-1"
            aria-label={`${portfolioData.personal.name} — Back to top`}
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 border border-accent-primary/40 group-hover:border-accent-primary transition-colors">
              <svg
                viewBox="0 0 32 32"
                className="w-5 h-5 text-accent-primary"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 9L13 23L20 9"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M21 23V9H25.5C27.433 9 29 10.567 29 12.5C29 14.433 27.433 16 25.5 16H21"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="font-mono text-sm sm:text-base font-bold tracking-tight text-text-primary group-hover:text-accent-primary transition-colors">
              {portfolioData.personal.monogram}
            </span>
          </a>

          {/* Center/Right: Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center gap-1">
            {portfolioData.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-bg-elevated/70 transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted
                  ? `Switch to ${theme === "dark" ? "light" : "dark"} mode`
                  : "Toggle color theme"
              }
              className="p-2.5 rounded-xl border border-border-subtle bg-bg-secondary/80 text-text-secondary hover:text-text-primary hover:border-accent-primary/50 transition-colors"
            >
              {mounted && theme === "light" ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-text-primary text-bg-primary hover:bg-accent-primary hover:text-slate-950 transition-colors shadow-sm"
            >
              <FileText className="w-4 h-4" />
              <span>Resume</span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden p-2.5 rounded-xl border border-border-subtle bg-bg-secondary/80 text-text-primary hover:border-accent-primary/50 transition-colors"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Slide-down Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: "easeInOut" }}
              className="lg:hidden overflow-hidden border-t border-border-subtle bg-bg-secondary/95 backdrop-blur-xl"
            >
              <div className="px-4 py-4 space-y-1">
                {portfolioData.navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-bg-elevated transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      setResumeOpen(true);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-accent-primary text-slate-950 hover:opacity-90 transition-opacity"
                  >
                    <FileText className="w-4 h-4" />
                    <span>View Resume</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
