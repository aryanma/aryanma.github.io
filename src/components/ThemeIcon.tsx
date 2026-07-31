import type { Theme } from "@/lib/theme";

// Stroke glyphs rather than unicode (☀ ☾ fall back to color emoji on some
// platforms). currentColor so they inherit the chip's hover state.
const PATHS: Record<Theme, React.ReactNode> = {
  paper: (
    <>
      <circle cx="12" cy="12" r="4.25" />
      <path d="M12 2.5v2.25M12 19.25v2.25M2.5 12h2.25M19.25 12h2.25M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" />
    </>
  ),
  ink: <path d="M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5 7.7 7.7 0 1 0 20.5 14.2z" />,
  machine: (
    <>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="M7 10.2l2.4 1.9L7 14M12.6 14.2h4.4" />
    </>
  ),
};

export default function ThemeIcon({
  theme,
  size = 14,
}: {
  theme: Theme;
  size?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      {PATHS[theme]}
    </svg>
  );
}
