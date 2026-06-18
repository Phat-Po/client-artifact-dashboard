# Client Artifact Dashboard — Project Protocol

## Purpose

Reusable market-entry analysis dashboard with a standalone HTML version and an
optional FastAPI + Next.js development stack.

## Stack

- Static HTML/CSS/JavaScript for the zero-dependency version
- Python 3.10+ with FastAPI for the optional backend
- Node.js 20 LTS with Next.js and TypeScript for the optional frontend

## Constraints

- Client briefs, market data, and generated `data.json` files may be private.
- Never commit credentials, `.env*`, or private client source materials.
- Do not invent market claims when adapting the template for a real client.
- Keep standalone and full-stack dashboard data aligned when both are changed.
- Require explicit confirmation before git push or deployment.

## Verification

- Open `index.html` for the static path.
- Backend: install from `backend/requirements.txt` and run targeted Python checks.
- Frontend: run `npm run build` from `frontend/`.
