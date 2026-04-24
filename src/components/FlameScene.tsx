"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  MeshDistortMaterial,
  ContactShadows,
} from "@react-three/drei";
import { useMemo, useRef, Suspense } from "react";
import * as THREE from "three";

/* -------------------------------------------------------------------------- */
/*  Coals — glowing embers arranged in a pit                                  */
/* -------------------------------------------------------------------------- */
function Coals() {
  const group = useRef<THREE.Group>(null);

  const coals = useMemo(() => {
    const arr: {
      pos: [number, number, number];
      scale: number;
      heat: number;
      phase: number;
    }[] = [];
    const count = 28;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      const radius = 0.25 + Math.random() * 1.05;
      arr.push({
        pos: [
          Math.cos(angle) * radius,
          -0.78 + Math.random() * 0.08,
          Math.sin(angle) * radius,
        ],
        scale: 0.14 + Math.random() * 0.14,
        heat: 0.7 + Math.random() * 0.3,
        phase: Math.random() * Math.PI * 2,
      });
    }
    // inner cluster — most intense
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      arr.push({
        pos: [Math.cos(a) * 0.12, -0.78, Math.sin(a) * 0.12],
        scale: 0.18,
        heat: 1.0,
        phase: Math.random() * Math.PI * 2,
      });
    }
    return arr;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const g = group.current;
    if (!g) return;
    g.children.forEach((child, i) => {
      const c = coals[i];
      if (!c) return;
      const mesh = child as THREE.Mesh;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      const pulse = 0.75 + Math.sin(t * 2.5 + c.phase) * 0.25;
      mat.emissiveIntensity = c.heat * pulse * 2.8;
    });
  });

  return (
    <group ref={group}>
      {coals.map((c, i) => (
        <mesh key={i} position={c.pos} scale={c.scale}>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#3a1a0a"
            emissive={c.heat > 0.9 ? "#ffae3d" : "#ff5a1a"}
            emissiveIntensity={2}
            roughness={0.9}
            metalness={0.2}
          />
        </mesh>
      ))}

      {/* Central glowing mass under the coals */}
      <mesh position={[0, -0.85, 0]}>
        <sphereGeometry args={[0.6, 24, 24]} />
        <meshBasicMaterial color="#ff7a1a" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*  Brazier — the metal pit + grill bars                                      */
/* -------------------------------------------------------------------------- */
function Brazier() {
  const grillRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!grillRef.current) return;
    grillRef.current.rotation.y = state.clock.elapsedTime * 0.06;
  });

  const bars = useMemo(() => {
    const arr: { rotation: number }[] = [];
    for (let i = 0; i < 10; i++) arr.push({ rotation: (i / 10) * Math.PI });
    return arr;
  }, []);

  return (
    <group position={[0, 0, 0]}>
      {/* Outer pit wall */}
      <mesh position={[0, -0.95, 0]}>
        <cylinderGeometry args={[1.6, 1.4, 0.5, 48, 1, true]} />
        <meshStandardMaterial
          color="#2a1a10"
          roughness={0.95}
          metalness={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Rim (bronze) */}
      <mesh position={[0, -0.68, 0]}>
        <torusGeometry args={[1.6, 0.06, 16, 48]} />
        <meshStandardMaterial
          color="#8a5a2a"
          roughness={0.35}
          metalness={0.95}
          emissive="#4a1a05"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Ash bed */}
      <mesh position={[0, -0.88, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.4, 48]} />
        <meshStandardMaterial
          color="#1a0f06"
          roughness={1}
          emissive="#8a2a0a"
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Grill bars — rotating slowly */}
      <group ref={grillRef} position={[0, -0.55, 0]}>
        {bars.map((b, i) => (
          <mesh key={i} rotation={[0, b.rotation, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 3.0, 12]} />
            <meshStandardMaterial
              color="#2a1a0a"
              roughness={0.55}
              metalness={0.85}
              emissive="#4a1a05"
              emissiveIntensity={0.5}
            />
          </mesh>
        ))}
        {/* Outer ring on grill */}
        <mesh>
          <torusGeometry args={[1.5, 0.035, 12, 48]} />
          <meshStandardMaterial
            color="#2a1a0a"
            roughness={0.5}
            metalness={0.9}
            emissive="#4a1a05"
            emissiveIntensity={0.5}
          />
        </mesh>
        {/* Inner ring on grill */}
        <mesh>
          <torusGeometry args={[0.8, 0.028, 12, 32]} />
          <meshStandardMaterial
            color="#2a1a0a"
            roughness={0.5}
            metalness={0.9}
            emissive="#4a1a05"
            emissiveIntensity={0.4}
          />
        </mesh>
      </group>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*  Flame — layered distorted icosahedrons with warm emissive                 */
