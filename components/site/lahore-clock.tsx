"use client";

import { useSyncExternalStore } from "react";
import { TIMEZONE } from "./content";

function formatLahoreTime(): string {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: TIMEZONE,
  }).format(new Date());
}

const clockListeners = new Set<() => void>();
let clockSnapshot = "";
let clockInterval: number | null = null;

function subscribeClock(listener: () => void) {
  clockListeners.add(listener);
  if (clockInterval === null) {
    clockSnapshot = formatLahoreTime();
    clockInterval = window.setInterval(() => {
      const next = formatLahoreTime();
      if (next !== clockSnapshot) {
        clockSnapshot = next;
        for (const cb of clockListeners) cb();
      }
    }, 15_000);
  }
  return () => {
    clockListeners.delete(listener);
    if (clockListeners.size === 0 && clockInterval !== null) {
      window.clearInterval(clockInterval);
      clockInterval = null;
    }
  };
}

function getClockSnapshot(): string {
  if (!clockSnapshot) {
    clockSnapshot = formatLahoreTime();
  }
  return clockSnapshot;
}

export function LahoreClock() {
  const time = useSyncExternalStore<string | null>(
    subscribeClock,
    getClockSnapshot,
    () => null
  );

  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground tabular-nums">
      <span>LHE</span>
      <span aria-hidden="true" className="text-line-strong">
        /
      </span>
      <span>{time ?? "--:--"} PKT</span>
    </span>
  );
}
