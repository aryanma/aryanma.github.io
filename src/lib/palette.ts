"use client";

/* A named event rather than a synthesised ⌘K keypress, so the header button and
   the shortcut share one entry point without faking input. */

const OPEN_EVENT = "palette:open";

export function openPalette() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenPalette(handler: () => void) {
  window.addEventListener(OPEN_EVENT, handler);
  return () => window.removeEventListener(OPEN_EVENT, handler);
}
