"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Printer,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const handleDownloadPrintable = () => {
    const { personal, resume, education, skills, socials } = portfolioData;
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${personal.name} - Resume</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #0f172a; max-width: 820px; margin: 32px auto; padding: 0 24px; line-height: 1.5; }
    h1 { margin: 0 0 4px; font-size: 26px; }
    .meta { color: #475569; font-size: 13px; margin-bottom: 18px; }
    h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.08em; color: #0284c7; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 20px; }
    ul { padding-left: 18px; margin: 8px 0; }
    li { margin-bottom: 5px; font-size: 14px; }
    p { font-size: 14px; margin: 6px 0; }
    .entry-head { display: flex; justify-content: space-between; font-weight: 600; font-size: 14px; margin-top: 8px; }
    @media print { body { margin: 0; } }
  </style>
</head>
<body>
  <h1>${personal.name}</h1>
  <div class="meta">${personal.staticSubtitle} · ${personal.email} · ${socials.github}</div>
  <h2>Summary</h2>
  <p>${resume.summary}</p>
  <h2>Education & Certifications</h2>
  ${education
    .map(
      (ed) =>
        `<div class="entry-head"><span>${ed.title} — ${ed.institution}</span><span>${ed.period}</span></div><p>${ed.description}</p>`
    )
    .join("")}
  <h2>Technical Skills</h2>
  ${skills
    .map(
      (cat) =>
        `<p><strong>${cat.title}:</strong> ${cat.items.map((i) => i.name).join(", ")}</p>`
    )
    .join("")}
  <h2>Key Projects & Achievements</h2>
  <ul>${resume.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>
  <script>window.onload = () => { window.print(); };</script>
</body>
</html>`;

    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (!win) {
      const a = document.createElement("a");
      a.href = url;
      a.download = `${personal.name.replace(/\s+/g, "_")}_Resume.html`;
      a.click();
    }
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl bg-bg-secondary border border-border-strong shadow-2xl"
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 bg-bg-secondary/95 backdrop-blur-md border-b border-border-subtle">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="p-2 rounded-lg bg-accent-primary/15 text-accent-primary shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h2
                    id="resume-modal-title"
                    className="text-sm sm:text-lg font-semibold text-text-primary truncate"
                  >
                    Resume — {portfolioData.personal.name}
                  </h2>
                  <p className="text-xs text-text-muted truncate">
                    B.Tech CSE (AI &amp; ML) · Sanskriti University
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleDownloadPrintable}
                  aria-label="Print or save resume as PDF"
                  className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap bg-accent-primary text-slate-950 hover:opacity-90 transition-opacity"
                >
                  <Printer className="w-4 h-4 shrink-0" />
                  <span className="sm:hidden">Save PDF</span>
                  <span className="hidden sm:inline">Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-elevated transition-colors shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Resume Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-5 border-b border-border-subtle">
                <div>
                  <h3 className="text-2xl font-bold text-text-primary">
                    {portfolioData.personal.name}
                  </h3>
                  <p className="text-sm text-accent-primary font-medium mt-0.5">
                    {portfolioData.personal.staticSubtitle}
                  </p>
                </div>
                <div className="flex flex-col gap-1 text-xs text-text-secondary">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-accent-primary" />
                    {portfolioData.personal.email}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-accent-primary" />
                    {portfolioData.personal.location}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-accent-primary mb-2">
                  Profile Summary
                </h4>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {portfolioData.resume.summary}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-accent-primary mb-3">
                  Education & Certifications
                </h4>
                <div className="space-y-3">
                  {portfolioData.education.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-bg-elevated/60 border border-border-subtle"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 font-semibold text-sm text-text-primary">
                          <GraduationCap className="w-4 h-4 text-accent-primary shrink-0" />
                          <span>{item.title}</span>
                        </div>
                        <span className="text-xs font-mono text-text-muted">
                          {item.period}
                        </span>
                      </div>
                      <p className="text-xs text-accent-secondary mt-1">
                        {item.institution} · {item.badge}
                      </p>
                      <p className="text-xs text-text-secondary mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-accent-primary mb-2.5">
                  Core Engineering Highlights
                </h4>
                <ul className="space-y-2">
                  {portfolioData.resume.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-text-secondary"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent-glow shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-accent-primary mb-2.5">
                  Technical Stack
                </h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {portfolioData.skills.map((cat) => (
                    <div
                      key={cat.id}
                      className="p-3 rounded-xl bg-bg-elevated/50 border border-border-subtle"
                    >
                      <p className="text-xs font-semibold text-text-primary mb-1.5">
                        {cat.title}
                      </p>
                      <p className="text-xs text-text-muted leading-relaxed">
                        {cat.items.map((item) => item.name).join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-text-muted">
                  Tip: Place your static PDF in{" "}
                  <code className="font-mono text-text-secondary">
                    public/Vinayak_Pandey_Resume.pdf
                  </code>{" "}
                  or use Print / Save PDF above.
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href={portfolioData.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-accent-primary transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    GitHub Profile
                  </a>
                  <button
                    type="button"
                    onClick={handleDownloadPrintable}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-primary hover:underline"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Export PDF
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
