"use client";

import { usePathname } from "next/navigation";

/* Keying <main> on the pathname replaces the element on navigation, which is
   what restarts the CSS animation — a persistent <main> would only animate once
   on first load. The header sits outside this so it never flickers. */
export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <main key={pathname} className="page-enter">
      {children}
    </main>
  );
}
