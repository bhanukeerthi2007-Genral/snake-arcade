# Snake Game

A classic Snake game built with **pure HTML, CSS and vanilla JavaScript** — no frameworks, no dependencies.

## How to Play

Open `index.html` in any modern browser (double-click it, or serve the folder).

### Controls

| Action        | Keys                          |
| ------------- | ----------------------------- |
| Move up       | `Arrow Up` or `W`             |
| Move down     | `Arrow Down` or `S`           |
| Move left     | `Arrow Left` or `A`           |
| Move right    | `Arrow Right` or `D`          |
| Start game    | `Enter` / `Space` (or button) |
| Pause/Resume  | `Space` or `P` (or button)    |
| Restart       | `Enter` after game over (or button) |

### Rules

- Eat the red food to grow and score **+1** per piece.
- The snake speeds up slightly as you score more.
- Hitting a **wall** or your **own body** ends the game.
- Your **high score** is saved in the browser (`localStorage`).

## Features

- Arrow keys and WASD movement with input buffering (no accidental 180° reversal).
- Random food generation on free cells only (handles a fully filled board).
- Score and persistent high score.
- Wall and self collision detection.
- Start, pause/resume and restart flow with overlay screens.
- Game over screen with final score and new-record badge.
- Responsive layout — the board scales down on small screens.
- Smooth rendering via `requestAnimationFrame` with a fixed game tick.

## Project Structure

```
Cline_test/
├── index.html   # Page structure, board canvas, overlays
├── style.css    # Layout, styling, responsive rules
├── script.js    # Game logic, rendering, input handling
└── README.md    # This file
```

## Tech Notes

- Game board: a 20×20 grid drawn on an HTML5 `<canvas>`.
- The game loop runs on `requestAnimationFrame` and steps the snake on a fixed interval (140 ms start, down to 60 ms) for consistent speed regardless of frame rate.
- Direction changes are queued so rapid key presses are safe.
- High score uses `localStorage` and degrades gracefully if storage is unavailable.

## License

MIT — do whatever you like with it.
