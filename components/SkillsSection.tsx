"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cpu, Globe, Layers, Terminal } from "lucide-react";
import { portfolioData, SkillCategory } from "@/data/portfolio";

const categoryIcons: Record<string, React.ReactNode> = {
  languages: <Terminal className="w-4 h-4" />,
  aiml: <Cpu className="w-4 h-4" />,
  web: <Globe className="w-4 h-4" />,
  tools: <Layers className="w-4 h-4" />,
};

export function SkillsSection() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const tabs = [
    { id: "all", label: "All Skills" },
    ...portfolioData.skills.map((cat) => ({ id: cat.id, label: cat.title })),
  ];

  const visibleCategories: SkillCategory[] =
    activeTab === "all"
      ? portfolioData.skills
      : portfolioData.skills.filter((cat) => cat.id === activeTab);

  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div className="space-y-3 max-w-2xl">
            <span className="inline-block font-mono text-xs uppercase tracking-widest text-accent-primary font-semibold">
              Technical Skills Matrix
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
              Tools, Languages & AI Engineering Stack
            </h2>
            <p className="text-base text-text-secondary">
              A focused toolkit spanning object-oriented systems in Java, machine
              learning pipelines in Python, and full-stack web apps in TypeScript.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap gap-2"
          >
            {tabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                    isSelected
                      ? "bg-accent-primary text-slate-950 font-semibold shadow-sm"
                      : "bg-bg-secondary/80 border border-border-subtle text-text-secondary hover:text-text-primary hover:border-accent-primary/40"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Categorized Skill Cards */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => (
              <motion.div
                layout
                key={category.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="glass-card rounded-2xl p-6 sm:p-7 space-y-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-accent-primary/10 text-accent-primary border border-accent-primary/25">
                      {categoryIcons[category.id]}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-text-primary">
                        {category.title}
                      </h3>
                      <p className="text-xs text-text-muted">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-text-muted shrink-0 whitespace-nowrap">
                    {category.items.length} items
                  </span>
                </div>

                {/* Pill Badges with Devicons */}
                <div className="flex flex-wrap gap-2.5">
                  {category.items.map((skill) => (
                    <span
                      key={skill.name}
                      className="group inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-bg-elevated/80 border border-border-subtle hover:border-accent-primary/50 hover:bg-bg-elevated transition-all text-sm font-medium text-text-primary"
                    >
                      {skill.devicon ? (
                        <i
                          className={`${skill.devicon} text-base leading-none`}
                          aria-hidden="true"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="w-2 h-2 rounded-full bg-accent-primary group-hover:scale-125 transition-transform"
                        />
                      )}
                      <span>{skill.name}</span>
                      {skill.badge && (
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-accent-primary/10 text-accent-primary">
                          {skill.badge}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
