import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import { useGameStore } from "../store/useGameStore";

const useGameController = () => {
  const tickAccumulator = useRef(0);
  const [, getKeys] = useKeyboardControls();

  const changeDirection = useGameStore((s) => s.changeDirection);
  const tick = useGameStore((s) => s.tick);
  const startGame = useGameStore((s) => s.startGame);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;

      let dir = null;
      if (getKeys().forward) {
        dir = { x: 0, z: -1 };
      } else if (getKeys().backward) {
        dir = { x: 0, z: 1 };
      } else if (getKeys().left) {
        dir = { x: -1, z: 0 };
      } else if (getKeys().right) {
        dir = { x: 1, z: 0 };
      }

      if (dir) {
        const state = useGameStore.getState();
        if (!state.gameStarted && !state.gameOver) {
          startGame();
        }
        changeDirection(dir);

        const freshState = useGameStore.getState();
        if (freshState.gameStarted && !freshState.gameOver) {
          tick();
          tickAccumulator.current = 0;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [changeDirection, startGame, tick, getKeys]);

  useFrame((_, delta) => {
    const state = useGameStore.getState();
    if (!state.gameStarted || state.gameOver) return;

    tickAccumulator.current += delta * 1000;

    if (tickAccumulator.current >= state.tickSpeed) {
      tickAccumulator.current = 0;
      tick();
    }
  });

  return null;
};

export default useGameController;
