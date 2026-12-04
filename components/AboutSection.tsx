"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { BrainCircuit, Code2, Cpu, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

function AnimatedCounter({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const durationMs = 1100;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const cardIcons: Record<string, React.ReactNode> = {
  focus: <BrainCircuit className="w-5 h-5 text-accent-primary" />,
  dsa: <Code2 className="w-5 h-5 text-accent-glow" />,
  academic: <GraduationCap className="w-5 h-5 text-accent-secondary" />,
  mindset: <Cpu className="w-5 h-5 text-accent-primary" />,
};

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl space-y-4 mb-12"
        >
          <span className="inline-block font-mono text-xs uppercase tracking-widest text-accent-primary font-semibold">
            {portfolioData.about.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
            {portfolioData.about.heading}
          </h2>
          <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
            {portfolioData.about.narrative}
          </p>
        </motion.div>

        {/* 4-Card Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {portfolioData.about.bentoCards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="glass-card rounded-2xl p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="p-2.5 rounded-xl bg-bg-elevated border border-border-subtle">
                    {cardIcons[card.id]}
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-accent-primary/10 text-accent-primary border border-accent-primary/20">
                    {card.tag}
                  </span>
                </div>

                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted">
                    {card.title}
                  </h3>
                  <p className="text-xl sm:text-2xl font-bold text-text-primary mt-1">
                    {card.numericTarget ? (
                      <>
                        <AnimatedCounter
                          target={card.numericTarget}
                          suffix={card.metricSuffix}
                        />{" "}
                        <span className="text-base font-semibold text-text-secondary">
                          DSA Problems
                        </span>
                      </>
                    ) : (
                      card.metric
                    )}
                  </p>
                </div>
              </div>

              <p className="text-sm text-text-secondary leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
