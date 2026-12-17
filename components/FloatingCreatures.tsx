"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface CreatureSpec {
  id: string;
  size: number;
  startX: number; // % of viewport width
  startY: number; // % of viewport height
  speedX: number;
  speedY: number;
  wingSpeed: number;
  variant: "moth" | "drone";
  mobileVisible?: boolean;
}

const CREATURES: CreatureSpec[] = [
  {
    id: "cyber-moth-1",
    size: 32,
    startX: 16,
    startY: 22,
    speedX: 0.42,
    speedY: 0.31,
    wingSpeed: 0.38,
    variant: "moth",
    mobileVisible: true,
  },
  {
    id: "cyber-drone-1",
    size: 26,
    startX: 82,
    startY: 36,
    speedX: -0.34,
    speedY: 0.27,
    wingSpeed: 0.5,
    variant: "drone",
    mobileVisible: true,
  },
  {
    id: "cyber-moth-2",
    size: 24,
    startX: 72,
    startY: 74,
    speedX: -0.28,
    speedY: -0.36,
    wingSpeed: 0.44,
    variant: "moth",
    mobileVisible: false,
  },
  {
    id: "cyber-drone-2",
    size: 22,
    startX: 24,
    startY: 78,
    speedX: 0.35,
    speedY: -0.25,
    wingSpeed: 0.55,
    variant: "drone",
    mobileVisible: false,
  },
];

function CyberMothSvg({ wingSpeed }: { wingSpeed: number }) {
  return (
    <svg viewBox="0 0 48 48" className="w-full h-full overflow-visible">
      {/* Left Wing */}
      <motion.path
        d="M23 23 C14 10, 3 13, 6 24 C8 31, 16 32, 23 26 Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.2"
        style={{ transformOrigin: "23px 24px" }}
        animate={{ scaleX: [1, 0.32, 1], rotate: [0, -8, 0] }}
        transition={{ duration: wingSpeed, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Right Wing */}
      <motion.path
        d="M25 23 C34 10, 45 13, 42 24 C40 31, 32 32, 25 26 Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.2"
        style={{ transformOrigin: "25px 24px" }}
        animate={{ scaleX: [1, 0.32, 1], rotate: [0, 8, 0] }}
        transition={{ duration: wingSpeed, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Body Core */}
      <rect x="22.4" y="16" width="3.2" height="16" rx="1.6" fill="currentColor" />
      {/* Tiny Glowing Antennae */}
      <path
        d="M23 16 Q19 10 16 11 M25 16 Q29 10 32 11"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

function CyberDroneSvg({ wingSpeed }: { wingSpeed: number }) {
  return (
    <svg viewBox="0 0 48 48" className="w-full h-full overflow-visible">
      {/* Outer Orbital Ring */}
      <motion.ellipse
        cx="24"
        cy="24"
        rx="18"
        ry="7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.45"
        style={{ transformOrigin: "24px 24px" }}
        animate={{ rotate: [0, 360] }}
        transition={{ duration: wingSpeed * 12, repeat: Infinity, ease: "linear" }}
      />
      {/* Head Capsule */}
      <rect
        x="16"
        y="17"
        width="16"
        height="14"
        rx="7"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      {/* Blinking Eyes */}
      <motion.g
        style={{ transformOrigin: "24px 24px" }}
        animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
        transition={{
          duration: 4.2,
          times: [0, 0.46, 0.5, 0.54, 1],
          repeat: Infinity,
        }}
      >
        <circle cx="21" cy="24" r="1.4" fill="currentColor" />
        <circle cx="27" cy="24" r="1.4" fill="currentColor" />
      </motion.g>
    </svg>
  );
}

export default function FloatingCreatures() {
  const [enabled, setEnabled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    setEnabled(true);
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);

    const state = CREATURES.map((c) => ({
      x: (c.startX / 100) * window.innerWidth,
      y: (c.startY / 100) * window.innerHeight,
      vx: c.speedX,
      vy: c.speedY,
      angle: 0,
      phase: Math.random() * Math.PI * 2,
    }));

    let pointerX = -9999;
    let pointerY = -9999;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
    };

    const tick = (now: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const t = now * 0.001;

      state.forEach((s, i) => {
        const node = nodeRefs.current[i];
        if (!node) return;

        // Organic meandering steering
        s.vx += Math.sin(t * 0.9 + s.phase) * 0.012;
        s.vy += Math.cos(t * 0.8 + s.phase) * 0.012;

        // Gentle curiosity/avoidance around pointer
        const dx = s.x - pointerX;
        const dy = s.y - pointerY;
        const distSq = dx * dx + dy * dy;
        if (distSq < 16000 && distSq > 1) {
          const dist = Math.sqrt(distSq);
          s.vx += (dx / dist) * 0.08;
          s.vy += (dy / dist) * 0.08;
        }

        // Clamp max speed so movement feels calm and intentional
        const speed = Math.hypot(s.vx, s.vy);
        if (speed > 1.35) {
          s.vx = (s.vx / speed) * 1.35;
          s.vy = (s.vy / speed) * 1.35;
        }

        s.x += s.vx;
        s.y += s.vy;

        // Soft boundary wrap-around padding
        const pad = 40;
        if (s.x < -pad) s.x = w + pad;
        if (s.x > w + pad) s.x = -pad;
        if (s.y < -pad) s.y = h + pad;
        if (s.y > h + pad) s.y = -pad;

        const targetAngle = Math.atan2(s.vy, s.vx) * (180 / Math.PI) + 90;
        s.angle += (targetAngle - s.angle) * 0.06;

        const rot = CREATURES[i].variant === "moth" ? s.angle : Math.sin(t + s.phase) * 8;
        node.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`;
      });

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  if (!enabled) return null;

  const activeCreatures = isMobile
    ? CREATURES.filter((c) => c.mobileVisible)
    : CREATURES;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden text-zinc-700/70 dark:text-silver-300/65"
      aria-hidden="true"
    >
      {activeCreatures.map((creature, idx) => (
        <div
          key={creature.id}
          ref={(el) => {
            nodeRefs.current[idx] = el;
          }}
          style={{
            width: creature.size,
            height: creature.size,
          }}
          className="fixed top-0 left-0 will-change-transform drop-shadow-[0_0_8px_rgba(255,255,255,0.18)]"
        >
          {creature.variant === "moth" ? (
            <CyberMothSvg wingSpeed={creature.wingSpeed} />
          ) : (
            <CyberDroneSvg wingSpeed={creature.wingSpeed} />
          )}
        </div>
      ))}
    </div>
  );
}
