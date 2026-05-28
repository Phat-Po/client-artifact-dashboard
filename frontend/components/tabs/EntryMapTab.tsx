"use client";

import { useApp } from "../Shell";
import ProgressBar from "../ProgressBar";
import Badge from "../Badge";

export default function EntryMapTab() {
  const { data } = useApp();
  if (!data) return null;

  return (
    <div style={{ border: "1px solid var(--border)", borderRadius: "var(--radius)", background: "rgba(29,32,33,0.78)", boxShadow: "var(--shadow-soft)", padding: 16, display: "grid", gap: 20 }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <p style={{ margin: "0 0 2px", color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: 11, textTransform: "uppercase" }}>Category Entry Map</p>
          <h3 style={{ margin: 0, fontSize: 16 }}>Three Strategic Frames</h3>
        </div>
        <span style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: 12 }}>select recommended path</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
        {data.frames.map((frame) => (
          <div
            key={frame.id}
            style={{
              display: "grid",
              gap: 10,
              padding: 13,
              border: `1px solid ${frame.recommended ? "rgba(var(--primary-rgb),0.66)" : "var(--border-soft)"}`,
              borderRadius: "var(--radius)",
              background: frame.recommended ? "rgba(60,56,54,0.94)" : "rgba(50,48,47,0.76)",
            }}
          >
            <Badge
              label={frame.recommended ? `Frame ${frame.id} — Recommended` : `Frame ${frame.id}`}
              variant={frame.recommended ? "green" : frame.id === "C" ? "warn" : "blue"}
            />
            <strong style={{ fontSize: 14, lineHeight: 1.25 }}>{frame.name}</strong>
            <p style={{ margin: 0, color: "var(--text-soft)", fontSize: 12, lineHeight: 1.45 }}>{frame.subtitle}</p>

            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {[
                `Target: ${frame.target}`,
                `Price: ${frame.price_range}`,
                `Channel: ${frame.channel}`,
                `Differentiation: ${frame.differentiation}`,
              ].map((line) => (
                <p key={line} style={{ margin: 0, color: "var(--text-muted)", fontSize: 11, fontFamily: "var(--font-mono)" }}>{line}</p>
              ))}
            </div>

            <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
              <Badge label={`risk: ${frame.risk}`} variant={frame.risk === "Low" ? "green" : frame.risk === "High" ? "error" : "default"} />
              <Badge label={`capital: ${frame.capital}`} variant="warn" />
            </div>

            <ProgressBar progress={frame.brand_fit} label="brand fit" />
          </div>
        ))}
      </div>
    </div>
  );
}
