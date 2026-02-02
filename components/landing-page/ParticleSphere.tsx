"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points } from "@react-three/drei";
import * as THREE from "three";

const createRng = (seed: number) => {
    let value = seed;
    return () => {
        value = (value * 1664525 + 1013904223) % 4294967296;
        return value / 4294967296;
    };
};

const generateSpherePositions = (count: number, seed = 42) => {
    const rand = createRng(seed);
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
        const r = 2.5;
        const theta = 2 * Math.PI * rand();
        const phi = Math.acos(2 * rand() - 1);
        p[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        p[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        p[i * 3 + 2] = r * Math.cos(phi);
    }
    return p;
};

const vertexShader = `
    uniform float uTime;
    uniform float uPulseTime;
    uniform vec3 uPulsePosition;
    attribute float aSize;
    varying float vOpacity;

    void main() {
        vec3 pos = position;
        
        // Auto-rotation effect in shader for efficiency
        float angleY = uTime * 0.1;
        float angleX = uTime * 0.05;
        
        mat3 rotY = mat3(
            cos(angleY), 0, sin(angleY),
            0, 1, 0,
            -sin(angleY), 0, cos(angleY)
        );
        
        mat3 rotX = mat3(
            1, 0, 0,
            0, cos(angleX), -sin(angleX),
            0, sin(angleX), cos(angleX)
        );
        
        pos = rotY * rotX * pos;

        // Pulse wave logic
        float dist = distance(pos, uPulsePosition);
        float wave = sin(dist * 10.0 - uPulseTime * 5.0) * 0.5 + 0.5;
        float pulseAttr = exp(-abs(dist - uPulseTime * 0.5) * 2.0) * (1.0 - uPulseTime * 0.1);
        
        if (uPulseTime > 0.0 && uPulseTime < 10.0) {
            pos += normalize(pos - uPulsePosition) * pulseAttr * 1.2;
        }

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        
        // Much larger particles with better attenuation
        gl_PointSize = 40.0 * (1.0 / -mvPosition.z); 
        gl_Position = projectionMatrix * mvPosition;
        
        vOpacity = 0.7 + pulseAttr * 0.3;
    }
`;

const fragmentShader = `
    varying float vOpacity;
    void main() {
        float d = distance(gl_PointCoord, vec2(0.5));
        if (d > 0.5) discard;
        
        // Radial glow effect
        float glow = pow(1.0 - d * 2.0, 2.0);
        vec3 color = vec3(0.85, 0.72, 0.38); // Brighter gold saturation
        
        gl_FragColor = vec4(color, vOpacity * glow);
    }
`;

function SpherePoints() {
    const pointsRef = useRef<THREE.Points>(null!);
    const materialRef = useRef<THREE.ShaderMaterial>(null!);
    const { raycaster, mouse, camera } = useThree();

    const count = 6000; // Increased density
    const positions = useMemo(() => generateSpherePositions(count, 101), [count]);

    const uniforms = useMemo(() => ({
        uTime: { value: 0 },
        uPulseTime: { value: 0 },
        uPulsePosition: { value: new THREE.Vector3(0, 0, 0) }
    }), []);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        if (materialRef.current) {
            materialRef.current.uniforms.uTime.value = time;
            if (materialRef.current.uniforms.uPulseTime.value > 0) {
                materialRef.current.uniforms.uPulseTime.value += 0.1;
                if (materialRef.current.uniforms.uPulseTime.value > 15) {
                    materialRef.current.uniforms.uPulseTime.value = 0;
                }
            }
        }
    });

    const handlePointerDown = (event: any) => {
        event.stopPropagation();
        const intersects = raycaster.intersectObject(pointsRef.current);
        if (intersects.length > 0) {
            const point = intersects[0].point;
            if (materialRef.current) {
                materialRef.current.uniforms.uPulsePosition.value.copy(point);
                materialRef.current.uniforms.uPulseTime.value = 0.1;
            }
        }
    };

    return (
        <Points
            ref={pointsRef}
            positions={positions}
            stride={3}
            frustumCulled={false}
            onPointerDown={handlePointerDown}
        >
            <shaderMaterial
                ref={materialRef}
                transparent
                depthWrite={false}
                blending={THREE.AdditiveBlending}
                vertexShader={vertexShader}
                fragmentShader={fragmentShader}
                uniforms={uniforms}
            />
        </Points>
    );
}

export default function ParticleSphere() {
    return (
        <div className="w-full h-[400px] md:h-[600px] cursor-pointer touch-none">
            <Canvas camera={{ position: [0, 0, 7], fov: 45 }} gl={{ antialias: true }}>
                <SpherePoints />
            </Canvas>
        </div>
    );
}