/* -------------------------------------------------------------------------- */
function Flames() {
  const g = useRef<THREE.Group>(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const grp = g.current;
    if (!grp) return;
    grp.children.forEach((c, i) => {
      c.position.y = 0.1 + i * 0.45 + Math.sin(t * 3 + i) * 0.06;
      c.rotation.y = t * (0.4 + i * 0.2);
      c.rotation.z = Math.sin(t * 2 + i) * 0.15;
    });
  });

  return (
    <group ref={g}>
      {/* Base wide flame */}
      <Float speed={3} rotationIntensity={0.3} floatIntensity={0.2}>
        <mesh scale={[0.75, 1.1, 0.75]}>
          <icosahedronGeometry args={[0.65, 2]} />
          <MeshDistortMaterial
            color="#c93428"
            emissive="#c93428"
            emissiveIntensity={2.4}
            roughness={0.4}
            distort={0.4}
            speed={4}
          />
        </mesh>
      </Float>

      {/* Middle hotter */}
      <Float speed={3.5} rotationIntensity={0.4} floatIntensity={0.3}>
        <mesh scale={[0.55, 0.95, 0.55]}>
          <icosahedronGeometry args={[0.55, 2]} />
          <MeshDistortMaterial
            color="#e87722"
            emissive="#e87722"
            emissiveIntensity={3.2}
            roughness={0.3}
            distort={0.45}
            speed={5}
          />
        </mesh>
      </Float>

      {/* Tip — brightest */}
      <Float speed={4} rotationIntensity={0.5} floatIntensity={0.4}>
        <mesh scale={[0.35, 0.75, 0.35]}>
          <icosahedronGeometry args={[0.45, 2]} />
          <MeshDistortMaterial
            color="#ffd27a"
            emissive="#ffb347"
            emissiveIntensity={4}
            roughness={0.2}
            distort={0.55}
            speed={6}
          />
        </mesh>
      </Float>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*  Smoke — particles drifting upward                                         */
/* -------------------------------------------------------------------------- */
function Smoke() {
  const points = useRef<THREE.Points>(null);
  const count = 120;

  const { positions, seeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 1.2;
      positions[i * 3 + 1] = Math.random() * 3;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 1.2;
      seeds[i] = Math.random();
    }
    return { positions, seeds };
  }, []);

  useFrame((state) => {
    const mesh = points.current;
    if (!mesh) return;
    const attr = mesh.geometry.attributes.position as THREE.BufferAttribute;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const yIdx = i * 3 + 1;
      const xIdx = i * 3;
      const zIdx = i * 3 + 2;
      attr.array[yIdx] = ((attr.array[yIdx] as number) + 0.008 + seeds[i] * 0.005);
      attr.array[xIdx] = (attr.array[xIdx] as number) + Math.sin(t * 0.5 + seeds[i] * 10) * 0.002;
      attr.array[zIdx] = (attr.array[zIdx] as number) + Math.cos(t * 0.4 + seeds[i] * 10) * 0.002;
      if ((attr.array[yIdx] as number) > 3.5) {
        attr.array[yIdx] = 0.3;
        attr.array[xIdx] = (Math.random() - 0.5) * 0.6;
        attr.array[zIdx] = (Math.random() - 0.5) * 0.6;
      }
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.16}
        color="#4a3a2a"
        transparent
        opacity={0.18}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

/* -------------------------------------------------------------------------- */
/*  Embers — ascending sparks                                                 */
/* -------------------------------------------------------------------------- */
function Embers() {
  const points = useRef<THREE.Points>(null);
  const count = 160;

  const { positions, speeds, offsets } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const offsets = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 2.2;
      positions[i * 3 + 1] = -0.3 + Math.random() * 2.2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2.2;
      speeds[i] = 0.4 + Math.random() * 1.1;
      offsets[i] = Math.random() * Math.PI * 2;
    }
    return { positions, speeds, offsets };
  }, []);

  useFrame((state) => {
    const mesh = points.current;
    if (!mesh) return;
    const attr = mesh.geometry.attributes.position as THREE.BufferAttribute;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const yIdx = i * 3 + 1;
      const xIdx = i * 3;
      attr.array[yIdx] = ((attr.array[yIdx] as number) + 0.02 * speeds[i]);
      attr.array[xIdx] = (attr.array[xIdx] as number) + Math.sin(t * 0.9 + offsets[i]) * 0.004;
      if ((attr.array[yIdx] as number) > 3.5) {
        attr.array[yIdx] = -0.5;
        attr.array[xIdx] = (Math.random() - 0.5) * 1.2;
      }
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#ffae3d"
        transparent
        opacity={0.95}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

/* -------------------------------------------------------------------------- */
/*  Auto-orbit camera                                                         */
/* -------------------------------------------------------------------------- */
function OrbitCamera() {
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const radius = 4.4;
    state.camera.position.x = Math.sin(t * 0.12) * radius;
    state.camera.position.z = Math.cos(t * 0.12) * radius;
    state.camera.position.y = 1.8 + Math.sin(t * 0.2) * 0.15;
    state.camera.lookAt(0, 0.2, 0);
  });
  return null;
}

/* -------------------------------------------------------------------------- */
/*  Scene export                                                              */
/* -------------------------------------------------------------------------- */
export default function FlameScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.8, 4.4], fov: 42 }}
      style={{ width: "100%", height: "100%" }}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
    >
      <Suspense fallback={null}>
        {/* Ambient warmth */}
        <ambientLight intensity={0.15} color="#4a2010" />

        {/* Dominant glow from coals */}
        <pointLight
          position={[0, -0.3, 0]}
          intensity={14}
          color="#ff6a1a"
          distance={8}
          decay={1.5}
        />
        {/* Flame key light */}
        <pointLight
          position={[0, 1.2, 0]}
          intensity={5}
          color="#e87722"
          distance={6}
          decay={1.8}
        />
        {/* Rim — cold blue for contrast */}
        <pointLight
          position={[-3, 2, -2]}
          intensity={1.2}
          color="#3a4a6a"
          distance={12}
          decay={2}
        />

        <Brazier />
        <Coals />
        <Flames />
        <Smoke />
        <Embers />

        {/* Ground reflection */}
        <ContactShadows
          position={[0, -0.98, 0]}
          opacity={0.45}
          scale={8}
          blur={2.2}
          far={4}
          color="#1a0a05"
        />

        <Environment preset="night" background={false} />

        <OrbitCamera />

        {/* Atmospheric fog */}
        <fog attach="fog" args={["#1a0f08", 5, 12]} />
      </Suspense>
    </Canvas>
  );
}
