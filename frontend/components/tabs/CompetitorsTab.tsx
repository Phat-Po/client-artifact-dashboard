"use client";

import { useApp } from "../Shell";
import Badge from "../Badge";

export default function CompetitorsTab() {
  const { data } = useApp();
  if (!data) return null;

  return (
    <div style={{ border: "1px solid var(--border)", borderRadius: "var(--radius)", background: "rgba(29,32,33,0.78)", boxShadow: "var(--shadow-soft)", padding: 16, display: "grid", gap: 20 }}>
      <div>
        <p style={{ margin: "0 0 2px", color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: 11, textTransform: "uppercase" }}>Competitive Landscape</p>
        <h3 style={{ margin: 0, fontSize: 16 }}>Adjacent Brands &amp; Substitutes</h3>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Direct Competitors */}
        <div>
          <p style={{ margin: "0 0 12px", color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: 11, textTransform: "uppercase" }}>Direct Competitors</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {data.competitors.map((comp) => (
              <div
                key={comp.name}
                style={{
                  display: "grid",
                  gap: 10,
                  padding: 13,
                  border: "1px solid var(--border-soft)",
                  borderRadius: "var(--radius)",
                  background: "rgba(50,48,47,0.76)",
                  transition: "border-color 160ms ease",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--resume)", flexShrink: 0 }} />
                  <strong style={{ fontSize: 14, lineHeight: 1.25 }}>{comp.name}</strong>
                  <Badge label={comp.category} variant="blue" />
                </div>
                <p style={{ margin: 0, color: "var(--text-soft)", fontSize: 12, lineHeight: 1.45 }}>{comp.description}</p>
                <div style={{ display: "flex", gap: 6 }}>
                  <Badge label={`est. ${comp.founded}`} />
                  <Badge label={comp.hq} />
                  {comp.revenue_est && <Badge label={comp.revenue_est} variant="warn" />}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Case Studies */}
        <div>
          <p style={{ margin: "0 0 12px", color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: 11, textTransform: "uppercase" }}>Substitute Products &amp; Case Studies</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {data.case_studies.map((cs) => (
              <div
                key={cs.name}
                style={{
                  display: "grid",
                  gap: 10,
                  padding: 13,
                  border: "1px solid var(--border-soft)",
                  borderRadius: "var(--radius)",
                  background: "rgba(50,48,47,0.76)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--warn)", flexShrink: 0 }} />
                  <strong style={{ fontSize: 14, lineHeight: 1.25 }}>{cs.name}</strong>
                  <Badge label="case study" variant="skill" />
                </div>
                <p style={{ margin: 0, color: "var(--text-soft)", fontSize: 12, lineHeight: 1.45 }}>{cs.description}</p>
                <p style={{ margin: 0, color: "var(--text-muted)", fontSize: 11, fontFamily: "var(--font-mono)" }}>Relevance: {cs.relevance}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
