"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { LINKS, NAV, POSTS, PROJECTS, RESEARCH } from "@/content/site";
import { onOpenPalette } from "@/lib/palette";
import { setTheme, THEME_LABEL, THEMES, type Theme } from "@/lib/theme";

type Item = {
  id: string;
  label: string;
  section: string;
  hint?: string;
  keywords?: string;
} & (
  | { kind: "route"; href: string }
  | { kind: "external"; href: string }
  | { kind: "theme"; theme: Theme }
);

const ITEMS: Item[] = [
  ...NAV.map((n) => ({
    id: `nav:${n.href}`,
    label: n.label,
    section: "Pages",
    kind: "route" as const,
    href: n.href,
  })),
  ...POSTS.map((p) => ({
    id: `post:${p.slug}`,
    label: p.title,
    section: "Writing",
    hint: p.date,
    kind: "route" as const,
    href: `/blog/${p.slug}`,
  })),
  ...RESEARCH.map((paper) => ({
    // Titles run long; lead with the short name and match on the rest.
    id: `paper:${paper.title}`,
    label: paper.title.split(":")[0],
    section: "Research",
    hint: paper.venue,
    keywords: `${paper.title} ${paper.authors.join(" ")}`,
    kind: "route" as const,
    href: "/research",
  })),
  ...PROJECTS.map((p) => ({
    id: `project:${p.name}`,
    label: p.name,
    section: "Projects",
    hint: "github",
    keywords: p.description,
    kind: "external" as const,
    href: p.link,
  })),
  ...LINKS.map((l) => ({
    id: `link:${l.label}`,
    label: l.label,
    section: "Elsewhere",
    hint: "↗",
    kind: "external" as const,
    href: l.href,
  })),
  ...THEMES.map((t) => ({
    id: `theme:${t}`,
    label: THEME_LABEL[t],
    section: "Appearance",
    hint: "theme",
    keywords: "theme mode appearance dark light",
    kind: "theme" as const,
    theme: t,
  })),
];

/* Substring beats subsequence, and an earlier hit beats a later one, so typing
   "res" puts the research page above a paper that merely contains the letters. */
function score(query: string, item: Item) {
  if (!query) return 0;
  const q = query.toLowerCase();
  const hay = `${item.label} ${item.section} ${item.keywords ?? ""}`.toLowerCase();
  const at = hay.indexOf(q);
  if (at >= 0) return 1000 - at;
  let qi = 0;
  for (let i = 0; i < hay.length && qi < q.length; i++) {
    if (hay[i] === q[qi]) qi++;
  }
  return qi === q.length ? 1 : -1;
}

export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  /* Every item of a section lands in one group, wherever it placed in the score
     order — grouping only adjacent matches would emit the same section twice
     (duplicate React keys) as soon as a higher-scoring item split the run.
     Map keeps insertion order, so sections rank by their best item. */
  const groups = useMemo(() => {
    const scored = ITEMS.map((item) => ({ item, s: score(query, item) })).filter(
      (x) => x.s >= 0,
    );
    if (query) scored.sort((a, b) => b.s - a.s);

    const bySection = new Map<string, Item[]>();
    for (const { item } of scored) {
      const existing = bySection.get(item.section);
      if (existing) existing.push(item);
      else bySection.set(item.section, [item]);
    }
    return [...bySection].map(([section, items]) => ({ section, items }));
  }, [query]);

  // Flattened from the groups, so arrow-key order matches what's on screen.
  const results = useMemo(() => groups.flatMap((g) => g.items), [groups]);

  const close = useCallback(() => setOpen(false), []);

  const activate = useCallback(
    (item: Item | undefined) => {
      if (!item) return;
      setOpen(false);
      if (item.kind === "theme") setTheme(item.theme);
      else if (item.kind === "route") router.push(item.href);
      else window.open(item.href, "_blank", "noopener,noreferrer");
    },
    [router],
  );

  const reveal = useCallback(() => {
    setQuery("");
    setSelected(0);
    setOpen(true);
  }, []);

  // ⌘K / Ctrl+K toggles; Esc closes from anywhere.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((prev) => {
          if (!prev) {
            setQuery("");
            setSelected(0);
          }
          return !prev;
        });
        return;
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => onOpenPalette(reveal), [reveal]);

  /* Assigned on every run — including when closed — so the lock is derived from
     `open` rather than accumulated. The earlier version only wrote it while open
     and relied on cleanup to undo it, which meant any crash or Fast Refresh
     reload that replaced this component mid-open left `overflow: hidden` on
     <body> forever and made the whole site unscrollable. */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) inputRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Keep the highlighted row in view during keyboard navigation.
  useEffect(() => {
    listRef.current
      ?.querySelector('[aria-selected="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [selected, query]);

  if (!open) return null;

  const move = (delta: number) => {
    if (results.length === 0) return;
    setSelected((prev) => (prev + delta + results.length) % results.length);
  };

  const onInputKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      move(1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      move(-1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      activate(results[selected]);
    }
  };

  return (
    <div className="palette-backdrop" onMouseDown={close}>
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <input
          ref={inputRef}
          className="palette-input"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(0);
          }}
          onKeyDown={onInputKeyDown}
          placeholder="Search pages, writing, links…"
          aria-label="Search"
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          autoComplete="off"
          spellCheck={false}
        />
        <hr />

        <div className="palette-list" id="palette-list" role="listbox" ref={listRef}>
          {groups.map((group) => (
            <div key={group.section}>
              <p className="label palette-section">{group.section}</p>
              {group.items.map((item) => {
                const index = results.indexOf(item);
                const isSelected = index === selected;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={`palette-item${isSelected ? " is-selected" : ""}`}
                    onMouseEnter={() => setSelected(index)}
                    onClick={() => activate(item)}
                  >
                    <span className="palette-label">{item.label}</span>
                    {item.hint && <span className="palette-hint">{item.hint}</span>}
                  </button>
                );
              })}
            </div>
          ))}
          {results.length === 0 && (
            <p className="palette-empty">No results for “{query}”</p>
          )}
        </div>

        <hr />
        <div className="palette-footer">
          <span>↑↓ navigate</span>
          <span>↵ open</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  );
}
