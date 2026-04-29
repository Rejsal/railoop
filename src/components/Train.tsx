import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  useGameStore,
  type Position,
  type Direction,
} from "../store/useGameStore";
import { LocomotiveCar } from "./models/Locomotive";
import { useControls } from "leva";
import { Wagon } from "./models/Wagon";

const GRID_SIZE = 10;

function getRotationFromDirection(dir: Direction): number {
  if (dir.x === 1) return -Math.PI / 2;
  if (dir.x === -1) return Math.PI / 2;
  if (dir.z === 1) return Math.PI;
  return 0;
}

function getDirectionBetween(from: Position, to: Position): Direction {
  let dx = to.x - from.x;
  let dz = to.z - from.z;

  if (dx > GRID_SIZE / 2) dx -= GRID_SIZE;
  if (dx < -GRID_SIZE / 2) dx += GRID_SIZE;
  if (dz > GRID_SIZE / 2) dz -= GRID_SIZE;
  if (dz < -GRID_SIZE / 2) dz += GRID_SIZE;

  if (dx !== 0) dx = dx > 0 ? 1 : -1;
  if (dz !== 0) dz = dz > 0 ? 1 : -1;

  return { x: dx, z: dz };
}

function updateGroupTransform(
  group: THREE.Group,
  targetPos: THREE.Vector3,
  targetRotation: number,
  delta: number,
) {
  const dx = Math.abs(group.position.x - targetPos.x);
  const dz = Math.abs(group.position.z - targetPos.z);

  if (dx > 1.5 || dz > 1.5) {
    group.position.copy(targetPos);
  } else {
    group.position.lerp(targetPos, Math.min(1, delta * 25));
  }

  let diff = targetRotation - group.rotation.y;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  group.rotation.y += diff * Math.min(1, delta * 25);
}

const Locomotive = ({
  position,
  direction,
}: {
  position: Position;
  direction: Direction;
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const targetPos = useMemo(
    () => new THREE.Vector3(position.x, 0, position.z),
    [position],
  );
  const targetRotation = getRotationFromDirection(direction);

  const { posX, posY, posZ, rotY } = useControls("Locomotive Debug", {
    posX: { value: -2.6, min: -5, max: 5, step: 0.01 },
    posY: { value: 0, min: -5, max: 5, step: 0.01 },
    posZ: { value: -0.2, min: -5, max: 5, step: 0.01 },
    rotY: { value: -Math.PI * 0.5, min: -Math.PI, max: Math.PI, step: 0.01 },
  });

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    updateGroupTransform(groupRef.current, targetPos, targetRotation, delta);
  });

  return (
    <group ref={groupRef} position={[position.x, 0, position.z]}>
      <LocomotiveCar
        rotation-y={rotY}
        scale={1.8}
        position={[posX, posY, posZ]}
      />
    </group>
  );
};

const BodyCar = ({
  position,
  direction,
}: {
  position: Position;
  direction: Direction;
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const targetPos = useMemo(
    () => new THREE.Vector3(position.x, 0, position.z),
    [position],
  );
  const targetRotation = getRotationFromDirection(direction);
  const { posX, posY, posZ, rotY } = useControls("Wagon Debug", {
    posX: { value: -2.9, min: -5, max: 5, step: 0.01 },
    posY: { value: 0, min: -5, max: 5, step: 0.01 },
    posZ: { value: -1.15, min: -5, max: 5, step: 0.01 },
    rotY: { value: -Math.PI * 0.5, min: -Math.PI, max: Math.PI, step: 0.01 },
  });

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    updateGroupTransform(groupRef.current, targetPos, targetRotation, delta);
  });

  return (
    <group ref={groupRef} position={[position.x, 0, position.z]}>
      <Wagon rotation-y={rotY} scale={2} position={[posX, posY, posZ]} />
    </group>
  );
};

const Train = () => {
  const trainSegments = useGameStore((s) => s.trainSegments);
  const direction = useGameStore((s) => s.direction);

  return (
    <group>
      <Locomotive position={trainSegments[0]} direction={direction} />
      <pointLight
        color="#fff"
        intensity={0.5}
        distance={2}
        position={[trainSegments[0].x, 1.0, trainSegments[0].z]}
      />

      {trainSegments.slice(1).map((seg, i) => {
        const prevSeg = trainSegments[i]; // segment closer to head
        const dir = getDirectionBetween(seg, prevSeg);
        const segDir = dir.x === 0 && dir.z === 0 ? direction : dir;

        return <BodyCar key={`body-${i}`} position={seg} direction={segDir} />;
      })}
    </group>
  );
};

export default Train;
