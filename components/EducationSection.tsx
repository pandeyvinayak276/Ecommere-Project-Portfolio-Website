"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function EducationSection() {
  return (
    <section id="education" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="space-y-3 max-w-2xl mb-12"
        >
          <span className="inline-block font-mono text-xs uppercase tracking-widest text-accent-primary font-semibold">
            Experience & Education
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
            Academic Foundation & Verified Credentials
          </h2>
          <p className="text-base text-text-secondary">
            Coursework and national certifications anchoring my computer science
            and AI/ML engineering journey.
          </p>
        </motion.div>

        {/* Vertical Timeline with Glowing Nodes */}
        <div className="relative pl-7 sm:pl-10 space-y-8 before:absolute before:left-[11px] sm:before:left-[15px] before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-accent-primary before:via-accent-secondary before:to-transparent">
          {portfolioData.education.map((entry, idx) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Glowing Node */}
              <span
                aria-hidden="true"
                className="absolute -left-[25px] sm:-left-[33px] top-6 flex h-5 w-5 items-center justify-center rounded-full bg-bg-primary border-2 border-accent-primary shadow-[0_0_16px_rgb(var(--accent-primary)/0.65)]"
              >
                <span className="h-2 w-2 rounded-full bg-accent-primary" />
              </span>

              <div className="glass-card rounded-2xl p-6 sm:p-7 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-accent-primary/10 text-accent-primary border border-accent-primary/20 mt-0.5">
                      {entry.type === "education" ? (
                        <GraduationCap className="w-5 h-5" />
                      ) : (
                        <Award className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-text-primary">
                        {entry.title}
                      </h3>
                      <p className="text-sm font-medium text-accent-primary mt-0.5">
                        {entry.institution}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-bg-elevated text-text-secondary border border-border-subtle">
                      {entry.period}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-accent-glow/15 text-accent-glow border border-accent-glow/30">
                      {entry.badge}
                    </span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                  {entry.description}
                </p>

                <div className="pt-1 flex flex-wrap gap-2">
                  {entry.highlights.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-xl text-xs font-medium bg-bg-elevated/80 text-text-primary border border-border-subtle"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
