import { useMemo, useRef, useEffect, type JSX } from "react";
import * as THREE from "three";

const GRID_SIZE = 10;
const POST_COUNT = 4 * GRID_SIZE;

const FencePosts = () => {
  const cylinderRef = useRef<THREE.InstancedMesh>(null);
  const sphereRef = useRef<THREE.InstancedMesh>(null);

  const positions = useMemo(() => {
    const pos: [number, number, number][] = [];
    for (let i = 0; i < GRID_SIZE; i++) {
      pos.push([-0.5, 0, i]);
      pos.push([GRID_SIZE - 0.5, 0, i]);
      pos.push([i, 0, -0.5]);
      pos.push([i, 0, GRID_SIZE - 0.5]);
    }
    return pos;
  }, []);

  useEffect(() => {
    if (!cylinderRef.current || !sphereRef.current) return;
    const matrix = new THREE.Matrix4();
    positions.forEach(([x, y, z], i) => {
      matrix.setPosition(x, y + 0.2, z);
      cylinderRef.current!.setMatrixAt(i, matrix);
      matrix.setPosition(x, y + 0.6, z);
      sphereRef.current!.setMatrixAt(i, matrix);
    });
    cylinderRef.current.instanceMatrix.needsUpdate = true;
    sphereRef.current.instanceMatrix.needsUpdate = true;
  }, [positions]);

  return (
    <>
      <instancedMesh
        ref={cylinderRef}
        args={[undefined, undefined, POST_COUNT]}
      >
        <cylinderGeometry args={[0.02, 0.04, 0.5, 6]} />
        <meshStandardMaterial color="#28282B" roughness={0.8} />
      </instancedMesh>
      <instancedMesh ref={sphereRef} args={[undefined, undefined, POST_COUNT]}>
        <sphereGeometry args={[0.2, 12, 12]} />
        <meshStandardMaterial
          color="#FCBF49"
          roughness={0.1}
          emissive={"#FCBF49"}
          emissiveIntensity={1.5}
        />
      </instancedMesh>
    </>
  );
};

const Ground = () => {
  const tiles = useMemo(() => {
    const t: JSX.Element[] = [];
    for (let z = 0; z < GRID_SIZE; z++) {
      for (let x = 0; x < GRID_SIZE; x++) {
        if ((x + z) % 2 !== 0) {
          t.push(
            <mesh
              key={`tile-${x}-${z}`}
              position={[x, 0.001, z]}
              rotation={[-Math.PI * 0.5, 0, 0]}
              receiveShadow
            >
              <planeGeometry args={[0.96, 0.96]} />
              <meshStandardMaterial color={"#007200"} roughness={0.85} />
            </mesh>,
          );
        }
      }
    }
    return t;
  }, []);

  return (
    <group>
      {tiles}
      <FencePosts />
    </group>
  );
};

export default Ground;
