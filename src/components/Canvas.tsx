import React from "react";
import { Canvas } from "@react-three/fiber";
import { BasicShadowMap } from "three";

const CanvasComponent = ({ children }: { children: React.ReactNode }) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [canvasSize, setCanvasSize] = React.useState({ width: 0, height: 0 });

  React.useEffect(() => {
    const resizeObserver = new ResizeObserver((entries) => {
      if (entries[0]) {
        const { width, height } = entries[0].contentRect;
        setCanvasSize({ width, height });
      }
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => resizeObserver.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="h-screen w-full">
      <Canvas
        shadows={{ type: BasicShadowMap }}
        camera={{
          fov: 45,
          near: 0.1,
          far: 100,
          position: [-1, 12, 10],
        }}
        style={{ width: canvasSize.width, height: canvasSize.height }}
      >
        {children}
      </Canvas>
    </div>
  );
};

export default CanvasComponent;
