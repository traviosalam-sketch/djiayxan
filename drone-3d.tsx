import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

function DroneModel() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  const bodyMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#1a1a1a",
    metalness: 0.9,
    roughness: 0.2,
  }), []);

  const accentMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#0099ff",
    metalness: 0.8,
    roughness: 0.3,
    emissive: "#0066cc",
    emissiveIntensity: 0.3,
  }), []);

  const propMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#333333",
    metalness: 0.7,
    roughness: 0.4,
  }), []);

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group ref={groupRef} scale={1.5}>
        <mesh material={bodyMaterial} castShadow>
          <boxGeometry args={[1.2, 0.15, 0.8]} />
        </mesh>
        
        <mesh position={[0, 0.1, 0.2]} material={bodyMaterial} castShadow>
          <sphereGeometry args={[0.15, 16, 16]} />
        </mesh>

        <mesh position={[0, 0.08, 0.25]} material={accentMaterial}>
          <sphereGeometry args={[0.08, 16, 16]} />
        </mesh>

        {[
          [-0.8, 0, -0.5],
          [0.8, 0, -0.5],
          [-0.8, 0, 0.5],
          [0.8, 0, 0.5],
        ].map((pos, i) => (
          <group key={i} position={pos as [number, number, number]}>
            <mesh material={bodyMaterial}>
              <cylinderGeometry args={[0.03, 0.03, 0.3, 8]} />
            </mesh>
            <mesh position={[0, 0.18, 0]} material={propMaterial}>
              <cylinderGeometry args={[0.25, 0.25, 0.02, 32]} />
            </mesh>
            <mesh position={[0, 0.2, 0]} rotation={[0, i * Math.PI / 4, 0]}>
              <boxGeometry args={[0.5, 0.01, 0.08]} />
              <meshStandardMaterial color="#444" metalness={0.6} roughness={0.4} transparent opacity={0.8} />
            </mesh>
            <mesh position={[0, 0.2, 0]} rotation={[0, i * Math.PI / 4 + Math.PI / 2, 0]}>
              <boxGeometry args={[0.5, 0.01, 0.08]} />
              <meshStandardMaterial color="#444" metalness={0.6} roughness={0.4} transparent opacity={0.8} />
            </mesh>
          </group>
        ))}

        {[[-0.4, -0.1, 0], [0.4, -0.1, 0]].map((pos, i) => (
          <mesh key={i} position={pos as [number, number, number]} rotation={[0, 0, Math.PI / 6 * (i === 0 ? 1 : -1)]} material={bodyMaterial}>
            <boxGeometry args={[0.08, 0.15, 0.3]} />
          </mesh>
        ))}

        <pointLight position={[0, 0.1, 0.3]} color="#0099ff" intensity={2} distance={3} />
        <pointLight position={[-0.8, 0.25, -0.5]} color="#00ff00" intensity={0.5} distance={1} />
        <pointLight position={[0.8, 0.25, -0.5]} color="#00ff00" intensity={0.5} distance={1} />
        <pointLight position={[-0.8, 0.25, 0.5]} color="#ff0000" intensity={0.5} distance={1} />
        <pointLight position={[0.8, 0.25, 0.5]} color="#ff0000" intensity={0.5} distance={1} />
      </group>
    </Float>
  );
}

function Particles() {
  const particlesRef = useRef<THREE.Points>(null);
  const count = 100;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.02;
      particlesRef.current.rotation.x = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#0099ff"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export function Drone3D() {
  return (
    <div className="w-full h-full absolute inset-0">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0.5, 4]} fov={50} />
        <ambientLight intensity={0.3} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <spotLight
          position={[-5, 5, 0]}
          intensity={0.5}
          color="#0099ff"
          angle={0.5}
          penumbra={1}
        />
        <DroneModel />
        <Particles />
        <Environment preset="city" />
        <fog attach="fog" args={["#0a0a0f", 5, 15]} />
      </Canvas>
    </div>
  );
}
