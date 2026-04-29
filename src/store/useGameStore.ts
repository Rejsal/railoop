import { create } from "zustand";

const GRID_SIZE = 10;
const INITIAL_TICK_SPEED = 180;
const MIN_TICK_SPEED = 60;
const SPECIAL_CHANCE = 0.15;

export type Direction = { x: number; z: number };
export type Position = { x: number; z: number };
export type PickupType = "normal" | "special";

export interface LeaderboardEntry {
  name: string;
  score: number;
  date: string;
}

interface GameState {
  // State
  trainSegments: Position[];
  musicEnabled: boolean;
  direction: Direction;
  nextDirection: Direction;
  pickup: { position: Position; type: PickupType };
  pendingGrowth: number;
  score: number;
  gameOver: boolean;
  gameStarted: boolean;
  tickSpeed: number;
  gridSize: number;

  // Actions
  changeDirection: (dir: Direction) => void;
  tick: () => void;
  startGame: () => void;
  restart: () => void;
  toggleMusic: () => void;
  spawnPickup: (segments?: Position[]) => {
    position: Position;
    type: PickupType;
  };
}

/** Random cell not occupied by segments (0-based coordinates: 0..gridSize-1) */
function getRandomEmptyCell(segments: Position[], gridSize: number): Position {
  const occupied = new Set(segments.map((s) => `${s.x},${s.z}`));
  let pos: Position;
  do {
    pos = {
      x: Math.floor(Math.random() * gridSize),
      z: Math.floor(Math.random() * gridSize),
    };
  } while (occupied.has(`${pos.x},${pos.z}`));
  return pos;
}

function wrapCoord(val: number, size: number): number {
  return ((val % size) + size) % size;
}

function collidesWithSelf(head: Position, body: Position[]): boolean {
  return body.some((seg) => seg.x === head.x && seg.z === head.z);
}

export const useGameStore = create<GameState>((set, get) => {
  const initialSegments: Position[] = [{ x: 5, z: 5 }];
  const initialPickupPos = getRandomEmptyCell(initialSegments, GRID_SIZE);
  const initialPickupType: PickupType =
    Math.random() < SPECIAL_CHANCE ? "special" : "normal";

  return {
    trainSegments: initialSegments,
    direction: { x: 1, z: 0 },
    nextDirection: { x: 1, z: 0 },
    pickup: { position: initialPickupPos, type: initialPickupType },
    pendingGrowth: 0,
    score: 0,
    musicEnabled: true,
    gameOver: false,
    gameStarted: false,
    tickSpeed: INITIAL_TICK_SPEED,
    gridSize: GRID_SIZE,

    changeDirection: (dir: Direction) => {
      const state = get();
      if (state.gameOver) return;

      // Prevent 180° reversal
      const current = state.direction;
      if (current.x + dir.x === 0 && current.z + dir.z === 0) return;

      // Also prevent reversal relative to buffered nextDirection
      const next = state.nextDirection;
      if (next.x + dir.x === 0 && next.z + dir.z === 0) return;

      set({ nextDirection: dir });
    },

    toggleMusic: () => {
      set((state) => ({ musicEnabled: !state.musicEnabled }));
    },

    tick: () => {
      const state = get();
      if (state.gameOver || !state.gameStarted) return;

      // Apply buffered direction
      const direction = state.nextDirection;
      const head = state.trainSegments[0];

      // Wrap around instead of wall collision — train exits one side, enters the other
      const newHead: Position = {
        x: wrapCoord(head.x + direction.x, GRID_SIZE),
        z: wrapCoord(head.z + direction.z, GRID_SIZE),
      };

      // Check self-collision (skip if only head)
      if (state.trainSegments.length > 1) {
        const bodyToCheck =
          state.pendingGrowth > 0
            ? state.trainSegments.slice(1)
            : state.trainSegments.slice(1, -1);

        if (collidesWithSelf(newHead, bodyToCheck)) {
          set({ gameOver: true });
          return;
        }
      }

      // Build new segments array
      let newSegments: Position[];
      let newPendingGrowth = state.pendingGrowth;
      let newScore = state.score;
      let newPickup = state.pickup;
      let newTickSpeed = state.tickSpeed;

      if (newPendingGrowth > 0) {
        // Growing: keep all segments, add new head
        newSegments = [newHead, ...state.trainSegments];
        newPendingGrowth--;
      } else {
        // Not growing: add head, remove tail
        newSegments = [newHead, ...state.trainSegments.slice(0, -1)];
      }

      // Check pickup collision
      if (
        newHead.x === state.pickup.position.x &&
        newHead.z === state.pickup.position.z
      ) {
        if (state.pickup.type === "special") {
          newPendingGrowth += 3;
          newScore += 50;
        } else {
          newPendingGrowth += 1;
          newScore += 10;
        }

        // Spawn new pickup
        const pos = getRandomEmptyCell(newSegments, GRID_SIZE);
        const type: PickupType =
          Math.random() < SPECIAL_CHANCE ? "special" : "normal";
        newPickup = { position: pos, type };

        // Increase speed
        newTickSpeed = Math.max(
          MIN_TICK_SPEED,
          INITIAL_TICK_SPEED - Math.floor(newScore / 30) * 10,
        );
      }

      set({
        trainSegments: newSegments,
        direction,
        pendingGrowth: newPendingGrowth,
        score: newScore,
        pickup: newPickup,
        tickSpeed: newTickSpeed,
      });
    },

    startGame: () => {
      set({ gameStarted: true });
    },

    restart: () => {
      const newSegments: Position[] = [{ x: 5, z: 5 }];
      const pos = getRandomEmptyCell(newSegments, GRID_SIZE);
      const type: PickupType =
        Math.random() < SPECIAL_CHANCE ? "special" : "normal";

      set({
        trainSegments: newSegments,
        direction: { x: 1, z: 0 },
        nextDirection: { x: 1, z: 0 },
        pickup: { position: pos, type },
        pendingGrowth: 0,
        score: 0,
        gameOver: false,
        gameStarted: false,
        tickSpeed: INITIAL_TICK_SPEED,
      });
    },

    spawnPickup: (segments?: Position[]) => {
      const state = get();
      const segs = segments || state.trainSegments;
      const pos = getRandomEmptyCell(segs, GRID_SIZE);
      const type: PickupType =
        Math.random() < SPECIAL_CHANCE ? "special" : "normal";
      const pickup = { position: pos, type };
      set({ pickup });
      return pickup;
    },
  };
});
