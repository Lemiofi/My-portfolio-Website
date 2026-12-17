"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "./ThemeProvider";

interface SceneContentProps {
  scrollProgressRef: React.MutableRefObject<number>;
  isMobile: boolean;
  isDark: boolean;
}

/**
 * Lusion-inspired 6-way metallic cross connector sculpture.
 */
function CrossConnector({
  position,
  scale = 1,
  color = "#d4d4d8",
  metalness = 0.9,
  roughness = 0.18,
  rotationSpeed = 0.3,
}: {
  position: [number, number, number];
  scale?: number;
  color?: string;
  metalness?: number;
  roughness?: number;
  rotationSpeed?: number;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * rotationSpeed * 0.6;
    ref.current.rotation.y += delta * rotationSpeed;
  });

  const materialProps = {
    color,
    metalness,
    roughness,
    envMapIntensity: 1.35,
  };

  return (
    <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.7}>
      <group ref={ref} position={position} scale={scale}>
        <mesh castShadow receiveShadow>
          <capsuleGeometry args={[0.14, 0.42, 8, 16]} />
          <meshStandardMaterial {...materialProps} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
          <capsuleGeometry args={[0.14, 0.42, 8, 16]} />
          <meshStandardMaterial {...materialProps} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
          <capsuleGeometry args={[0.14, 0.42, 8, 16]} />
          <meshStandardMaterial {...materialProps} />
        </mesh>
      </group>
    </Float>
  );
}

/**
 * Sleek Lusion-inspired 3D Cyber-Creature companion:
 * - Capsule head/torso + dark glass visor + blinking eyes
 * - Little floating hands that bob & wave
 * - Orbits gently and tilts to look toward the user's pointer
 */
function CyberBuddy({
  orbitRadius,
  orbitSpeed,
  orbitOffset = 0,
  baseY = 0,
  scale = 0.55,
  bodyColor,
  eyeColor,
}: {
  orbitRadius: number;
  orbitSpeed: number;
  orbitOffset?: number;
  baseY?: number;
  scale?: number;
  bodyColor: string;
  eyeColor: string;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const leftHandRef = useRef<THREE.Mesh>(null);
  const rightHandRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!rootRef.current) return;

    // Smooth figure-8 / orbital patrol path
    const angle = t * orbitSpeed + orbitOffset;
    const x = Math.cos(angle) * orbitRadius;
    const z = Math.sin(angle) * (orbitRadius * 0.65);
    const y = baseY + Math.sin(t * 1.9 + orbitOffset) * 0.25;

    rootRef.current.position.set(x, y, z);

    // Look gently toward the mouse pointer
    const lookY = state.pointer.x * 0.65 + Math.sin(angle) * 0.25;
    const lookX = -state.pointer.y * 0.4;
    rootRef.current.rotation.y = THREE.MathUtils.lerp(
      rootRef.current.rotation.y,
      lookY,
      0.08
    );
    rootRef.current.rotation.x = THREE.MathUtils.lerp(
      rootRef.current.rotation.x,
      lookX,
      0.08
    );

    // Periodic eye blink every ~4 seconds
    const blinkCycle = (t + orbitOffset) % 4.2;
    const eyeScaleY = blinkCycle > 4.02 ? 0.12 : 1;
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(
        leftEyeRef.current.scale.y,
        eyeScaleY,
        0.35
      );
      rightEyeRef.current.scale.y = leftEyeRef.current.scale.y;
    }

    // Playful hovering hand wave
    if (leftHandRef.current && rightHandRef.current) {
      leftHandRef.current.position.y = -0.05 + Math.sin(t * 4.2 + orbitOffset) * 0.1;
      rightHandRef.current.position.y = 0.12 + Math.cos(t * 4.8 + orbitOffset) * 0.12;
    }
  });

  return (
    <group ref={rootRef} scale={scale}>
      {/* Head / Body Capsule */}
      <mesh castShadow receiveShadow>
        <capsuleGeometry args={[0.38, 0.34, 12, 20]} />
        <meshPhysicalMaterial
          color={bodyColor}
          metalness={0.85}
          roughness={0.18}
          clearcoat={0.9}
          envMapIntensity={1.4}
        />
      </mesh>

      {/* Dark Glass Visor */}
      <mesh position={[0, 0.08, 0.27]}>
        <boxGeometry args={[0.52, 0.24, 0.2]} />
        <meshStandardMaterial color="#09090b" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Glowing Blinking Eyes */}
      <mesh ref={leftEyeRef} position={[-0.11, 0.08, 0.38]}>
        <sphereGeometry args={[0.048, 12, 12]} />
        <meshBasicMaterial color={eyeColor} />
      </mesh>
      <mesh ref={rightEyeRef} position={[0.11, 0.08, 0.38]}>
        <sphereGeometry args={[0.048, 12, 12]} />
        <meshBasicMaterial color={eyeColor} />
      </mesh>

      {/* Little Antenna */}
      <mesh position={[0, 0.62, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.22, 8]} />
        <meshStandardMaterial color="#a1a1aa" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.76, 0]}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshBasicMaterial color={eyeColor} />
      </mesh>

      {/* Floating Hands */}
      <mesh ref={leftHandRef} position={[-0.55, -0.05, 0.08]}>
        <sphereGeometry args={[0.1, 12, 12]} />
        <meshStandardMaterial color={bodyColor} metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh ref={rightHandRef} position={[0.55, 0.1, 0.12]}>
        <sphereGeometry args={[0.1, 12, 12]} />
        <meshStandardMaterial color={bodyColor} metalness={0.85} roughness={0.2} />
      </mesh>
    </group>
  );
}

