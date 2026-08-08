"use client";

import { useEffect, useState } from "react";

function msUntilMidnight() {
  const now = new Date();
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 0);
  return midnight.getTime() - now.getTime();
}

function formatRemaining(ms: number) {
  if (ms <= 0) return "Due any moment";
  const totalMinutes = Math.ceil(ms / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours <= 0) return `${minutes}m`;
  return `${hours}h ${minutes}m`;
}

/**
 * Live "time remaining until local midnight" label, updated once a minute.
 * Minute-granularity is enough here — a per-second interval would just churn
 * re-renders for no visible benefit.
 */
export function useCountdownToMidnight() {
  const [remainingMs, setRemainingMs] = useState<number | null>(null);

  useEffect(() => {
    setRemainingMs(msUntilMidnight());
    const interval = setInterval(() => setRemainingMs(msUntilMidnight()), 60_000);
    return () => clearInterval(interval);
  }, []);

  // Before the first client tick (SSR / hydration), fall back to a stable label.
  if (remainingMs === null) return "Due tonight";
  return formatRemaining(remainingMs);
}
