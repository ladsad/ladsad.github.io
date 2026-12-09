export type ProjectCategory = "All" | "Full-Stack" | "Systems" | "Data & AI";

export type TocSectionId =
  | "overview"
  | "work"
  | "experience"
  | "credentials"
  | "contact";

export interface TocItem {
  id: TocSectionId;
  label: string;
  index: string;
}

export interface HeroMetric {
  label: string;
  value: string;
  context: string;
}

export interface SyncDocsTabContent {
  id: "overview" | "architecture" | "verification" | "stack";
  label: string;
  lead: string;
  bullets: string[];
}

export interface SyncDocsLead {
  index: "00";
  eyebrow: string;
  title: string;
  subtitle: string;
  repoUrl: string;
  categories: Exclude<ProjectCategory, "All">[];
  tabs: SyncDocsTabContent[];
  surfaces: {
    id: string;
    name: string;
    engine: string;
    sampleLine: string;
  }[];
  stack: string[];
}

export interface BenchmarkMetric {
  label: string;
  baseline: string;
  outboxDlt: string;
  baselineRatio: number;
  outboxDltRatio: number;
  note?: string;
}

export interface FinFlowBenchmarkData {
  baselineSummary: string;
  outboxSummary: string;
  metrics: BenchmarkMetric[];
  drainFacts: { label: string; value: string }[];
  methodologyNote: string;
}

export interface ConfoundrDiagnosticSample {
  id: "TargetLeakage" | "ConfounderAudit" | "Positivity";
  label: string;
  status: string;
  command: string;
  findings: string[];
  recommendation: string;
}

export interface ProjectItem {
  id: string;
  index: "01" | "02" | "03" | "04";
  title: string;
  subtitle: string;
  repoUrl: string;
  categories: Exclude<ProjectCategory, "All">[];
  summary: string;
  details: string[];
  benchmarks?: { label: string; value: string }[];
  stack: string[];
  finflowBenchmark?: FinFlowBenchmarkData;
  confoundrDiagnostics?: ConfoundrDiagnosticSample[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  locationOrMode?: string;
  highlights: string[];
  stack: string[];
}

export interface CredentialItem {
  category: "Certification" | "Recognition";
  title: string;
  issuerOrEvent: string;
  year: string;
}

export interface StackGroup {
  group: string;
  items: string[];
}

export const IDENTITY = {
  name: "Shaurya Kumar",
  location: "New Delhi, India",
  headline:
    "Backend, Distributed Systems & Full-Stack Software Engineer (Data & AI Infrastructure)",
  leadCopy:
    "Building fault-tolerant storage, transactional event pipelines, and keyboard-first product surfaces grounded in reproducible benchmarks and strict verification.",
  email: "emailofshauryak@gmail.com",
  links: {
    github: "https://github.com/ladsad",
    allRepos: "https://github.com/ladsad?tab=repositories",
    linkedin: "https://www.linkedin.com/in/emailofshauryak/",
    leetcode: "https://leetcode.com/u/shaurya23july/",
    resume: "/resume.pdf",
  },
} as const;

export const TOC_SECTIONS: TocItem[] = [
  { id: "overview", label: "Overview", index: "00" },
  { id: "work", label: "Selected Work", index: "01" },
  { id: "experience", label: "Experience", index: "02" },
  { id: "credentials", label: "Credentials & Stack", index: "03" },
  { id: "contact", label: "Contact", index: "04" },
];

export const PROJECT_FILTERS: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "Systems",
  "Data & AI",
];

export const HERO_METRICS: HeroMetric[] = [
  {
    label: "FinFlow k6 Drain",
    value: "245,653 events",
    context: "0 PENDING · 0 FAILED across 246k requests",
  },
  {
    label: "Kestrel Single-Node",
    value: "~12,904 ops/s",
    context: "Raft + BoltDB AOF · ~1.5s failover (10 trials)",
  },
  {
    label: "Data Mavericks SLA",
    value: ">98% pipeline SLA",
    context: "50% faster Snowflake queries · ~40% lower cold-start",
  },
];

