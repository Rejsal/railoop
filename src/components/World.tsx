import EnvironmentComponent from "./Environment";
import { Scene } from "./models/Scene";
import useGameController from "../store/useGameController";
import Ground from "./Ground";
import Train from "./Train";
import Pickup from "./Pickup";
import useGameSound from "../store/useSound";

const World = () => {
  useGameController();
  useGameSound();
  return (
    <>
      <EnvironmentComponent />
      <Scene rotation-y={Math.PI * 1.2} position={[-1.5, 5, 2]} />
      <group position={[-3.2, 5.0001, 1.2]} scale={0.62}>
        <Ground />
        <Train />
        <Pickup />
      </group>
    </>
  );
};

export default World;
