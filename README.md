# 🐍 Snake Arcade

A classic Snake game built with **pure HTML, CSS and vanilla JavaScript** — no frameworks, external libraries, or backend required.

This project was developed with assistance from a **locally hosted Qwen 27B model**, using **Cline in Visual Studio Code** and **LM Studio** as the local model runtime. It demonstrates a local-LLM-assisted software development workflow, from giving development instructions to generating project files and running the result in a browser.

## 🎮 Game Preview

### Gameplay

![Snake Arcade gameplay](screenshots/gameplay.png)

### Game Over screen

![Snake Arcade Game Over screen](screenshots/game-over.png)

## 🚀 How to Play

1. Download or clone this repository.
2. Open the project folder.
3. Double-click `index.html` to launch the game in a modern browser.
4. Press **Enter** or **Space** to start.

No installation or local server is required. Once the project files are on your device, the game can be played offline.

### Controls

| Action | Keys |
|---|---|
| Move up | Arrow Up / W |
| Move down | Arrow Down / S |
| Move left | Arrow Left / A |
| Move right | Arrow Right / D |
| Start game | Enter / Space |
| Pause / resume | Space / P |
| Restart after Game Over | Enter / Restart button |

### Game Rules

- Eat the red food to grow the snake and score 1 point.
- The snake gradually speeds up as your score increases.
- Hitting a wall or the snake's own body ends the game.
- The high score is saved using browser `localStorage`.

## ✨ Features

- Arrow-key and WASD controls.
- Input buffering to prevent accidental 180-degree reversals.
- Random food generation on unoccupied cells.
- Score and persistent high-score tracking.
- Wall and self-collision detection.
- Start, pause, resume, and restart flow.
- Game Over screen with the final score and a Play Again option.
- Responsive layout for smaller screens.
- Canvas rendering using `requestAnimationFrame` and a fixed game tick.

## 🧠 Local AI Development Workflow

The project was developed with a local language model rather than relying on a cloud LLM API for model inference.

| Component | Technology |
|---|---|
| Language model | Qwen 27B |
| Local model runtime | LM Studio |
| AI coding agent | Cline |
| Code editor | Visual Studio Code |
| Local model API | LM Studio OpenAI-compatible API |
| Frontend | HTML, CSS, JavaScript |
| Version control | Git |
| Repository hosting | GitHub |

### Architecture

```text
Developer
   |
   v
Visual Studio Code
   |
   v
Cline coding agent
   |
   v
LM Studio local API
   |
   v
Qwen 27B running locally
   |
   v
Code generation and agent tool use
   |
   v
Project files (HTML / CSS / JavaScript)
   |
   v
Browser
```

### How the workflow operates

1. **Qwen 27B** processes the development instructions and generates code.
2. **LM Studio** loads the model locally and exposes an OpenAI-compatible API endpoint.
3. **Cline** connects to that local endpoint and acts as the coding agent, helping plan tasks and work with project files.
4. **Human approval** is retained for file modifications and terminal execution.
5. The resulting `index.html` is opened in a browser for visual inspection and testing.

The local API endpoint used in this setup was:

```text
http://127.0.0.1:1234/v1
```

## 💻 Development Hardware

| Component | Specification |
|---|---|
| Laptop | ASUS ROG Strix G18 |
| GPU | NVIDIA GeForce RTX 5080 Laptop GPU |
| Memory | 32 GB RAM |
| Operating system | Windows 11 |

The Qwen model was hosted locally using the laptop's available computing resources. No cloud LLM API was required for local model inference in this workflow.

## 🛠️ Technical Notes

- **Game board:** 20 × 20 grid drawn on an HTML5 canvas.
- **Game loop:** `requestAnimationFrame` with a fixed game tick.
- **Movement timing:** 140 ms starting interval, decreasing to a 60 ms minimum as the snake speeds up.
- **Input handling:** queued direction changes help prevent invalid immediate reverse-direction moves.
- **Food generation:** food is placed on free cells rather than on the snake.
- **High score:** stored in browser `localStorage`, with graceful handling if storage is unavailable.

## 📁 Project Structure

```text
snake-arcade/
├── index.html
├── style.css
├── script.js
├── README.md
├── LICENSE
└── screenshots/
    ├── gameplay.png
    └── game-over.png
```

## ⚙️ Installation

### Download ZIP

1. Select **Code → Download ZIP** on GitHub.
2. Extract the archive.
3. Open `index.html` in your browser.

### Clone with Git

Replace `YOUR_USERNAME` with your GitHub username:

```bash
git clone https://github.com/YOUR_USERNAME/snake-arcade.git
cd snake-arcade
```

Then open `index.html` in your browser.

## 🔒 Offline Operation and Privacy

The development and gameplay environments are separate:

- **During development:** Qwen 27B runs locally through LM Studio, and Cline communicates with it through the local API.
- **During gameplay:** the browser runs the HTML, CSS, and JavaScript files directly. The AI model, LM Studio, and Cline are not needed.
- **Internet access:** the game itself does not require an internet connection after the files have been downloaded.

Local model inference does not automatically mean every application or tool used during development is offline. Network access depends on the tools and services enabled in the development environment.

## 🎯 Project Goals

- Experiment with running an LLM locally.
- Connect a local model to an AI coding agent.
- Explore agent-assisted code generation and file operations.
- Build a browser game using vanilla JavaScript.
- Practice game loops, canvas rendering, input handling, collision detection, and browser storage.
- Understand the role of human review and approval in AI-assisted development.

## ✅ Verification Notes

The included screenshots show the game running in a browser, including a gameplay view and a Game Over screen. They are visual evidence of those displayed states; they do not independently verify every control or edge case.

Before treating every feature as fully tested, check movement, food collection, score updates, speed progression, pause/resume, collisions, high-score persistence after refresh, and restarting after Game Over.

## 🙌 Credits

- **Language model:** Qwen 27B
- **Local model runtime:** LM Studio
- **AI coding agent:** Cline
- **Code editor:** Visual Studio Code

Developed as an experiment in local LLM-assisted software development.

## 📄 License

This project is intended to be released under the MIT License. Include a `LICENSE` file containing the MIT License text in the repository before publishing it as MIT-licensed.

---

**Built with HTML, CSS and JavaScript. Developed with assistance from a locally hosted AI coding agent.**
