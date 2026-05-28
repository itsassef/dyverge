# Dyverge (TASD v3-aligned demo)

This repo contains a single Next.js workspace demo for Dyverge's decision engine.

## Run

- `npm run dev:clean`
- Open `http://localhost:3487`

## Environment Keys (AI)

Create local secrets file:

- `apps/web/.env.local`

Copy placeholders from:

- `apps/web/.env.example`

Important:

- Keep all real API keys in `.env.local` only.
- Do **not** expose secrets via `NEXT_PUBLIC_*` variables.
- AI keys are read server-side by API routes and `src/lib/ai/*`.

## AI Endpoints

- `POST /api/ai/report-draft` (TASD Hero 1)
- `POST /api/ai/longitudinal-summary` (TASD Hero 2)
- `POST /api/decision/route-recommendation` (Dyverge route engine)

