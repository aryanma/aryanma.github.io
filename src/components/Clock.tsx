"use client";

import { useSyncExternalStore } from "react";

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

/* One format for every theme. A machine-mode variant that prefixed the date was
   about 86px wider, which overflowed the header and wrapped it to a second row. */
function format(ms: number) {
  const d = new Date(ms);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

export default function Clock() {
  const ms = useSyncExternalStore(
    subscribe,
    () => now,
    () => 0,
  );

  return (
    <time className="clock" suppressHydrationWarning>
      {ms === 0 ? " " : format(ms)}
    </time>
  );
}