function SilverParticles({ count, isDark }: { count: number; isDark: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 9;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 7 - 1.5;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.022;
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      state.pointer.y * 0.08,
      0.04
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.034}
        color={isDark ? "#d4d4d8" : "#52525b"}
        transparent
        opacity={isDark ? 0.42 : 0.35}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function KineticSculpture({ scrollProgressRef, isMobile, isDark }: SceneContentProps) {
  const clusterRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const knotRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const scroll = scrollProgressRef.current;

    if (knotRef.current) {
      knotRef.current.rotation.x += delta * 0.14;
      knotRef.current.rotation.y += delta * 0.22;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.18;
      ringRef.current.rotation.x =
        Math.PI / 3 + Math.sin(state.clock.elapsedTime * 0.4) * 0.12;
    }

    if (clusterRef.current) {
      const targetRotY = state.pointer.x * 0.35;
      const targetRotX = -state.pointer.y * 0.25;
      clusterRef.current.rotation.y = THREE.MathUtils.lerp(
        clusterRef.current.rotation.y,
        targetRotY,
        0.05
      );
      clusterRef.current.rotation.x = THREE.MathUtils.lerp(
        clusterRef.current.rotation.x,
        targetRotX,
        0.05
      );
      clusterRef.current.position.y = THREE.MathUtils.lerp(
        clusterRef.current.position.y,
        -scroll * 1.1,
        0.08
      );
    }

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      state.pointer.x * 0.45,
      0.04
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      state.pointer.y * 0.3,
      0.04
    );
    state.camera.lookAt(0, 0, 0);
  });

  const clusterX = isMobile ? 0 : -0.35;
  const clusterScale = isMobile ? 0.78 : 1;

  return (
    <>
      <ambientLight intensity={isDark ? 0.28 : 0.65} />
      <directionalLight position={[5, 6, 5]} intensity={1.8} color="#ffffff" castShadow />
      <directionalLight position={[-6, -3, -4]} intensity={0.85} color="#a1a1aa" />
      <pointLight position={[0, 2, 4]} intensity={1.2} color="#e4e4e7" />

      <Environment resolution={128}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="rect"
            intensity={isDark ? 2.4 : 3.2}
            color="#ffffff"
            scale={[10, 4, 1]}
            position={[0, 5, -5]}
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            color="#d4d4d8"
            scale={[8, 2, 1]}
            position={[-6, -2, 3]}
            rotation={[0, Math.PI / 2, 0]}
          />
          <Lightformer
            form="ring"
            intensity={1.5}
            color="#f4f4f5"
            scale={4}
            position={[5, 2, 4]}
          />
        </group>
      </Environment>

      <group ref={clusterRef} position={[clusterX, 0, -0.5]} scale={clusterScale}>
        {/* Main Kinetic Metallic Sculpture */}
        <Float speed={1.25} rotationIntensity={0.2} floatIntensity={0.45}>
          <mesh ref={knotRef} castShadow receiveShadow>
            <torusKnotGeometry
              args={[1.18, 0.34, isMobile ? 84 : 132, isMobile ? 16 : 24, 2, 3]}
            />
            <meshPhysicalMaterial
              color={isDark ? "#1c1c20" : "#f4f4f6"}
              metalness={isDark ? 0.94 : 0.78}
              roughness={isDark ? 0.16 : 0.22}
              clearcoat={0.9}
              clearcoatRoughness={0.12}
              envMapIntensity={isDark ? 1.6 : 1.9}
            />
          </mesh>
        </Float>

        {/* Orbital Precision Ring */}
        <mesh ref={ringRef} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[2.35, 0.012, 12, 96]} />
          <meshStandardMaterial
            color={isDark ? "#d4d4d8" : "#52525b"}
            metalness={0.95}
            roughness={0.15}
            transparent
            opacity={0.45}
          />
        </mesh>

        {/* Lusion-inspired Cross Connectors */}
        <CrossConnector
          position={[-2.5, 1.35, 0.6]}
          scale={0.72}
          color={isDark ? "#e4e4e7" : "#18181b"}
          metalness={0.92}
          roughness={0.14}
          rotationSpeed={0.35}
        />
        <CrossConnector
          position={[2.45, -1.25, 0.4]}
          scale={0.62}
          color={isDark ? "#27272a" : "#71717a"}
          metalness={0.95}
          roughness={0.18}
          rotationSpeed={-0.28}
        />

        {/* Living 3D Cyber-Buddy Creatures orbiting & looking at pointer */}
        <CyberBuddy
          orbitRadius={2.65}
          orbitSpeed={0.42}
          orbitOffset={0.4}
          baseY={0.85}
          scale={isMobile ? 0.48 : 0.56}
          bodyColor={isDark ? "#e4e4e7" : "#18181b"}
          eyeColor={isDark ? "#ffffff" : "#f4f4f5"}
        />
        {!isMobile && (
          <CyberBuddy
            orbitRadius={2.9}
            orbitSpeed={-0.32}
            orbitOffset={3.2}
            baseY={-0.95}
            scale={0.44}
            bodyColor={isDark ? "#27272a" : "#e4e4e7"}
            eyeColor="#ffffff"
          />
        )}
      </group>

      <SilverParticles count={isMobile ? 65 : 135} isDark={isDark} />
    </>
  );
}

export default function HeroScene3D() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(rm);

    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);

    try {
      const testCanvas = document.createElement("canvas");
      const gl =
        testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
      if (!gl) setWebglReady(false);
    } catch {
      setWebglReady(false);
    }

    const onScroll = () => {
      const vh = window.innerHeight || 900;
      scrollProgressRef.current = Math.min(1.5, Math.max(0, window.scrollY / vh));
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  if (!webglReady) {
    return (
      <div
        ref={containerRef}
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06)_0%,transparent_70%)]"
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    >
      <Canvas
        shadows={!isMobile}
        dpr={isMobile ? [1, 1.25] : [1, 1.5]}
        frameloop={reducedMotion ? "demand" : inView ? "always" : "never"}
        camera={{ position: [0, 0, 6.2], fov: 42, near: 0.1, far: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ pointerEvents: "none" }}
      >
        <KineticSculpture
          scrollProgressRef={scrollProgressRef}
          isMobile={isMobile}
          isDark={isDark}
        />
      </Canvas>
    </div>
  );
}
