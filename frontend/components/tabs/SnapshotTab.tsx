"use client";

import { useApp } from "../Shell";
import ProgressBar from "../ProgressBar";
import Badge from "../Badge";

export default function SnapshotTab() {
  const { data } = useApp();

  if (!data) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "60vh", color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: 13 }}>
        Waiting for data...
      </div>
    );
  }

  const m = data.metrics;

  return (
    <div style={{ border: "1px solid var(--border)", borderRadius: "var(--radius)", background: "rgba(29,32,33,0.78)", boxShadow: "var(--shadow-soft)", padding: 16, display: "grid", gap: 20 }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
        <div>
          <p style={{ margin: "0 0 2px", color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: 11, textTransform: "uppercase" }}>
            Executive Snapshot
          </p>
          <h3 style={{ margin: 0, fontSize: 16 }}>Key Metrics &amp; Directional Synthesis</h3>
        </div>
        <span style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: 12 }}>
          {data.date}
        </span>
      </div>

      {/* Metrics row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
        {[
          { value: m.tam, label: "TAM (US Market)" },
          { value: m.cagr, label: "Category CAGR" },
          { value: m.competitors, label: "Key Competitors" },
          { value: m.time_to_market, label: "Est. Time to Market" },
        ].map(({ value, label }) => (
          <div key={label} style={{ padding: 14, border: "1px solid var(--border-soft)", borderRadius: "var(--radius)", background: "rgba(50,48,47,0.76)" }}>
            <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1, color: "var(--primary)", fontFamily: "var(--font-mono)" }}>{value}</div>
            <div style={{ fontFamily: "var(--font-mono)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", fontSize: 10, color: "var(--text-muted)", marginTop: 6 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Insights */}
      <div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, marginBottom: 14 }}>
          <div>
            <p style={{ margin: "0 0 2px", color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: 11, textTransform: "uppercase" }}>Key Strategic Insights</p>
            <h3 style={{ margin: 0, fontSize: 16 }}>Top {data.insights.length} findings</h3>
          </div>
          <span style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: 12 }}>ranked by impact</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 12 }}>
          {data.insights.map((insight, i) => (
            <div
              key={i}
              style={{
                display: "grid",
                gap: 10,
                padding: 13,
                border: `1px solid ${i === 0 ? "rgba(var(--primary-rgb),0.66)" : "var(--border-soft)"}`,
                borderRadius: "var(--radius)",
                background: i === 0 ? "rgba(60,56,54,0.94)" : "rgba(50,48,47,0.76)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ display: "grid", width: 20, height: 20, placeItems: "center", borderRadius: "50%", background: "rgba(var(--primary-rgb),0.18)", color: "var(--primary)", fontFamily: "var(--font-mono)", fontSize: 10 }}>
                  {insight.rank}
                </span>
                <strong style={{ fontSize: 14, lineHeight: 1.25 }}>{insight.title}</strong>
              </div>
              <p style={{ margin: 0, color: "var(--text-soft)", fontSize: 12, lineHeight: 1.45 }}>{insight.description}</p>
              <p style={{ margin: 0, color: "var(--text-muted)", fontSize: 11, fontFamily: "var(--font-mono)" }}>Implication: {insight.implication}</p>
              <ProgressBar progress={insight.confidence} label="confidence" />
            </div>
          ))}
        </div>
      </div>

      {/* Synthesis */}
      <div style={{ display: "grid", gap: 10, padding: 13, border: "1px solid var(--border-soft)", borderRadius: "var(--radius)", background: "rgba(50,48,47,0.76)" }}>
        <strong style={{ fontSize: 14 }}>Directional Synthesis</strong>
        <p style={{ margin: 0, color: "var(--text-soft)", fontSize: 12, lineHeight: 1.45 }}>{data.synthesis.summary}</p>
        <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
          <Badge label={`recommended: Frame ${data.synthesis.recommended_frame}`} variant="primary" />
          <Badge label={`beachhead: ${data.synthesis.beachhead_segment}`} variant="green" />
          <Badge label={`timeline: ${data.synthesis.timeline_months} months`} variant="blue" />
        </div>
      </div>
    </div>
  );
}
