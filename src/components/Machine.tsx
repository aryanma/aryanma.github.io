import { Fragment } from "react";

const LINK = /(\[[^\]]*\]\([^)]*\))/g;
const PARTS = /^\[([^\]]*)\]\(([^)]*)\)$/;

// Markdown source stays visible — brackets, parens and all — but the whole
// token is clickable so the machine view is still navigable.
function renderLine(line: string) {
  return line.split(LINK).map((chunk, i) => {
    const parts = chunk.match(PARTS);
    if (!parts) return <Fragment key={i}>{chunk}</Fragment>;
    const [, label, href] = parts;
    const external = href.startsWith("http");
    return (
      <a
        key={i}
        href={href}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        className="md-link"
      >
        <span className="md-punct">[</span>
        {label}
        <span className="md-punct">](</span>
        <span className="md-url">{href}</span>
        <span className="md-punct">)</span>
      </a>
    );
  });
}

function lineClass(line: string) {
  if (line.startsWith("#")) return "md-heading";
  if (line === "---") return "md-punct";
  if (line.startsWith(">")) return "md-quote";
  return undefined;
}

export default function Machine({ source }: { source: string }) {
  return (
    <div className="machine-only wrap pt-9 pb-24">
      <pre className="machine-doc">
        {source.split("\n").map((line, i) => (
          <div key={i} className={lineClass(line)}>
            {renderLine(line)}
            {line === "" ? " " : ""}
          </div>
        ))}
      </pre>
    </div>
  );
}
