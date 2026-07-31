"use client";

import { useCallback, useSyncExternalStore } from "react";

export const THEMES = ["paper", "ink", "machine"] as const;
export type Theme = (typeof THEMES)[number];

export const THEME_LABEL: Record<Theme, string> = {
  paper: "paper",
  ink: "ink",
  machine: "machine",
};

const STORAGE_KEY = "theme";
const EVENT = "themechange";

// Runs before paint so the first frame is already the right theme.
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("${STORAGE_KEY}");if(t!=="paper"&&t!=="ink"&&t!=="machine"){t=matchMedia("(prefers-color-scheme: dark)").matches?"ink":"paper"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="paper"}})()`;

/* The <html data-theme> attribute is the source of truth — the pre-paint script
   sets it before React exists, so we read it rather than mirror it in state. */

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}

function getSnapshot(): Theme {
  const applied = document.documentElement.dataset.theme;
  return THEMES.includes(applied as Theme) ? (applied as Theme) : "paper";
}

function getServerSnapshot(): Theme {
  return "paper";
}

const SWAP_CLASS = "mode-swap";
const SWAP_MS = 260;
let swapTimer: ReturnType<typeof setTimeout> | undefined;

export function setTheme(theme: Theme) {
  const root = document.documentElement;

  /* Only flag the swap when the *view* actually changes — paper↔ink is a
     recolour of identical markup, so re-fading that content would read as a
     flash rather than a transition. */
  const wasMachine = root.dataset.theme === "machine";
  root.dataset.theme = theme;

  if (wasMachine !== (theme === "machine")) {
    root.classList.add(SWAP_CLASS);
    clearTimeout(swapTimer);
    swapTimer = setTimeout(() => root.classList.remove(SWAP_CLASS), SWAP_MS);
  }

  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // private browsing — theme just won't persist
  }
  window.dispatchEvent(new Event(EVENT));
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const cycle = useCallback(() => {
    setTheme(THEMES[(THEMES.indexOf(getSnapshot()) + 1) % THEMES.length]);
  }, []);
  return { theme, cycle };
}

const IS_MAC = () => /Mac|iPhone|iPad/.test(navigator.userAgent);

export function useModifierKey() {
  return useSyncExternalStore(
    () => () => {},
    () => (IS_MAC() ? "⌘" : "Ctrl "),
    () => "⌘",
  );
}
