"use client";

import React, { useMemo, useRef, Component, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

export interface UniverseScrollState {
  progress: number;
  mouseX: number;
  mouseY: number;
}

interface UniverseCanvasProps {
  scrollRef: React.MutableRefObject<UniverseScrollState>;
  isLowPower: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function CosmicParticles({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#22d3ee"),
      new THREE.Color("#3b82f6"),
      new THREE.Color("#818cf8"),
      new THREE.Color("#a855f7"),
      new THREE.Color("#e0f2fe"),
    ];

    // Deterministic pseudo-random generator for clean hydration
    let seed = 4219;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const radius = 6 + rand() * 34;
      const angle = rand() * Math.PI * 2;
      pos[i3] = Math.cos(angle) * radius;
      pos[i3 + 1] = (rand() - 0.5) * 42;
      pos[i3 + 2] = -rand() * 140 + 18;

      const c = palette[Math.floor(rand() * palette.length)];
      col[i3] = c.r;
      col[i3 + 1] = c.g;
      col[i3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.z += delta * 0.018;
    pointsRef.current.rotation.y =
      Math.sin(state.clock.elapsedTime * 0.08) * 0.04;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.16}
        vertexColors
        transparent
        opacity={0.78}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function DigitalTunnel({
  scrollRef,
}: {
  scrollRef: React.MutableRefObject<UniverseScrollState>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ringConfigs = useMemo(() => {
    return Array.from({ length: 14 }, (_, i) => ({
      z: 6 - i * 9.5,
      radius: 7.5 + (i % 3) * 1.4,
      color: i % 3 === 0 ? "#22d3ee" : i % 3 === 1 ? "#6366f1" : "#a855f7",
      speed: (i % 2 === 0 ? 1 : -1) * (0.08 + (i % 4) * 0.03),
      tube: 0.035 + (i % 2) * 0.015,
    }));
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const p = scrollRef.current.progress;
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((child, idx) => {
      const cfg = ringConfigs[idx];
      if (!cfg) return;
      child.rotation.z = t * cfg.speed + p * Math.PI * (idx % 2 === 0 ? 1 : -1);
      child.rotation.x = Math.sin(t * 0.25 + idx) * 0.08;
    });
  });

  return (
    <group ref={groupRef}>
      {ringConfigs.map((cfg, i) => (
        <mesh key={i} position={[0, 0, cfg.z]}>
          <torusGeometry args={[cfg.radius, cfg.tube, 10, 64]} />
          <meshBasicMaterial
            color={cfg.color}
            transparent
            opacity={0.22}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function NeuralOrbitalCluster() {
  const groupRef = useRef<THREE.Group>(null);
  const { linePositions, nodePositions } = useMemo(() => {
    const nodes: THREE.Vector3[] = [];
    let seed = 9187;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 24; i++) {
      nodes.push(
        new THREE.Vector3(
          (rand() - 0.5) * 18,
          (rand() - 0.5) * 10,
          -42 + (rand() - 0.5) * 20
        )
      );
    }
    const segs: number[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 7.2) {
          segs.push(
            nodes[i].x,
            nodes[i].y,
            nodes[i].z,
            nodes[j].x,
            nodes[j].y,
            nodes[j].z
          );
        }
      }
    }
    const nodeArr = new Float32Array(nodes.length * 3);
    nodes.forEach((n, idx) => {
      nodeArr[idx * 3] = n.x;
      nodeArr[idx * 3 + 1] = n.y;
      nodeArr[idx * 3 + 2] = n.z;
    });
    return {
      linePositions: new Float32Array(segs),
      nodePositions: nodeArr,
    };
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.04;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.4;
  });

  return (
    <group ref={groupRef}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.18}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[nodePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.34}
          color="#a855f7"
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

function AwardGoldenShards() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(180 * 3);
    let seed = 7731;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 180; i++) {
      arr[i * 3] = (rand() - 0.5) * 26;
      arr[i * 3 + 1] = (rand() - 0.5) * 14;
      arr[i * 3 + 2] = -94 + (rand() - 0.5) * 24;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.035;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.22}
        color="#fbbf24"
        transparent
        opacity={0.62}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function HorizonCityGrid() {
  const pillars = useMemo(() => {
    const list: { x: number; z: number; h: number; w: number }[] = [];
    let seed = 3141;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 28; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      list.push({
        x: side * (6.5 + rand() * 14),
        z: -56 - rand() * 34,
        h: 3 + rand() * 9,
        w: 0.7 + rand() * 1.1,
      });
    }
    return list;
  }, []);

  return (
    <group position={[0, -6.5, 0]}>
      <gridHelper args={[140, 48, "#22d3ee", "#1e3a8a"]} position={[0, 0, -52]} />
      {pillars.map((p, i) => (
        <mesh key={i} position={[p.x, p.h / 2, p.z]}>
          <boxGeometry args={[p.w, p.h, p.w]} />
          <meshBasicMaterial
            color={i % 3 === 0 ? "#22d3ee" : i % 3 === 1 ? "#6366f1" : "#a855f7"}
            wireframe
            transparent
            opacity={0.14}
          />
        </mesh>
      ))}
    </group>
  );
}

function ContactPortalRings() {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.z = t * 0.14;
  });

  return (
    <group ref={groupRef} position={[0, 0, -118]}>
      <mesh>
        <torusGeometry args={[6.2, 0.08, 12, 80]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.48} />
      </mesh>
      <mesh rotation={[0.3, 0.4, 0]}>
        <torusGeometry args={[8.2, 0.05, 12, 80]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.34} />
      </mesh>
      <mesh rotation={[-0.25, -0.35, 0]}>
        <torusGeometry args={[10.5, 0.04, 12, 80]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

function CameraRig({
  scrollRef,
}: {
  scrollRef: React.MutableRefObject<UniverseScrollState>;
}) {
  const targetPos = useRef(new THREE.Vector3(0, 0, 12));

  useFrame((state, delta) => {
    const p = scrollRef.current.progress;
    const mx = scrollRef.current.mouseX;
    const my = scrollRef.current.mouseY;

    // Continuous cinematic flight path along Z from Hero (12) -> Contact (-106)
    const desiredZ = 12 - p * 116;
    const desiredX = Math.sin(p * Math.PI * 3.2) * 2.2 + mx * 1.1;
    const desiredY = Math.cos(p * Math.PI * 2.4) * 0.8 + my * 0.6;

    const lerpAmt = Math.min(1, delta * 3.5);
    targetPos.current.lerp(
      new THREE.Vector3(desiredX, desiredY, desiredZ),
      lerpAmt
    );

    state.camera.position.copy(targetPos.current);
    state.camera.lookAt(
      Math.sin(p * Math.PI * 2) * 0.8,
      Math.cos(p * Math.PI * 1.5) * 0.35,
      desiredZ - 14
    );
  });

  return null;
}

function FallbackBackdrop() {
  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{
        background:
          "radial-gradient(circle at 20% 20%, rgba(34,211,238,0.14), transparent 45%), radial-gradient(circle at 80% 35%, rgba(168,85,247,0.14), transparent 48%), radial-gradient(circle at 50% 80%, rgba(59,130,246,0.14), transparent 50%), #02040a",
      }}
    />
  );
}

export function UniverseCanvas({ scrollRef, isLowPower }: UniverseCanvasProps) {
  return (
    <CanvasErrorBoundary fallback={<FallbackBackdrop />}>
      <div
        className="fixed inset-0 -z-10 pointer-events-none"
        aria-hidden="true"
      >
        <Canvas
          camera={{ position: [0, 0, 12], fov: 56, near: 0.1, far: 180 }}
          dpr={isLowPower ? [1, 1] : [1, 1.5]}
          gl={{
            antialias: false,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <color attach="background" args={["#02040a"]} />
          <fogExp2 attach="fog" args={["#02040a", 0.019]} />
          <CameraRig scrollRef={scrollRef} />
          <CosmicParticles count={isLowPower ? 520 : 1200} />
          <DigitalTunnel scrollRef={scrollRef} />
          {!isLowPower && <NeuralOrbitalCluster />}
          <HorizonCityGrid />
          <AwardGoldenShards />
          <ContactPortalRings />
        </Canvas>
        {/* Soft vignette for consistent cinematic depth & text readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, transparent 45%, rgba(2,4,10,0.68) 100%)",
          }}
        />
      </div>
    </CanvasErrorBoundary>
  );
}
