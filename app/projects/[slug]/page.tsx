import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PROJECTS } from "@/lib/projects";
import {
  ArrowLeft,
  Users,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  Tag,
  ExternalLink,
  Github,
} from "lucide-react";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = PROJECTS.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#f4f4f7] dark:bg-[#050505] text-zinc-950 dark:text-white transition-colors duration-300">
      <Navbar />

      <article className="pt-28 sm:pt-36 pb-16 sm:pb-24 max-w-4xl mx-auto px-4 sm:px-6 md:px-12">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-silver-400 hover:text-zinc-950 dark:hover:text-white transition-colors mb-6 sm:mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> BACK TO PROJECTS
        </Link>

        <div className="flex flex-col gap-3 sm:gap-4 border-b border-black/10 dark:border-white/10 pb-6 sm:pb-8 mb-8 sm:mb-10">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="px-3 sm:px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-mono uppercase bg-black/5 dark:bg-white/10 text-zinc-950 dark:text-white border border-black/10 dark:border-white/15 font-semibold">
              {project.category}
            </span>
            <span className="text-[11px] sm:text-xs font-mono text-zinc-500 dark:text-silver-400 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> {project.year}
            </span>
            <span className="text-[11px] sm:text-xs font-mono text-zinc-500 dark:text-silver-400 flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-zinc-600 dark:text-silver-300" />{" "}
              {project.team}
            </span>
          </div>

          <h1 className="font-display font-extrabold text-[clamp(1.75rem,5vw,3.75rem)] uppercase tracking-tight text-zinc-950 dark:text-white leading-tight break-words">
            {project.title}
          </h1>

          <p className="text-zinc-600 dark:text-silver-300 text-base sm:text-lg md:text-xl font-light leading-relaxed pt-1 sm:pt-2">
            {project.subtitle}
          </p>

          {project.id === "liq-solutions" && (
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-black/10 dark:border-white/15 bg-white mt-3">
              <Image
                src="/liq-solutions.jpg"
                alt="LIQ Solutions — Ethiopian technology built for real progress"
                fill
                sizes="(max-width: 768px) 95vw, 850px"
                className="object-cover object-center"
                priority
              />
            </div>
          )}

          {(project.liveUrl || project.githubUrl) && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-[#050505] font-mono font-semibold text-xs uppercase tracking-wider hover:bg-zinc-800 dark:hover:bg-silver-200 transition-colors"
                >
                  <span>Live Website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-[#101010] border border-black/15 dark:border-white/15 text-zinc-950 dark:text-white font-mono text-xs uppercase tracking-wider hover:border-black/35 dark:hover:border-white/35 transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#101010] border border-black/10 dark:border-white/10 mb-8 sm:mb-12 font-mono text-xs">
          <div>
            <span className="text-zinc-500 dark:text-silver-500 uppercase block mb-0.5 text-[10px] sm:text-xs">
              Role
            </span>
            <span className="text-zinc-950 dark:text-white font-semibold">
              {project.role}
            </span>
          </div>
          <div>
            <span className="text-zinc-500 dark:text-silver-500 uppercase block mb-0.5 text-[10px] sm:text-xs">
              Collaboration
            </span>
            <span className="text-zinc-800 dark:text-silver-200 font-semibold">
              {project.team}
            </span>
          </div>
          <div>
            <span className="text-zinc-500 dark:text-silver-500 uppercase block mb-0.5 text-[10px] sm:text-xs">
              Timeline
            </span>
            <span className="text-zinc-950 dark:text-white font-semibold">
              {project.year}
            </span>
          </div>
          <div>
            <span className="text-zinc-500 dark:text-silver-500 uppercase block mb-0.5 text-[10px] sm:text-xs">
              Status
            </span>
            <span className="text-zinc-950 dark:text-white font-semibold">
              {project.status}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-10 text-zinc-700 dark:text-silver-300 text-base md:text-lg leading-relaxed font-light">
          <div>
            <h2 className="font-display font-bold text-2xl uppercase tracking-tight text-zinc-950 dark:text-white mb-4">
              Project Overview
            </h2>
            <p>{project.fullDescription}</p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#101010] border border-black/10 dark:border-white/10 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-mono text-xs uppercase tracking-wider font-bold">
              <ShieldCheck className="w-4 h-4 text-zinc-600 dark:text-silver-300" /> My Contribution &amp; Collaboration
            </div>
            <p className="text-zinc-700 dark:text-silver-300 text-sm">
              {project.collaborationDetails}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-[#101010] border border-black/10 dark:border-white/10">
              <h3 className="font-display font-bold text-xl uppercase tracking-tight text-zinc-950 dark:text-white mb-3">
                The Operational Challenge
              </h3>
              <p className="text-sm text-zinc-700 dark:text-silver-300">
                {project.challenge}
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white dark:bg-[#101010] border border-black/10 dark:border-white/10">
              <h3 className="font-display font-bold text-xl uppercase tracking-tight text-zinc-700 dark:text-silver-300 mb-3">
                The Practical Solution
              </h3>
              <p className="text-sm text-zinc-700 dark:text-silver-300">
                {project.solution}
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-display font-bold text-2xl uppercase tracking-tight text-zinc-950 dark:text-white mb-4">
              Key Features &amp; System Capabilities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {project.keyFeatures.map((feature, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-white dark:bg-[#101010] border border-black/10 dark:border-white/10 flex items-start gap-3 text-xs md:text-sm text-zinc-800 dark:text-silver-200"
                >
                  <CheckCircle2 className="w-4 h-4 text-zinc-950 dark:text-white shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl uppercase tracking-tight text-zinc-600 dark:text-silver-400 mb-4 flex items-center gap-2">
              <Tag className="w-4 h-4" /> System Technologies
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-xl text-xs font-mono bg-white dark:bg-[#101010] border border-black/10 dark:border-white/10 text-zinc-800 dark:text-silver-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
