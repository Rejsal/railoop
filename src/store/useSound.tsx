import { useSound } from "use-sound";
import { useGameStore } from "./useGameStore";
import { useEffect } from "react";

const useGameSound = () => {
  const isGameStarted = useGameStore((state) => state.gameStarted);
  const isGameOver = useGameStore((state) => state.gameOver);
  const score = useGameStore((state) => state.score);
  const musicEnabled = useGameStore((state) => state.musicEnabled);
  const [playLoop, { stop: stopLoop }] = useSound("/loop.mp3", {
    loop: true,
    volume: 0.3,
  });
  const [playPickup] = useSound("/pickup.mp3", { volume: 0.7 });
  const [playExplosion] = useSound("/explosion.mp3", { volume: 0.8 });

  useEffect(() => {
    if (isGameStarted && musicEnabled) {
      playLoop();
    } else {
      stopLoop();
    }
  }, [isGameStarted, musicEnabled, stopLoop, playLoop]);

  useEffect(() => {
    if (score > 0 && musicEnabled) playPickup();
  }, [score, musicEnabled, playPickup]);

  useEffect(() => {
    if (isGameOver && musicEnabled) {
      playExplosion();
      stopLoop();
    }
  }, [isGameOver, musicEnabled, playExplosion, stopLoop]);
};

export default useGameSound;
