"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "./ThemeProvider";

/**
 * Stylized low-poly 3D cloud puff that drifts gently in the background.
 */
function StylizedCloud({
  startPos,
  speed,
  driftRange = 1.1,
  color,
}: {
  startPos: [number, number, number];
  speed: number;
  driftRange?: number;
  color: string;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime * speed;
    groupRef.current.position.x = startPos[0] + Math.sin(t) * driftRange;
    groupRef.current.position.y = startPos[1] + Math.cos(t * 1.4) * 0.08;
  });

  return (
    <group ref={groupRef} position={startPos} scale={0.45}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.55, 14, 12]} />
        <meshStandardMaterial color={color} roughness={0.65} metalness={0.15} />
      </mesh>
      <mesh position={[-0.45, -0.1, 0]}>
        <sphereGeometry args={[0.38, 12, 10]} />
        <meshStandardMaterial color={color} roughness={0.65} metalness={0.15} />
      </mesh>
      <mesh position={[0.45, -0.1, 0]}>
        <sphereGeometry args={[0.4, 12, 10]} />
        <meshStandardMaterial color={color} roughness={0.65} metalness={0.15} />
      </mesh>
    </group>
  );
}

/**
 * Left Companion — Glasses-wearing stylized fox-inspired 3D character in studio satin finish.
 */
function GlassesCompanion({
  position,
  isDark,
  pointerRef,
}: {
  position: [number, number, number];
  isDark: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!groupRef.current) return;

    groupRef.current.position.y = position[1] + Math.sin(t * 1.7) * 0.08;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      0.18 + pointerRef.current.x * 0.28 + Math.sin(t * 0.7) * 0.1,
      0.06
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -pointerRef.current.y * 0.18,
      0.06
    );

    const blink = t % 4.1 > 3.94 ? 0.12 : 1;
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(
        leftEyeRef.current.scale.y,
        blink,
        0.35
      );
      rightEyeRef.current.scale.y = leftEyeRef.current.scale.y;
    }
  });

  const bodyMat = {
    color: isDark ? "#d4d4d8" : "#27272a",
    metalness: 0.55,
    roughness: 0.28,
  };
  const accentMat = {
    color: isDark ? "#3f3f46" : "#71717a",
    metalness: 0.75,
    roughness: 0.22,
  };
  const eyeColor = isDark ? "#09090b" : "#ffffff";

  return (
    <group ref={groupRef} position={position} scale={0.78}>
      {/* Torso */}
      <mesh position={[0, -0.35, 0]}>
        <capsuleGeometry args={[0.34, 0.25, 10, 16]} />
        <meshStandardMaterial {...accentMat} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.22, 0]}>
        <sphereGeometry args={[0.44, 20, 18]} />
        <meshStandardMaterial {...bodyMat} />
      </mesh>
      {/* Pointed Ears */}
      <mesh position={[-0.28, 0.65, 0]} rotation={[0, 0, 0.28]}>
        <coneGeometry args={[0.14, 0.34, 12]} />
        <meshStandardMaterial {...accentMat} />
      </mesh>
      <mesh position={[0.28, 0.65, 0]} rotation={[0, 0, -0.28]}>
        <coneGeometry args={[0.14, 0.34, 12]} />
        <meshStandardMaterial {...accentMat} />
      </mesh>
      {/* Glasses Frames */}
      <mesh position={[-0.16, 0.25, 0.41]}>
        <torusGeometry args={[0.11, 0.02, 10, 20]} />
        <meshStandardMaterial color={isDark ? "#09090b" : "#f4f4f5"} metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0.16, 0.25, 0.41]}>
        <torusGeometry args={[0.11, 0.02, 10, 20]} />
        <meshStandardMaterial color={isDark ? "#09090b" : "#f4f4f5"} metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.25, 0.41]}>
        <boxGeometry args={[0.1, 0.02, 0.02]} />
        <meshStandardMaterial color={isDark ? "#09090b" : "#f4f4f5"} metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Eyes */}
      <mesh ref={leftEyeRef} position={[-0.16, 0.25, 0.41]}>
        <sphereGeometry args={[0.045, 10, 10]} />
        <meshBasicMaterial color={eyeColor} />
      </mesh>
      <mesh ref={rightEyeRef} position={[0.16, 0.25, 0.41]}>
        <sphereGeometry args={[0.045, 10, 10]} />
        <meshBasicMaterial color={eyeColor} />
      </mesh>
      {/* Medallion */}
      <mesh position={[0, -0.24, 0.34]}>
        <cylinderGeometry args={[0.11, 0.11, 0.04, 16]} />
        <meshStandardMaterial color="#f4f4f5" metalness={0.9} roughness={0.15} />
      </mesh>
    </group>
  );
}

