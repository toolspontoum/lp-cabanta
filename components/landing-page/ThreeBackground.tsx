"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, Points, PointMaterial, MeshDistortMaterial } from "@react-three/drei";
import { useRef, useState, useMemo } from "react";
import * as THREE from "three";

const createRng = (seed: number) => {
    let value = seed;
    return () => {
        value = (value * 1664525 + 1013904223) % 4294967296;
        return value / 4294967296;
    };
};

const generateParticlePositions = (count: number, seed = 7) => {
    const rand = createRng(seed);
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
        const r = 3 + rand() * 3;
        const theta = rand() * 2 * Math.PI;
        const phi = Math.acos(2 * rand() - 1);
        p[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        p[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        p[i * 3 + 2] = r * Math.cos(phi);
    }
    return p;
};

function NeuralCore() {
    const meshRef = useRef<THREE.Mesh>(null!);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        meshRef.current.rotation.x = t * 0.1;
        meshRef.current.rotation.y = t * 0.15;
    });

    return (
        <Float speed={1} rotationIntensity={0.2} floatIntensity={0.2}>
            <mesh ref={meshRef}>
                <octahedronGeometry args={[1.2, 0]} />
                <meshPhysicalMaterial
                    color="#AF944F"
                    metalness={1}
                    roughness={0.1}
                    reflectivity={1}
                    emissive="#AF944F"
                    emissiveIntensity={0.2}
                    transparent
                    opacity={0.8}
                />
            </mesh>
        </Float>
    );
}

function DataParticles({ count = 1500 }) {
    const points = useMemo(() => generateParticlePositions(count, 11), [count]);

    const pointsRef = useRef<THREE.Points>(null!);
    useFrame((state) => {
        pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.03;
    });

    return (
        <Points ref={pointsRef} positions={points} stride={3}>
            <PointMaterial
                transparent
                color="#AF944F"
                size={0.012}
                sizeAttenuation={true}
                depthWrite={false}
                opacity={0.25}
            />
        </Points>
    );
}

function InfiniteGrid() {
    const gridRef = useRef<THREE.Group>(null!);
    useFrame((state) => {
        gridRef.current.position.z = (state.clock.getElapsedTime() * 0.8) % 2;
    });

    return (
        <group ref={gridRef}>
            <gridHelper args={[60, 40, "#111", "#111"]} position={[0, -2.5, 0]} />
            <gridHelper args={[60, 40, "#111", "#111"]} position={[0, -2.5, -60]} />
        </group>
    );
}

export default function ThreeBackground() {
    return (
        <div className="fixed inset-0 -z-10 bg-[#020202] overflow-hidden pointer-events-none">
            <Canvas
                camera={{ position: [0, 0, 6], fov: 45 }}
                dpr={[1, 1.5]} // Limit pixel ratio for performance
                gl={{ antialias: false, powerPreference: "high-performance" }}
            >
                <color attach="background" args={["#020202"]} />
                <fog attach="fog" args={["#020202", 5, 18]} />
                <ambientLight intensity={0.2} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1.5} color="#AF944F" />
                <pointLight position={[-5, -5, -5]} intensity={0.5} color="#AF944F" />

                <NeuralCore />
                <DataParticles />
                <InfiniteGrid />

                <Environment preset="night" />
            </Canvas>
            {/* Optimized overlays replacing heavy blurs */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#020202]/20 to-[#020202]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(175,148,79,0.08)_0%,transparent_50%)]" />
        </div>
    );
}
