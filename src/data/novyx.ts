export type RoutePath =
  | "/"
  | "/services"
  | "/solutions"
  | "/industries"
  | "/projects"
  | "/about"
  | "/contact"
  | "/privacy"
  | "/terms";

export interface NavItem {
  label: string;
  path: RoutePath;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Services", path: "/services" },
  { label: "Solutions", path: "/solutions" },
  { label: "Industries", path: "/industries" },
  { label: "Projects", path: "/projects" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export type ServiceVisualKind =
  | "neural"
  | "vision"
  | "software"
  | "devices"
  | "workflow"
  | "streams";

export interface ServiceItem {
  id: string;
  code: string;
  shortTitle: string;
  title: string;
  tags: string;
  summary: string;
  capabilities: string[];
  visual: ServiceVisualKind;
  tint: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "ai-ml",
    code: "01",
    shortTitle: "Artificial Intelligence",
    title: "Artificial Intelligence & Machine Learning",
    tags: "Machine learning · Generative AI",
    summary:
      "Applied AI architectures, retrieval-grounded assistants, and predictive modeling engineered for measurable operational decisions.",
    capabilities: [
      "Custom ML pipelines & inference APIs",
      "Citation-grounded enterprise knowledge systems",
      "Forecasting & anomaly-detection models",
    ],
    visual: "neural",
    tint: "rgba(124, 58, 237, 0.14)",
  },
  {
    id: "intelligent-vision",
    code: "02",
    shortTitle: "Intelligent Vision",
    title: "Intelligent Video Analytics & CCTV Integration",
    tags: "Computer vision · Video analytics",
    summary:
      "Real-time computer vision layers over existing IP camera networks for proactive safety, perimeter monitoring, and event alerts.",
    capabilities: [
      "RTSP / ONVIF multi-stream ingestion",
      "Real-time object & hazard detection frames",
      "Automated incident clipping & alert routing",
    ],
    visual: "vision",
    tint: "rgba(236, 72, 153, 0.13)",
  },
  {
    id: "software-engineering",
    code: "03",
    shortTitle: "Software Engineering",
    title: "Custom Software Development",
    tags: "Custom platforms · Enterprise software",
    summary:
      "Resilient, maintainable software platforms architected from first principles around your domain logic and security boundaries.",
    capabilities: [
      "TypeScript, Python & cloud-native backends",
      "API design & legacy system modernization",
      "Automated test suites & CI/CD pipelines",
    ],
    visual: "software",
    tint: "rgba(99, 102, 241, 0.14)",
  },
  {
    id: "digital-experiences",
    code: "04",
    shortTitle: "Digital Experiences",
    title: "Web & Mobile Application Development",
    tags: "Web applications · Mobile applications",
    summary:
      "High-craft web platforms and mobile applications with editorial typography, responsive layouts, and fluid interactive motion.",
    capabilities: [
      "Next.js / React interactive web platforms",
      "Cross-platform mobile experiences",
      "Design systems & real-time operator dashboards",
    ],
    visual: "devices",
    tint: "rgba(168, 85, 247, 0.14)",
  },
  {
    id: "intelligent-automation",
    code: "05",
    shortTitle: "Intelligent Automation",
    title: "Business Process Automation",
    tags: "Workflows · Business automation",
    summary:
      "Eliminate manual handoffs by connecting intake forms, approvals, internal databases, and automated reporting pipelines.",
    capabilities: [
      "Event-driven workflow orchestration",
      "ERP, CRM & webhook integrations",
      "Auditable execution & SLA monitoring",
    ],
    visual: "workflow",
    tint: "rgba(217, 70, 239, 0.13)",
  },
  {
    id: "technology-integration",
    code: "06",
    shortTitle: "Technology Integration",
    title: "IT Consulting & Technology Integration",
    tags: "APIs · Cloud · Infrastructure",
    summary:
      "Pragmatic architecture audits, cloud readiness roadmaps, and systems integration that unify fragmented technology stacks.",
    capabilities: [
      "Architecture & infrastructure reviews",
      "Stack modernization & vendor evaluation",
      "Zero-downtime API & data unification",
    ],
    visual: "streams",
    tint: "rgba(59, 130, 246, 0.13)",
  },
];

export const TECH_CATEGORIES: string[] = [
  "Artificial Intelligence",
  "Machine Learning",
  "Computer Vision",
  "Deep Learning",
  "Cloud Computing",
  "Full-stack Engineering",
  "Data Intelligence",
  "Automation",
];

export interface ProjectItem {
  id: string;
  number: string;
  tag: string;
  status: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "safesphere",
    number: "001",
    tag: "FEATURED PROJECT / 001",
    status: "Active Development & Testing",
    title: "SAFESPHERE",
    subtitle: "Intelligent workplace safety and video analytics platform.",
    summary:
      "Built to turn existing CCTV infrastructure into an active safety layer—detecting critical events across live streams and routing verified alerts to operators without hardware replacement.",
    highlights: [
      "Multi-stream RTSP / ONVIF camera ingestion pipeline",
      "Real-time detection overlays & incident clip indexing",
      "Operator-first verification and alert console",
    ],
    stack: ["AI", "COMPUTER VISION", "SOFTWARE"],
  },
  {
    id: "ops-engine",
    number: "002",
    tag: "SYSTEM BLUEPRINT / 002",
    status: "Architecture Ready",
    title: "NOVYX FLOW",
    subtitle: "Event-driven operations & approval automation layer.",
    summary:
      "Unifies intake, multi-stage approvals, and structured reporting across distributed teams so operational handoffs happen cleanly and audibly.",
    highlights: [
      "Typed webhook & queue orchestration",
      "Role-aware operational visibility dashboard",
      "Full audit trail for compliance & SLA tracking",
    ],
    stack: ["AUTOMATION", "TYPESCRIPT", "CLOUD"],
  },
  {
    id: "knowledge-core",
    number: "003",
    tag: "SYSTEM BLUEPRINT / 003",
    status: "Architecture Ready",
    title: "CORTEX VAULT",
    subtitle: "Citation-grounded private enterprise knowledge assistant.",
    summary:
      "Allows engineering and operations teams to query internal SOPs, technical documentation, and policies with strict access boundaries and source citations.",
    highlights: [
      "Source-cited answers with document provenance",
      "Role-scoped retrieval with zero public training",
      "Fast semantic search across PDFs & technical wikis",
    ],
    stack: ["APPLIED AI", "DEEP LEARNING", "APIS"],
  },
];

