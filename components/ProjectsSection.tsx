"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, ExternalLink, Github, Users, Calendar } from "lucide-react";
import { PROJECTS, Project } from "@/lib/projects";
import ProjectModal from "./ProjectModal";
import TiltCard from "./TiltCard";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".project-card-reveal", {
        y: 44,
        opacity: 0,
        duration: 0.85,
        stagger: 0.16,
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
      id="projects"
      ref={sectionRef}
      className="py-20 sm:py-28 md:py-36 bg-[#f4f4f7] dark:bg-[#050505] relative border-t border-black/10 dark:border-white/10 overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono uppercase tracking-[0.22em] text-zinc-500 dark:text-silver-400">
                03 — SELECTED WORK
              </span>
              <div className="h-[1px] w-12 sm:w-16 bg-black/20 dark:bg-white/20" />
            </div>
            <h2 className="font-display font-extrabold text-[clamp(1.9rem,5vw,4.5rem)] uppercase tracking-tight text-zinc-950 dark:text-white leading-[1.02]">
              FEATURED PROJECTS
            </h2>
          </div>

          <p className="text-xs sm:text-sm font-mono text-zinc-600 dark:text-silver-400 max-w-sm uppercase tracking-wider leading-relaxed">
            Real-world digital platforms and collaborative software systems built with purpose.
          </p>
        </div>

        {/* Large Editorial Project Cards */}
        <div className="flex flex-col gap-10 sm:gap-14">
          {PROJECTS.map((project, index) => (
            <div key={project.id} className="project-card-reveal">
              <TiltCard
                maxTilt={3.5}
                className="group rounded-3xl p-5 sm:p-8 md:p-10 bg-white dark:bg-[#101010]/90 border border-black/10 dark:border-white/10 hover:border-black/25 dark:hover:border-white/30 silver-border-glow transition-colors duration-500 overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  {/* Large Visual Preview Stage */}
                  <div className="lg:col-span-5 order-1 lg:order-2">
                    <div className="relative rounded-2xl bg-[#f4f4f7] dark:bg-[#050505] border border-black/10 dark:border-white/10 p-6 sm:p-8 min-h-[260px] sm:min-h-[320px] flex flex-col justify-between overflow-hidden group-hover:border-black/25 dark:group-hover:border-white/25 transition-colors">
                      <div
                        className="absolute inset-0 bg-studio-grid opacity-70 pointer-events-none"
                        aria-hidden="true"
                      />

                      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-silver-400 border-b border-black/10 dark:border-white/10 pb-3">
                        <span>0{index + 1} // PREVIEW</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-zinc-800 dark:text-silver-200 uppercase">
                          {project.status}
                        </span>
                      </div>

                      <div className="relative z-10 my-6 flex items-center justify-center">
                        {project.id === "liq-solutions" ? (
                          <div className="flex flex-col gap-3 p-3 rounded-2xl bg-white dark:bg-[#101010]/90 border border-black/10 dark:border-white/10 w-full transition-transform duration-500 group-hover:scale-[1.02]">
                            <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-white border border-black/10 dark:border-white/15">
                              <Image
                                src="/liq-solutions.jpg"
                                alt="LIQ Solutions — Ethiopian technology built for real progress"
                                fill
                                sizes="(max-width: 1024px) 90vw, 420px"
                                className="object-cover object-center"
                              />
                            </div>
                            <div className="px-1">
                              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 dark:text-silver-400 block">
                                Co-Founder &amp; CEO
                              </span>
                              <h4 className="font-display font-bold text-base text-zinc-950 dark:text-white mt-0.5">
                                LIQ Solutions
                              </h4>
                              <p className="text-xs text-zinc-600 dark:text-silver-400 font-light mt-0.5">
                                Digital products, professional digital services &amp; AI-driven solutions.
                              </p>
                            </div>
                          </div>
                        ) : (
                          <div className="w-full p-5 rounded-2xl bg-white dark:bg-[#101010]/90 border border-black/10 dark:border-white/10 transition-transform duration-500 group-hover:scale-[1.02]">
                            <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-silver-400 mb-3">
                              <span>WORKFLOW ARCHITECTURE</span>
                              <span>+</span>
                            </div>
                            <div className="space-y-2.5">
                              {["Request Ingestion", "Categorization & Routing", "Status Audit Trail"].map(
                                (step, idx) => (
                                  <div
                                    key={step}
                                    className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#f4f4f7] dark:bg-[#050505] border border-black/10 dark:border-white/10 text-xs font-mono text-zinc-800 dark:text-silver-200"
                                  >
                                    <span>{step}</span>
                                    <span className="text-zinc-400 dark:text-silver-500">0{idx + 1}</span>
                                  </div>
                                )
                              )}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-silver-400 pt-3 border-t border-black/10 dark:border-white/10">
                        <span>{project.year}</span>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="text-zinc-950 dark:text-white hover:underline underline-offset-4 inline-flex items-center gap-1"
                        >
                          <span>Full Breakdown</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Editorial Info Column */}
                  <div className="lg:col-span-7 order-2 lg:order-1 flex flex-col gap-5">
                    <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-mono">
                      <span className="px-3 py-1 rounded-full bg-black/5 dark:bg-white/10 text-zinc-950 dark:text-white border border-black/10 dark:border-white/15 uppercase font-medium">
                        {project.category}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[#f4f4f7] dark:bg-[#050505] text-zinc-700 dark:text-silver-300 border border-black/10 dark:border-white/10 inline-flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-zinc-500 dark:text-silver-400" />
                        {project.team}
                      </span>
                      <span className="text-zinc-500 dark:text-silver-400 inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {project.year}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight text-zinc-950 dark:text-white flex items-center gap-3 leading-tight">
                        <span>{project.title}</span>
                        <ArrowRight className="w-6 h-6 text-zinc-500 dark:text-silver-400 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 shrink-0 hidden sm:inline" />
                      </h3>
                      <p className="text-zinc-600 dark:text-silver-300 text-sm sm:text-base font-light mt-3 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    {/* Verified Contribution */}
                    <div className="p-4 rounded-2xl bg-[#f4f4f7] dark:bg-[#050505]/70 border border-black/10 dark:border-white/10">
                      <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 dark:text-silver-400 block mb-1">
                        My Contribution
                      </span>
                      <p className="text-xs sm:text-sm text-zinc-800 dark:text-silver-200 font-light leading-relaxed">
                        {project.contribution}
                      </p>
                    </div>

                    {/* Technologies Used */}
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg text-[11px] font-mono bg-[#f4f4f7] dark:bg-[#050505] text-zinc-700 dark:text-silver-300 border border-black/10 dark:border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Actions & Conditional Links */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-[#050505] font-mono font-semibold text-xs uppercase tracking-wider hover:bg-zinc-800 dark:hover:bg-silver-200 active:scale-95 transition-all group/btn"
                      >
                        <span>Case Study</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#f4f4f7] dark:bg-[#050505] border border-black/15 dark:border-white/15 text-zinc-950 dark:text-white font-mono text-xs uppercase tracking-wider hover:border-black/40 dark:hover:border-white/40 transition-colors"
                        >
                          <span>Live Site</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#f4f4f7] dark:bg-[#050505] border border-black/15 dark:border-white/15 text-zinc-950 dark:text-white font-mono text-xs uppercase tracking-wider hover:border-black/40 dark:hover:border-white/40 transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
