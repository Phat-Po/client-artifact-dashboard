# Market Entry Artifact Dashboard

A full-stack dashboard framework for cross-border market entry analysis. Forked from the VIBE Recovery Cockpit design system — same dark Gruvbox theme, card-based layout, sidebar navigation, progress bars, and badge components.

Built to be forked and customized using AI + your own design deck and data.

## Architecture

```
frontend/          Next.js 16 + React 19 + TypeScript + TailwindCSS
  components/      Shell, Sidebar, CommandBar, ProgressBar, Badge
  components/tabs/ SnapshotTab, EntryMapTab, ComparisonTab, CompetitorsTab, BeachheadTab
  lib/             types.ts, api.ts

backend/           FastAPI (Python)
  main.py          Serves data from data.json on localhost:8765

index.html         Standalone single-file version (no build required)
data.json          All dashboard data (create from backend defaults)
```

## Quick Start

### Option A: Static file (no setup)
Open `index.html` in a browser. Navigate with the sidebar.

### Option B: Full stack (recommended for customization)

```
cd backend
pip install -r requirements.txt
python main.py
```

```
cd frontend
npm install
npm run dev
```

Open http://localhost:3030

## 5 Dashboard Views

| View | Content |
|------|---------|
| Executive Snapshot | Key metrics, strategic insights with confidence bars, directional synthesis |
| Category Entry Map | Three strategic frames (A/B/C) as cards with brand fit progress bars |
| Frame Comparison | Detailed comparison table across 9 dimensions |
| Competitive Landscape | Direct competitor cards + substitute case studies |
| Customer Beachhead | D3.js bubble chart + hypothesis-based segment data table |

## How to Customize with AI

Use this prompt with Claude or any LLM:

```
I have a market entry dashboard framework (this repo).
My brand is [BRAND NAME] in [CATEGORY].
We're entering the [TARGET MARKET] market.

Here is our design deck / brand brief: [attach or paste key info]

Please:
1. Create a data.json with our real data (use backend/main.py _default_data() as template)
2. Replace all placeholder values with real market data
3. Adapt the three frames (A/B/C) to our actual strategic options
4. Fill in competitor cards with our real competitive landscape
5. Update beachhead segments with our target customer hypotheses
6. Adjust theme colors in frontend/app/globals.css :root variables to match our brand
```

## Theme System

4 built-in themes (switchable via top-right dots):
- **Gruvbox Amber** (default) — warm gold
- **Gruvbox Olive** — green tint
- **Warm Graphite** — neutral
- **Muted Terminal** — blue-green

All colors controlled via CSS custom properties in `globals.css`.

## License

MIT — use freely for commercial and client work.
