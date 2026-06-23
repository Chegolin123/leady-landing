"use client";
import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function FloatingShape({
  position,
  color,
  speed,
  distort,
  scale,
}: {
  position: [number, number, number];
  color: string;
  speed: number;
  distort: number;
  scale: number;
}) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * speed) * 0.3;
    mesh.current.rotation.y += 0.002;
    mesh.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * speed * 0.7) * 0.5;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={mesh} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial
          color={color}
          distort={distort}
          speed={2}
          roughness={0.4}
          metalness={0.1}
          transparent
          opacity={0.15}
        />
      </mesh>
    </Float>
  );
}

function FloatingTorus({
  position,
  color,
  speed,
}: {
  position: [number, number, number];
  color: string;
  speed: number;
}) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.x += 0.005 * speed;
    mesh.current.rotation.y += 0.008 * speed;
    mesh.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * 0.5 * speed) * 0.8;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={1.5}>
      <mesh ref={mesh} position={position}>
        <torusGeometry args={[1, 0.15, 16, 64]} />
        <meshStandardMaterial
          color={color}
          roughness={0.3}
          metalness={0.2}
          transparent
          opacity={0.08}
          wireframe
        />
      </mesh>
    </Float>
  );
}

function Particles() {
  const count = 200;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    return pos;
  }, []);

  const ref = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.02;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.1;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#6c5ce7" transparent opacity={0.5} />
    </points>
  );
}

export function ThreeBackground() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={0.5} color="#6c5ce7" />
        <pointLight position={[-10, -5, 5]} intensity={0.3} color="#a78bfa" />

        <FloatingShape
          position={[-5, 1, -2]}
          color="#6c5ce7"
          speed={0.5}
          distort={0.3}
          scale={1.5}
        />
        <FloatingShape
          position={[4, -1, -1]}
          color="#a78bfa"
          speed={0.7}
          distort={0.4}
          scale={1.2}
        />
        <FloatingShape
          position={[0, 2, -3]}
          color="#8b5cf6"
          speed={0.4}
          distort={0.25}
          scale={1}
        />

        <FloatingTorus position={[-3, -2, -2]} color="#6c5ce7" speed={1} />
        <FloatingTorus position={[5, 2, -3]} color="#a78bfa" speed={0.6} />

        <Particles />
      </Canvas>
    </div>
  );
}
