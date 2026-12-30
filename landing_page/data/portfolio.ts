export interface ProjectCaseStudy {
  slug: "cadence" | "markivo" | "safetrail";
  title: string;
  domain: string;
  tagline: string;
  shortDate: string;
  dates: string;
  stackLabel: string;
  accent: string;
  githubUrl: string;
  liveUrl: string;
  screenshot: string;
  overviewParagraphs: string[];
  highlights: {
    title: string;
    detail: string;
  }[];
  howItWorks: string[];
  metrics: {
    label: string;
    value: string;
    note?: string;
  }[];
  tags: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  logoInitials: string;
  logoUrl?: string;
  domain: string;
  role: string;
  department?: string;
  dates: string;
  location: string;
  companyOverview: string;
  summary: string;
  highlights: string[];
  stack: string[];
  companyLinks?: {
    website?: string;
    linkedin?: string;
    x?: string;
  };
}

export interface OpenSourcePR {
  id: string;
  platform: "KDE" | "GNOME" | "GitHub";
  repo: string;
  ref: string;
  title: string;
  status: "Merged" | "Open" | "Closed";
  date: string;
  isoDate: string;
  url: string;
}

export interface StackCategory {
  category: string;
  items: { name: string; slug?: string }[];
}

export const PROFILE = {
  name: "Priyank Moradiya",
  shortName: "Priyank",
  headline: "Backend engineer crafting reliable systems.",
  intro:
    "Engineering high-throughput APIs, distributed architectures, and low-latency database layers, alongside upstream open-source contributions to KDE and GNOME.",
  currentRole: "Python Intern · Mobility · Amnex Infotechnologies Pvt. Ltd.",
  location: "Surat, IN",
  email: "priyankmoradiya41@gmail.com",
  githubUsername: "Priyankm23",
  kdeUsername: "priyankm",
  gnomeUsername: "priyankm",
  links: {
    github: "https://github.com/Priyankm23",
    kde: "https://invent.kde.org/priyankm",
    gnome: "https://gitlab.gnome.org/priyankm",
    linkedin: "https://linkedin.com/in/priyank-moradiya",
    x: "https://x.com/priyank_M73",
    resume: "/Resume.pdf",
  },
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "amnex",
    company: "Amnex Infotechnologies Pvt. Ltd.",
    logoInitials: "AX",
    logoUrl: "/amnex-logo.png",
    domain: "Smart Cities & Mobility",
    role: "Python Intern",
    department: "Mobility Department",
    dates: "Jan 2027 – Present",
    location: "Ahmedabad (On-site)",
    companyOverview:
      "Amnex Infotechnologies is an enterprise technology company building intelligent transport systems, smart city platforms, IoT networks, and geospatial analytics across India.",
    summary:
      "Details undisclosed — Python Intern in the Mobility department.",
    highlights: [
      "Work details are currently not disclosed."
    ],
    stack: [],
    companyLinks: {
      website: "https://amnex.com",
      linkedin: "https://in.linkedin.com/company/amnexinfotechnologies",
      x: "https://twitter.com/amnexinfotech"
    }
  },
  {
    id: "prelax",
    company: "Prelax Infotech",
    logoInitials: "PI",
    logoUrl: "/prelax-logo.jpeg",
    domain: "Software & Web Systems",
    role: "Backend Developer Intern · Job Portal Microservice",
    dates: "May 2026 – Jun 2026",
    location: "Surat, Gujarat (On-site)",
    companyOverview:
      "Prelax Infotech is a software and web engineering company based in Surat delivering full-stack web platforms, mobile applications, and custom backend systems.",
    summary:
      "Architected a database-per-service Node.js microservices backend with gRPC, RabbitMQ, Redis caching, event-driven job recommendations, and Tavily company research.",
    highlights: [
      "Architected a database-per-service Node.js microservices backend behind a central Express API Gateway validating JWTs over gRPC across Candidate, Recruiter, and Admin roles.",
      "Defined shared Protobuf contracts across Auth, User, Job, Application, Interview, Recommendation, Notification, Audit, and Resume Parser services backed by isolated Prisma/PostgreSQL instances.",
      "Decoupled non-blocking side effects via RabbitMQ event consumers for in-app notifications, application stage transitions, and immutable audit logging.",
      "Built a Recommendation Service maintaining local RabbitMQ-indexed job and candidate profiles, ranking matches using a weighted 70% skill-overlap and 30% experience-fit formula.",
      "Implemented Redis caching across job search, ranking, and recommendation endpoints alongside a gRPC PDF resume parser that auto-fills candidate profiles.",
      "Added a company research feature for applicants powered by Tavily web search to surface verified employer insights alongside open roles."
    ],
    stack: [
      "Node.js",
      "Express.js",
      "gRPC",
      "Protobuf",
      "RabbitMQ",
      "Redis",
      "PostgreSQL",
      "Prisma",
      "Docker",
      "Tavily Web Search"
    ],
    companyLinks: {
      website: "https://prelax.in"
    }
  },
  {
    id: "infosys",
    company: "Infosys Springboard",
    logoInitials: "IS",
    logoUrl: "/springboard-logo.jpg",
    domain: "FinTech & Analytics",
    role: "Python Developer Intern · Crypto Portfolio Manager",
    dates: "Aug 2025 – Oct 2025",
    location: "Anand, Gujarat (Remote)",
    companyOverview:
      "Infosys Springboard is Infosys' digital skilling and virtual internship initiative connecting engineering students with hands-on software builds and industry mentorship.",
    summary:
      "Built a FastAPI and SQLite crypto portfolio platform (BTC, ETH, USDC) with rule-based strategy comparisons, Sharpe allocation, ARIMA/Ridge forecasting, and stress testing.",
    highlights: [
      "Built a FastAPI and SQLite analytics backend with OAuth2/JWT authentication, bcrypt password hashing, and user-scoped CSV ingestion for multi-asset crypto datasets (BTC, ETH, USDC).",
      "Implemented a portfolio analysis engine evaluating Equal, Price, and Inverse-Volatility weighting rules while computing moving averages, volatility, and base64 comparison charts.",
      "Engineered Sharpe-driven portfolio optimization paired with market stress testing across simulated Bull, Bear, and High-Volatility regimes.",
      "Built a quantitative risk module calculating annualized volatility, Sharpe/Sortino ratios, max drawdown, and beta with optional SMTP alerts when thresholds are breached.",
      "Developed return forecasting pipelines combining rolling Ridge Regression and ARIMA grid search with train/validation error metrics (RMSE, MAE, MAPE, R²) and safe fallback logic.",
      "Delivered aggregated snapshot endpoints for both JWT-protected web dashboards and an interactive Streamlit workspace with bounded per-user row retention."
    ],
    stack: [
      "Python",
      "FastAPI",
      "Uvicorn",
      "Streamlit",
      "SQLite",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Statsmodels (ARIMA)",
      "Matplotlib",
      "JWT Auth"
    ]
  }
];

