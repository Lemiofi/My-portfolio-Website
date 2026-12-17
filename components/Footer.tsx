"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { SITE_IDENTITY, SOCIAL_LINKS } from "@/lib/portfolio";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-10 sm:py-12 bg-[#f4f4f7] dark:bg-[#050505] border-t border-black/10 dark:border-white/10 text-zinc-600 dark:text-silver-400 font-mono text-xs transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-[#050505] font-display font-extrabold flex items-center justify-center text-[11px] shrink-0">
            LC
          </div>
          <span className="text-[11px] sm:text-xs">
            © {new Date().getFullYear()} {SITE_IDENTITY.fullName}. All rights reserved.
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 text-[11px]">
          <Link
            href="/articles"
            className="hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            Articles
          </Link>
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.platform}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-950 dark:hover:text-white transition-colors"
            >
              {social.label}
            </a>
          ))}
          <a
            href={`mailto:${SITE_IDENTITY.email}`}
            className="hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            Email
          </a>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-wider text-zinc-600 dark:text-silver-400 hover:text-zinc-950 dark:hover:text-white transition-colors group"
        >
          <span>Back to Top</span>
          <span className="p-2 rounded-full bg-black/5 dark:bg-white/5 border border-black/15 dark:border-white/15 group-hover:bg-zinc-950 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-[#050505] transition-all">
            <ArrowUp className="w-3.5 h-3.5" />
          </span>
        </button>
      </div>
    </footer>
  );
}
