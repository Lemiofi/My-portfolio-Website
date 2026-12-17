"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import { ARTICLES } from "@/lib/articles";
import TiltCard from "./TiltCard";

export default function ArticlesSection() {
  const featuredArticles = ARTICLES.slice(0, 3);

  return (
    <section
      id="articles"
      className="py-20 sm:py-28 md:py-32 bg-[#f4f4f7] dark:bg-[#050505] relative border-t border-black/10 dark:border-white/10 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-4 sm:gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs uppercase font-mono tracking-[0.22em] text-zinc-500 dark:text-silver-400">
                05 — WRITING &amp; INSIGHTS
              </span>
              <div className="h-[1px] w-12 sm:w-16 bg-black/20 dark:bg-white/20" />
            </div>
            <h2 className="font-display font-extrabold text-[clamp(1.9rem,5vw,4.5rem)] uppercase tracking-tight text-zinc-950 dark:text-white leading-[1.02]">
              IDEAS &amp; ARTICLES
            </h2>
          </div>

          <Link
            href="/articles"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-600 dark:text-silver-400 hover:text-zinc-950 dark:hover:text-white transition-colors group w-fit"
          >
            <span>VIEW ALL ARTICLES ({ARTICLES.length})</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {featuredArticles.map((article, idx) => (
            <motion.div
              key={article.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <TiltCard maxTilt={4} className="h-full rounded-3xl">
                <Link
                  href={`/articles/${article.slug}`}
                  className="group flex flex-col justify-between h-full p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#101010]/90 border border-black/10 dark:border-white/10 hover:border-black/25 dark:hover:border-white/30 transition-colors duration-300 relative overflow-hidden shadow-sm dark:shadow-none"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5 text-[11px] font-mono">
                      <span className="px-3 py-1 rounded-full bg-black/5 dark:bg-white/10 text-zinc-800 dark:text-silver-200 border border-black/10 dark:border-white/15 font-semibold uppercase truncate max-w-[175px]">
                        {article.category}
                      </span>
                      <span className="text-zinc-500 dark:text-silver-500 flex items-center gap-1 shrink-0">
                        <Clock className="w-3.5 h-3.5" /> {article.readTime}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-lg sm:text-xl uppercase tracking-tight text-zinc-950 dark:text-white leading-snug mb-3">
                      {article.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-silver-400 font-light leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-7 pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-silver-500">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-zinc-500 dark:text-silver-400" />{" "}
                      {article.date}
                    </span>
                    <span className="text-zinc-800 dark:text-silver-200 group-hover:text-zinc-950 dark:group-hover:text-white group-hover:translate-x-1 transition-all flex items-center gap-1 font-semibold">
                      READ <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
