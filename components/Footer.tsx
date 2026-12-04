"use client";

import React from "react";
import { ArrowUp, Github, Linkedin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GeeksforGeeksIcon, LeetCodeIcon } from "./SocialIcons";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border-subtle bg-bg-secondary/50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-5 lg:gap-4">
          {/* Brand & Tagline */}
          <div className="text-center lg:text-left space-y-1 shrink-0">
            <p className="font-mono text-sm font-bold text-text-primary whitespace-nowrap">
              {portfolioData.personal.monogram}{" "}
              <span className="font-sans font-semibold text-text-secondary">
                · {portfolioData.personal.name}
              </span>
            </p>
            <p className="text-xs text-text-muted">
              © {new Date().getFullYear()} {portfolioData.personal.name}
            </p>
          </div>

          {/* Quick Nav */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap justify-center gap-x-3.5 xl:gap-x-5 gap-y-2 text-xs font-medium text-text-secondary"
          >
            {portfolioData.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap hover:text-accent-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={portfolioData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-lg text-text-muted hover:text-accent-primary hover:bg-bg-elevated transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            {portfolioData.socials.linkedin ? (
              <a
                href={portfolioData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-lg text-text-muted hover:text-accent-primary hover:bg-bg-elevated transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            ) : (
              <button
                type="button"
                disabled
                aria-label="LinkedIn (profile link coming soon)"
                title="LinkedIn — profile link coming soon"
                className="p-2 rounded-lg text-text-muted opacity-50 cursor-not-allowed"
              >
                <Linkedin className="w-4 h-4" />
              </button>
            )}
            {portfolioData.socials.leetcode ? (
              <a
                href={portfolioData.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="p-2 rounded-lg text-text-muted hover:text-accent-primary hover:bg-bg-elevated transition-colors"
              >
                <LeetCodeIcon className="w-4 h-4" />
              </a>
            ) : (
              <button
                type="button"
                disabled
                aria-label="LeetCode (profile link coming soon)"
                title="LeetCode — profile link coming soon"
                className="p-2 rounded-lg text-text-muted opacity-50 cursor-not-allowed"
              >
                <LeetCodeIcon className="w-4 h-4" />
              </button>
            )}
            <a
              href={portfolioData.socials.geeksforgeeks}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GeeksforGeeks"
              className="p-2 rounded-lg text-text-muted hover:text-accent-primary hover:bg-bg-elevated transition-colors"
            >
              <GeeksforGeeksIcon className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="ml-1.5 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 border border-border-subtle bg-bg-primary text-text-secondary hover:text-text-primary hover:border-accent-primary/50 transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
