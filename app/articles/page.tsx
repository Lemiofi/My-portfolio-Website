"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ARTICLES } from "@/lib/articles";
import { ArrowUpRight, Calendar, Clock, Filter } from "lucide-react";

export default function ArticlesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  const categories = [
    "ALL",
    "WEB DEVELOPMENT",
    "ARTIFICIAL INTELLIGENCE",
    "SOFTWARE DEVELOPMENT",
    "FREELANCING",
    "DIGITAL MARKETING",
  ];

  const filteredArticles =
    selectedCategory === "ALL"
      ? ARTICLES
      : ARTICLES.filter((art) => art.category === selectedCategory);

  return (
    <main className="min-h-screen bg-[#f4f4f7] dark:bg-[#050505] text-zinc-950 dark:text-white transition-colors duration-300">
      <Navbar />

      <div className="pt-28 sm:pt-36 pb-16 sm:pb-24 max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <div className="flex flex-col gap-3 sm:gap-4 border-b border-black/10 dark:border-white/10 pb-8 sm:pb-12 mb-8 sm:mb-12">
          <span className="text-xs uppercase font-mono tracking-[0.22em] text-zinc-500 dark:text-silver-400">
            05 — INSIGHTS &amp; THOUGHTS
          </span>
          <h1 className="font-display font-extrabold text-[clamp(1.85rem,5vw,4.5rem)] uppercase tracking-tight text-zinc-950 dark:text-white">
            ARTICLES &amp; WRITING
          </h1>
          <p className="text-zinc-600 dark:text-silver-400 text-sm sm:text-base md:text-lg font-light max-w-2xl">
            Exploring the intersection of Software Engineering, Web Development, Artificial Intelligence, Freelancing, and Digital Marketing Strategy.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-8 sm:mb-12">
          <span className="text-xs font-mono text-zinc-500 dark:text-silver-500 uppercase flex items-center gap-1 mr-1 sm:mr-2 w-full sm:w-auto mb-1 sm:mb-0">
            <Filter className="w-3.5 h-3.5" /> Filter by Category:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-mono transition-all ${
                selectedCategory === cat
                  ? "bg-zinc-950 dark:bg-white text-white dark:text-[#050505] font-bold shadow-md"
                  : "bg-white dark:bg-[#101010] text-zinc-700 dark:text-silver-300 border border-black/10 dark:border-white/10 hover:border-black/25 dark:hover:border-white/25"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredArticles.map((article) => (
            <Link
              key={article.slug}
              href={`/articles/${article.slug}`}
              className="group flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#101010] border border-black/10 dark:border-white/10 hover:border-black/30 dark:hover:border-white/30 transition-all duration-300 shadow-sm dark:shadow-none"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-6 text-xs font-mono">
                  <span className="px-3 py-1 rounded-full bg-black/5 dark:bg-white/10 text-zinc-800 dark:text-silver-200 border border-black/10 dark:border-white/15 font-bold uppercase truncate max-w-[175px]">
                    {article.category}
                  </span>
                  <span className="text-zinc-500 dark:text-silver-500 flex items-center gap-1 shrink-0">
                    <Clock className="w-3.5 h-3.5" /> {article.readTime}
                  </span>
                </div>

                <h2 className="font-display font-bold text-xl md:text-2xl uppercase tracking-tight text-zinc-950 dark:text-white leading-snug mb-3">
                  {article.title}
                </h2>

                <p className="text-xs md:text-sm text-zinc-600 dark:text-silver-400 font-light leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-xs font-mono text-zinc-500 dark:text-silver-500">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-zinc-500 dark:text-silver-400" />{" "}
                  {article.date}
                </span>
                <span className="text-zinc-800 dark:text-silver-300 group-hover:text-zinc-950 dark:group-hover:text-white group-hover:translate-x-1 transition-all flex items-center gap-1 font-semibold">
                  READ ARTICLE <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
