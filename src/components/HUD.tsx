import { useCallback } from "react";
import { useGameStore } from "../store/useGameStore";
import { Music4 } from "lucide-react";

export default function HUD() {
  const score = useGameStore((s) => s.score);
  const gameOver = useGameStore((s) => s.gameOver);
  const gameStarted = useGameStore((s) => s.gameStarted);
  const musicEnabled = useGameStore((s) => s.musicEnabled);
  const toggleMusic = useGameStore((s) => s.toggleMusic);
  const trainLength = useGameStore((s) => s.trainSegments.length);
  const restart = useGameStore((s) => s.restart);

  const handleRestart = useCallback(() => {
    restart();
  }, [restart]);

  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none">
      {gameStarted && (
        <div className="absolute top-4 left-4 p-4 text-white bg-black/50 rounded-lg text-2xl font-bitcount">
          SCORE: <span className="text-yellow-500 font-bold">{score}</span>
          <br />
          <span className="text-lg text-slate-400">
            Wagon: {trainLength - 1}
          </span>
        </div>
      )}

      {!gameStarted && !gameOver && (
        <>
          <div className="top-6 right-6 absolute">
            <button
              className={`${musicEnabled ? "bg-green-600" : "bg-red-600"} text-white p-4 rounded-full cursor-pointer pointer-events-auto shadow-sm hover:shadow-lg transition-shadow`}
              onClick={() => toggleMusic()}
            >
              <Music4 size={24} color="#fff" />
            </button>
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/45 text-white">
            <h1 className="text-6xl">RAIL LOOP</h1>
            <p className="mt-1.5 text-2xl opacity-80 text-center">
              Collect Wagon. Grow your train. <br />
              Don't crash!
            </p>
            <p className="mt-12 text-xl opacity-60 text-center">
              Press W / A / S / D or arrow keys to start
            </p>
          </div>
          <div className="absolute bottom-0 left-0 right-0">
            <p className="text-center text-sm text-slate-400 mb-2">
              3D Models by{" "}
              <a
                href="https://quaternius.com/"
                className="underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Quaternius
              </a>
            </p>
            <p className="text-center text-sm text-slate-400 mb-2">
              Coin Pickup sound by{" "}
              <a
                href="https://pixabay.com/sound-effects/film-special-effects-coin-pickup-98269/"
                className="underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Phenala (Freesound)
              </a>
            </p>
            <p className="text-center text-sm text-slate-400 mb-2">
              8-Bit Explosion 3 by{" "}
              <a
                href="https://pixabay.com/sound-effects/film-special-effects-8-bit-explosion-3-340456/"
                className="underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                u_b32baquv5u
              </a>
            </p>
            <p className="text-center text-sm text-slate-400 mb-2">
              Fun With My 8-Bit Game by{" "}
              <a
                href="https://pixabay.com/music/video-games-fun-with-my-8-bit-game-301278/"
                className="underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                DJARTMUSIC
              </a>
            </p>
          </div>
        </>
      )}

      {gameOver && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 text-white pointer-events-auto">
          <h1 className="text-6xl text-red-500">GAME OVER!</h1>
          <p className="mt-2.5 text-2xl">Score: {score}</p>
          <button
            className="mt-12 px-8 py-3 text-lg bg-green-700 cursor-pointer text-white rounded-lg"
            onClick={handleRestart}
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
}
