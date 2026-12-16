/* =====================================================
   Snake Game — vanilla JavaScript
   Grid: 20x20 cells, canvas 400x400 (scaled by CSS)
   ===================================================== */

(() => {
  "use strict";

  // ===== DOM references =====
  const canvas = document.getElementById("game-board");
  const ctx = canvas.getContext("2d");

  const scoreEl = document.getElementById("score");
  const highScoreEl = document.getElementById("high-score");
  const finalScoreEl = document.getElementById("final-score");
  const newRecordEl = document.getElementById("new-record");

  const startOverlay = document.getElementById("start-overlay");
  const pauseOverlay = document.getElementById("pause-overlay");
  const gameoverOverlay = document.getElementById("gameover-overlay");

  const startBtn = document.getElementById("start-btn");
  const resumeBtn = document.getElementById("resume-btn");
  const restartBtn = document.getElementById("restart-btn");
  const pauseBtn = document.getElementById("pause-btn");
  const restartBtn2 = document.getElementById("restart-btn-2");

  // ===== Config =====
  const GRID_SIZE = 20;                 // 20x20 cells
  const CELL = canvas.width / GRID_SIZE; // 20px per cell
  const BASE_SPEED_MS = 140;            // starting tick interval
  const MIN_SPEED_MS = 60;              // fastest tick interval
  const SPEED_STEP = 3;                 // ms faster per food eaten
  const HIGH_SCORE_KEY = "snake_high_score";

  // ===== Game state =====
  const STATES = { READY: "ready", RUNNING: "running", PAUSED: "paused", OVER: "over" };
  let state = STATES.READY;

  let snake = [];
  let direction = { x: 1, y: 0 };
  let directionQueue = []; // queued turns (prevents 180° double-turn glitch)
  let food = { x: 0, y: 0 };
  let score = 0;
  let highScore = 0;
  let speedMs = BASE_SPEED_MS;
  let lastTick = 0;
  let rafId = null;

  // ===== High score (localStorage) =====
  function loadHighScore() {
    try {
      const stored = parseInt(localStorage.getItem(HIGH_SCORE_KEY), 10);
      highScore = Number.isFinite(stored) ? stored : 0;
    } catch (e) {
      highScore = 0; // storage unavailable (private mode, etc.)
    }
    highScoreEl.textContent = highScore;
  }

  function saveHighScore() {
    try {
      localStorage.setItem(HIGH_SCORE_KEY, String(highScore));
    } catch (e) {
      /* ignore storage errors */
    }
  }

  // ===== Helpers =====
  function randomFreeCell() {
    // Collect every cell not occupied by the snake, pick one at random.
    const occupied = new Set(snake.map((s) => `${s.x},${s.y}`));
    const free = [];
    for (let x = 0; x < GRID_SIZE; x++) {
      for (let y = 0; y < GRID_SIZE; y++) {
        if (!occupied.has(`${x},${y}`)) free.push({ x, y });
      }
    }
    if (free.length === 0) return null;
    return free[Math.floor(Math.random() * free.length)];
  }

  function placeFood() {
    const cell = randomFreeCell();
    if (cell) food = cell;
    return cell !== null;
  }

  function resetGame() {
    const mid = Math.floor(GRID_SIZE / 2);
    snake = [
      { x: mid - 1, y: mid },
      { x: mid - 2, y: mid },
      { x: mid - 3, y: mid },
    ];
    direction = { x: 1, y: 0 };
    directionQueue = [];
    score = 0;
    speedMs = BASE_SPEED_MS;
    scoreEl.textContent = "0";
    placeFood();
  }

  function showOverlay(el) {
    [startOverlay, pauseOverlay, gameoverOverlay].forEach((o) => o.classList.add("hidden"));
    if (el) el.classList.remove("hidden");
  }

  function updateButtons() {
    const playing = state === STATES.RUNNING || state === STATES.PAUSED;
    pauseBtn.disabled = !playing;
    pauseBtn.textContent = state === STATES.PAUSED ? "Resume" : "Pause";
    restartBtn2.disabled = !playing;
  }
  // ===== State transitions =====
  function startGame() {
    resetGame();
    state = STATES.RUNNING;
    lastTick = 0;
    showOverlay(null);
    updateButtons();
    if (rafId === null) rafId = requestAnimationFrame(loop);
  }

  function pauseGame() {
    if (state !== STATES.RUNNING) return;
    state = STATES.PAUSED;
    showOverlay(pauseOverlay);
    updateButtons();
  }

  function resumeGame() {
    if (state !== STATES.PAUSED) return;
    state = STATES.RUNNING;
    lastTick = 0; // avoid a big "catch-up" tick after pause
    showOverlay(null);
    updateButtons();
    if (rafId === null) rafId = requestAnimationFrame(loop);
  }

  function togglePause() {
    if (state === STATES.RUNNING) pauseGame();
    else if (state === STATES.PAUSED) resumeGame();
  }

  function endGame() {
    const record = score > highScore;
    if (record) {
      highScore = score;
      saveHighScore();
      highScoreEl.textContent = String(highScore);
    }
    state = STATES.OVER;
    finalScoreEl.textContent = String(score);
    newRecordEl.hidden = !record;
    showOverlay(gameoverOverlay);
    updateButtons();
  }

  // ===== Core game step =====
  function step() {
    // Apply next queued direction if valid (no 180° reversal).
    while (directionQueue.length > 0) {
      const next = directionQueue.shift();
      if (next.x === -direction.x && next.y === -direction.y) continue; // reversal
      direction = next;
      break;
    }

    const head = snake[0];
    const newHead = { x: head.x + direction.x, y: head.y + direction.y };

    // Wall collision.
    if (
      newHead.x < 0 ||
      newHead.x >= GRID_SIZE ||
      newHead.y < 0 ||
      newHead.y >= GRID_SIZE
    ) {
      endGame();
      return;
    }

    // Self collision (tail cell will move away unless we grow this tick).
    const willGrow = newHead.x === food.x && newHead.y === food.y;
    const bodyToCheck = willGrow ? snake : snake.slice(0, -1);
    if (bodyToCheck.some((s) => s.x === newHead.x && s.y === newHead.y)) {
      endGame();
      return;
    }

    snake.unshift(newHead);

    if (willGrow) {
      score += 1;
      scoreEl.textContent = String(score);
      speedMs = Math.max(MIN_SPEED_MS, BASE_SPEED_MS - score * SPEED_STEP);
      if (!placeFood()) {
        // Board completely filled — player wins!
        endGame();
      }
    } else {
      snake.pop(); // move: drop the tail
    }
  }

  // ===== Rendering =====
  function drawBoard() {
    ctx.fillStyle = "#0b1120";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle grid lines.
    ctx.strokeStyle = "rgba(148, 163, 184, 0.08)";
    ctx.lineWidth = 1;
    for (let i = 1; i < GRID_SIZE; i++) {
      const p = i * CELL + 0.5;
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(canvas.width, p);
      ctx.stroke();
    }
  }

  function drawFood() {
    const px = food.x * CELL + CELL / 2;
    const py = food.y * CELL + CELL / 2;
    ctx.fillStyle = "#ef4444";
    ctx.beginPath();
    ctx.arc(px, py, CELL * 0.36, 0, Math.PI * 2);
    ctx.fill();
    // Small highlight.
    ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
    ctx.beginPath();
    ctx.arc(px - CELL * 0.12, py - CELL * 0.14, CELL * 0.1, 0, Math.PI * 2);
    ctx.fill();
  }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    ctx.fill();
  }

  function drawSnake() {
    const len = snake.length;
    for (let i = len - 1; i >= 0; i--) {
      const seg = snake[i];
      const t = len === 1 ? 0 : i / (len - 1);
      const light = 45 - Math.round(t * 15);
      ctx.fillStyle = i === 0 ? "#4ade80" : `hsl(142, 66%, ${light}%)`;
      const pad = i === 0 ? 1 : 2;
      roundRect(seg.x * CELL + pad, seg.y * CELL + pad, CELL - pad * 2, CELL - pad * 2, i === 0 ? 6 : 4);
    }

    // Eyes on the head.
    const head = snake[0];
    const cx = head.x * CELL + CELL / 2;
    const cy = head.y * CELL + CELL / 2;
    const ox = direction.y !== 0 ? CELL * 0.18 : 0;
    const oy = direction.x !== 0 ? CELL * 0.18 : 0;
    const fx = direction.x * CELL * 0.15;
    const fy = direction.y * CELL * 0.15;
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.arc(cx + fx + ox, cy + fy + oy, CELL * 0.09, 0, Math.PI * 2);
    ctx.arc(cx + fx - ox, cy + fy - oy, CELL * 0.09, 0, Math.PI * 2);
    ctx.fill();
  }

  function render() {
    drawBoard();
    drawFood();
    drawSnake();
  }

  // ===== Main loop =====
  function loop(timestamp) {
    rafId = requestAnimationFrame(loop);
    if (state !== STATES.RUNNING) {
      render(); // keep last frame visible under overlays
      return;
    }
    if (lastTick === 0) lastTick = timestamp;
    if (timestamp - lastTick >= speedMs) {
      lastTick = timestamp;
      step();
    }
    render();
  }

  // ===== Input handling =====
  const KEY_DIRECTIONS = {
    ArrowUp: { x: 0, y: -1 },
    KeyW: { x: 0, y: -1 },
    ArrowDown: { x: 0, y: 1 },
    KeyS: { x: 0, y: 1 },
    ArrowLeft: { x: -1, y: 0 },
    KeyA: { x: -1, y: 0 },
    ArrowRight: { x: 1, y: 0 },
    KeyD: { x: 1, y: 0 },
  };

  function queueDirection(dir) {
    if (state !== STATES.RUNNING) return;
    if (directionQueue.length >= 2) return; // limit buffering
    // Ignore repeats of the last queued/current direction.
    const last = directionQueue.length > 0 ? directionQueue[directionQueue.length - 1] : direction;
    if (last.x === dir.x && last.y === dir.y) return;
    directionQueue.push(dir);
  }

  document.addEventListener("keydown", (e) => {
    // Start game on Enter/Space from the start screen.
    if (state === STATES.READY && (e.code === "Enter" || e.code === "Space")) {
      e.preventDefault();
      startGame();
      return;
    }

    // Restart on Enter from game over screen.
    if (state === STATES.OVER && e.code === "Enter") {
      e.preventDefault();
      startGame();
      return;
    }

    // Pause / resume.
    if (e.code === "Space" || e.code === "KeyP") {
      if (state === STATES.RUNNING || state === STATES.PAUSED) {
        e.preventDefault();
        togglePause();
        return;
      }
    }

    // Movement.
    const dir = KEY_DIRECTIONS[e.code];
    if (dir) {
      e.preventDefault(); // stop arrow keys from scrolling the page
      queueDirection(dir);
    }
  });

  // ===== Button wiring =====
  startBtn.addEventListener("click", () => {
    startGame();
    startBtn.blur();
  });

  resumeBtn.addEventListener("click", () => {
    resumeGame();
    resumeBtn.blur();
  });

  restartBtn.addEventListener("click", () => {
    startGame();
    restartBtn.blur();
  });

  pauseBtn.addEventListener("click", () => {
    togglePause();
    pauseBtn.blur();
  });

  restartBtn2.addEventListener("click", () => {
    startGame();
    restartBtn2.blur();
  });

  // ===== Init =====
  loadHighScore();
  resetGame();
  render();
  showOverlay(startOverlay);
  updateButtons();
  rafId = requestAnimationFrame(loop);
})();