/**
 * Center Companion — Crowned stylized friend in polished silver/obsidian.
 */
function CrownedCompanion({
  position,
  isDark,
  pointerRef,
}: {
  position: [number, number, number];
  isDark: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!groupRef.current) return;

    groupRef.current.position.y = position[1] + Math.sin(t * 1.9 + 1.2) * 0.1;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      pointerRef.current.x * 0.35 + Math.sin(t * 0.6) * 0.12,
      0.06
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -pointerRef.current.y * 0.2,
      0.06
    );

    const blink = (t + 1.3) % 4.5 > 4.34 ? 0.12 : 1;
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(
        leftEyeRef.current.scale.y,
        blink,
        0.35
      );
      rightEyeRef.current.scale.y = leftEyeRef.current.scale.y;
    }
  });

  const headColor = isDark ? "#f4f4f5" : "#18181b";
  const bodyColor = isDark ? "#27272a" : "#71717a";
  const eyeColor = isDark ? "#09090b" : "#ffffff";

  return (
    <group ref={groupRef} position={position} scale={0.86}>
      {/* Torso */}
      <mesh position={[0, -0.34, 0]}>
        <capsuleGeometry args={[0.36, 0.26, 10, 16]} />
        <meshPhysicalMaterial
          color={bodyColor}
          metalness={0.78}
          roughness={0.22}
          clearcoat={0.7}
        />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.22, 0]}>
        <sphereGeometry args={[0.45, 22, 18]} />
        <meshPhysicalMaterial
          color={headColor}
          metalness={0.65}
          roughness={0.2}
          clearcoat={0.8}
        />
      </mesh>
      {/* Rounded Ears */}
      <mesh position={[-0.38, 0.48, 0]}>
        <sphereGeometry args={[0.16, 14, 12]} />
        <meshStandardMaterial color={headColor} metalness={0.55} roughness={0.25} />
      </mesh>
      <mesh position={[0.38, 0.48, 0]}>
        <sphereGeometry args={[0.16, 14, 12]} />
        <meshStandardMaterial color={headColor} metalness={0.55} roughness={0.25} />
      </mesh>
      {/* 3-Spike Crown */}
      <mesh position={[-0.12, 0.72, 0]} rotation={[0, 0, 0.22]}>
        <coneGeometry args={[0.06, 0.22, 10]} />
        <meshStandardMaterial color="#a1a1aa" metalness={0.9} roughness={0.18} />
      </mesh>
      <mesh position={[0, 0.76, 0]}>
        <coneGeometry args={[0.07, 0.28, 10]} />
        <meshStandardMaterial color="#ffffff" metalness={0.9} roughness={0.15} />
      </mesh>
      <mesh position={[0.12, 0.72, 0]} rotation={[0, 0, -0.22]}>
        <coneGeometry args={[0.06, 0.22, 10]} />
        <meshStandardMaterial color="#a1a1aa" metalness={0.9} roughness={0.18} />
      </mesh>
      {/* Eyes */}
      <mesh ref={leftEyeRef} position={[-0.15, 0.24, 0.41]}>
        <sphereGeometry args={[0.048, 10, 10]} />
        <meshBasicMaterial color={eyeColor} />
      </mesh>
      <mesh ref={rightEyeRef} position={[0.15, 0.24, 0.41]}>
        <sphereGeometry args={[0.048, 10, 10]} />
        <meshBasicMaterial color={eyeColor} />
      </mesh>
      {/* Medallion */}
      <mesh position={[0, -0.24, 0.36]}>
        <cylinderGeometry args={[0.11, 0.11, 0.04, 16]} />
        <meshStandardMaterial color="#ffffff" metalness={0.92} roughness={0.12} />
      </mesh>
    </group>
  );
}

/**
 * Right Companion — Maned stylized lion-inspired 3D character.
 */
