import type { DashboardData } from "./types";

const API_BASE = "http://localhost:8765";

export async function fetchData(): Promise<DashboardData> {
  const res = await fetch(`${API_BASE}/api/data`);
  if (!res.ok) throw new Error(`data ${res.status}`);
  return res.json();
}

export async function checkHealth(): Promise<{ status: string }> {
  const res = await fetch(`${API_BASE}/api/health`);
  if (!res.ok) throw new Error(`health ${res.status}`);
  return res.json();
}
