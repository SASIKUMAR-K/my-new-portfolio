# Sasikumar K — Interactive Portfolio (`NEXUS OS v3.0`)

Personal engineering portfolio and voice-enabled **Gemini 2.5 Flash AI Twin** for **Sasikumar K** (System Engineer @ TCS · Full-Stack & Cloud Architect · 600+ LeetCode Solver).

## Highlights

- **4 Live Reality Themes & Procedural Web Audio**: Switch between *Quantum Violet*, *Emerald Matrix*, *Solar Flare*, and *Supernova Ice* with synthesized Web Audio UI acoustics.
- **Command HUD, `⌘K` Palette & `` ` `` Interactive CLI**: Fuzzy-search chapters/actions or run `neofetch`, `leetcode`, `projects`, and `ask <question>` right inside the terminal.
- **3D Hologram Hero & Bento Command Deck**: Cyber-decoding headline, gyroscopic portrait core, interactive 4-layer Silicon-to-Cloud blueprint, and 600+ DSA telemetry.
- **Playable Strategy & Reflex Arena**: Solve real Mate-in-2 Chess Tactics puzzles and test millisecond reaction speed on the Shuttle Smash Reflex Court.
- **Voice-Enabled Neural AI Twin**: Powered by FastAPI + Gemini 2.5 Flash with live sine-wave visualization, speech recognition, spoken replies, and resilient local fallback.

## Project Structure

```text
portfolio/
├── public/                 # Static assets (favicon, resume.pdf, star-of-excellence.pdf)
├── src/
│   ├── assets/             # Portrait imagery
│   ├── components/         # HUD Navbar, Reticle Cursor, BootScreen, CommandPalette, TerminalDrawer
│   ├── context/            # Global Nexus theme, sound, toast, and modal state
│   ├── data/               # Centralized portfolio knowledge graph & local AI fallback
│   ├── pages/              # 10 lazy-loaded interactive chapters
│   └── utils/              # Zero-dependency Web Audio synthesizer
├── backend/
│   ├── app/                # FastAPI Gemini 2.5 Flash AI Twin service (/chat, /health)
│   └── terraform/          # Terraform IaC configuration
└── start-server.bat        # One-click Windows launcher (Backend + Frontend + Browser)
```

## Quick Start (Windows One-Click)

Double-click or run **`start-server.bat`** from the project root:

```bat
start-server.bat
```

It automatically:
1. Verifies/installs Frontend (`node_modules`) and Backend (`backend\.venv`) dependencies.
2. Starts the **FastAPI Backend** on `http://127.0.0.1:8000`.
3. Starts the **Vite React Frontend** on `http://localhost:5173`.
4. Waits until the dev server is ready and opens `http://localhost:5173` in your default browser.

> **Optional AI Key Setup**: Copy `.env.example` to `.env` (or `backend/.env`) and set `GEMINI_API_KEY=...` to enable live Gemini 2.5 Flash cloud responses locally (otherwise the built-in Local Knowledge Core responds seamlessly).
