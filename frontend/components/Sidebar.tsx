"use client";

import { useApp } from "./Shell";
import type { Tab } from "@/lib/types";

const NAV_ITEMS: { tab: Tab; icon: string; label: string }[] = [
  { tab: "snapshot", icon: "◎", label: "Executive Snapshot" },
  { tab: "entry-map", icon: "◈", label: "Category Entry Map" },
  { tab: "comparison", icon: "⊞", label: "Frame Comparison" },
  { tab: "competitors", icon: "⬡", label: "Competitive Landscape" },
  { tab: "beachhead", icon: "◉", label: "Customer Beachhead" },
];

export default function Sidebar() {
  const { activeTab, setActiveTab, data, backendOnline } = useApp();

  return (
    <aside
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 18,
        padding: 18,
        borderRight: "1px solid var(--border)",
        background: "rgba(29, 32, 33, 0.92)",
        overflow: "auto",
      }}
    >
      {/* Brand */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 56 }}>
        <div
          style={{
            display: "grid",
            width: 42,
            height: 42,
            placeItems: "center",
            border: "1px solid rgba(var(--primary-rgb), 0.45)",
            borderRadius: 8,
            background: "rgba(var(--primary-rgb), 0.12)",
            color: "var(--primary)",
            fontFamily: "var(--font-mono)",
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          ME
        </div>
        <div>
          <p style={{ margin: 0, color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: 11, textTransform: "uppercase" }}>
            Artifact
          </p>
          <h1 style={{ margin: 0, fontSize: 15, lineHeight: 1.25 }}>Market Entry</h1>
        </div>
      </div>

      {/* Status */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "8px 10px",
          border: "1px solid var(--border-soft)",
          borderRadius: "var(--radius)",
          background: "rgba(50,48,47,0.76)",
          fontSize: 12,
          fontFamily: "var(--font-mono)",
          color: backendOnline ? "var(--resume)" : "var(--error)",
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: backendOnline ? "var(--resume)" : "var(--error)",
            flexShrink: 0,
          }}
        />
        {backendOnline ? "Backend online" : "Backend offline"}
      </div>

      {/* Navigation */}
      <nav style={{ display: "grid", gap: 6 }}>
        {NAV_ITEMS.map(({ tab, icon, label }) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                gap: 10,
                width: "100%",
                padding: "0 10px",
                minHeight: 44,
                borderColor: isActive ? "rgba(var(--primary-rgb), 0.62)" : "transparent",
                background: isActive ? "rgba(var(--primary-rgb), 0.12)" : "transparent",
                color: isActive ? "var(--primary)" : "var(--text-soft)",
                textAlign: "left",
              }}
            >
              <span
                style={{
                  display: "grid",
                  width: 24,
                  height: 24,
                  placeItems: "center",
                  borderRadius: 6,
                  background: "rgba(168,153,132,0.1)",
                  fontFamily: "var(--font-mono)",
                  fontSize: 12,
                }}
              >
                {icon}
              </span>
              {label}
            </button>
          );
        })}
      </nav>

      {/* Stats */}
      <div
        style={{
          display: "grid",
          gap: 10,
          padding: 14,
          border: "1px solid var(--border-soft)",
          borderRadius: "var(--radius)",
          background: "rgba(50,48,47,0.76)",
        }}
      >
        <p style={{ margin: 0, color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: 11, textTransform: "uppercase" }}>
          Analysis Scope
        </p>
        {[
          { label: "Frames evaluated", value: data?.frames?.length ?? 0, color: "var(--primary)" },
          { label: "Competitors mapped", value: (data?.competitors?.length ?? 0) + (data?.case_studies?.length ?? 0), color: "var(--resume)" },
          { label: "Beachhead segments", value: data?.beachhead_segments?.length ?? 0, color: "var(--active)" },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
            <span style={{ color: "var(--text-muted)" }}>{label}</span>
            <strong style={{ color }}>{value}</strong>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "auto", textAlign: "center" }}>
        <p style={{ margin: 0, color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: 10 }}>
          Artifact Dashboard · localhost
        </p>
      </div>
    </aside>
  );
}
