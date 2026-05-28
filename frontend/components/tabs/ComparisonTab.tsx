"use client";

import { useApp } from "../Shell";
import Badge from "../Badge";

function densityVariant(val: string): "green" | "blue" | "error" | "default" {
  const lower = val.toLowerCase();
  if (lower === "low") return "green";
  if (lower === "medium") return "blue";
  if (lower === "high") return "error";
  return "default";
}

export default function ComparisonTab() {
  const { data } = useApp();
  if (!data) return null;

  const highlightCol = "rgba(var(--primary-rgb), 0.04)";
  const highlightHeader = "rgba(var(--primary-rgb), 0.06)";

  return (
    <div style={{ border: "1px solid var(--border)", borderRadius: "var(--radius)", background: "rgba(29,32,33,0.78)", boxShadow: "var(--shadow-soft)", padding: 16, display: "grid", gap: 20 }}>
      <div>
        <p style={{ margin: "0 0 2px", color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: 11, textTransform: "uppercase" }}>Detailed Frame Comparison</p>
        <h3 style={{ margin: 0, fontSize: 16 }}>{data.comparison.length} Dimensions</h3>
      </div>

      <div style={{ overflow: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
          <thead>
            <tr>
              <th style={{ width: "20%", fontFamily: "var(--font-mono)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", fontSize: 10, color: "var(--text-muted)", textAlign: "left", padding: "8px 12px", borderBottom: "1.5px solid var(--border)" }}>
                Dimension
              </th>
              <th style={{ width: "26%", fontFamily: "var(--font-mono)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", fontSize: 10, color: "var(--text-muted)", textAlign: "left", padding: "8px 12px", borderBottom: "1.5px solid var(--border)" }}>
                Frame A
              </th>
              <th style={{ width: "27%", fontFamily: "var(--font-mono)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", fontSize: 10, color: "var(--primary)", textAlign: "left", padding: "8px 12px", borderBottom: "1.5px solid var(--border)", background: highlightHeader }}>
                Frame B ★
              </th>
              <th style={{ width: "27%", fontFamily: "var(--font-mono)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", fontSize: 10, color: "var(--text-muted)", textAlign: "left", padding: "8px 12px", borderBottom: "1.5px solid var(--border)" }}>
                Frame C
              </th>
            </tr>
          </thead>
          <tbody>
            {data.comparison.map((row, i) => {
              const isBadgeRow = row.dimension === "Competition Density" || row.dimension === "Regulatory Risk";
              const isVerdictRow = row.dimension === "Verdict";
              const isBrandFit = row.dimension === "Brand Fit Score";

              const renderCell = (val: string, isB: boolean) => {
                if (isBadgeRow) return <Badge label={val} variant={densityVariant(val)} />;
                if (isVerdictRow && isB) return <strong style={{ color: "var(--resume)" }}>{val}</strong>;
                if (isBrandFit && isB) return <strong style={{ color: "var(--primary)" }}>{val}</strong>;
                return <span style={{ color: "var(--text-soft)" }}>{val}</span>;
              };

              const tdStyle = (isB: boolean) => ({
                padding: "10px 12px",
                borderBottom: i < data.comparison.length - 1 ? "1px solid var(--border-soft)" : "none",
                verticalAlign: "top" as const,
                background: isB ? highlightCol : undefined,
              });

              return (
                <tr key={row.dimension}>
                  <td style={{ ...tdStyle(false) }}><strong style={{ color: "var(--text)" }}>{row.dimension}</strong></td>
                  <td style={tdStyle(false)}>{renderCell(row.a, false)}</td>
                  <td style={tdStyle(true)}>{renderCell(row.b, true)}</td>
                  <td style={tdStyle(false)}>{renderCell(row.c, false)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
