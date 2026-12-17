"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TiltCard from "./TiltCard";

const LiqFloatingCompanion3D = dynamic(
  () => import("./LiqFloatingCompanion3D"),
  { ssr: false }
);

gsap.registerPlugin(ScrollTrigger);

const STORY_CHAPTERS = [
  {
    label: "BACKGROUND",
    text: "I'm Lemiofi Chalchisa — also known as Leroy — a Software Engineering student driven by curiosity about how technology, design, and human behavior work together.",
  },
  {
    label: "INTERESTS",
    text: "My work lives across software development, digital marketing, content creation, video editing, and entrepreneurship—turning raw ideas into clear, functional digital experiences.",
  },
  {
    label: "JOURNEY & FOCUS",
    text: "From collaborating on team systems like the Complaint Request Management System to serving as Co-Founder & CEO of LIQ Solutions, I focus on building impactful digital products and growing creative tech ventures.",
  },
  {
    label: "FUTURE AMBITIONS",
    text: "I aim to build scalable digital products, explore business opportunities at the intersection of tech and media, and leverage AI automation to help ideas reach and empower wider communities.",
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 sm:py-28 md:py-36 bg-[#f4f4f7] dark:bg-[#050505] relative border-t border-black/10 dark:border-white/10 overflow-hidden transition-colors duration-300"
    >
      <div
        className="absolute top-1/3 -left-24 w-80 h-80 bg-black/[0.025] dark:bg-white/[0.025] blur-[140px] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        {/* Editorial Section Header */}
        <div className="about-reveal flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono uppercase tracking-[0.22em] text-zinc-500 dark:text-silver-400">
              01 — ABOUT
            </span>
            <div className="h-[1px] w-12 sm:w-16 bg-black/20 dark:bg-white/20" />
          </div>
          <span className="text-xs font-mono text-zinc-500 dark:text-silver-500 hidden sm:inline">
            LEMIOFI &ldquo;LEROY&rdquo; CHALCHISA
          </span>
        </div>

        {/* Large Editorial Headline */}
        <h2 className="about-reveal font-display font-extrabold text-[clamp(1.9rem,5.2vw,4.5rem)] uppercase tracking-tight text-zinc-950 dark:text-white leading-[1.02] mb-12 sm:mb-16 max-w-5xl">
          BUILDING TECHNOLOGY.
          <br />
          <span className="text-zinc-500 dark:text-silver-400">
            CRAFTING STORIES.
          </span>
        </h2>

        {/* Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Narrative Columns */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {STORY_CHAPTERS.map((item) => (
              <TiltCard
                key={item.label}
                maxTilt={4}
                className="about-reveal p-6 rounded-3xl bg-white dark:bg-[#101010]/90 border border-black/10 dark:border-white/10 hover:border-black/25 dark:hover:border-white/25 transition-colors flex flex-col justify-between gap-4 shadow-sm dark:shadow-none"
              >
                <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-zinc-500 dark:text-silver-400 border-b border-black/10 dark:border-white/10 pb-2.5">
                  {item.label}
                </span>
                <p className="text-sm sm:text-[15px] text-zinc-700 dark:text-silver-300 font-light leading-relaxed">
                  {item.text}
                </p>
              </TiltCard>
            ))}
          </div>

          {/* Right Depth Visual & Venture Card */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Extra Floating 3D Companion Animation (LIQ-inspired) */}
            <div className="about-reveal -mb-2">
              <LiqFloatingCompanion3D />
            </div>

            <TiltCard
              maxTilt={5}
              className="about-reveal p-6 sm:p-8 rounded-3xl glass-surface silver-border-glow relative overflow-hidden"
            >
              <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-zinc-500 dark:text-silver-400 block mb-4">
                CORE PHILOSOPHY
              </span>
              <blockquote className="text-lg sm:text-xl md:text-2xl font-light leading-snug text-zinc-950 dark:text-white">
                &ldquo;The strongest digital experiences unite clean engineering with creative storytelling and real-world strategy.&rdquo;
              </blockquote>
              <div className="mt-6 pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-silver-400">
                <span>— LEMIOFI CHALCHISA</span>
                <span>LEROY</span>
              </div>
            </TiltCard>

            {/* Verified LIQ Solutions Venture Highlight */}
            <TiltCard
              maxTilt={5}
              className="about-reveal p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#101010] border border-black/10 dark:border-white/10 flex items-center gap-4 shadow-sm dark:shadow-none"
            >
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-white shrink-0 border border-black/10 dark:border-white/20">
                <Image
                  src="/liq-solutions.jpg"
                  alt="LIQ Solutions Profile"
                  fill
                  sizes="80px"
                  className="object-cover object-center"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 dark:text-silver-400">
                  CURRENT VENTURE
                </span>
                <h3 className="text-zinc-950 dark:text-white font-display font-bold text-base sm:text-lg">
                  Co-Founder &amp; CEO — LIQ Solutions
                </h3>
                <p className="text-xs text-zinc-600 dark:text-silver-400 font-light leading-relaxed mt-0.5">
                  Ethiopian technology and innovation company developing digital products, professional digital services, and AI-driven solutions.
                </p>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
