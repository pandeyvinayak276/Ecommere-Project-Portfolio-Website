"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Binary, Code2, GitBranch, Trophy } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GeeksforGeeksIcon, LeetCodeIcon } from "./SocialIcons";

const platformMeta: Record<
  string,
  { icon: React.ReactNode; badgeClass: string }
> = {
  LeetCode: {
    icon: <LeetCodeIcon className="w-5 h-5" />,
    badgeClass:
      "bg-amber-500/15 text-amber-500 dark:text-amber-300 border-amber-500/30",
  },
  GeeksforGeeks: {
    icon: <GeeksforGeeksIcon className="w-5 h-5" />,
    badgeClass:
      "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30",
  },
  "GitHub DSA Vault": {
    icon: <GitBranch className="w-5 h-5" />,
    badgeClass:
      "bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/30",
  },
};

export function DsaSection() {
  return (
    <section id="dsa" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="glass-panel rounded-3xl p-6 sm:p-10 relative overflow-hidden"
        >
          {/* Decorative glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-accent-primary/15 blur-3xl"
          />

          <div className="relative z-10 grid lg:grid-cols-12 gap-10 items-start">
            {/* Left: Narrative + Core DSA Strengths */}
            <div className="lg:col-span-7 min-w-0 space-y-6">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent-primary font-semibold">
                  <Binary className="w-4 h-4" />
                  {portfolioData.dsaProfile.eyebrow}
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
                  {portfolioData.dsaProfile.heading}
                </h2>
                <p className="text-base text-text-secondary leading-relaxed">
                  {portfolioData.dsaProfile.summary}
                </p>
              </div>

              {/* Core Strengths Grid */}
              <div className="grid sm:grid-cols-2 gap-3">
                {portfolioData.dsaProfile.coreStrengths.map((strength) => (
                  <div
                    key={strength.topic}
                    className="p-4 rounded-2xl bg-bg-primary/65 border border-border-subtle hover:border-accent-primary/40 transition-colors"
                  >
                    <div className="flex items-center gap-2 font-semibold text-sm text-text-primary">
                      <Code2 className="w-4 h-4 text-accent-primary shrink-0" />
                      <span>{strength.topic}</span>
                    </div>
                    <p className="text-xs text-text-muted mt-1.5 leading-relaxed">
                      {strength.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-1">
                <a
                  href={portfolioData.socials.dsaRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-accent-primary text-slate-950 hover:opacity-90 transition-opacity shadow-md shadow-accent-primary/15"
                >
                  <Trophy className="w-4 h-4" />
                  <span>Explore Java DSA Repository</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right: Coding Platform Cards */}
            <div className="lg:col-span-5 min-w-0 space-y-4">
              {portfolioData.dsaProfile.platforms.map((platform, idx) => {
                const meta = platformMeta[platform.name] ?? {
                  icon: <Code2 className="w-5 h-5" />,
                  badgeClass:
                    "bg-accent-primary/15 text-accent-primary border-accent-primary/30",
                };
                const cardContent = (
                  <>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-2.5 rounded-xl border ${meta.badgeClass}`}
                        >
                          {meta.icon}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-base font-bold text-text-primary group-hover:text-accent-primary transition-colors">
                              {platform.name}
                            </h3>
                            {platform.url && (
                              <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-accent-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            )}
                          </div>
                          <p className="text-xs font-mono text-text-muted">
                            {platform.handle}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-mono font-semibold border shrink-0 whitespace-nowrap ${meta.badgeClass}`}
                      >
                        {platform.stat}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-text-secondary mt-3">
                      {platform.highlight}
                    </p>
                  </>
                );

                return platform.url ? (
                  <motion.a
                    key={platform.name}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.35, delay: idx * 0.08 }}
                    className="group block p-5 rounded-2xl glass-card"
                  >
                    {cardContent}
                  </motion.a>
                ) : (
                  <motion.div
                    key={platform.name}
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.35, delay: idx * 0.08 }}
                    className="block p-5 rounded-2xl glass-card"
                  >
                    {cardContent}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