export interface IndustryItem {
  id: string;
  title: string;
  code: string;
  challenge: string;
  solution: string;
  capabilities: string[];
  speed: number;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "manufacturing",
    code: "IND-01",
    title: "Manufacturing",
    challenge:
      "Manual quality checks, disconnected floor telemetry, and delayed incident response across production lines.",
    solution:
      "Computer vision inspection, automated shift reporting, and real-time equipment anomaly alerts.",
    capabilities: ["Computer Vision", "Edge Telemetry", "Process Automation"],
    speed: 1,
  },
  {
    id: "education",
    code: "IND-02",
    title: "Education",
    challenge:
      "Fragmented student/faculty portals, manual administrative workflows, and campus safety blind spots.",
    solution:
      "Unified digital platforms, intelligent knowledge assistants, and privacy-conscious campus monitoring.",
    capabilities: ["Web & Mobile Apps", "Knowledge AI", "Smart Security"],
    speed: 1.25,
  },
  {
    id: "infrastructure",
    code: "IND-03",
    title: "Infrastructure",
    challenge:
      "High-volume asset monitoring and maintenance scheduling across distributed physical sites.",
    solution:
      "Automated video analytics, centralized telemetry dashboards, and predictive maintenance pipelines.",
    capabilities: ["Video Analytics", "Cloud Computing", "Data Intelligence"],
    speed: 0.9,
  },
  {
    id: "retail",
    code: "IND-04",
    title: "Retail",
    challenge:
      "Disconnected storefront experiences, multi-branch inventory lag, and repetitive back-office reconciliation.",
    solution:
      "High-speed digital storefronts, automated POS/inventory sync, and demand forecasting.",
    capabilities: ["Digital Experiences", "API Integration", "Machine Learning"],
    speed: 1.15,
  },
  {
    id: "enterprise",
    code: "IND-05",
    title: "Enterprise",
    challenge:
      "Institutional knowledge locked in scattered PDFs and slow cross-departmental approval cycles.",
    solution:
      "Private citation-grounded AI assistants and end-to-end workflow automation.",
    capabilities: ["Applied AI", "Enterprise Software", "Workflow Automation"],
    speed: 1.05,
  },
  {
    id: "smart-security",
    code: "IND-06",
    title: "Smart Security",
    challenge:
      "Passive CCTV walls where critical safety events are only discovered after an incident occurs.",
    solution:
      "SafeSphere-powered real-time video analytics over existing camera feeds with instant operator alerts.",
    capabilities: ["SafeSphere", "RTSP / ONVIF", "Anomaly Detection"],
    speed: 1.3,
  },
];

export interface MethodologyStep {
  step: string;
  title: string;
  description: string;
}

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    step: "01",
    title: "DISCOVER",
    description:
      "Understand the problem, business requirements, existing infrastructure, and high-leverage opportunities.",
  },
  {
    step: "02",
    title: "DESIGN",
    description:
      "Develop the system architecture, interactive experience, and phased technical roadmap.",
  },
  {
    step: "03",
    title: "ENGINEER",
    description:
      "Build, integrate, and rigorously test the software, AI pipelines, and motion systems.",
  },
  {
    step: "04",
    title: "EVOLVE",
    description:
      "Deploy to production, monitor real-world performance, and continuously improve capabilities.",
  },
];

export interface SolutionItem {
  title: string;
  audience: string;
  summary: string;
  deliverables: string[];
}

export const SOLUTIONS: SolutionItem[] = [
  {
    title: "AI & Knowledge Integration",
    audience: "For teams navigating complex internal documentation & triage",
    summary:
      "Embed reliable, source-grounded AI assistants and classification pipelines directly into your existing tools.",
    deliverables: [
      "Private document indexing & retrieval",
      "Human-in-the-loop review workflows",
      "Accuracy & latency evaluation harness",
    ],
  },
  {
    title: "Intelligent Video & Edge Monitoring",
    audience: "For facilities seeking proactive situational awareness",
    summary:
      "Connect existing IP cameras to computer vision pipelines that surface meaningful events in real time.",
    deliverables: [
      "Camera stream connector & health monitor",
      "Configurable detection rules & alert routing",
      "Operator-first verification dashboard",
    ],
  },
  {
    title: "Custom Digital Platforms",
    audience: "For organizations outgrowing off-the-shelf software",
    summary:
      "Design and engineer fast, accessible web and mobile applications tailored to your exact operational model.",
    deliverables: [
      "Responsive React / Next.js frontend",
      "Typed API & database architecture",
      "Automated deployment & observability",
    ],
  },
];
