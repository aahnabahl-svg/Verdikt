# Verdikt

AI-powered ad creative intelligence. Paste any ad copy and get a full psychological breakdown in seconds.

## Features

- **Creative Grader** — scores copy across 6 dimensions (Hook Strength, AIDA Alignment, Clarity, Emotional Resonance, CTA Strength, Trust Signals)
- **Bias Layer Map** — detects 8 cognitive biases and rewrites missing ones
- **Power Rewrite** — complete rewrite with all missing psychological triggers injected

## Setup

1. Clone the repo
2. `npm install`
3. Copy `.env.example` to `.env` and add your key:
   ```
   cp .env.example .env
   ```
4. `npm run dev` — starts the Express API (port 3001) + Vite dev server (port 5173) concurrently
5. Open [http://localhost:5173](http://localhost:5173)

## Stack

- React + Vite · Tailwind CSS · Framer Motion
- Express (proxy) → Claude claude-sonnet-4-5
