"use client";

import React, { useEffect, useRef, useState } from "react";
import { useTheme } from "./ThemeProvider";

export default function CustomCursor() {
  const { theme } = useTheme();
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(pointer: fine) and (hover: hover)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;
    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isHovering = false;
    let isVisible = false;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        ringX = mouseX;
        ringY = mouseY;
      }

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("a, button, input, select, textarea, [data-cursor='hover']")
      );
      isHovering = interactive;
    };

    const onMouseLeave = () => {
      isVisible = false;
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.opacity = isVisible ? "1" : "0";
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${isHovering ? 0.5 : 1})`;
      }

      if (ringRef.current) {
        ringRef.current.style.opacity = isVisible ? "1" : "0";
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${isHovering ? 1.65 : 1})`;
        const isDark = document.documentElement.classList.contains("dark");
        ringRef.current.style.borderColor = isHovering
          ? isDark
            ? "rgba(255, 255, 255, 0.72)"
            : "rgba(9, 9, 11, 0.72)"
          : isDark
          ? "rgba(212, 212, 216, 0.35)"
          : "rgba(9, 9, 11, 0.28)";
        ringRef.current.style.backgroundColor = isHovering
          ? isDark
            ? "rgba(255, 255, 255, 0.06)"
            : "rgba(9, 9, 11, 0.05)"
          : "transparent";
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [theme]);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[100] hidden md:block"
      aria-hidden="true"
    >
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border transition-[border-color,background-color] duration-200 will-change-transform opacity-0"
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-zinc-950 dark:bg-white will-change-transform opacity-0"
      />
    </div>
  );
}
