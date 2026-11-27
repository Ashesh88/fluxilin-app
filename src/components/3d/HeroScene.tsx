'use client';

import React, { useRef, useMemo, useEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sphere, PresentationControls } from '@react-three/drei';
import * as THREE from 'three';

function Interactive3DObject() {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const wireframeRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const onPointerMove = (e: MouseEvent) => {
      mouse.current.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.targetY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener('pointermove', onPointerMove);
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  useFrame((_, delta) => {
    mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.06;
    mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.06;

    if (groupRef.current) {
      groupRef.current.rotation.y = mouse.current.x * 0.7;
      groupRef.current.rotation.x = -mouse.current.y * 0.5;
      groupRef.current.position.x = mouse.current.x * 0.3;
      groupRef.current.position.y = mouse.current.y * 0.25;
    }

    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.25;
      meshRef.current.rotation.z += delta * 0.1;
    }

    if (wireframeRef.current) {
      wireframeRef.current.rotation.y += delta * 0.25;
      wireframeRef.current.rotation.z += delta * 0.1;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.4;
      ringRef.current.rotation.x = Math.PI / 3 + mouse.current.y * 0.3;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.3;
      ring2Ref.current.rotation.y = mouse.current.x * 0.35;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Matte architectural charcoal core */}
      <mesh
        ref={meshRef}
        scale={hovered ? 0.95 : 0.88}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color={hovered ? '#2A2927' : '#1A1A18'}
          roughness={0.35}
          metalness={0.65}
        />
      </mesh>

      {/* Crisp Vermilion architectural wireframe */}
      <mesh ref={wireframeRef} scale={hovered ? 0.97 : 0.9}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#D94E28"
          roughness={0.2}
          metalness={0.5}
          wireframe={true}
          transparent
          opacity={hovered ? 0.85 : 0.55}
        />
      </mesh>

      {/* Ring 1 — Vermilion */}
      <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.45, 0.018, 16, 100]} />
        <meshStandardMaterial
          color="#D94E28"
          roughness={0.25}
          metalness={0.5}
        />
      </mesh>

      {/* Ring 2 — Warm Charcoal */}
      <mesh ref={ring2Ref} rotation={[-Math.PI / 4, Math.PI / 5, 0]}>
        <torusGeometry args={[1.75, 0.012, 16, 100]} />
        <meshStandardMaterial
          color="#575651"
          roughness={0.3}
          metalness={0.6}
          transparent
          opacity={0.75}
        />
      </mesh>
    </group>
  );
}

function OrbitNodes() {
  const nodes = [
    { pos: [-1.6, 1.1, 0] as [number, number, number], color: '#D94E28', scale: 0.11, speed: 1.8 },
    { pos: [1.7, 0.8, -0.4] as [number, number, number], color: '#1A1A18', scale: 0.14, speed: 1.5 },
    { pos: [-1.4, -1.2, 0.4] as [number, number, number], color: '#575651', scale: 0.1, speed: 2.0 },
    { pos: [1.5, -1.1, 0.2] as [number, number, number], color: '#D94E28', scale: 0.11, speed: 1.4 },
  ];

  return (
    <>
      {nodes.map((n, i) => (
        <Float key={i} speed={n.speed} floatIntensity={1.2} rotationIntensity={0.8}>
          <Sphere position={n.pos} scale={n.scale} args={[1, 20, 20]}>
            <meshStandardMaterial color={n.color} roughness={0.3} metalness={0.6} />
          </Sphere>
        </Float>
      ))}
    </>
  );
}

function ParticleField() {
  const ref = useRef<THREE.Points>(null);
  const count = 120;

  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 12;
      p[i * 3 + 1] = (Math.random() - 0.5) * 12;
      p[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2;
    }
    return p;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.03;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.045} color="#8B8980" transparent opacity={0.45} />
    </points>
  );
}

export function HeroScene() {
  return (
    <>
      <ambientLight intensity={0.9} color="#ffffff" />
      <directionalLight position={[6, 6, 6]} intensity={1.8} color="#fff7ed" />
      <pointLight position={[-4, 3, 3]} intensity={3} color="#D94E28" distance={15} />
      <pointLight position={[4, -3, -2]} intensity={2} color="#f5f5f4" distance={12} />

      <PresentationControls
        global={false}
        cursor={true}
        snap={true}
        speed={2.2}
        zoom={1}
        rotation={[0, 0, 0]}
        polar={[-Math.PI / 3, Math.PI / 3]}
        azimuth={[-Math.PI / 2, Math.PI / 2]}
      >
        <Interactive3DObject />
        <OrbitNodes />
      </PresentationControls>

      <ParticleField />
    </>
  );
}
