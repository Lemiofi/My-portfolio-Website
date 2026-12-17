"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SKILL_CATEGORIES } from "@/lib/portfolio";
import TiltCard from "./TiltCard";

gsap.registerPlugin(ScrollTrigger);

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".skills-reveal", {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const visibleCategories =
    selectedCategory === "ALL"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-20 sm:py-28 md:py-36 bg-[#ececf1] dark:bg-[#070708] relative border-t border-black/10 dark:border-white/10 overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="skills-reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono uppercase tracking-[0.22em] text-zinc-500 dark:text-silver-400">
                02 — CAPABILITIES &amp; STACK
              </span>
              <div className="h-[1px] w-12 sm:w-16 bg-black/20 dark:bg-white/20" />
            </div>
            <h2 className="font-display font-extrabold text-[clamp(1.9rem,5vw,4.5rem)] uppercase tracking-tight text-zinc-950 dark:text-white leading-[1.02]">
              SKILLS &amp; CRAFT
            </h2>
          </div>

          <p className="text-xs sm:text-sm font-mono text-zinc-600 dark:text-silver-400 max-w-sm uppercase tracking-wider leading-relaxed">
            An interdisciplinary toolkit spanning code, visual media, growth strategy, and AI automation.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          className="skills-reveal flex flex-wrap items-center gap-2 mb-10 sm:mb-12"
          role="tablist"
          aria-label="Skill categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "ALL"}
            onClick={() => setSelectedCategory("ALL")}
            className={`relative px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
              selectedCategory === "ALL"
                ? "bg-zinc-950 dark:bg-white text-white dark:text-[#050505] font-bold shadow-md dark:shadow-[0_0_24px_rgba(255,255,255,0.16)]"
                : "bg-white dark:bg-[#101010] text-zinc-600 dark:text-silver-400 border border-black/10 dark:border-white/10 hover:text-zinc-950 dark:hover:text-white hover:border-black/25 dark:hover:border-white/25"
            }`}
          >
            ALL DISCIPLINES
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category.id)}
                className={`relative px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
                  active
                    ? "bg-zinc-950 dark:bg-white text-white dark:text-[#050505] font-bold shadow-md dark:shadow-[0_0_24px_rgba(255,255,255,0.16)]"
                    : "bg-white dark:bg-[#101010] text-zinc-600 dark:text-silver-400 border border-black/10 dark:border-white/10 hover:text-zinc-950 dark:hover:text-white hover:border-black/25 dark:hover:border-white/25"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Interactive 3D Skill Category Grid */}
        <motion.div
          layout
          className={`grid gap-6 ${
            visibleCategories.length === 1
              ? "grid-cols-1"
              : "grid-cols-1 md:grid-cols-2"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.32, ease: "easeOut" }}
              >
                <TiltCard
                  maxTilt={5}
                  className="h-full p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#101010]/90 border border-black/10 dark:border-white/10 hover:border-black/25 dark:hover:border-white/25 silver-border-glow transition-colors flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 border-b border-black/10 dark:border-white/10 pb-4 mb-4">
                      <h3 className="font-display font-bold text-xl sm:text-2xl uppercase tracking-tight text-zinc-950 dark:text-white">
                        {category.label}
                      </h3>
                      <span className="font-mono text-xs text-zinc-400 dark:text-silver-500">
                        {category.code}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-silver-400 font-light leading-relaxed mb-6">
                      {category.tagline}
                    </p>
                  </div>

                  {/* Animated Skill Labels (no invented percentages) */}
                  <div className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill, idx) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, delay: idx * 0.03 }}
                        whileHover={{ y: -2, scale: 1.03 }}
                        className="px-3.5 py-2 rounded-xl text-xs font-mono bg-[#f4f4f7] dark:bg-[#050505]/80 text-zinc-800 dark:text-silver-200 border border-black/10 dark:border-white/10 hover:border-black/35 dark:hover:border-white/40 hover:text-zinc-950 dark:hover:text-white transition-colors select-none cursor-default"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
