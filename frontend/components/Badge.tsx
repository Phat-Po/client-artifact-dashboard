"use client";

type Variant = "default" | "primary" | "green" | "blue" | "warn" | "error" | "skill";

const COLORS: Record<Variant, string> = {
  default: "var(--text-muted)",
  primary: "var(--primary)",
  green: "var(--resume)",
  blue: "var(--active)",
  warn: "var(--warn)",
  error: "var(--error)",
  skill: "var(--skill)",
};

interface Props {
  label: string;
  variant?: Variant;
}

export default function Badge({ label, variant = "default" }: Props) {
  const color = COLORS[variant];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        minHeight: 22,
        border: `1px solid ${color}60`,
        borderRadius: 999,
        padding: "0 7px",
        color,
        fontFamily: "var(--font-mono)",
        fontSize: 10,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );
}
