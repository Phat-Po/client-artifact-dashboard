# Client Artifact Dashboard — Template Framework

## Purpose
Reusable single-HTML presentation template for cross-border market entry analysis.
Designed to be forked by clients using AI + their own data/design deck.

## Stack
- Single HTML file (index.html) — no build tools, no dependencies
- D3.js (CDN) for bubble chart visualization
- CSS custom properties for easy theming
- Keyboard + touch slide navigation

## Usage
1. Open index.html in browser
2. Navigate with arrow keys, space, or touch swipe
3. Replace placeholder data with real client data
4. Customize colors via CSS custom properties in :root

## Risk Gates
- Confirm before git push (deploys nothing, but public repo)
- No secrets or client data in template — placeholders only
