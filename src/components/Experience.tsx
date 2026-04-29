import CanvasComponent from "./Canvas";
import { KeyboardControls } from "@react-three/drei";
import World from "./World";
import HUD from "./HUD";

const keyboardControls = [
  { name: "forward", keys: ["KeyW", "ArrowUp"] },
  { name: "backward", keys: ["KeyS", "ArrowDown"] },
  { name: "left", keys: ["KeyA", "ArrowLeft"] },
  { name: "right", keys: ["KeyD", "ArrowRight"] },
];
const Experience = () => {
  return (
    <KeyboardControls map={keyboardControls}>
      <CanvasComponent>
        <World />
      </CanvasComponent>
      <HUD />
    </KeyboardControls>
  );
};

export default Experience;
