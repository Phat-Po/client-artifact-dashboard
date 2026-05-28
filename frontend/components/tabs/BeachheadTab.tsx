"use client";

import { useEffect, useRef } from "react";
import { useApp } from "../Shell";
import Badge from "../Badge";

declare const d3: typeof import("d3");

function fitVariant(fit: string): "green" | "blue" | "warn" | "default" {
  if (fit === "High") return "green";
  if (fit === "Medium") return "blue";
  if (fit === "Low") return "warn";
  return "default";
}

export default function BeachheadTab() {
  const { data } = useApp();
  const chartRef = useRef<HTMLDivElement>(null);
  const d3Loaded = useRef(false);

  useEffect(() => {
    if (!data || !chartRef.current) return;

    if (!d3Loaded.current) {
      const script = document.createElement("script");
      script.src = "https://d3js.org/d3.v7.min.js";
      script.onload = () => {
        d3Loaded.current = true;
        renderChart();
      };
      document.head.appendChild(script);
    } else {
      renderChart();
    }

    function renderChart() {
      if (!chartRef.current || !data || typeof d3 === "undefined") return;
      const container = chartRef.current;
      const rect = container.getBoundingClientRect();
      const w = rect.width || 400;
      const h = Math.max(rect.height, 320);
      container.innerHTML = "";

      const segments = data.beachhead_segments;

      const svg = d3.select(container).append("svg")
        .attr("viewBox", `0 0 ${w} ${h}`)
        .attr("preserveAspectRatio", "xMidYMid meet")
        .style("width", "100%")
        .style("height", "100%");

      const colorScale = d3.scaleLinear<string>()
        .domain([0, 1])
        .range(["rgba(215,153,33,0.35)", "rgba(184,187,38,0.5)"]);

      const sizeScale = d3.scaleSqrt()
        .domain([0, d3.max(segments, (d) => d.value) ?? 50])
        .range([24, Math.min(w, h) * 0.2]);

      const simData = segments.map((d) => ({ ...d }));
      const sim = d3.forceSimulation(simData as d3.SimulationNodeDatum[])
        .force("x", d3.forceX(w / 2).strength(0.06))
        .force("y", d3.forceY(h / 2).strength(0.06))
        .force("collide", d3.forceCollide((d: any) => sizeScale(d.value) + 5))
        .stop();

      for (let i = 0; i < 120; i++) sim.tick();

      const g = svg.selectAll("g")
        .data(simData)
        .join("g")
        .attr("transform", (d: any) => `translate(${d.x},${d.y})`);

      g.append("circle")
        .attr("r", (d: any) => sizeScale(d.value))
        .attr("fill", (d: any) => colorScale(d.fit_score))
        .attr("stroke", "rgba(168,153,132,0.3)")
        .attr("stroke-width", 1);

      g.append("text")
        .attr("dy", "-0.3em")
        .attr("text-anchor", "middle")
        .style("font-family", "var(--font-ui)")
        .style("font-size", "11px")
        .style("font-weight", "600")
        .style("fill", "var(--text)")
        .style("pointer-events", "none")
        .text((d: any) => d.name);

      g.append("text")
        .attr("dy", "1em")
        .attr("text-anchor", "middle")
        .style("font-family", "var(--font-mono)")
        .style("font-size", "10px")
        .style("fill", "var(--text-muted)")
        .style("pointer-events", "none")
        .text((d: any) => `${d.value}M · ${Math.round(d.fit_score * 100)}% fit`);
    }
  }, [data]);

  if (!data) return null;

  return (
    <div style={{ border: "1px solid var(--border)", borderRadius: "var(--radius)", background: "rgba(29,32,33,0.78)", boxShadow: "var(--shadow-soft)", padding: 16, display: "grid", gap: 20 }}>
      <div>
        <p style={{ margin: "0 0 2px", color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: 11, textTransform: "uppercase" }}>Customer Beachhead Map</p>
        <h3 style={{ margin: 0, fontSize: 16 }}>Hypothesis-Based Segmentation</h3>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Bubble chart */}
        <div style={{ padding: 18, border: "1px solid var(--border-soft)", borderRadius: "var(--radius)", background: "rgba(50,48,47,0.76)", minHeight: 360 }}>
          <p style={{ margin: "0 0 12px", color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: 11, textTransform: "uppercase" }}>Segment Bubble Map</p>
          <div ref={chartRef} style={{ width: "100%", height: 320 }} />
        </div>

        {/* Data table */}
        <div style={{ overflow: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr>
                {["Segment", "Size Est.", "Fit", "Priority"].map((h) => (
                  <th key={h} style={{ fontFamily: "var(--font-mono)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", fontSize: 10, color: "var(--text-muted)", textAlign: "left", padding: "8px 12px", borderBottom: "1.5px solid var(--border)" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.beachhead_segments.map((seg, i) => (
                <tr key={seg.name}>
                  <td style={{ padding: "10px 12px", borderBottom: i < data.beachhead_segments.length - 1 ? "1px solid var(--border-soft)" : "none", verticalAlign: "top" }}>
                    <strong style={{ color: "var(--text)" }}>{seg.name}</strong>
                    <br />
                    <span style={{ fontSize: 10, color: "var(--text-muted)" }}>{seg.hypothesis}</span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: i < data.beachhead_segments.length - 1 ? "1px solid var(--border-soft)" : "none", color: "var(--text-soft)" }}>
                    {seg.size}
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: i < data.beachhead_segments.length - 1 ? "1px solid var(--border-soft)" : "none" }}>
                    <Badge label={seg.fit} variant={fitVariant(seg.fit)} />
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: i < data.beachhead_segments.length - 1 ? "1px solid var(--border-soft)" : "none" }}>
                    <strong style={{ color: seg.priority === "P0" ? "var(--primary)" : "var(--text-soft)" }}>{seg.priority}</strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
