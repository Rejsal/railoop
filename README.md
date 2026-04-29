# Rail Loop

A 3D snake-like game built with React, Three.js, and React Three Fiber. Drive a train around a grid, collect wagons to grow your train, and don't crash into yourself.

## Gameplay

- **Collect wagons** — pick up items on the grid to grow your train and score points
- **Normal wagon** — +1 wagon, +10 score
- **Special wagon** (15% chance) — +3 wagons, +50 score
- **Don't crash** — hitting your own train ends the game
- **Wrap-around grid** — the train exits one side and re-enters from the other
- The train speeds up as your score increases

## Controls

| Key       | Action     |
| --------- | ---------- |
| `W` / `↑` | Move up    |
| `S` / `↓` | Move down  |
| `A` / `←` | Move left  |
| `D` / `→` | Move right |

Press any movement key on the title screen to start.

## Tech Stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) — declarative Three.js
- [@react-three/drei](https://github.com/pmndrs/drei) — R3F helpers
- [@react-three/rapier](https://github.com/pmndrs/react-three-rapier) — physics
- [Zustand](https://zustand-demo.pmnd.rs/) — game state
- [Tailwind CSS v4](https://tailwindcss.com/) — UI styling
- [Vite](https://vite.dev/) — build tool

3D models by [Quaternius](https://quaternius.com/).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Production build         |
| `npm run preview` | Preview production build |
| `npm run lint`    | Lint source files        |
