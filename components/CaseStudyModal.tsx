"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Cpu,
  ExternalLink,
  Github,
  Layers,
  ShieldCheck,
  X,
} from "lucide-react";
import { ProjectItem } from "@/data/portfolio";

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl bg-bg-secondary border border-border-strong shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-4 bg-bg-secondary/95 backdrop-blur-md border-b border-border-subtle">
              <div>
                <span className="inline-block font-mono text-[11px] uppercase tracking-wider text-accent-primary mb-1">
                  Engineering Case Study · {project.category}
                </span>
                <h2
                  id="case-study-title"
                  className="text-lg sm:text-xl font-bold text-text-primary"
                >
                  {project.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study modal"
                className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-elevated transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-accent-primary mb-2">
                  Problem & Motivation
                </h3>
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                  {project.caseStudy.problemStatement}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2.5">
                  <Layers className="w-4 h-4 text-accent-primary" />
                  <h3 className="text-xs font-mono uppercase tracking-wider text-accent-primary">
                    System Architecture
                  </h3>
                </div>
                <ul className="space-y-2">
                  {project.caseStudy.architecture.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-text-secondary"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent-primary shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2.5">
                  <ShieldCheck className="w-4 h-4 text-accent-glow" />
                  <h3 className="text-xs font-mono uppercase tracking-wider text-accent-glow">
                    Engineering Challenges & Solutions
                  </h3>
                </div>
                <ul className="space-y-2">
                  {project.caseStudy.challengesAndSolutions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-text-secondary"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent-glow shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Complexity Box */}
              <div className="p-4 sm:p-5 rounded-xl bg-bg-elevated/80 border border-border-subtle space-y-3">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-accent-secondary" />
                  <h3 className="text-xs font-mono uppercase tracking-wider text-accent-secondary">
                    Time & Space Complexity Analysis
                  </h3>
                </div>
                <div className="grid sm:grid-cols-2 gap-3 text-xs font-mono">
                  <div className="p-3 rounded-lg bg-bg-secondary border border-border-subtle">
                    <span className="text-text-muted block mb-1">
                      Time Complexity
                    </span>
                    <span className="text-text-primary font-semibold">
                      {project.caseStudy.complexityAnalysis.time}
                    </span>
                  </div>
                  <div className="p-3 rounded-lg bg-bg-secondary border border-border-subtle">
                    <span className="text-text-muted block mb-1">
                      Space Complexity
                    </span>
                    <span className="text-text-primary font-semibold">
                      {project.caseStudy.complexityAnalysis.space}
                    </span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-text-secondary">
                  <strong className="text-text-primary">Optimization: </strong>
                  {project.caseStudy.complexityAnalysis.optimizationNote}
                </p>
              </div>

              {/* Footer Actions */}
              <div className="pt-3 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-bg-elevated text-text-secondary border border-border-subtle"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-border-strong text-text-primary hover:border-accent-primary/50 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    Source Code
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-accent-primary text-slate-950 hover:opacity-90 transition-opacity"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
