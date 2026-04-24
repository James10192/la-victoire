"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useMemo, useRef, Suspense } from "react";
import * as THREE from "three";

function Embers() {
  const points = useRef<THREE.Points>(null);
  const count = 240;

  const { positions, speeds, offsets } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const offsets = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 6;
      positions[i * 3 + 1] = Math.random() * -4 - 1;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
      speeds[i] = 0.4 + Math.random() * 0.9;
      offsets[i] = Math.random() * Math.PI * 2;
    }
    return { positions, speeds, offsets };
  }, []);

  useFrame((state) => {
    const mesh = points.current;
    if (!mesh) return;
    const geo = mesh.geometry as THREE.BufferGeometry;
    const attr = geo.attributes.position as THREE.BufferAttribute;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const yIdx = i * 3 + 1;
      const xIdx = i * 3;
      attr.array[yIdx] = ((attr.array[yIdx] as number) + 0.015 * speeds[i]);
      attr.array[xIdx] = (attr.array[xIdx] as number) + Math.sin(t * 0.8 + offsets[i]) * 0.003;
      if ((attr.array[yIdx] as number) > 4) {
        attr.array[yIdx] = -4;
        attr.array[xIdx] = (Math.random() - 0.5) * 6;
      }
    }
    attr.needsUpdate = true;
    mesh.rotation.y = t * 0.05;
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
        size={0.08}
        color="#e87722"
        transparent
        opacity={0.75}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

function Flame() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const m = ref.current;
    if (!m) return;
    const t = state.clock.elapsedTime;
    m.scale.x = 1 + Math.sin(t * 4) * 0.05;
    m.scale.y = 1 + Math.cos(t * 3.5) * 0.06;
    m.rotation.z = Math.sin(t * 1.2) * 0.05;
  });
  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.6}>
      <mesh ref={ref} position={[0, 0.2, 0]}>
        <icosahedronGeometry args={[0.9, 1]} />
        <meshStandardMaterial
          color="#c93428"
          emissive="#a22322"
          emissiveIntensity={0.9}
          roughness={0.4}
          metalness={0.1}
          flatShading
        />
      </mesh>
      <mesh position={[0, 0.35, 0]} scale={0.7}>
        <icosahedronGeometry args={[0.6, 1]} />
        <meshStandardMaterial
          color="#e87722"
          emissive="#e87722"
          emissiveIntensity={1.3}
          roughness={0.3}
          flatShading
        />
      </mesh>
      <mesh position={[0, 0.55, 0]} scale={0.4}>
        <icosahedronGeometry args={[0.5, 1]} />
        <meshStandardMaterial
          color="#ffd27a"
          emissive="#d59a31"
          emissiveIntensity={1.6}
          roughness={0.2}
          flatShading
        />
      </mesh>
    </Float>
  );
}

function CoalRing() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = state.clock.elapsedTime * 0.1;
  });
  return (
    <mesh ref={ref} position={[0, -0.7, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[1.3, 0.08, 16, 48]} />
      <meshStandardMaterial
        color="#2c2415"
        emissive="#a22322"
        emissiveIntensity={0.4}
        roughness={1}
      />
    </mesh>
  );
}

export default function FlameScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.6, 4.2], fov: 45 }}
      style={{ width: "100%", height: "100%" }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.35} />
        <pointLight position={[0, 1, 2]} intensity={6} color="#e87722" distance={8} />
        <pointLight position={[-2, -1, 2]} intensity={3} color="#a22322" distance={6} />
        <pointLight position={[2, -1, 2]} intensity={2} color="#d59a31" distance={5} />
        <Flame />
        <CoalRing />
        <Embers />
        <Sparkles count={40} scale={[5, 4, 3]} size={2} speed={0.4} color="#d59a31" />
      </Suspense>
    </Canvas>
  );
}
