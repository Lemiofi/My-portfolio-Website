"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "./ThemeProvider";

function LivingSentinel({ isDark }: { isDark: boolean }) {
  const headRef = useRef<THREE.Group>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (headRef.current) {
      headRef.current.rotation.y = THREE.MathUtils.lerp(
        headRef.current.rotation.y,
        state.pointer.x * 0.55 + Math.sin(t * 0.5) * 0.15,
        0.05
      );
      headRef.current.rotation.x = THREE.MathUtils.lerp(
        headRef.current.rotation.x,
        -state.pointer.y * 0.4,
        0.05
      );
    }
    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.14;
      wireRef.current.rotation.x += delta * 0.09;
    }

    const blink = t % 4.4 > 4.22 ? 0.1 : 1;
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(
        leftEyeRef.current.scale.y,
        blink,
        0.35
      );
      rightEyeRef.current.scale.y = leftEyeRef.current.scale.y;
    }
  });

  return (
    <>
      <ambientLight intensity={isDark ? 0.25 : 0.65} />
      <directionalLight position={[4, 5, 4]} intensity={1.7} color="#ffffff" />
      <directionalLight position={[-4, -3, -2]} intensity={0.65} color="#a1a1aa" />

      <Environment resolution={64}>
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#ffffff"
          scale={[8, 3, 1]}
          position={[0, 4, -4]}
        />
        <Lightformer
          form="ring"
          intensity={1.3}
          color="#d4d4d8"
          scale={3}
          position={[-4, -2, 3]}
        />
      </Environment>

      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.55}>
        <group position={[1.85, 0.2, -1]}>
          <group ref={headRef}>
            <mesh>
              <icosahedronGeometry args={[1.1, 1]} />
              <meshPhysicalMaterial
                color={isDark ? "#18181c" : "#d4d4d8"}
                metalness={0.94}
                roughness={0.16}
                clearcoat={0.85}
                envMapIntensity={1.5}
              />
            </mesh>
            {/* Visor & Blinking Creature Eyes */}
            <mesh position={[0, 0.06, 0.92]}>
              <boxGeometry args={[0.82, 0.34, 0.26]} />
              <meshStandardMaterial color="#09090b" metalness={0.9} roughness={0.12} />
            </mesh>
            <mesh ref={leftEyeRef} position={[-0.18, 0.06, 1.07]}>
              <sphereGeometry args={[0.072, 12, 12]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
            <mesh ref={rightEyeRef} position={[0.18, 0.06, 1.07]}>
              <sphereGeometry args={[0.072, 12, 12]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>

          {/* Outer Orbiting Wireframe Shell */}
          <mesh ref={wireRef} scale={1.5}>
            <icosahedronGeometry args={[1.15, 1]} />
            <meshBasicMaterial
              color={isDark ? "#d4d4d8" : "#52525b"}
              wireframe
              transparent
              opacity={0.16}
            />
          </mesh>
        </group>
      </Float>
    </>
  );
}

export default function ContactScene3D() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);

    try {
      const c = document.createElement("canvas");
      if (!(c.getContext("webgl2") || c.getContext("webgl"))) {
        setWebglReady(false);
      }
    } catch {
      setWebglReady(false);
    }

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      window.removeEventListener("resize", checkMobile);
      observer.disconnect();
    };
  }, []);

  if (!webglReady || isMobile) {
    return (
      <div
        ref={containerRef}
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.04)_0%,transparent_55%)]"
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 pointer-events-none opacity-85"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.35]}
        frameloop={reducedMotion ? "demand" : inView ? "always" : "never"}
        camera={{ position: [0, 0, 5.5], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none" }}
      >
        <LivingSentinel isDark={isDark} />
      </Canvas>
    </div>
  );
}
