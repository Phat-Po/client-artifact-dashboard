"""Market Entry Artifact Dashboard — FastAPI Backend

Local-only API server on localhost:8765.
Serves static artifact data from data.json.
"""

import json
from contextlib import asynccontextmanager
from datetime import datetime
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

PROJECT_ROOT = Path(__file__).resolve().parent.parent
DATA_FILE = PROJECT_ROOT / "data.json"

_data: dict | None = None


def _load_data() -> dict:
    global _data
    if DATA_FILE.exists():
        _data = json.loads(DATA_FILE.read_text(encoding="utf-8"))
    else:
        _data = _default_data()
    return _data


def _default_data() -> dict:
    return {
        "brand": "[Brand Name]",
        "target_market": "United States",
        "date": datetime.now().strftime("%B %Y"),
        "status": "Draft",
        "metrics": {
            "tam": "$[X]B",
            "cagr": "[X]%",
            "competitors": "[X]",
            "time_to_market": "[X]mo",
        },
        "insights": [
            {
                "rank": 1,
                "title": "[Insight Title]",
                "description": "[Key finding from market analysis.]",
                "implication": "[What this means for entry strategy]",
                "confidence": 75,
            },
            {
                "rank": 2,
                "title": "[Insight Title]",
                "description": "[Second key finding.]",
                "implication": "[What this means]",
                "confidence": 60,
            },
            {
                "rank": 3,
                "title": "[Insight Title]",
                "description": "[Third key finding.]",
                "implication": "[What this means]",
                "confidence": 45,
            },
        ],
        "synthesis": {
            "summary": "[2-3 sentence summary of the overall market entry recommendation.]",
            "recommended_frame": "B",
            "beachhead_segment": "[Segment]",
            "timeline_months": "[X]",
        },
        "frames": [
            {
                "id": "A",
                "name": "[Frame A Name]",
                "subtitle": "[One-line positioning description]",
                "recommended": False,
                "target": "[segment]",
                "price_range": "$[X] – $[Y]",
                "channel": "[DTC / Retail / Marketplace]",
                "differentiation": "[key differentiator]",
                "risk": "[Low / Medium / High]",
                "capital": "$[X]K",
                "brand_fit": 55,
            },
            {
                "id": "B",
                "name": "[Frame B Name]",
                "subtitle": "[One-line positioning description]",
                "recommended": True,
                "target": "[segment]",
                "price_range": "$[X] – $[Y]",
                "channel": "[DTC / Retail / Marketplace]",
                "differentiation": "[key differentiator]",
                "risk": "Low",
                "capital": "$[X]K",
                "brand_fit": 82,
            },
            {
                "id": "C",
                "name": "[Frame C Name]",
                "subtitle": "[One-line positioning description]",
                "recommended": False,
                "target": "[segment]",
                "price_range": "$[X] – $[Y]",
                "channel": "[DTC / Retail / Marketplace]",
                "differentiation": "[key differentiator]",
                "risk": "High",
                "capital": "$[X]K",
                "brand_fit": 35,
            },
        ],
        "comparison": [
            {"dimension": "Market Size", "a": "[$ estimate]", "b": "[$ estimate]", "c": "[$ estimate]"},
            {"dimension": "Growth Rate", "a": "[X]% CAGR", "b": "[X]% CAGR", "c": "[X]% CAGR"},
            {"dimension": "Competition Density", "a": "Low", "b": "Medium", "c": "High"},
            {"dimension": "Barrier to Entry", "a": "[description]", "b": "[description]", "c": "[description]"},
            {"dimension": "Capital Required", "a": "$[X]K – $[Y]K", "b": "$[X]K – $[Y]K", "c": "$[X]K – $[Y]K"},
            {"dimension": "Time to Revenue", "a": "[X] months", "b": "[X] months", "c": "[X] months"},
            {"dimension": "Regulatory Risk", "a": "[level]", "b": "[level]", "c": "[level]"},
            {"dimension": "Brand Fit Score", "a": "[X] / 10", "b": "[X] / 10", "c": "[X] / 10"},
            {"dimension": "Verdict", "a": "[rationale]", "b": "[rationale]", "c": "[rationale]"},
        ],
        "competitors": [
            {
                "name": "[Competitor 1]",
                "category": "[Category]",
                "hq": "[HQ Country]",
                "founded": "[Year]",
                "description": "[One-line description of positioning, key strength, and estimated US market share.]",
                "revenue_est": "~$[X]M",
                "type": "direct",
            },
            {
                "name": "[Competitor 2]",
                "category": "[Category]",
                "hq": "[HQ Country]",
                "founded": "[Year]",
                "description": "[One-line description.]",
                "revenue_est": "~$[X]M",
                "type": "direct",
            },
            {
                "name": "[Competitor 3]",
                "category": "[Category]",
                "hq": "[HQ Country]",
                "founded": "[Year]",
                "description": "[One-line description.]",
                "revenue_est": None,
                "type": "direct",
            },
        ],
        "case_studies": [
            {
                "name": "[Adjacent Brand A]",
                "relevance": "[Relevance tag]",
                "description": "[How this brand entered the US market — what worked, what failed, key takeaway.]",
            },
            {
                "name": "[Adjacent Brand B]",
                "relevance": "[Relevance tag]",
                "description": "[Entry strategy summary and lessons learned.]",
            },
            {
                "name": "[Adjacent Brand C]",
                "relevance": "[Relevance tag]",
                "description": "[Entry strategy summary and lessons learned.]",
            },
        ],
        "beachhead_segments": [
            {"name": "[Segment 1]", "size": "[X]M users", "fit": "High", "priority": "P0", "hypothesis": "[Why they buy]", "value": 50, "fit_score": 0.9},
            {"name": "[Segment 2]", "size": "[X]M users", "fit": "Medium", "priority": "P1", "hypothesis": "[Why they buy]", "value": 35, "fit_score": 0.7},
            {"name": "[Segment 3]", "size": "[X]M users", "fit": "Medium", "priority": "P1", "hypothesis": "[Why they buy]", "value": 30, "fit_score": 0.65},
            {"name": "[Segment 4]", "size": "[X]M users", "fit": "Low", "priority": "P2", "hypothesis": "[Why they buy]", "value": 20, "fit_score": 0.4},
            {"name": "[Segment 5]", "size": "[X]M users", "fit": "Low", "priority": "P2", "hypothesis": "[Why they buy]", "value": 15, "fit_score": 0.3},
        ],
    }


@asynccontextmanager
async def lifespan(app: FastAPI):
    _load_data()
    yield


app = FastAPI(
    title="Market Entry Artifact Dashboard API",
    version="0.1.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3030",
        "http://localhost:8765",
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/data")
def get_data():
    return _data or _load_data()


@app.get("/api/health")
def health():
    return {"status": "ok", "version": "0.1.0", "port": 8765}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8765, reload=False)
