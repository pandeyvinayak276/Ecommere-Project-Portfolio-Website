"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Terminal,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GeeksforGeeksIcon, LeetCodeIcon } from "./SocialIcons";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const shouldReduceMotion = mounted && Boolean(prefersReducedMotion);
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState(
    portfolioData.personal.roleSubtitles[0]
  );
  const [isDeleting, setIsDeleting] = useState(false);
  const [editorMode, setEditorMode] = useState<"java" | "json">("java");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Dynamic typing / cycling subtitle
  useEffect(() => {
    if (shouldReduceMotion) return;
    const roles = portfolioData.personal.roleSubtitles;
    const currentRole = roles[roleIndex];
    let pauseTimeout: ReturnType<typeof setTimeout> | undefined;

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentRole.length) {
            setDisplayText(currentRole.slice(0, displayText.length + 1));
          } else {
            pauseTimeout = setTimeout(() => setIsDeleting(true), 1600);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(currentRole.slice(0, displayText.length - 1));
          } else {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 35 : 65
    );

    return () => {
      clearTimeout(timeout);
      if (pauseTimeout) clearTimeout(pauseTimeout);
    };
  }, [displayText, isDeleting, roleIndex, shouldReduceMotion]);

  // Subtle 3D mouse-tilt for the DeveloperProfile card
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const jsonSnippet = JSON.stringify(
    {
      name: portfolioData.heroTerminal.profileObject.name,
      degree: portfolioData.heroTerminal.profileObject.degree,
      university: portfolioData.heroTerminal.profileObject.university,
      semester: portfolioData.heroTerminal.profileObject.semester,
      primaryLanguages: portfolioData.heroTerminal.profileObject.primaryLanguages,
      openToInternships: portfolioData.heroTerminal.profileObject.openToInternships,
    },
    null,
    2
  );

  const javaSnippet = `public record DeveloperProfile(
  String name,
  String degree,
  String university,
  int semester,
  List<String> primaryStack,
  boolean openToInternships
) {
  public static final DeveloperProfile ME =
    new DeveloperProfile(
      "${portfolioData.heroTerminal.profileObject.name}",
      "${portfolioData.heroTerminal.profileObject.degree}",
      "${portfolioData.heroTerminal.profileObject.university}",
      ${portfolioData.heroTerminal.profileObject.semester},
      List.of("Java", "Python", "TypeScript"),
      ${portfolioData.heroTerminal.profileObject.openToInternships}
    );
}`;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(
        editorMode === "java" ? javaSnippet : jsonSnippet
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const socialLinks = [
    {
      label: "GitHub",
      href: portfolioData.socials.github,
      icon: <Github className="w-5 h-5" />,
    },
    {
      label: "LinkedIn",
      href: portfolioData.socials.linkedin,
      icon: <Linkedin className="w-5 h-5" />,
    },
    {
      label: "LeetCode",
      href: portfolioData.socials.leetcode,
      icon: <LeetCodeIcon className="w-5 h-5" />,
    },
    {
      label: "GeeksforGeeks",
      href: portfolioData.socials.geeksforgeeks,
      icon: <GeeksforGeeksIcon className="w-5 h-5" />,
    },
  ];

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28"
    >
      {/* Ambient Background Grid & Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-grid-pattern bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_60%,transparent_100%)] opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 -z-10 h-96 w-96 rounded-full bg-accent-primary/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 -z-10 h-80 w-80 rounded-full bg-accent-secondary/15 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Column: Intro & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 min-w-0 space-y-6"
          >
            {/* Status Pill */}
            <div className="inline-flex max-w-full items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-panel text-xs sm:text-sm font-medium text-text-secondary">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-glow opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-glow" />
              </span>
              <span>{portfolioData.personal.availabilityStatus}</span>
            </div>

            {/* Headline & Dynamic Subtitle */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-text-primary leading-[1.12]">
                Hi, I&apos;m{" "}
                <span className="text-gradient">
                  {portfolioData.personal.name}
                </span>
              </h1>

              <div className="min-h-[2.25rem] flex items-center">
                <p
                  className="font-mono text-sm sm:text-base text-accent-primary font-medium break-words"
                  aria-label={portfolioData.personal.staticSubtitle}
                >
                  <span className="text-text-muted mr-2">&gt;</span>
                  {shouldReduceMotion
                    ? portfolioData.personal.staticSubtitle
                    : displayText}
                  {!shouldReduceMotion && (
                    <span
                      aria-hidden="true"
                      className="inline-block w-[2px] h-4 ml-1 align-middle bg-accent-primary animate-pulse"
                    />
                  )}
                </p>
              </div>
            </div>

            {/* Bio Hook */}
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-2xl">
              {portfolioData.personal.bioHook}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-accent-primary text-slate-950 hover:opacity-95 transition-all shadow-lg shadow-accent-primary/20"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold border border-border-strong bg-bg-secondary/80 text-text-primary hover:border-accent-primary/60 hover:bg-bg-elevated transition-all"
              >
                <Mail className="w-4 h-4 text-accent-primary" />
                <span>Get in Touch</span>
              </a>
            </div>

            {/* Minimal Social Icon Links */}
            <div className="pt-2 flex items-center gap-3">
              <span className="text-xs font-mono uppercase tracking-wider text-text-muted mr-1">
                Profiles
              </span>
              {socialLinks.map((item) =>
                item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    title={item.label}
                    className="p-2.5 rounded-xl border border-border-subtle bg-bg-secondary/70 text-text-secondary hover:text-accent-primary hover:border-accent-primary/50 hover:-translate-y-0.5 transition-all"
                  >
                    {item.icon}
                  </a>
                ) : (
                  <button
                    key={item.label}
                    type="button"
                    disabled
                    aria-label={`${item.label} (profile link coming soon)`}
                    title={`${item.label} — profile link coming soon`}
                    className="p-2.5 rounded-xl border border-border-subtle bg-bg-secondary/50 text-text-muted opacity-60 cursor-not-allowed"
                  >
                    {item.icon}
                  </button>
                )
              )}
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D-Tilt DeveloperProfile Code Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-5 min-w-0 [perspective:1200px]"
          >
            <motion.div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={
                shouldReduceMotion
                  ? undefined
                  : { rotateX, rotateY, transformStyle: "preserve-3d" }
              }
              className="w-full rounded-2xl overflow-hidden border border-border-strong bg-[#0b101d] text-slate-200 shadow-2xl shadow-accent-primary/10"
            >
              {/* Editor Top Bar */}
              <div className="flex items-center justify-between gap-2 px-3 sm:px-4 py-3 bg-[#111829] border-b border-slate-800">
                <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-rose-500/80 shrink-0" />
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-amber-400/80 shrink-0" />
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-400/80 shrink-0" />
                  <span className="ml-1 sm:ml-2 inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 min-w-0">
                    <Terminal className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span className="truncate">
                      {editorMode === "java"
                        ? "DeveloperProfile.java"
                        : "profile.json"}
                    </span>
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <div className="inline-flex rounded-lg bg-slate-900/90 p-0.5 border border-slate-800 text-[11px] font-mono">
                    <button
                      type="button"
                      onClick={() => setEditorMode("java")}
                      className={`px-2 py-0.5 rounded-md transition-colors ${
                        editorMode === "java"
                          ? "bg-sky-500/20 text-sky-300"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      Java
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditorMode("json")}
                      className={`px-2 py-0.5 rounded-md transition-colors ${
                        editorMode === "json"
                          ? "bg-sky-500/20 text-sky-300"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      JSON
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyCode}
                    aria-label="Copy profile snippet"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-sky-300 hover:bg-slate-800/80 transition-colors"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Syntax-Highlighted Code Body */}
              <div className="p-4 sm:p-5 overflow-x-auto text-xs sm:text-[13px] leading-6 font-mono">
                {editorMode === "java" ? (
                  <pre className="m-0">
                    <code>
                      <span className="text-indigo-400">public record</span>{" "}
                      <span className="text-amber-300">DeveloperProfile</span>(
                      {"\n"}
                      {"  "}
                      <span className="text-sky-300">String</span> name,{"\n"}
                      {"  "}
                      <span className="text-sky-300">String</span> degree,{"\n"}
                      {"  "}
                      <span className="text-sky-300">String</span> university,
                      {"\n"}
                      {"  "}
                      <span className="text-indigo-400">int</span> semester,
                      {"\n"}
                      {"  "}
                      <span className="text-sky-300">List</span>&lt;
                      <span className="text-sky-300">String</span>&gt;
                      primaryStack,{"\n"}
                      {"  "}
                      <span className="text-indigo-400">boolean</span>{" "}
                      openToInternships{"\n"}) {"{\n"}
                      {"  "}
                      <span className="text-indigo-400">
                        public static final
                      </span>{" "}
                      <span className="text-amber-300">DeveloperProfile</span>{" "}
                      ME ={"\n"}
                      {"    "}
                      <span className="text-indigo-400">new</span>{" "}
                      <span className="text-amber-300">DeveloperProfile</span>(
                      {"\n"}
                      {"      "}
                      <span className="text-emerald-300">
                        &quot;{portfolioData.heroTerminal.profileObject.name}
                        &quot;
                      </span>
                      ,{"\n"}
                      {"      "}
                      <span className="text-emerald-300">
                        &quot;{portfolioData.heroTerminal.profileObject.degree}
                        &quot;
                      </span>
                      ,{"\n"}
                      {"      "}
                      <span className="text-emerald-300">
                        &quot;
                        {portfolioData.heroTerminal.profileObject.university}
                        &quot;
                      </span>
                      ,{"\n"}
                      {"      "}
                      <span className="text-amber-300">
                        {portfolioData.heroTerminal.profileObject.semester}
                      </span>
                      ,{"\n"}
                      {"      "}List.of(
                      <span className="text-emerald-300">&quot;Java&quot;</span>
                      ,{" "}
                      <span className="text-emerald-300">
                        &quot;Python&quot;
                      </span>
                      ,{" "}
                      <span className="text-emerald-300">
                        &quot;TypeScript&quot;
                      </span>
                      ),{"\n"}
                      {"      "}
                      <span className="text-sky-400">true</span>
                      {"\n"}
                      {"    "});{"\n"}
                      {"}"}
                    </code>
                  </pre>
                ) : (
                  <pre className="m-0">
                    <code>
                      {"{\n"}
                      {"  "}
                      <span className="text-sky-300">&quot;name&quot;</span>:{" "}
                      <span className="text-emerald-300">
                        &quot;{portfolioData.heroTerminal.profileObject.name}
                        &quot;
                      </span>
                      ,{"\n"}
                      {"  "}
                      <span className="text-sky-300">&quot;degree&quot;</span>:{" "}
                      <span className="text-emerald-300">
                        &quot;{portfolioData.heroTerminal.profileObject.degree}
                        &quot;
                      </span>
                      ,{"\n"}
                      {"  "}
                      <span className="text-sky-300">
                        &quot;university&quot;
                      </span>
                      :{" "}
                      <span className="text-emerald-300">
                        &quot;
                        {portfolioData.heroTerminal.profileObject.university}
                        &quot;
                      </span>
                      ,{"\n"}
                      {"  "}
                      <span className="text-sky-300">&quot;semester&quot;</span>
                      :{" "}
                      <span className="text-amber-300">
                        {portfolioData.heroTerminal.profileObject.semester}
                      </span>
                      ,{"\n"}
                      {"  "}
                      <span className="text-sky-300">
                        &quot;primaryLanguages&quot;
                      </span>
                      : [
                      {"\n    "}
                      <span className="text-emerald-300">&quot;Java&quot;</span>
                      ,{"\n    "}
                      <span className="text-emerald-300">
                        &quot;Python&quot;
                      </span>
                      ,{"\n    "}
                      <span className="text-emerald-300">
                        &quot;TypeScript&quot;
                      </span>
                      {"\n  "}],{"\n"}
                      {"  "}
                      <span className="text-sky-300">
                        &quot;openToInternships&quot;
                      </span>
                      : <span className="text-sky-400">true</span>
                      {"\n}"}
                    </code>
                  </pre>
                )}
              </div>

              {/* Editor Status Footer */}
              <div className="px-4 py-2 bg-[#111829] border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Ready · UTF-8
                </span>
                <span>0 errors · O(1) lookup</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
