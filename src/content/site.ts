// Single source of truth for both views. The human view renders this as JSX;
// machine view renders the same data as markdown source.

export const NAME = "Aryan Mahajan";

// Shared by the header tabs and the command palette.
export const NAV = [
  { href: "/", label: "home" },
  { href: "/research", label: "research" },
  { href: "/projects", label: "projects" },
  { href: "/blog", label: "blog" },
];

export const ROLE = "Founding engineer, Dedalus Labs";

export const INTRO = [
  "hi :) founding engineer at [dedalus labs](https://dedaluslabs.ai), building the infra for agents (curr. the fastest persistent virtual machines) and thinking about what agi might look like. egleston scholar at columbia, studying math and cs.",
  "this site is where i put raw thoughts on products, papers, and whatever else catches my attention.",
  "otherwise: tennis, cubing, edm, fashion.",
];

export type Role = {
  year: string;
  what: string;
  where: string;
  // When present, `where` renders as a link in both views.
  href?: string;
};

// Fill in `year` and it renders as a left column in both views.
export const PREVIOUSLY: Role[] = [
  { year: "", what: "crypto quant", where: "south korea" },
  {
    year: "",
    what: "real-time purchase intent prediction",
    where: "session ai",
    href: "https://sessionai.com",
  },
  {
    year: "",
    what: "quantum device packaging, nsf / white house-funded",
    where: "monark quantum foundry",
    href: "https://www.nsf.gov/news/white-house-office-science-technology-policy-us-national",
  },
  {
    year: "",
    what: "ml for f500 product search engines",
    where: "adeptmind",
    href: "https://adeptmind.ai",
  },
  { year: "", what: "rl for code translation, cited by google", where: "georgia tech" },
  { year: "", what: "sentiment-driven eth trading bot", where: "side project" },
  {
    year: "",
    what: "precision landing / battery management systems",
    where: "deuce drone",
    href: "https://www.businessinsider.com/rouses-markets-tests-unmanned-drone-grocery-delivery-with-deuce-drone-2020-7",
  },
];

export const LINKS = [
  { label: "github", href: "https://github.com/aryanma" },
  { label: "twitter", href: "https://x.com/itsaryanmahajan" },
  { label: "instagram", href: "https://instagram.com/itsaryanmahajan" },
  { label: "linkedin", href: "https://linkedin.com/in/aryanma" },
  { label: "scholar", href: "https://scholar.google.com/citations?user=t9Q_DMAAAAAJ&hl=en&oi=ao" },
];

export type Project = {
  name: string;
  description: string;
  link: string;
  paper?: string;
};

export const PROJECTS: Project[] = [
  {
    name: "Wingman",
    description: "scaling capability quotient. built at dedalus labs.",
    link: "https://github.com/dedalus-labs/wingman",
  },
];

export type Paper = {
  title: string;
  authors: string[];
  venue: string;
  links: { label: string; href: string }[];
};

// Bolded wherever it appears in an author list.
export const ME = "Aryan Mahajan";

export const RESEARCH: Paper[] = [
  {
    title:
      "CoTran: An LLM-based Code Translator using Reinforcement Learning with Feedback from Compiler and Symbolic Execution",
    authors: [
      "Prithwish Jana",
      "Piyush Jha",
      "Haoyang Ju",
      "Gautham Kishore",
      "Aryan Mahajan",
      "Vijay Ganesh",
    ],
    venue: "ECAI 2024",
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2306.06755" },
      { label: "code", href: "https://github.com/aryanma/CoTran" },
      { label: "doi", href: "https://doi.org/10.3233/FAIA240968" },
    ],
  },
];

export type Post = {
  slug: string;
  title: string;
  date: string;
  content: string;
};

/* Add an entry and it appears on /blog, in the home Writing section, in the
   command palette, and gets its own static route — all driven from here. */
export const POSTS: Post[] = [
  {
    slug: "state-of-ai-agents",
    title: "The State of AI Agents",
    date: "February 2026",
    content: "coming soon.",
  },
];

/* ---------- machine view ---------- */

function frontmatter(fields: Record<string, string>) {
  const rows = Object.entries(fields).map(([k, v]) => `${k}: ${v}`);
  return ["---", ...rows, "---"].join("\n");
}

function role(entry: Role) {
  const prefix = entry.year ? `${entry.year}  ` : "";
  const where = entry.href ? `[${entry.where}](${entry.href})` : entry.where;
  return `- ${prefix}${entry.what} · ${where}`;
}

export function homeMarkdown() {
  return [
    frontmatter({ name: NAME, role: ROLE, doc: "index" }),
    "",
    `# ${NAME}`,
    "",
    ...INTRO.flatMap((p) => [p, ""]),
    "## Previously",
    "",
    ...PREVIOUSLY.map(role),
    "",
    ...(POSTS.length
      ? [
          "## Writing",
          "",
          ...POSTS.map((p) => `- [${p.title}](/blog/${p.slug}) — ${p.date}`),
          "",
        ]
      : []),
    "## Elsewhere",
    "",
    ...LINKS.map((l) => `- [${l.label}](${l.href})`),
  ].join("\n");
}

export function projectsMarkdown() {
  return [
    frontmatter({ name: NAME, doc: "projects", count: String(PROJECTS.length) }),
    "",
    "# Projects",
    "",
    ...PROJECTS.flatMap((p) => [
      `## [${p.name}](${p.link})`,
      "",
      p.description,
      ...(p.paper ? ["", `- [paper](${p.paper})`] : []),
      "",
    ]),
  ]
    .join("\n")
    .trimEnd();
}

export function researchMarkdown() {
  return [
    frontmatter({ name: NAME, doc: "research", count: String(RESEARCH.length) }),
    "",
    "# Research",
    "",
    ...RESEARCH.flatMap((paper) => [
      `## ${paper.title}`,
      "",
      paper.authors
        .map((a) => (a === ME ? `**${a}**` : a))
        .join(", "),
      "",
      paper.venue,
      "",
      ...paper.links.map((l) => `- [${l.label}](${l.href})`),
      "",
    ]),
  ]
    .join("\n")
    .trimEnd();
}

export function blogMarkdown() {
  return [
    frontmatter({ name: NAME, doc: "blog", count: String(POSTS.length) }),
    "",
    "# Blog",
    "",
    ...(POSTS.length
      ? POSTS.map((p) => `- ${p.date} — [${p.title}](/blog/${p.slug})`)
      : ["nothing published yet."]),
  ].join("\n");
}

export function postMarkdown(post: Post) {
  return [
    frontmatter({ name: NAME, doc: `blog/${post.slug}`, date: post.date }),
    "",
    `# ${post.title}`,
    "",
    post.content,
    "",
    "---",
    "",
    "[← blog](/blog)",
  ].join("\n");
}
