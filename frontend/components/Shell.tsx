"use client";

import { createContext, useContext, useEffect, useState } from "react";
import useSWR from "swr";
import { fetchData, checkHealth } from "@/lib/api";
import type { DashboardData, Tab, Theme } from "@/lib/types";
import Sidebar from "./Sidebar";
import CommandBar from "./CommandBar";
import SnapshotTab from "./tabs/SnapshotTab";
import EntryMapTab from "./tabs/EntryMapTab";
import ComparisonTab from "./tabs/ComparisonTab";
import CompetitorsTab from "./tabs/CompetitorsTab";
import BeachheadTab from "./tabs/BeachheadTab";

export interface AppCtx {
  data: DashboardData | null;
  activeTab: Tab;
  setActiveTab: (t: Tab) => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
  backendOnline: boolean;
}

export const AppContext = createContext<AppCtx>({} as AppCtx);
export const useApp = () => useContext(AppContext);

export default function Shell() {
  const [activeTab, setActiveTab] = useState<Tab>("snapshot");
  const [theme, setThemeState] = useState<Theme>("amber");
  const [backendOnline, setBackendOnline] = useState(false);

  const setTheme = (t: Theme) => {
    setThemeState(t);
    if (t === "amber") {
      document.body.removeAttribute("data-theme");
    } else {
      document.body.setAttribute("data-theme", t);
    }
  };

  const { data } = useSWR(
    backendOnline ? "data" : null,
    fetchData,
    { revalidateOnFocus: false }
  );

  const { data: healthData, error: healthError } = useSWR(
    "health",
    checkHealth,
    {
      refreshInterval: backendOnline ? 30000 : 5000,
      shouldRetryOnError: true,
      errorRetryCount: Infinity,
      onErrorRetry: (_err: unknown, _key: string, _config: unknown, revalidate: (opts: { retryCount: number }) => void, { retryCount }: { retryCount: number }) => {
        setTimeout(() => revalidate({ retryCount }), Math.min(5000 * 2 ** Math.min(retryCount, 4), 60000));
      },
    }
  );

  useEffect(() => {
    const online = !healthError && healthData != null;
    if (online && !backendOnline) setBackendOnline(true);
    else if (!online && backendOnline) setBackendOnline(false);
  }, [healthData, healthError, backendOnline]);

  const ctx: AppCtx = {
    data: data ?? null,
    activeTab,
    setActiveTab,
    theme,
    setTheme,
    backendOnline,
  };

  return (
    <AppContext.Provider value={ctx}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "248px minmax(0,1fr)",
          height: "100vh",
          overflow: "hidden",
        }}
      >
        <Sidebar />
        <div style={{ display: "grid", gridTemplateRows: "auto 1fr", minWidth: 0, overflow: "hidden" }}>
          <CommandBar />
          <main style={{ overflow: "auto", padding: 18 }}>
            {activeTab === "snapshot" && <SnapshotTab />}
            {activeTab === "entry-map" && <EntryMapTab />}
            {activeTab === "comparison" && <ComparisonTab />}
            {activeTab === "competitors" && <CompetitorsTab />}
            {activeTab === "beachhead" && <BeachheadTab />}
          </main>
        </div>
      </div>
    </AppContext.Provider>
  );
}