export const SYNCDOCS_LEAD: SyncDocsLead = {
  index: "00",
  eyebrow: "FEATURED SYSTEM / 00",
  title: "SyncDocs",
  subtitle:
    "Real-time collaborative document editor unifying Rich Text, Markdown + KaTeX, and LaTeX subset-PDF preview on a shared Yjs CRDT core.",
  repoUrl: "https://github.com/ladsad/SyncDocs",
  categories: ["Full-Stack", "Systems"],
  surfaces: [
    {
      id: "rich-text",
      name: "Rich Text",
      engine: "Tiptap 2",
      sampleLine: "Heading 1 · Y.XmlFragment sync",
    },
    {
      id: "markdown",
      name: "Markdown + KaTeX",
      engine: "CodeMirror 6",
      sampleLine: "$$E[Y \\mid do(X)] = \\sum_z P(Y \\mid X, z) P(z)$$",
    },
    {
      id: "latex-pdf",
      name: "LaTeX Subset PDF",
      engine: "CodeMirror 6 + pdf-lib",
      sampleLine: "\\section{Protocol} -> client pdf-lib render",
    },
  ],
  tabs: [
    {
      id: "overview",
      label: "Overview",
      lead: "Single CRDT document state projected across three synchronized editing surfaces without centralized operational-transform locks.",
      bullets: [
        "Unified Yjs CRDT document model powering Rich Text (Tiptap 2), Markdown with live KaTeX math, and a LaTeX subset-PDF preview (CodeMirror 6 + pdf-lib).",
        "Supports encrypted snapshot rollbacks and CRDT-synced inline comments anchored directly to document positions.",
        "Keyboard-accessible editorial workspace built with Next.js 15, React 19, TypeScript, and Tailwind CSS.",
      ],
    },
    {
      id: "architecture",
      label: "Architecture",
      lead: "Custom SupabaseYjsProvider transports client-side AES-256-GCM encrypted binary CRDT updates over Supabase Realtime Broadcast.",
      bullets: [
        "Implements bidirectional sync-step-1 / sync-step-2 state-vector handshakes so peers converge cleanly on join or reconnect.",
        "Pre-subscription local update queueing buffers offline or early edits until the Broadcast channel subscription is confirmed.",
        "Invite sharing derives symmetric room keys via ECDH P-256 and URL-fragment key distribution using the native Web Crypto API.",
      ],
    },
    {
      id: "verification",
      label: "Verification",
      lead: "Verified against deterministic Node smoke tests, strict TypeScript checking, and clean production bundling.",
      bullets: [
        "5/5 Node smoke tests passing (`npm test`) covering CRDT delta round-trips, handshake state-vector convergence, and crypto helpers.",
        "0 TypeScript compiler errors across strict-mode Next.js 15 / React 19 client and provider modules.",
        "Clean production Next.js build verified with zero runtime warnings.",
      ],
    },
    {
      id: "stack",
      label: "Stack",
      lead: "Browser-native cryptography and CRDT primitives paired with a modern React 19 editing shell.",
      bullets: [
        "Frontend & Shell: Next.js 15, React 19, TypeScript, Tailwind CSS.",
        "Editing Surfaces: Tiptap 2, CodeMirror 6, KaTeX, pdf-lib.",
        "Sync & Transport: Yjs CRDT, custom SupabaseYjsProvider, Supabase Realtime Broadcast, Web Crypto API (AES-256-GCM, ECDH P-256).",
      ],
    },
  ],
  stack: [
    "Next.js 15",
    "React 19",
    "TypeScript",
    "Tailwind CSS",
    "Yjs",
    "Tiptap 2",
    "CodeMirror 6",
    "Web Crypto API",
    "Supabase",
    "KaTeX",
    "pdf-lib",
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "depthwise",
    index: "01",
    title: "Depthwise",
    subtitle: "Market microstructure simulator & step debugger",
    repoUrl: "https://github.com/ladsad/depthwise",
    categories: ["Full-Stack", "Systems"],
    summary:
      "Deterministic Go FIFO Level-2 matching engine and Order Flow Imbalance signal layer paired with a React/TypeScript WebSocket step debugger.",
    details: [
      "Two connected modes: Learning Lab (synthetic scenario-driven simulations with known ground truth) and Live Pulse (real trade/quote feeds over WebSockets).",
      "Interactive step debugger supporting single-tick stepping, sequence scrubbing, variable playback speed, Depth-over-Time waterfall heatmap, and Microstructure Event Inspector.",
      "Cont-Kukanov-Stoikov OFI directional pressure gauge computed deterministically in Go; LLM layer explains already-computed structured evidence rather than raw market data.",
    ],
    stack: ["Go", "React", "TypeScript", "WebSockets", "Tailwind CSS"],
  },
  {
    id: "finflow",
    index: "02",
    title: "FinFlow",
    subtitle: "Event-driven distributed transaction & ledger platform",
    repoUrl: "https://github.com/ladsad/FinFlow",
    categories: ["Systems", "Data & AI"],
    summary:
      "Multi-service Java 21 / Spring Boot 3.3 ledger eliminating Postgres/Kafka dual-write drift via Transactional Outbox and `.DLT` poison-pill isolation.",
    details: [
      "Modular architecture across transaction-service, ledger-service, and a shared common module backed by PostgreSQL 16 and Apache Kafka (KRaft).",
      "Eliminated Postgres/Kafka dual-write bugs using a Transactional Outbox relay with `FOR UPDATE SKIP LOCKED` multi-replica polling and Flyway schema validation (`ddl-auto: validate`).",
      "Kafka `.DLT` dead-letter isolation using `AckMode.RECORD` and exponential backoff, instrumented with Micrometer/Jaeger and gated at >=80% JaCoCo line/branch coverage.",
    ],
    benchmarks: [
      { label: "Baseline k6", value: "868 req/s · p99 90.87 ms" },
      { label: "Outbox + DLT k6", value: "807 req/s (-7%) · p99 223.41 ms" },
      { label: "Outbox Drain", value: "245,653 events (0 PENDING / 0 FAILED)" },
      { label: "Coverage Gate", value: ">=80% JaCoCo line & branch" },
    ],
    stack: [
      "Java 21",
      "Spring Boot 3.3",
      "Apache Kafka (KRaft)",
      "PostgreSQL 16",
      "Flyway",
      "Micrometer / Jaeger",
      "Docker",
      "Kubernetes",
      "Testcontainers",
      "k6",
    ],
    finflowBenchmark: {
      baselineSummary: "Direct publish baseline without Transactional Outbox persistence",
      outboxSummary: "Durable Outbox (`FOR UPDATE SKIP LOCKED`) + Kafka `.DLT` isolation",
      metrics: [
        {
          label: "Throughput (req/s)",
          baseline: "868 req/s",
          outboxDlt: "807 req/s (-7%)",
          baselineRatio: 1,
          outboxDltRatio: 807 / 868,
          note: "Sustained across 246k load-test requests",
        },
        {
          label: "Tail Latency (p99)",
          baseline: "90.87 ms",
          outboxDlt: "223.41 ms",
          baselineRatio: 90.87 / 223.41,
          outboxDltRatio: 1,
          note: "Includes durable outbox write + relay commit",
        },
      ],
      drainFacts: [
        { label: "Events Drained", value: "245,653" },
        { label: "Pending", value: "0 PENDING" },
        { label: "Failed", value: "0 FAILED" },
        { label: "JaCoCo Gate", value: ">=80%" },
      ],
      methodologyNote:
        "Verified via Testcontainers fault injection and k6 across 246k requests.",
    },
  },
  {
    id: "kestrel",
    index: "03",
    title: "Kestrel",
    subtitle: "Distributed RESP2 storage & Raft consensus engine",
    repoUrl: "https://github.com/ladsad/Kestrel",
    categories: ["Systems"],
    summary:
      "From-scratch distributed key-value store in Go implementing the RESP2 wire protocol, HashiCorp Raft consensus, and BoltDB + AOF durability.",
    details: [
      "Drop-in RESP2 compatibility with `redis-cli` routed through a stateless consistent-hashing proxy layer for horizontal sharding.",
      "Configurable read consistency: linearizable `strong` reads via `VerifyLeader()` + `Barrier()`, or `eventual` local follower reads.",
      "Synchronous BoltDB write-ahead AOF persistence with snapshotting, Prometheus/Grafana observability, and a Bubbletea TUI cluster dashboard.",
    ],
    benchmarks: [
      { label: "Single-Node", value: "~12,904 ops/sec · p99 ~11.63 ms" },
      { label: "3-Node Cluster", value: "~11,250 ops/sec (50 conns, 15s)" },
      { label: "Failover Time", value: "~1.5s across 10 trials" },
    ],
    stack: [
      "Go",
      "Raft Consensus",
      "BoltDB / AOF",
      "RESP2",
      "Prometheus / Grafana",
      "Bubbletea TUI",
    ],
  },
  {
    id: "confoundr",
    index: "04",
    title: "Confoundr",
    subtitle: "Causal validity linter & sandboxed audit platform",
    repoUrl: "https://github.com/ladsad/Confoundr",
    categories: ["Data & AI", "Full-Stack"],
    summary:
      "Two-layer causal validity linter for ML pipelines: pip-installable Python CLI plus an async FastAPI + Redis/RQ diagnostic platform.",
    details: [
      "Static + statistical CLI auditors for `TargetLeakage`, `ConfounderAudit`, and `Positivity` violations before model training or uplift estimation.",
      "Async worker execution sandboxed with Linux `setrlimit` resource isolation (`500MB` RAM / `300s` CPU caps) and persisted in Postgres `JobHistory`.",
      "Includes Groq-powered failure explanations, a Next.js inspection dashboard, and Prometheus/Grafana job telemetry.",
    ],
    stack: [
      "Python 3.11",
      "FastAPI",
      "Redis / RQ",
      "PostgreSQL",
      "Pandas",
      "Scikit-learn",
      "Statsmodels",
      "Next.js",
      "Docker Compose",
      "Prometheus / Grafana",
    ],
    confoundrDiagnostics: [
      {
        id: "TargetLeakage",
        label: "TargetLeakage",
        status: "FAIL · 1 feature flagged",
        command: "confoundr audit train.parquet --check target-leakage --target churn_30d",
        findings: [
          "post_cancellation_refund_flag: temporal/proxy leakage detected (mutual info spike vs label)",
          "Recommended action: drop column prior to propensity or outcome modeling",
        ],
        recommendation: "Exclude post-treatment variables from pre-treatment feature matrix X.",
      },
      {
        id: "ConfounderAudit",
        label: "ConfounderAudit",
        status: "WARN · Omitted covariate risk",
        command: "confoundr audit train.parquet --check confounder --treatment promo_sent",
        findings: [
          "account_tenure_days: imbalanced across treatment arms (standardized mean diff > 0.1)",
          "Included in adjustment set Z to block backdoor path Z -> T and Z -> Y",
        ],
        recommendation: "Retain account_tenure_days in adjustment covariates before ATE estimation.",
      },
      {
        id: "Positivity",
        label: "Positivity",
        status: "WARN · Overlap tail sparse",
        command: "confoundr audit train.parquet --check positivity --treatment promo_sent",
        findings: [
          "Propensity tail: rows with e(X) < 0.03 or > 0.97 detected in enterprise segment",
          "Extreme inverse-probability weights increase variance of doubly-robust estimator",
        ],
        recommendation: "Trim or clip propensity scores or restrict inference to common support.",
      },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Data Mavericks",
    role: "Data / Software Engineer Intern",
    period: "Feb 2026 – May 2026",
    highlights: [
      "Built AWS Glue & Kinesis ETL/ELT pipelines (CDC, SCD Type 1/2, schema validation) into Snowflake with >98% SLA adherence.",
      "Tuned Snowflake query plans and virtual warehouses for up to 50% faster analytical queries.",
      "Re-architected an LLM NL-to-SQL accelerator (AWS Bedrock, LangGraph, Redis, Secrets Manager, Layered Lambda), cutting cold-start latency ~40%.",
    ],
    stack: [
      "AWS Glue",
      "Kinesis",
      "Snowflake",
      "AWS Bedrock",
      "LangGraph",
      "Redis",
      "Layered Lambda",
    ],
  },
  {
    company: "Bidaal",
    role: "Computer Vision, Systems & Data Engineering Intern",
    period: "Jun 2025 – Jul 2025",
    highlights: [
      "Built real-time edge ML inference & streaming pipelines (YOLO via NVIDIA DeepStream, C++/Python).",
      "Automated data validation cut bad-data incidents ~80% and lifted model accuracy +6pp.",
      "Quantization and batching cut P95 latency 25%, scaled edge throughput 40%, and reduced manual inspections 60%.",
    ],
    stack: ["NVIDIA DeepStream", "YOLO", "C++", "Python", "Edge Streaming"],
  },
  {
    company: "eMudhra",
    role: "Software Engineer Intern, Data Infrastructure & Systems",
    period: "Jun 2024 – Jul 2024",
    highlights: [
      "Built batch ETL workflows and RESTful data services using Java Servlets, MySQL clustering, and Oracle SQL.",
      "Schema and SQL query plan optimization cut average query latency 30% and improved reporting throughput 10–100x for 50+ stakeholders.",
    ],
    stack: ["Java Servlets", "MySQL Clustering", "Oracle SQL", "Batch ETL"],
  },
];

export const EDUCATION = {
  degree: "B.Tech CSE (AI & ML)",
  institution: "VIT Chennai",
  cgpa: "8.93 / 10 CGPA",
  graduation: "Graduated July 2026 · Zero backlogs",
} as const;

export const CREDENTIALS: CredentialItem[] = [
  {
    category: "Certification",
    title: "SnowPro Core",
    issuerOrEvent: "Snowflake",
    year: "2026",
  },
  {
    category: "Certification",
    title: "SPN Gen AI Foundation",
    issuerOrEvent: "Snowflake Partner Network",
    year: "2026",
  },
  {
    category: "Recognition",
    title: "Top 150 globally — HackerRank Orchestrate",
    issuerOrEvent: "AI Financial Affordability Agent",
    year: "Sept 2026",
  },
  {
    category: "Recognition",
    title: "Top 200 globally — HackerRank Orchestrate",
    issuerOrEvent: "AI Security Message Router",
    year: "Aug 2026",
  },
  {
    category: "Recognition",
    title: "Top 500 — Amazon ML Challenge",
    issuerOrEvent: "National ML Competition",
    year: "2025",
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    group: "Languages",
    items: [
      "Java (8/17/21)",
      "Python",
      "Go",
      "TypeScript / JavaScript",
      "C / C++",
      "SQL",
      "Bash",
    ],
  },
  {
    group: "Backend & Distributed",
    items: [
      "Spring Boot 3",
      "FastAPI",
      "Node.js",
      "Apache Kafka (KRaft)",
      "Redis",
      "WebSockets",
      "Raft Consensus",
      "Yjs CRDTs",
    ],
  },
  {
    group: "Frontend & Product",
    items: [
      "Next.js",
      "React 19",
      "Tailwind CSS",
      "Tiptap",
      "CodeMirror 6",
      "Web Crypto API",
    ],
  },
  {
    group: "Data & Cloud",
    items: [
      "PySpark",
      "Airflow",
      "Snowflake",
      "Databricks",
      "AWS (Glue, Kinesis, Bedrock, Lambda, S3, DynamoDB, SQS, RDS, ECS)",
      "PostgreSQL",
      "MySQL",
      "Oracle SQL",
    ],
  },
  {
    group: "AI / ML & Infra",
    items: [
      "PyTorch",
      "Scikit-Learn",
      "LightGBM",
      "LangGraph",
      "YOLO / DeepStream",
      "Docker",
      "Kubernetes",
      "Terraform",
      "GitHub Actions",
      "OpenTelemetry / Jaeger",
      "Prometheus / Grafana",
      "Testcontainers",
      "k6",
    ],
  },
];
