# Client Artifact Dashboard

A reusable market entry analysis dashboard — built as a single HTML file or a full-stack app. Fork it, feed it your data, and present a polished strategic analysis to clients or stakeholders.

Dark theme. Sidebar navigation. Five analytical views. Zero dependencies to get started.

## What's Inside

| View | What It Shows |
|------|---------------|
| **Executive Snapshot** | Key metrics (TAM, CAGR, competitors, timeline), ranked strategic insights with confidence bars, directional synthesis |
| **Category Entry Map** | Three strategic frames (A/B/C) as cards with brand fit scores and positioning details |
| **Frame Comparison** | Side-by-side comparison table across 9 dimensions (market size, growth, barriers, capital, etc.) |
| **Competitive Landscape** | Direct competitor profiles + adjacent brand case studies with entry lessons |
| **Customer Beachhead** | D3.js bubble chart mapping segments by size and fit, plus hypothesis-driven data table |

## Quick Start

### Option A: Static HTML (zero setup)

Open `index.html` in any browser. That's it. Navigate with the sidebar.

### Option B: Full-Stack (for customization)

**Backend** (Python + FastAPI):

```
cd backend
pip install -r requirements.txt
python main.py
```

**Frontend** (Next.js + React + TypeScript + Tailwind):

```
cd frontend
npm install
npm run dev
```

Open http://localhost:3030

The frontend fetches data from the FastAPI backend at `localhost:8765`. Edit `data.json` at the project root (created automatically from defaults on first run) to update all dashboard content.

## Architecture

```
index.html             Standalone single-file version (no build required)

backend/
  main.py              FastAPI server — serves data.json on localhost:8765
  requirements.txt     fastapi + uvicorn

frontend/
  app/                 Next.js app directory (layout, page, globals.css)
  components/          Shell, Sidebar, CommandBar, ProgressBar, Badge
  components/tabs/     SnapshotTab, EntryMapTab, ComparisonTab, CompetitorsTab, BeachheadTab
  lib/                 TypeScript types + API client
```

## Theme System

4 built-in themes, switchable via the dots in the top-right corner:

- **Gruvbox Amber** (default) — warm gold accents
- **Gruvbox Olive** — green tint
- **Warm Graphite** — neutral gray
- **Muted Terminal** — blue-green

All colors are CSS custom properties in `:root`. Change them in `frontend/app/globals.css` (full-stack) or directly in the `<style>` block of `index.html` (static version).

## Customize with AI

The whole point of this template is to fork it and fill it with your own market data using an AI assistant. Below is a ready-to-use prompt.

### Step 1: Gather Your Materials

- Your brand brief or design deck (PDF, slides, or text)
- Target market and category
- Any market research, competitor lists, or customer data you have

### Step 2: Send This Prompt to Claude Code

Copy the prompt below. Attach your design deck and any supporting files. Send it all to Claude Code (or any AI coding assistant) in one message.

---

<details>
<summary><strong>Click to expand the full prompt</strong></summary>

```
I'm using the client-artifact-dashboard template to build a market entry
analysis for my brand. The repo is already cloned in this directory.

## My Brand
- Brand name: [YOUR BRAND NAME]
- Category: [e.g., premium skincare, functional beverages, pet nutrition]
- Target market: [e.g., United States, Japan, Southeast Asia]
- Current status: [e.g., established in Taiwan, launching in US Q3 2026]

## Attached Files
I've attached:
- [list what you attached: brand deck, market research PDF, competitor spreadsheet, etc.]

## What I Need You to Do

### 1. Create data.json
Look at backend/main.py — the _default_data() function shows the exact data
structure. Create a data.json file at the project root with my real data
filling every placeholder field.

### 2. Fill the Five Views
- **Executive Snapshot**: Real TAM, CAGR, competitor count, time-to-market
  estimate. Write 3 ranked insights from my market research with honest
  confidence scores (0-100).
- **Category Entry Map**: Define 3 strategic frames (A/B/C) that represent
  genuinely different entry strategies for my brand. One should be
  recommended. Include real price ranges, channels, and capital estimates.
- **Frame Comparison**: Fill all 9 dimension rows with real data for each
  frame. The verdict row should have a clear rationale.
- **Competitive Landscape**: Add 3+ real direct competitors with actual
  revenue estimates and descriptions. Add 3 case studies of adjacent brands
  that entered this market — what worked and what didn't.
- **Customer Beachhead**: Define 5 customer segments with realistic size
  estimates, fit scores, priorities (P0/P1/P2), and a hypothesis for why
  each segment would buy.

### 3. Match My Brand Theme
Update the CSS custom properties in frontend/app/globals.css :root to match
my brand colors. Also update the same variables in the <style> block of
index.html so both versions match.

### 4. Update index.html
The standalone index.html has its own embedded data. Update it to match the
same data.json content so both versions show identical information.

### 5. Verify
- Run the full-stack version (backend + frontend) and check all 5 tabs
- Open index.html standalone and verify it matches
- Make sure the D3 bubble chart renders correctly with the new segment data
```

</details>

---

### Step 3: Review and Iterate

The AI will produce a complete, data-filled dashboard. Review each of the 5 views and ask for adjustments — the data structure is simple JSON, so iterations are fast.

## Data Structure

All dashboard content lives in a single JSON object. Here are the key fields:

| Field | Type | Description |
|-------|------|-------------|
| `brand` | string | Your brand name (shown in sidebar) |
| `target_market` | string | Target country/region |
| `metrics` | object | TAM, CAGR, competitor count, time to market |
| `insights` | array | 3 ranked findings with confidence scores (0-100) |
| `synthesis` | object | Summary recommendation, recommended frame, timeline |
| `frames` | array | 3 strategic entry frames (A/B/C) with brand fit scores |
| `comparison` | array | 9-dimension comparison rows across all 3 frames |
| `competitors` | array | Direct competitors with revenue estimates |
| `case_studies` | array | Adjacent brand entry stories |
| `beachhead_segments` | array | Customer segments with size, fit, priority, hypothesis |

See `backend/main.py` → `_default_data()` for the complete schema with all fields.

## License

MIT — use freely for commercial and client work.
