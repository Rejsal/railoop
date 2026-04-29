import { Helper } from "@react-three/drei";
import { useControls } from "leva";
import { CameraHelper } from "three";

export default function EnvironmentComponent() {
  const {
    helpers,
    ambientLightIntensity,
    directionalLightIntensity,
    directionalLightPosition,
  } = useControls(
    "environment",
    {
      helpers: false,
      ambientLightIntensity: {
        value: 1.5,
        min: 0,
        max: 20,
        step: 0.01,
        label: "ambient intensity",
      },
      directionalLightIntensity: {
        value: 3.5,
        min: 0,
        max: 20,
        step: 0.01,
        label: "directional intensity",
      },
      directionalLightPosition: {
        value: [0, 6, 4],
        min: 0,
        max: 20,
        step: 0.01,
        label: "directional position",
      },
    },
    { collapsed: true },
  );

  return (
    <>
      <directionalLight
        castShadow
        position={directionalLightPosition}
        intensity={directionalLightIntensity}
        color="#fff5e6"
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={40}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
      >
        <orthographicCamera
          attach="shadow-camera"
          near={0.5}
          far={30}
          top={10}
          right={10}
          bottom={-10}
          left={-10}
        >
          {helpers && <Helper type={CameraHelper} />}
        </orthographicCamera>
      </directionalLight>

      <ambientLight intensity={ambientLightIntensity} />
      <fog attach="fog" args={["#0a0f0a", 20, 45]} />
    </>
  );
}
