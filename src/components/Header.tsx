"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header className="border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-sm">
      <div className="max-w-3xl mx-auto px-6 py-5 flex items-center justify-between">
        {!isHome ? (
          <Link
            href="/"
            className="font-serif text-lg font-bold tracking-tight hover:opacity-70 transition-opacity"
          >
            Aryan Mahajan
          </Link>
        ) : (
          <div />
        )}
        <nav className={`flex items-center gap-8 ${isHome ? "mx-auto" : ""}`}>
          <Link
            href="/projects"
            className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            Projects
          </Link>
          <Link
            href="/blog"
            className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            Blog
          </Link>
        </nav>
      </div>
    </header>
  );
}
