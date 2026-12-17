"use client";

import React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ArrowDown } from "lucide-react";
import { SITE_IDENTITY } from "@/lib/portfolio";
import MagneticButton from "./MagneticButton";
import TiltCard from "./TiltCard";

const HeroScene3D = dynamic(() => import("./HeroScene3D"), {
  ssr: false,
  loading: () => (
    <div
      className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.03)_0%,transparent_65%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.04)_0%,transparent_65%)]"
      aria-hidden="true"
    />
  ),
});

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-between pt-24 pb-10 sm:pt-28 sm:pb-12 overflow-hidden bg-[#f4f4f7] dark:bg-[#050505] bg-studio-grid transition-colors duration-300"
    >
      {/* Interactive 3D WebGL Sculpture + Cyber-Creatures Stage */}
      <HeroScene3D />

      {/* Subtle Vignette & Text Readability Wash */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-r from-[#f4f4f7]/85 via-[#f4f4f7]/50 to-transparent dark:from-[#050505]/75 dark:via-[#050505]/35 dark:to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 z-[1] pointer-events-none bg-[radial-gradient(circle_at_center,transparent_25%,rgba(244,244,247,0.72)_100%)] dark:bg-[radial-gradient(circle_at_center,transparent_25%,rgba(5,5,5,0.82)_100%)]"
        aria-hidden="true"
      />

      {/* Lusion-style Technical Registration Crosshairs */}
      <div
        className="hidden lg:flex items-center justify-between px-10 pt-4 text-zinc-400 dark:text-silver-500/60 font-mono text-xs select-none relative z-10 pointer-events-none"
        aria-hidden="true"
      >
        <span>+</span>
        <span>+</span>
        <span>+</span>
      </div>

      {/* Main Hero Grid */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 md:px-12 relative z-10 my-auto py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Typography & Identity Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Positioning Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-black/[0.04] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 backdrop-blur-md mb-5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-950 dark:bg-white animate-pulse" />
              <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.18em] text-zinc-700 dark:text-silver-300">
                {SITE_IDENTITY.roleHeadline}
              </span>
            </motion.div>

            {/* Giant Animated LEMIOFI Display Signature */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2 }}
              className="overflow-hidden w-full mb-2"
            >
              <p className="font-display font-extrabold text-[clamp(2.6rem,7.2vw,6.2rem)] leading-[0.88] tracking-[-0.03em] uppercase text-transparent bg-clip-text bg-gradient-to-b from-zinc-950 via-zinc-700 to-zinc-400 dark:from-white dark:via-silver-200 dark:to-silver-500 select-none">
                {SITE_IDENTITY.firstName}
              </p>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.3 }}
              className="font-display font-bold text-[clamp(1.75rem,3.9vw,3.4rem)] leading-[1.06] tracking-tight text-zinc-950 dark:text-white max-w-2xl"
            >
              {SITE_IDENTITY.heroTitleLine1}
              <br />
              <span className="text-zinc-700 dark:text-silver-400">
                {SITE_IDENTITY.heroTitleLine2}
              </span>
            </motion.h1>

            {/* Supporting Text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42 }}
              className="mt-5 text-sm sm:text-base md:text-lg text-zinc-700 dark:text-silver-400 font-light leading-relaxed max-w-xl"
            >
              {SITE_IDENTITY.heroSupporting}
            </motion.p>

            {/* Magnetic Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.52 }}
              className="mt-8 flex flex-col xs:flex-row items-stretch xs:items-center gap-3.5 w-full xs:w-auto"
            >
              <MagneticButton>
                <Link
                  href="/#projects"
                  className="w-full xs:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-[#050505] font-mono font-semibold text-xs uppercase tracking-wider hover:bg-zinc-800 dark:hover:bg-silver-200 active:scale-95 transition-all duration-300 group shadow-lg dark:shadow-[0_0_30px_rgba(255,255,255,0.12)]"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </MagneticButton>

              <MagneticButton>
                <Link
                  href="/#contact"
                  className="w-full xs:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/80 dark:bg-[#101010]/80 border border-black/15 dark:border-white/15 text-zinc-950 dark:text-white font-mono font-medium text-xs uppercase tracking-wider hover:bg-white dark:hover:bg-white/10 hover:border-black/30 dark:hover:border-white/30 active:scale-95 transition-all duration-300 group backdrop-blur-md"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Personal Photograph inside 3D Perspective Stage (Clean, NO badges) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.35 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <TiltCard
              maxTilt={7}
              className="w-full max-w-[290px] xs:max-w-[330px] sm:max-w-[360px] md:max-w-[390px] rounded-[2rem] p-2.5 sm:p-3.5 glass-surface silver-border-glow"
            >
              <div className="relative w-full aspect-[3/4] rounded-[1.5rem] overflow-hidden border border-black/10 dark:border-white/10 bg-zinc-200 dark:bg-[#101010]">
                <Image
                  src="/lemiofi.jpg"
                  alt="Lemiofi Chalchisa — Software Engineering Student, Digital Marketer & Content Creator"
                  fill
                  sizes="(max-width: 640px) 320px, (max-width: 1024px) 380px, 400px"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 dark:from-[#050505]/45 via-transparent to-transparent pointer-events-none" />
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="max-w-7xl w-full mx-auto px-4 sm:px-6 md:px-12 relative z-10 flex items-center justify-between text-[10px] sm:text-xs font-mono uppercase tracking-[0.22em] text-zinc-500 dark:text-silver-400"
      >
        <span className="hidden sm:inline">+</span>
        <Link
          href="/#about"
          className="inline-flex items-center gap-2.5 mx-auto sm:mx-0 hover:text-zinc-950 dark:hover:text-white transition-colors group"
        >
          <span>Scroll to explore</span>
          <span className="w-6 h-6 rounded-full border border-black/15 dark:border-white/15 flex items-center justify-center group-hover:border-black/40 dark:group-hover:border-white/40 transition-colors">
            <ArrowDown className="w-3 h-3 animate-bounce" />
          </span>
        </Link>
        <span className="hidden sm:inline">+</span>
      </motion.div>
    </section>
  );
}
