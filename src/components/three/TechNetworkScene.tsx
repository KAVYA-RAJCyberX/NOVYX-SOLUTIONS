import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";

interface TechNetworkSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

const NODE_COORDS: [number, number, number][] = [
  [0, 1.75, 0.2],
  [1.65, 0.85, -0.4],
  [1.75, -0.75, 0.45],
  [0.55, -1.65, -0.35],
  [-1.35, -1.1, 0.5],
  [-1.7, 0.45, -0.25],
  [-0.75, 1.35, -0.6],
  [0.2, 0.15, 1.5],
];

function NetworkCluster({
  scrollProgressRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const clusterRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  const lineGeometry = useMemo(() => {
    const points: THREE.Vector3[] = [];
    for (let i = 0; i < NODE_COORDS.length; i++) {
      const a = new THREE.Vector3(...NODE_COORDS[i]);
      points.push(new THREE.Vector3(0, 0, 0), a);
      const next = new THREE.Vector3(
        ...NODE_COORDS[(i + 1) % NODE_COORDS.length]
      );
      points.push(a, next);
    }
    return new THREE.BufferGeometry().setFromPoints(points);
  }, []);

  useFrame((state, delta) => {
    const cluster = clusterRef.current;
    const core = coreRef.current;
    if (!cluster || !core) return;

    const progress = scrollProgressRef.current;
    cluster.rotation.y += delta * 0.14;
    cluster.rotation.x = THREE.MathUtils.lerp(
      cluster.rotation.x,
      -state.pointer.y * 0.25 + (progress - 0.5) * 0.4,
      Math.min(1, delta * 3)
    );
    cluster.rotation.z = THREE.MathUtils.lerp(
      cluster.rotation.z,
      state.pointer.x * 0.15,
      Math.min(1, delta * 3)
    );

    core.rotation.y -= delta * 0.3;
    core.rotation.x += delta * 0.18;
  });

  return (
    <group ref={clusterRef}>
      {/* Central NOVYX geometric crystal */}
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.68, 0]} />
        <meshPhysicalMaterial
          color="#7C3AED"
          emissive="#1E1B4B"
          metalness={0.75}
          roughness={0.18}
          wireframe={false}
        />
      </mesh>
      <mesh rotation={[0.4, 0.4, 0]}>
        <octahedronGeometry args={[0.88, 0]} />
        <meshBasicMaterial color="#EC4899" wireframe transparent opacity={0.38} />
      </mesh>

      {/* Connecting edges */}
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#7C3AED" transparent opacity={0.48} />
      </lineSegments>

      {/* Outer technology nodes */}
      {NODE_COORDS.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[0.11, 16, 16]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#EC4899" : "#D2BBFF"}
            emissive={idx % 2 === 0 ? "#EC4899" : "#7C3AED"}
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function TechNetworkScene({
  scrollProgressRef,
}: TechNetworkSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 5.4], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 4, 4]} intensity={14} color="#7C3AED" />
      <pointLight position={[-4, -3, 3]} intensity={10} color="#EC4899" />
      <NetworkCluster scrollProgressRef={scrollProgressRef} />
    </Canvas>
  );
}
