"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { NAV } from "@/content/site";
import { openPalette } from "@/lib/palette";
import { THEME_LABEL, useModifierKey, useTheme } from "@/lib/theme";
import Clock from "./Clock";
import SearchIcon from "./SearchIcon";
import ThemeIcon from "./ThemeIcon";

export default function Header() {
  const pathname = usePathname();
  const { theme, cycle } = useTheme();
  const modifier = useModifierKey();

  return (
    <header className="wrap pt-8">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <Clock />
        <div className="flex items-center gap-6">
          <nav className="flex gap-5 text-[14px]">
            {NAV.map((item) => {
              // Blog posts should keep the blog tab lit.
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={active ? "tab tab-active" : "tab"}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={openPalette}
              className="searchbar"
              title={`Search (${modifier}K)`}
              aria-label={`Search. Press ${modifier}K.`}
            >
              <span className="searchbar-keys">{modifier}K</span>
              <SearchIcon size={13} />
            </button>
            <button
              type="button"
              onClick={cycle}
              className="icon-btn"
              title="Cycle theme: paper → ink → machine"
              aria-label={`Theme: ${THEME_LABEL[theme]}. Click to change.`}
            >
              <ThemeIcon theme={theme} />
            </button>
          </div>
        </div>
      </div>
      <hr className="mt-5" />
    </header>
  );
}
