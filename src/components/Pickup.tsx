import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useGameStore } from "../store/useGameStore";

const Pickup = () => {
  const pickup = useGameStore((s) => s.pickup);
  const groupRef = useRef<THREE.Group>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  const isSpecial = pickup.type === "special";

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;

    groupRef.current.position.y = 0.3 + Math.sin(t * 3) * 0.1;

    groupRef.current.rotation.y = t * 1.5;

    const pulseScale = isSpecial
      ? 1 + Math.sin(t * 4) * 0.15
      : 1 + Math.sin(t * 2) * 0.05;
    groupRef.current.scale.setScalar(pulseScale);

    if (glowRef.current) {
      const mat = glowRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = isSpecial
        ? 2 + Math.sin(t * 5) * 1.5
        : 0.8 + Math.sin(t * 3) * 0.3;
    }
  });

  return (
    <group position={[pickup.position.x, 0, pickup.position.z]}>
      <group ref={groupRef}>
        {isSpecial ? (
          <>
            <mesh ref={glowRef} castShadow>
              <boxGeometry args={[0.5, 0.4, 0.5]} />
              <meshStandardMaterial
                color="#ED1C24"
                emissive="#ED1C24"
                emissiveIntensity={0.8}
                roughness={0.3}
                metalness={0.4}
              />
            </mesh>
            <pointLight color="#f39c12" intensity={1.0} distance={2} />
          </>
        ) : (
          <>
            <mesh ref={glowRef} castShadow>
              <boxGeometry args={[0.4, 0.3, 0.4]} />
              <meshStandardMaterial
                color="#f1c40f"
                emissive="#f1c40f"
                emissiveIntensity={0.8}
                roughness={0.3}
                metalness={0.4}
              />
            </mesh>
            <pointLight color="#f39c12" intensity={0.5} distance={2} />
          </>
        )}
      </group>
    </group>
  );
};

export default Pickup;