export const TECH_STACK: StackCategory[] = [
  {
    category: "Frameworks & Languages",
    items: [
      { name: "Node.js", slug: "nodedotjs" },
      { name: "Express.js", slug: "express" },
      { name: "FastAPI", slug: "fastapi" },
      { name: "Python", slug: "python" },
      { name: "TypeScript", slug: "typescript" },
      { name: "C++", slug: "cplusplus" },
    ],
  },
  {
    category: "Databases & Caching",
    items: [
      { name: "PostgreSQL", slug: "postgresql" },
      { name: "MongoDB", slug: "mongodb" },
      { name: "Redis", slug: "redis" },
      { name: "SQLite", slug: "sqlite" },
      { name: "Prisma ORM", slug: "prisma" },
    ],
  },
  {
    category: "DevOps & Systems",
    items: [
      { name: "Docker", slug: "docker" },
      { name: "gRPC" },
      { name: "RabbitMQ", slug: "rabbitmq" },
      { name: "BullMQ" },
      { name: "Git / GitLab", slug: "git" },
      { name: "PM2", slug: "pm2" },
      { name: "Postman", slug: "postman" },
      { name: "Zod", slug: "zod" },
    ],
  },
];

export const OPEN_SOURCE_PRS: OpenSourcePR[] = [
  {
    id: "kde-cantor-193",
    platform: "KDE",
    repo: "education/cantor",
    ref: "!193",
    title: "[python] Import numpy on session login",
    status: "Open",
    date: "Dec 2026",
    isoDate: "2026-12-14",
    url: "https://invent.kde.org/education/cantor/-/merge_requests/193",
  },
  {
    id: "kde-labplot-963",
    platform: "KDE",
    repo: "education/labplot",
    ref: "!963",
    title: "[worksheet] Add symbol clipping option at plot area boundaries",
    status: "Merged",
    date: "Dec 2026",
    isoDate: "2026-12-08",
    url: "https://invent.kde.org/education/labplot/-/merge_requests/963",
  },
  {
    id: "gnome-maps-685",
    platform: "GNOME",
    repo: "GNOME/gnome-maps",
    ref: "!685",
    title: "routing: Highlight route point marker on map when hovering route entry",
    status: "Merged",
    date: "Dec 2026",
    isoDate: "2026-12-03",
    url: "https://gitlab.gnome.org/GNOME/gnome-maps/-/merge_requests/685",
  },
  {
    id: "gnome-maps-683",
    platform: "GNOME",
    repo: "GNOME/gnome-maps",
    ref: "!683",
    title: "transit: Preview itinerary route on hover",
    status: "Merged",
    date: "Nov 2026",
    isoDate: "2026-11-28",
    url: "https://gitlab.gnome.org/GNOME/gnome-maps/-/merge_requests/683",
  },
  {
    id: "gnome-maps-682",
    platform: "GNOME",
    repo: "GNOME/gnome-maps",
    ref: "!682",
    title: "transit: Show day and weekday indicators for departure and arrival times",
    status: "Merged",
    date: "Nov 2026",
    isoDate: "2026-11-24",
    url: "https://gitlab.gnome.org/GNOME/gnome-maps/-/merge_requests/682",
  },
  {
    id: "kde-labplot-957",
    platform: "KDE",
    repo: "education/labplot",
    ref: "!957",
    title: "[legend] Support custom legend text (rich-text and LaTeX) for XY curves",
    status: "Merged",
    date: "Nov 2026",
    isoDate: "2026-11-22",
    url: "https://invent.kde.org/education/labplot/-/merge_requests/957",
  },
  {
    id: "kde-labplot-945",
    platform: "KDE",
    repo: "education/labplot",
    ref: "!945",
    title: "[spreadsheet] Automatically bind error columns to curves when plotting",
    status: "Merged",
    date: "Nov 2026",
    isoDate: "2026-11-03",
    url: "https://invent.kde.org/education/labplot/-/merge_requests/945",
  },
  {
    id: "kde-labplot-944",
    platform: "KDE",
    repo: "education/labplot",
    ref: "!944",
    title: "[ascii] Fix parsing of files with Carriage Return (\\r) line endings",
    status: "Merged",
    date: "Oct 2026",
    isoDate: "2026-10-29",
    url: "https://invent.kde.org/education/labplot/-/merge_requests/944",
  },
  {
    id: "kde-kate-2266",
    platform: "KDE",
    repo: "utilities/kate",
    ref: "!2266",
    title: "DiagnosticsView: show full diagnostic message in tooltip",
    status: "Open",
    date: "Oct 2026",
    isoDate: "2026-10-25",
    url: "https://invent.kde.org/utilities/kate/-/merge_requests/2266",
  },
  {
    id: "gh-omegaup-10386",
    platform: "GitHub",
    repo: "omegaup/omegaup",
    ref: "#10386",
    title: "fix(controllers): validate feedback_list JSON array items in apiSetFeedback",
    status: "Closed",
    date: "Oct 2026",
    isoDate: "2026-10-21",
    url: "https://github.com/omegaup/omegaup/pull/10386",
  },
  {
    id: "kde-kate-2259",
    platform: "KDE",
    repo: "utilities/kate",
    ref: "!2259",
    title: "Project Plugin: Support variable %{Document:FilePathRelativeProject}",
    status: "Merged",
    date: "Oct 2026",
    isoDate: "2026-10-20",
    url: "https://invent.kde.org/utilities/kate/-/merge_requests/2259",
  },
  {
    id: "gh-quantifying-314",
    platform: "GitHub",
    repo: "creativecommons/quantifying",
    ref: "#314",
    title: "Update project environment and dependencies to Python 3.12",
    status: "Merged",
    date: "Oct 2026",
    isoDate: "2026-10-17",
    url: "https://github.com/creativecommons/quantifying/pull/314",
  },
  {
    id: "gh-quantifying-313",
    platform: "GitHub",
    repo: "creativecommons/quantifying",
    ref: "#313",
    title: "Link latest report from repository README",
    status: "Open",
    date: "Oct 2026",
    isoDate: "2026-10-10",
    url: "https://github.com/creativecommons/quantifying/pull/313",
  },
  {
    id: "gh-bullmq-4848",
    platform: "GitHub",
    repo: "taskforcesh/bullmq",
    ref: "#4848",
    title: "feat(queue): support getJob method [python]",
    status: "Merged",
    date: "Sep 2026",
    isoDate: "2026-09-30",
    url: "https://github.com/taskforcesh/bullmq/pull/4848",
  },
  {
    id: "gh-bullmq-4670",
    platform: "GitHub",
    repo: "taskforcesh/bullmq",
    ref: "#4670",
    title: "fix(worker): eliminate close and pause latency on idle queue [python]",
    status: "Merged",
    date: "Sep 2026",
    isoDate: "2026-09-01",
    url: "https://github.com/taskforcesh/bullmq/pull/4670",
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "cadence",
    title: "Cadence",
    domain: "Speech Intelligence",
    tagline:
      "AI speech intelligence platform turning live meetings and voice memos into structured decisions—and streaming verified guardrails straight to coding agents via MCP.",
    shortDate: "05.2026",
    dates: "May 2026 – Present",
    stackLabel: "Python · FastAPI · MCP",
    accent: "#0369a1",
    githubUrl: "https://github.com/Priyankm23/Cadence-backend",
    liveUrl: "https://cadence-meeting-intelligence.vercel.app/",
    screenshot: "/cadence.png",
    overviewParagraphs: [
      "Engineering teams make key architecture decisions out loud in meetings, then lose them in hours of raw recordings—or watch AI coding assistants write code that violates what the team just agreed on.",
      "Cadence bridges that gap: it captures live calls and voice memos across specialized AI modes, removes silence before cloud transcription, compiles reports in background workers, and exposes spoken decisions and anti-patterns over MCP so coding tools stay aligned."
    ],
    highlights: [
      {
        title: "Mode-aware intelligence",
        detail:
          "Tailors extraction across General, Business, Interview (with live tab-switch integrity alerts and coaching), and Voice Memo templates."
      },
      {
        title: "Resilient two-tier STT",
        detail:
          "Routes filtered speech to Deepgram Nova-2 with automatic Groq Whisper fallback, Sarvam AI support, and hallucination denylists."
      },
      {
        title: "Agent guardrails via MCP",
        detail:
          "Published cadence-mcp on PyPI so Antigravity, Cursor, and Claude Code query meeting decisions and anti-patterns before editing code."
      },
      {
        title: "Microservice separation",
        detail:
          "Splits FastAPI Gateway, Auth, ASGI Meeting Service, Redis queues, and Celery Gmail OAuth2 workers over Neon PostgreSQL."
      }
    ],
    howItWorks: [
      "Audio enters from WebRTC rooms or personal memos, gets downsampled locally, and passes Silero VAD to drop silence.",
      "Confirmed speech segments transcribe in real time and broadcast to participants via Redis Pub/Sub and Socket.IO.",
      "When a session ends, an AI worker compiles mode-specific summaries, owner-resolved action items, and coaching notes.",
      "Finalized decisions sync to workspace APIs and become immediately queryable inside IDEs through cadence-mcp."
    ],
    metrics: [
      { label: "Audio bandwidth cut (48kHz → 16kHz + Silero VAD)", value: "-83.3%" },
      { label: "Live transcript latency over Redis Pub/Sub", value: "<150ms" },
      { label: "Report fetch speed with async DB persistence", value: "1.25s → 50ms" },
      { label: "Summary completion via leaky-bucket Groq limiter", value: "100%" }
    ],
    tags: [
      "Python",
      "FastAPI",
      "React",
      "MCP",
      "LiveKit",
      "Socket.IO",
      "Silero VAD",
      "Deepgram",
      "Sarvam AI",
      "Groq",
      "Redis",
      "PostgreSQL",
      "Celery",
      "Docker"
    ]
  },
  {
    slug: "markivo",
    title: "Markivo",
    domain: "E-Commerce Backend",
    tagline:
      "Multi-vendor e-commerce backend built to stop overselling and duplicate charges when hundreds of buyers check out limited inventory simultaneously.",
    shortDate: "03.2026",
    dates: "Mar – Apr 2026",
    stackLabel: "TypeScript · Express",
    accent: "#0369a1",
    githubUrl: "https://github.com/Priyankm23/Markivo-Backend",
    liveUrl: "https://marketflow-your-one-stop-shop.vercel.app/",
    screenshot: "/marketflow.png",
    overviewParagraphs: [
      "Flash sales and concurrent checkouts quickly break naive e-commerce APIs: two shoppers claim the same last unit in stock, or a slow client retry triggers a second payment.",
      "Markivo guarantees strict inventory consistency at checkout while keeping storefront browsing fast and responsive across customers, vendors, and delivery partners."
    ],
    highlights: [
      {
        title: "Atomic stock locking",
        detail:
          "Executes multi-item checkouts inside PostgreSQL transactions with row-level locks so competing buyers serialize cleanly."
      },
      {
        title: "Retry-safe Stripe flow",
        detail:
          "Attaches deterministic idempotency keys to payment sessions so network drops or double-clicks never double-charge buyers."
      },
      {
        title: "Role-isolated storefront",
        detail:
          "Separates permissions across customers, sellers, and delivery partners using JWT auth and Zod boundary validation."
      },
      {
        title: "Decoupled order fan-out",
        detail:
          "Keeps checkout snappy by handing confirmation emails and fulfillment updates off to background BullMQ workers."
      }
    ],
    howItWorks: [
      "Product catalog requests hit a Redis TTL cache layer before touching PostgreSQL.",
      "At checkout, a Zod-validated request opens a database transaction and locks requested SKUs at the row level.",
      "Verified inventory reserves atomically alongside an idempotent Stripe payment session.",
      "Once paid, BullMQ workers dispatch receipts and vendor/delivery status updates asynchronously."
    ],
    metrics: [
      { label: "Read throughput via Redis TTL cache", value: "199 → 565+ RPS" },
      { label: "p95 read latency (~10.5× faster queries)", value: "871ms → 83ms" },
      { label: "Stock oversell drift with row-level TX locks", value: "0%" }
    ],
    tags: [
      "TypeScript",
      "Next.js",
      "Express.js",
      "Zod",
      "PostgreSQL",
      "Prisma ORM",
      "Redis",
      "Stripe",
      "BullMQ",
      "PM2"
    ]
  },
  {
    slug: "safetrail",
    title: "SafeTrail",
    domain: "Mobility & Safety",
    tagline:
      "Smart tourist safety platform combining live neighborhood risk mapping, instant SOS routing, encrypted identity storage, and verifiable incident logs.",
    shortDate: "01.2026",
    dates: "Jan – Feb 2026",
    stackLabel: "Node.js · Socket.IO",
    accent: "#0369a1",
    githubUrl: "https://github.com/Priyankm23/smart-tourist-safety-app-backend",
    liveUrl: "https://safetrail-your-safety-in-your-mobile.vercel.app/",
    screenshot: "/safetrail.png",
    overviewParagraphs: [
      "Travelers exploring unfamiliar cities rarely have live context on shifting local risks or a dependable channel to alert nearby responders during an emergency.",
      "SafeTrail pairs continuous spatial risk awareness with instant SOS dispatch—encrypting personal traveler data at rest while writing tamper-evident incident proofs off the critical path."
    ],
    highlights: [
      {
        title: "Itinerary geofencing",
        detail:
          "Automatically builds TTL-bound safety zones from trip plans to surface proximity warnings before travelers enter flagged areas."
      },
      {
        title: "Resilient SOS routing",
        detail:
          "Streams live emergency telemetry over Socket.IO rooms and falls back cleanly to REST endpoints on unstable mobile networks."
      },
      {
        title: "Encrypted identity vault",
        detail:
          "Protects sensitive traveler PII with AES-256 encryption prior to MongoDB persistence."
      },
      {
        title: "Immutable audit trail",
        detail:
          "Hashes critical incidents with Keccak-256 onto Polygon L2 via async queues so verification never slows down live alerts."
      }
    ],
    howItWorks: [
      "Travelers register AES-256 encrypted profiles and log planned trip itineraries.",
      "A background spatial worker recalculates ~500m grid cell danger scores using incident recency and Haversine distance decay.",
      "Mobile check-ins query MongoDB geospatial indexes to warn travelers approaching high-risk cells.",
      "Triggering SOS alerts connected authority dashboards immediately while an async worker anchors the event hash onto Polygon L2."
    ],
    metrics: [
      { label: "SOS broadcast across 25+ authority dashboards", value: "<100ms" },
      { label: "p50 geospatial query on ~500m Haversine grid", value: "<400ms" },
      { label: "Risk score refresh via time-decay grid engine", value: "30m" }
    ],
    tags: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Socket.IO",
      "Ethers.js",
      "Polygon"
    ]
  }
];
