"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TIMELINE_ITEMS } from "@/lib/portfolio";
import TiltCard from "./TiltCard";

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".timeline-container",
              start: "top 75%",
              end: "bottom 75%",
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from(".timeline-item", {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".timeline-container",
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-20 sm:py-28 md:py-36 bg-[#ececf1] dark:bg-[#070708] relative border-t border-black/10 dark:border-white/10 overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono uppercase tracking-[0.22em] text-zinc-500 dark:text-silver-400">
                04 — JOURNEY &amp; TIMELINE
              </span>
              <div className="h-[1px] w-12 sm:w-16 bg-black/20 dark:bg-white/20" />
            </div>
            <h2 className="font-display font-extrabold text-[clamp(1.9rem,5vw,4.5rem)] uppercase tracking-tight text-zinc-950 dark:text-white leading-[1.02]">
              EXPERIENCE
            </h2>
          </div>

          <p className="text-xs sm:text-sm font-mono text-zinc-600 dark:text-silver-400 max-w-sm uppercase tracking-wider leading-relaxed">
            Education, leadership, collaborative engineering, and ongoing creative exploration.
          </p>
        </div>

        {/* Vertical Animated Timeline */}
        <div className="timeline-container relative pl-6 sm:pl-10 md:pl-14">
          <div
            className="absolute left-2 sm:left-3.5 md:left-5 top-2 bottom-2 w-[1px] bg-black/10 dark:bg-white/10"
            aria-hidden="true"
          />
          <div
            ref={lineRef}
            className="absolute left-2 sm:left-3.5 md:left-5 top-2 bottom-2 w-[1px] bg-gradient-to-b from-zinc-950 via-zinc-500 to-zinc-300 dark:from-white dark:via-silver-300 dark:to-white/30 origin-top"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-6 sm:gap-8">
            {TIMELINE_ITEMS.map((item, idx) => (
              <div key={item.id} className="timeline-item relative">
                <div
                  className="absolute -left-[21px] sm:-left-[31px] md:-left-[41px] top-7 w-3 h-3 rounded-full bg-[#ececf1] dark:bg-[#070708] border-2 border-zinc-950 dark:border-white shadow-sm dark:shadow-[0_0_12px_rgba(255,255,255,0.45)]"
                  aria-hidden="true"
                />

                <TiltCard
                  maxTilt={3}
                  className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#101010]/90 border border-black/10 dark:border-white/10 hover:border-black/25 dark:hover:border-white/25 transition-colors shadow-sm dark:shadow-none"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 lg:gap-8">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2.5 mb-3">
                        <span className="px-3 py-1 rounded-full text-[10px] sm:text-xs font-mono uppercase bg-black/5 dark:bg-white/10 text-zinc-950 dark:text-white border border-black/10 dark:border-white/15 font-semibold">
                          {item.period}
                        </span>
                        <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-500 dark:text-silver-400">
                          {item.category}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-xl sm:text-2xl text-zinc-950 dark:text-white uppercase tracking-tight">
                        {item.title}
                      </h3>
                      <p className="text-xs font-mono text-zinc-500 dark:text-silver-400 mt-1">
                        {item.organization}
                      </p>

                      <p className="mt-4 text-sm sm:text-base text-zinc-700 dark:text-silver-300 font-light leading-relaxed max-w-3xl">
                        {item.description}
                      </p>
                    </div>

                    <div className="lg:w-72 shrink-0 flex flex-col gap-2 pt-2 lg:pt-0 lg:border-l lg:border-black/10 lg:dark:border-white/10 lg:pl-6">
                      <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 dark:text-silver-500">
                        KEY FOCUS // 0{idx + 1}
                      </span>
                      {item.highlights.map((highlight) => (
                        <div
                          key={highlight}
                          className="text-xs font-mono text-zinc-800 dark:text-silver-300 bg-[#f4f4f7] dark:bg-[#050505] border border-black/10 dark:border-white/10 rounded-xl px-3.5 py-2.5 leading-snug"
                        >
                          {highlight}
                        </div>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </div>
            ))}
          </div>
        </div>

        {/* Minimal Infinite Discipline Marquee */}
        <div className="mt-16 sm:mt-20 pt-6 border-t border-black/10 dark:border-white/10 overflow-hidden relative">
          <div className="flex w-max whitespace-nowrap animate-marquee gap-8 text-[11px] font-mono uppercase tracking-[0.22em] text-zinc-400 dark:text-silver-500">
            <span>SOFTWARE ENGINEERING</span>
            <span>•</span>
            <span className="text-zinc-900 dark:text-silver-200 font-semibold">
              LIQ SOLUTIONS CO-FOUNDER &amp; CEO
            </span>
            <span>•</span>
            <span>DIGITAL MARKETING</span>
            <span>•</span>
            <span>CONTENT CREATION &amp; VIDEO EDITING</span>
            <span>•</span>
            <span>AI AUTOMATION</span>
            <span>•</span>
            <span>SOFTWARE ENGINEERING</span>
            <span>•</span>
            <span className="text-zinc-900 dark:text-silver-200 font-semibold">
              LIQ SOLUTIONS CO-FOUNDER &amp; CEO
            </span>
            <span>•</span>
            <span>DIGITAL MARKETING</span>
            <span>•</span>
            <span>CONTENT CREATION &amp; VIDEO EDITING</span>
          </div>
        </div>
      </div>
    </section>
  );
}
