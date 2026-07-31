"use client";

import { useSyncExternalStore } from "react";

import { useTheme } from "@/lib/theme";

/* One shared interval for the whole page, started on first subscribe and torn
   down when the last listener leaves. The DOM is the clock; React just reads it. */

let now = 0;
let timer: ReturnType<typeof setInterval> | null = null;
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  if (!timer) {
    now = Date.now();
    timer = setInterval(() => {
      now = Date.now();
      listeners.forEach((listener) => listener());
    }, 1000);
  }
  onChange();
  return () => {
    listeners.delete(onChange);
    if (listeners.size === 0 && timer) {
      clearInterval(timer);
      timer = null;
    }
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

function format(ms: number, machine: boolean) {
  const d = new Date(ms);
  const time = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  if (!machine) return time;
  const date = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  return `${date} ${time}`;
}

export default function Clock() {
  const ms = useSyncExternalStore(
    subscribe,
    () => now,
    () => 0,
  );
  const { theme } = useTheme();

  return (
    <time className="clock" suppressHydrationWarning>
      {ms === 0 ? " " : format(ms, theme === "machine")}
    </time>
  );
}
