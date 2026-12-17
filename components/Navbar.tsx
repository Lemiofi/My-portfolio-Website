"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const NAV_ITEMS = [
  { name: "Home", href: "/#home", sectionId: "home" },
  { name: "About", href: "/#about", sectionId: "about" },
  { name: "Skills", href: "/#skills", sectionId: "skills" },
  { name: "Projects", href: "/#projects", sectionId: "projects" },
  { name: "Experience", href: "/#experience", sectionId: "experience" },
  { name: "Contact", href: "/#contact", sectionId: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const pathname = usePathname();
  const { theme, toggleTheme, mounted } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track active section on homepage
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }

    const sectionIds = NAV_ITEMS.map((item) => item.sectionId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [mobileMenuOpen]);

  // Close drawer on Escape or desktop resize
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`relative z-50 max-w-6xl mx-auto pointer-events-auto transition-all duration-500 rounded-full border ${
          scrolled || mobileMenuOpen
            ? "bg-white/90 dark:bg-[#0a0a0c]/85 backdrop-blur-xl border-black/10 dark:border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.12)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.65)] py-2.5 px-4 sm:px-6"
            : "bg-white/70 dark:bg-[#0a0a0c]/55 backdrop-blur-md border-black/10 dark:border-white/10 py-3 px-4 sm:px-6"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          {/* Brand Monogram */}
          <Link
            href="/#home"
            onClick={() => setMobileMenuOpen(false)}
            className="group flex items-center gap-2.5 shrink-0"
            aria-label="Lemiofi Chalchisa Home"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-[#050505] font-display font-extrabold text-xs sm:text-sm flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              LC
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-xs sm:text-sm font-semibold tracking-tight text-zinc-950 dark:text-white">
                LEMIOFI
              </span>
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-500 dark:text-silver-400">
                Leroy
              </span>
            </div>
          </Link>

          {/* Desktop Floating Nav */}
          <nav
            className="hidden md:flex items-center gap-1 lg:gap-1.5"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative px-3 py-1.5 rounded-full text-[11px] uppercase tracking-[0.15em] font-mono transition-colors duration-300 ${
                    isActive
                      ? "text-white dark:text-[#050505] font-semibold"
                      : "text-zinc-600 dark:text-silver-400 hover:text-zinc-950 dark:hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-zinc-950 dark:bg-white -z-10"
                    />
                  )}
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Theme Toggle + CTA + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
              title={
                theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
              }
              className="p-2 rounded-full bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/15 text-zinc-900 dark:text-white hover:bg-black/10 dark:hover:bg-white/20 active:scale-95 transition-all"
            >
              {mounted && theme === "light" ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
            </button>

            <Link
              href="/#contact"
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[11px] font-mono font-medium uppercase tracking-wider bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/15 text-zinc-950 dark:text-white hover:bg-zinc-950 hover:text-white dark:hover:bg-white dark:hover:text-[#050505] transition-all duration-300 group"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-full bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/15 text-zinc-950 dark:text-white hover:bg-black/10 dark:hover:bg-white/15 active:scale-95 transition-all"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden fixed inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm z-40 pointer-events-auto"
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="md:hidden relative z-50 mt-2 max-w-6xl mx-auto rounded-3xl bg-white/95 dark:bg-[#101010]/95 backdrop-blur-2xl border border-black/10 dark:border-white/15 p-5 shadow-2xl pointer-events-auto"
            >
              <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.sectionId;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between py-3 px-4 rounded-2xl text-xs uppercase font-mono tracking-[0.18em] transition-colors ${
                        isActive
                          ? "bg-zinc-950 dark:bg-white text-white dark:text-[#050505] font-bold"
                          : "text-zinc-700 dark:text-silver-300 hover:bg-black/5 dark:hover:bg-white/5 hover:text-zinc-950 dark:hover:text-white"
                      }`}
                    >
                      <span>{item.name}</span>
                      <ArrowUpRight className="w-4 h-4 opacity-70" />
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-4 pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-silver-400">
                <span>{theme === "dark" ? "Dark Mode" : "Light Mode"}</span>
                <Link
                  href="/articles"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-zinc-950 dark:text-white underline underline-offset-4"
                >
                  Articles ↗
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
