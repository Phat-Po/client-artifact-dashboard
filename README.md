# Client Artifact Dashboard — Market Entry Template

A single-file HTML presentation framework for cross-border market entry analysis. Built to be forked and customized using AI + your own data.

## Quick Start

1. Download `index.html`
2. Open in any browser
3. Navigate: arrow keys, spacebar, or swipe on mobile

## What's Inside

| Slide | Content |
|-------|---------|
| 1 | **Executive Snapshot** — Brand intro, TAM metrics, directional synthesis |
| 2 | **Category Entry Map** — Three strategic frames (A / B / C) as cards |
| 3 | **Frame Comparison** — Detailed table across 9 dimensions |
| 4 | **Competitive Landscape** — Competitor cards + substitute case studies |
| 5 | **Customer Beachhead** — D3.js bubble chart + hypothesis data table |

## How to Customize with AI

Use this prompt with Claude, ChatGPT, or any LLM:

```
I have an HTML market entry dashboard template (attached).
My brand is [BRAND NAME] in [CATEGORY].
We're entering the [TARGET MARKET] market.

Here is our design deck / brand brief: [attach or paste key info]

Please:
1. Replace all [placeholder] values with real data from our brief
2. Adapt the three frames (A/B/C) to our actual strategic options
3. Fill in competitor cards with our real competitive landscape
4. Update the beachhead segments with our target customer hypotheses
5. Update the D3 bubble chart data array (beachheadData) to match
6. Adjust the color theme in :root CSS variables to match our brand
```

## Theming

All visual styling is controlled by CSS custom properties at the top of the file:

```css
:root {
  --bg:         #FAFAF8;    /* Page background */
  --ink:        #1A1A2E;    /* Primary text */
  --accent:     #2D5BFF;    /* Primary accent (links, highlights) */
  --accent-2:   #00B4A6;    /* Secondary accent (positive) */
  --accent-3:   #FF6B35;    /* Tertiary accent (warning/alt) */
  --font-display: 'Newsreader', Georgia, serif;
  --font-body:    'Inter', sans-serif;
}
```

## Dependencies

- **Google Fonts** (loaded via CDN): Newsreader, Inter, JetBrains Mono
- **D3.js v7** (loaded via CDN): powers the beachhead bubble chart
- No build tools, no npm, no framework — just one HTML file

## License

MIT — use freely for commercial and client work.
