"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, ExternalLink, Github, Sparkles } from "lucide-react";
import {
  portfolioData,
  ProjectCategory,
  ProjectItem,
} from "@/data/portfolio";
import { ProjectPreviewBanner } from "./ProjectPreviewBanner";
import { CaseStudyModal } from "./CaseStudyModal";

const categories: ProjectCategory[] = [
  "All",
  "AI / ML",
  "Web Dev",
  "Java / Algorithms",
];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects =
    selectedCategory === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter(
          (project) => project.category === selectedCategory
        );

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div className="space-y-3 max-w-2xl">
            <span className="inline-block font-mono text-xs uppercase tracking-widest text-accent-primary font-semibold">
              Featured Projects
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
              Engineered Systems & Interactive Builds
            </h2>
            <p className="text-base text-text-secondary">
              Production-minded applications spanning algorithmic sports
              analytics, ML-assisted e-commerce, and interactive search
              visualizers.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap gap-2"
          >
            {categories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                    isSelected
                      ? "bg-accent-primary text-slate-950 font-semibold shadow-sm"
                      : "bg-bg-secondary/80 border border-border-subtle text-text-secondary hover:text-text-primary hover:border-accent-primary/40"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Project Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="glass-card rounded-2xl flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <ProjectPreviewBanner
                    previewType={project.previewType}
                    gradient={project.gradient}
                  />

                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-accent-primary/10 text-accent-primary border border-accent-primary/20">
                        {project.category}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-text-primary leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-sm text-text-secondary mt-2 leading-relaxed line-clamp-3">
                        {project.summary}
                      </p>
                    </div>

                    {/* Key Technical Highlight Callout */}
                    <div className="p-3 rounded-xl bg-bg-elevated/80 border border-border-subtle">
                      <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-accent-glow mb-1">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Key Technical Highlight</span>
                      </div>
                      <p className="text-xs text-text-secondary leading-relaxed">
                        {project.technicalHighlight}
                      </p>
                    </div>

                    {/* Tech Stack Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-bg-primary/80 text-text-muted border border-border-subtle"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="px-5 py-4 border-t border-border-subtle bg-bg-elevated/30 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap bg-accent-primary text-slate-950 hover:opacity-90 transition-opacity"
                    >
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      <span>Live Demo</span>
                    </a>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap border border-border-strong text-text-primary hover:border-accent-primary/50 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5 shrink-0" />
                      <span>Code</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveCaseStudy(project)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap text-accent-primary hover:bg-accent-primary/10 transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span>Case Study</span>
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <CaseStudyModal
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
      />
    </section>
  );
}
