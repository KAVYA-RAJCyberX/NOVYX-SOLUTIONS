import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";

interface HeroArrowSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

function ForwardArrowMesh({
  scrollProgressRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const { leftGeo, rightGeo } = useMemo(() => {
    // Stylized NOVYX N-arrow forward prism halves
    const leftShape = new THREE.Shape();
    leftShape.moveTo(-1.35, -1.1);
    leftShape.lineTo(-0.85, -1.1);
    leftShape.lineTo(-0.85, 0.25);
    leftShape.lineTo(-0.1, -1.1);
    leftShape.lineTo(0.35, -1.1);
    leftShape.lineTo(0.35, 1.1);
    leftShape.lineTo(-0.1, 1.1);
    leftShape.lineTo(-0.1, -0.2);
    leftShape.lineTo(-0.85, 1.1);
    leftShape.lineTo(-1.35, 1.1);
    leftShape.closePath();

    const rightShape = new THREE.Shape();
    rightShape.moveTo(0.05, 1.1);
    rightShape.lineTo(0.6, 1.1);
    rightShape.lineTo(1.45, 0);
    rightShape.lineTo(0.6, -1.1);
    rightShape.lineTo(0.05, -1.1);
    rightShape.lineTo(0.9, 0);
    rightShape.closePath();

    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.38,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 4,
    };

    const lGeo = new THREE.ExtrudeGeometry(leftShape, extrudeSettings);
    const rGeo = new THREE.ExtrudeGeometry(rightShape, extrudeSettings);
    lGeo.translate(0, 0, -0.19);
    rGeo.translate(0, 0, -0.19);

    return { leftGeo: lGeo, rightGeo: rGeo };
  }, []);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const progress = scrollProgressRef.current;
    const targetRotY = -0.35 + state.pointer.x * 0.25 + progress * 0.75;
    const targetRotX = 0.14 - state.pointer.y * 0.18 - progress * 0.2;
    const targetZ = progress * 2.2;

    group.rotation.y = THREE.MathUtils.lerp(
      group.rotation.y,
      targetRotY,
      Math.min(1, delta * 3.5)
    );
    group.rotation.x = THREE.MathUtils.lerp(
      group.rotation.x,
      targetRotX,
      Math.min(1, delta * 3.5)
    );
    group.position.z = THREE.MathUtils.lerp(
      group.position.z,
      targetZ,
      Math.min(1, delta * 3.5)
    );
  });

  return (
    <Float speed={1.6} rotationIntensity={0.18} floatIntensity={0.35}>
      <group ref={groupRef} rotation={[0.14, -0.35, 0]} scale={1.15}>
        <mesh geometry={leftGeo}>
          <meshPhysicalMaterial
            color="#1E1B4B"
            metalness={0.82}
            roughness={0.22}
            clearcoat={0.9}
            clearcoatRoughness={0.15}
          />
        </mesh>
        <mesh geometry={rightGeo}>
          <meshPhysicalMaterial
            color="#7C3AED"
            emissive="#EC4899"
            emissiveIntensity={0.24}
            metalness={0.75}
            roughness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroArrowScene({ scrollProgressRef }: HeroArrowSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 5, 5]} intensity={2.2} color="#E3DFFF" />
      <pointLight position={[-3, 2, 4]} intensity={14} color="#7C3AED" />
      <pointLight position={[3, -2, 3]} intensity={12} color="#EC4899" />
      <ForwardArrowMesh scrollProgressRef={scrollProgressRef} />
    </Canvas>
  );
}
