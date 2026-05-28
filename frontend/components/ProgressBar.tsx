"use client";

interface Props {
  progress: number;
  label?: string;
}

export default function ProgressBar({ progress, label }: Props) {
  const pct = Math.max(0, Math.min(100, progress ?? 0));

  return (
    <div style={{ display: "grid", gap: 6 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          color: "var(--text-muted)",
          fontFamily: "var(--font-mono)",
          fontSize: 11,
        }}
      >
        {label && <span>{label}</span>}
        <strong style={{ color: "var(--primary)", marginLeft: "auto" }}>{pct}%</strong>
      </div>
      <div
        style={{
          overflow: "hidden",
          height: 8,
          border: "1px solid var(--border)",
          borderRadius: 999,
          background: "var(--bg-deep)",
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            borderRadius: "inherit",
            background: "linear-gradient(90deg, var(--active), var(--primary))",
            transition: "width 400ms ease",
          }}
        />
      </div>
    </div>
  );
}
