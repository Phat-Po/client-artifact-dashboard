"use client";

import { useApp } from "./Shell";
import type { Theme } from "@/lib/types";

const THEMES: { id: Theme; color: string; label: string }[] = [
  { id: "amber", color: "#fabd2f", label: "Gruvbox Amber" },
  { id: "olive", color: "#b8bb26", label: "Gruvbox Olive" },
  { id: "graphite", color: "#d5c4a1", label: "Warm Graphite" },
  { id: "terminal", color: "#83a598", label: "Muted Terminal" },
];

export default function CommandBar() {
  const { theme, setTheme, data } = useApp();

  return (
    <header
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(220px,330px) minmax(0,1fr) auto",
        alignItems: "center",
        gap: 18,
        minHeight: 82,
        padding: "16px 22px",
        borderBottom: "1px solid var(--border)",
        background: "rgba(40,40,40,0.92)",
      }}
    >
      <div>
        <p style={{ margin: "0 0 2px", color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: 11, textTransform: "uppercase" }}>
          Market Entry Analysis
        </p>
        <h2 style={{ margin: 0, fontSize: 18, lineHeight: 1.25 }}>
          {data?.brand ?? "[Brand Name]"} &rarr; {data?.target_market ?? "US Market"}
        </h2>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 12px 0 16px",
          minHeight: 44,
          background: "var(--bg-deep)",
          color: "var(--text-muted)",
          border: "1px solid var(--border-soft)",
          borderRadius: "var(--radius)",
        }}
      >
        <span style={{ fontSize: 13 }}>Search artifacts, segments, frames...</span>
        <kbd>&#8984;K</kbd>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            minHeight: 30,
            border: "1px solid rgba(var(--resume-rgb),0.38)",
            borderRadius: 999,
            padding: "0 10px",
            color: "var(--resume)",
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            whiteSpace: "nowrap",
          }}
        >
          5 artifacts &middot; {data?.status?.toLowerCase() ?? "ready"}
        </div>

        {/* Theme switcher */}
        <div
          style={{
            display: "flex",
            gap: 4,
            border: "1px solid var(--border-soft)",
            borderRadius: 999,
            padding: 4,
            background: "var(--bg-deep)",
          }}
        >
          {THEMES.map(({ id, color, label }) => (
            <button
              key={id}
              onClick={() => setTheme(id)}
              title={label}
              style={{
                position: "relative",
                width: 30,
                minWidth: 30,
                minHeight: 30,
                borderRadius: 999,
                padding: 0,
                background: "var(--bg-panel-2)",
                borderColor: theme === id ? "rgba(var(--primary-rgb),0.62)" : "transparent",
                boxShadow: theme === id ? "0 0 0 2px rgba(var(--primary-rgb),0.13)" : "none",
              }}
            >
              <span className="sr-only">{label}</span>
              <span
                style={{
                  display: "block",
                  width: 14,
                  height: 14,
                  margin: "auto",
                  borderRadius: 999,
                  background: color,
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
