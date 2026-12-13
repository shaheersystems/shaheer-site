/**
 * Single source of truth for all portfolio copy, projects, capabilities,
 * and architecture layers. Keeping copy here preserves editorial discipline
 * and ensures zero fabricated metrics or placeholder claims.
 */

export const EMAIL = "shaheercode@gmail.com";
export const GITHUB = "https://github.com/shaheersystems";
export const LOCATION = "Lahore, PK";
export const TIMEZONE = "Asia/Karachi";

export type ViewId = "overview" | "work" | "craft" | "now" | "connect";

export type ArchitectureLayerId = "schema" | "api" | "interface";

export type ViewMeta = {
  id: ViewId;
  key: string;
  label: string;
  shortLabel: string;
  defaultLayer: ArchitectureLayerId;
  caption: string;
  spec: string;
};

export const VIEWS: ViewMeta[] = [
  {
    id: "overview",
    key: "1",
    label: "Overview",
    shortLabel: "Index",
    defaultLayer: "schema",
    caption: "Full-stack depth — data model, API, interface",
    spec: "01 // INDEX",
  },
  {
    id: "work",
    key: "2",
    label: "Work",
    shortLabel: "Work",
    defaultLayer: "api",
    caption: "Selected platforms, libraries, and experiments",
    spec: "02 // ARCHIVE",
  },
  {
    id: "craft",
    key: "3",
    label: "Capabilities",
    shortLabel: "Craft",
    defaultLayer: "interface",
    caption: "Web, APIs, mobile, and codebase rescue",
    spec: "03 // PRACTICE",
  },
  {
    id: "now",
    key: "4",
    label: "Now",
    shortLabel: "Now",
    defaultLayer: "schema",
    caption: "Field notes from Lahore",
    spec: "04 // NOTES",
  },
  {
    id: "connect",
    key: "5",
    label: "Connect",
    shortLabel: "Connect",
    defaultLayer: "api",
    caption: "Direct line — email & GitHub",
    spec: "05 // DIRECT",
  },
];

export type ArchitectureLayer = {
  id: ArchitectureLayerId;
  index: string;
  label: string;
  title: string;
  description: string;
  spec: string;
};

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: "schema",
    index: "01",
    label: "Schema",
    title: "Data models that hold",
    description:
      "Constraints, migrations, and query plans designed for year three before a single endpoint ships.",
    spec: "POSTGRES · INVARIANTS · INDEXING",
  },
  {
    id: "api",
    index: "02",
    label: "API",
    title: "Failure paths first",
    description:
      "Idempotent workflows, clean boundaries, and backend services built to stay calm under load.",
    spec: "NODE · JSON WORKFLOWS · RESILIENCE",
  },
  {
    id: "interface",
    index: "03",
    label: "Interface",
    title: "Details people notice",
    description:
      "Fast, legible React and Next.js surfaces where state transitions feel effortless and grounded.",
    spec: "REACT · NEXT.JS · REACT NATIVE",
  },
];

export type ProjectCategory = "all" | "platforms" | "open-source";

export type Project = {
  id: string;
  index: string;
  title: string;
  context: string;
  category: Exclude<ProjectCategory, "all">;
  layer: ArchitectureLayerId;
  blurb: string;
  summary: string;
  focus: string[];
  tags: string[];
  current?: boolean;
  href?: string;
  repoLabel?: string;
};

/** Real work, most recent first. */
export const PROJECTS: Project[] = [
  {
    id: "qhse-compliance",
    index: "01",
    title: "QHSE compliance platform",
    context: "Current",
    category: "platforms",
    layer: "schema",
    blurb:
      "A platform for managing quality, health, safety and environmental compliance.",
    summary:
      "End-to-end engineering across data modeling, workflow rules, and operational interfaces for organizations tracking quality, health, safety, and environmental compliance.",
    focus: [
      "Audit-ready relational data modeling for inspections, incidents, and corrective actions",
      "Full-stack ownership spanning schema evolution, API design, and operator-facing UI",
      "Built for reliability where missing records or ambiguous states are costly",
    ],
    tags: ["Full-stack", "Compliance", "Data Modeling"],
    current: true,
  },
  {
    id: "emperror",
    index: "02",
    title: "Emperror",
    context: "Experiment",
    category: "open-source",
    layer: "interface",
    blurb: "An experimental coding agent.",
    summary:
      "An open-source exploration into autonomous coding workflows, tool-calling loops, and structured agent execution built under shaheersystems.",
    focus: [
      "Exploring reliable execution loops and deterministic guardrails for coding agents",
      "Developed in the open as part of ongoing systems experiments",
    ],
    tags: ["Coding Agent", "Experiment", "Open Source"],
    href: "https://github.com/shaheersystems/emperror",
    repoLabel: "shaheersystems/emperror",
  },
  {
    id: "antiflow",
    index: "03",
    title: "Antiflow",
    context: "Backend library",
    category: "open-source",
    layer: "api",
    blurb:
      "A backend library for building workflows, in the spirit of n8n, defined entirely in JSON.",
    summary:
      "A declarative backend workflow engine that expresses multi-step automation graphs cleanly in JSON — separating workflow definitions from runtime execution.",
    focus: [
      "Declarative JSON graph definitions inspired by node-based automation engines",
      "Composable backend execution primitives designed for maintainability and inspection",
    ],
    tags: ["Workflow Engine", "JSON", "Backend"],
    href: "https://github.com/shaheersystems-inc/antiflow",
    repoLabel: "shaheersystems-inc/antiflow",
  },
  {
    id: "domain-reseller",
    index: "04",
    title: "Domain reseller platform",
    context: "Navicosoft",
    category: "platforms",
    layer: "api",
    blurb:
      "Helped build the platform resellers use to register and manage domains.",
    summary:
      "Production reseller infrastructure enabling partners to search, register, renew, and administer domain portfolios reliably.",
    focus: [
      "Built alongside the engineering team at Navicosoft for high-stakes registrar operations",
      "Handled multi-step provisioning flows where downtime and partial failures matter",
    ],
    tags: ["Navicosoft", "Registrar Systems", "Platform"],
  },
  {
    id: "hosting-management",
    index: "05",
    title: "Hosting management platform",
    context: "Navicosoft",
    category: "platforms",
    layer: "schema",
    blurb:
      "Built with the same team: the platform for managing hosting services.",
    summary:
      "Operational control plane for managing hosting services, accounts, and lifecycle events built with the Navicosoft team.",
    focus: [
      "Engineered with the same team behind the domain reseller platform",
      "Focused on predictable service management, clear operator workflows, and stability",
    ],
    tags: ["Navicosoft", "Hosting", "Control Plane"],
  },
];