function ManedCompanion({
  position,
  isDark,
  pointerRef,
}: {
  position: [number, number, number];
  isDark: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!groupRef.current) return;

    groupRef.current.position.y = position[1] + Math.sin(t * 1.6 + 2.4) * 0.08;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      -0.18 + pointerRef.current.x * 0.28 + Math.sin(t * 0.75 + 1) * 0.1,
      0.06
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -pointerRef.current.y * 0.18,
      0.06
    );

    const blink = (t + 2.4) % 3.9 > 3.74 ? 0.12 : 1;
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(
        leftEyeRef.current.scale.y,
        blink,
        0.35
      );
      rightEyeRef.current.scale.y = leftEyeRef.current.scale.y;
    }
  });

  const faceColor = isDark ? "#e4e4e7" : "#3f3f46";
  const maneColor = isDark ? "#27272a" : "#18181b";
  const eyeColor = isDark ? "#09090b" : "#ffffff";

  return (
    <group ref={groupRef} position={position} scale={0.78}>
      {/* Torso */}
      <mesh position={[0, -0.35, 0]}>
        <capsuleGeometry args={[0.34, 0.25, 10, 16]} />
        <meshStandardMaterial color={faceColor} metalness={0.55} roughness={0.28} />
      </mesh>
      {/* Sculpted Mane Halo */}
      <mesh position={[0, 0.22, -0.08]}>
        <torusGeometry args={[0.45, 0.14, 12, 24]} />
        <meshStandardMaterial color={maneColor} metalness={0.75} roughness={0.25} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.22, 0.02]}>
        <sphereGeometry args={[0.42, 20, 18]} />
        <meshStandardMaterial color={faceColor} metalness={0.55} roughness={0.24} />
      </mesh>
      {/* Eyes */}
      <mesh ref={leftEyeRef} position={[-0.14, 0.24, 0.4]}>
        <sphereGeometry args={[0.045, 10, 10]} />
        <meshBasicMaterial color={eyeColor} />
      </mesh>
      <mesh ref={rightEyeRef} position={[0.14, 0.24, 0.4]}>
        <sphereGeometry args={[0.045, 10, 10]} />
        <meshBasicMaterial color={eyeColor} />
      </mesh>
      {/* Medallion */}
      <mesh position={[0, -0.24, 0.34]}>
        <cylinderGeometry args={[0.11, 0.11, 0.04, 16]} />
        <meshStandardMaterial color="#f4f4f5" metalness={0.9} roughness={0.15} />
      </mesh>
    </group>
  );
}

function TrioStage({
  isDark,
  pointerRef,
}: {
  isDark: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const stageRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.2;
    }
    if (stageRef.current) {
      stageRef.current.rotation.y = THREE.MathUtils.lerp(
        stageRef.current.rotation.y,
        pointerRef.current.x * 0.16,
        0.05
      );
    }
  });

  return (
    <>
      <ambientLight intensity={isDark ? 0.38 : 0.72} />
      <directionalLight position={[4, 6, 5]} intensity={1.7} color="#ffffff" />
      <directionalLight position={[-4, -2, 3]} intensity={0.7} color="#a1a1aa" />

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
          position={[4, 1, 3]}
        />
      </Environment>

      <group ref={stageRef} position={[0, 0.05, 0]}>
        <Float speed={1.3} rotationIntensity={0.08} floatIntensity={0.22}>
          <GlassesCompanion
            position={[-1.35, -0.05, 0.1]}
            isDark={isDark}
            pointerRef={pointerRef}
          />
          <CrownedCompanion
            position={[0, 0.12, 0.35]}
            isDark={isDark}
            pointerRef={pointerRef}
          />
          <ManedCompanion
            position={[1.35, -0.05, 0.1]}
            isDark={isDark}
            pointerRef={pointerRef}
          />
        </Float>

        {/* Drifting Background Low-Poly Clouds */}
        <StylizedCloud
          startPos={[-1.6, 1.05, -1.2]}
          speed={0.45}
          driftRange={0.55}
          color={isDark ? "#3f3f46" : "#d4d4d8"}
        />
        <StylizedCloud
          startPos={[1.55, 0.95, -1.3]}
          speed={0.38}
          driftRange={0.6}
          color={isDark ? "#52525b" : "#e4e4e7"}
        />

        {/* Subtle Floating Orbital Ring under the Trio */}
        <mesh ref={ringRef} position={[0, -0.95, 0.1]} rotation={[Math.PI / 2.2, 0, 0]}>
          <torusGeometry args={[1.95, 0.014, 10, 80]} />
          <meshStandardMaterial
            color={isDark ? "#d4d4d8" : "#52525b"}
            metalness={0.9}
            roughness={0.2}
            transparent
            opacity={0.35}
          />
        </mesh>
      </group>
    </>
  );
}

export default function LiqFloatingCompanion3D() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );

    try {
      const c = document.createElement("canvas");
      if (!(c.getContext("webgl2") || c.getContext("webgl"))) {
        setWebglReady(false);
      }
    } catch {
      setWebglReady(false);
    }

    const onMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current = { x: nx, y: ny };
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      observer.disconnect();
    };
  }, []);

  if (!webglReady) return null;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[210px] sm:h-[240px] pointer-events-none select-none"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.35]}
        frameloop={reducedMotion ? "demand" : inView ? "always" : "never"}
        camera={{ position: [0, 0.1, 4.6], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none" }}
      >
        <TrioStage isDark={isDark} pointerRef={pointerRef} />
      </Canvas>
    </div>
  );
}