export type Capability = {
  id: string;
  index: string;
  title: string;
  blurb: string;
  detail: string;
  layer: ArchitectureLayerId;
  stack: string[];
};

export const SERVICES: Capability[] = [
  {
    id: "web",
    index: "01",
    title: "Web applications",
    blurb: "React and Next.js, built to survive year three.",
    detail:
      "Clean component boundaries, predictable state management, and fast server-rendered routes that stay pleasant to work on long after launch.",
    layer: "interface",
    stack: ["React", "Next.js", "TypeScript"],
  },
  {
    id: "backend",
    index: "02",
    title: "APIs & backend",
    blurb: "Node and Postgres. Data models that hold.",
    detail:
      "Relational schemas that enforce invariants at the database level, paired with boring, well-instrumented APIs and resilient background flows.",
    layer: "schema",
    stack: ["Node.js", "PostgreSQL", "API Design"],
  },
  {
    id: "mobile",
    index: "03",
    title: "Mobile apps",
    blurb: "React Native, shipped to both stores.",
    detail:
      "Cross-platform mobile apps engineered with native feel, clean offline/failure handling, and smooth App Store and Play Store releases.",
    layer: "interface",
    stack: ["React Native", "iOS", "Android"],
  },
  {
    id: "rescue",
    index: "04",
    title: "Rescue work",
    blurb: "Slow, fragile, or half-finished. I have fixed a few.",
    detail:
      "Stepping into inherited codebases to trace root causes, stabilize flaky queries and failure paths, and bring stalled builds across the finish line.",
    layer: "api",
    stack: ["Audits", "Performance", "Stabilization"],
  },
];

export type PracticeTrack = {
  title: string;
  role: string;
  blurb: string;
  href?: string;
  external?: boolean;
};

export const PRACTICE: PracticeTrack[] = [
  {
    title: "Independent",
    role: "Contract engineering",
    blurb: "Contract engineering for small product teams.",
  },
  {
    title: "shaheersystems",
    role: "Open-source lab",
    blurb: "Tools and experiments, in the open.",
    href: GITHUB,
    external: true,
  },
];

export const CONNECT_PROMPTS = [
  {
    id: "contract",
    label: "Contract engineering",
    subject: "Contract engineering inquiry",
  },
  {
    id: "rescue",
    label: "Rescue a codebase",
    subject: "Codebase rescue / stabilization",
  },
  {
    id: "systems",
    label: "API & data architecture",
    subject: "Backend & data architecture",
  },
  {
    id: "note",
    label: "Say hello",
    subject: "Hello Shaheer",
  },
] as const;

export const FIELD_NOTES = {
  pullQuote:
    "None of it ever gets demoed, and all of it decides whether the thing survives contact with real users.",
  paragraphs: [
    "Three years in, the part that still holds my attention is the unglamorous middle: the schema, the failure paths, the query that has to stay fast at a hundred times the traffic. None of it ever gets demoed, and all of it decides whether the thing survives contact with real users.",
    "Reading more source than documentation this year. Most of what I know about building well came from tracing why someone else’s code was shaped the way it was, and being wrong about it first.",
    "Working out of Lahore, mostly with teams I never meet in person. Long walks, longer books, and an unreasonable volume of chai.",
  ],
  specs: [
    { label: "Base", value: "Lahore, Pakistan (PKT)" },
    { label: "Current focus", value: "QHSE compliance platform" },
    { label: "Availability", value: "Open to contract work" },
    { label: "Collaboration", value: "Async-friendly, remote worldwide" },
    { label: "Off-screen", value: "Long walks, longer books, chai" },
  ],
};
