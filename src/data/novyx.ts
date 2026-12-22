export type RoutePath =
  | "/"
  | "/services"
  | "/industries"
  | "/solutions"
  | "/projects"
  | "/about"
  | "/contact"
  | "/privacy";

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

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  summary: string;
  capabilities: string[];
  icon:
    | "brain"
    | "video"
    | "code"
    | "smartphone"
    | "workflow"
    | "layers";
}

export const SERVICES: ServiceItem[] = [
  {
    id: "ai-ml",
    code: "01",
    title: "Artificial Intelligence & Machine Learning",
    summary:
      "Applied AI systems, predictive modeling, and custom LLM/agent workflows engineered for measurable operational value.",
    capabilities: [
      "Custom ML pipelines & inference APIs",
      "Document & knowledge intelligence",
      "Decision-support & forecasting models",
    ],
    icon: "brain",
  },
  {
    id: "video-analytics",
    code: "02",
    title: "Intelligent Video Analytics & CCTV Integration",
    summary:
      "Real-time computer vision layers over existing camera infrastructure for proactive safety, perimeter monitoring, and anomaly alerts.",
    capabilities: [
      "RTSP / ONVIF camera stream ingestion",
      "Real-time object & event detection",
      "Edge and cloud alert orchestration",
    ],
    icon: "video",
  },
  {
    id: "custom-software",
    code: "03",
    title: "Custom Software Development",
    summary:
      "Resilient, maintainable software platforms architected from first principles around your business domain and security needs.",
    capabilities: [
      "TypeScript, Python & cloud-native backends",
      "API design & legacy modernization",
      "Automated testing & CI/CD delivery",
    ],
    icon: "code",
  },
  {
    id: "web-mobile",
    code: "04",
    title: "Web & Mobile Application Development",
    summary:
      "High-craft web platforms and mobile applications with responsive interfaces, fluid motion, and accessible performance.",
    capabilities: [
      "React, Next.js & modern web apps",
      "Cross-platform mobile experiences",
      "Design systems & interactive dashboards",
    ],
    icon: "smartphone",
  },
  {
    id: "automation",
    code: "05",
    title: "Business Process Automation",
    summary:
      "Eliminate repetitive manual handoffs by connecting internal tools, approvals, reporting, and data pipelines.",
    capabilities: [
      "End-to-end workflow orchestration",
      "ERP, CRM & webhook integrations",
      "Automated reporting & audit trails",
    ],
    icon: "workflow",
  },
  {
    id: "consulting",
    code: "06",
    title: "IT Consulting & Technology Integration",
    summary:
      "Pragmatic architecture reviews, technology roadmaps, and hands-on systems integration to unify fragmented stacks.",
    capabilities: [
      "Architecture & cloud readiness audits",
      "Vendor & stack selection",
      "Zero-downtime system integration",
    ],
    icon: "layers",
  },
];

export interface TechNode {
  id: string;
  label: string;
  category: string;
  description: string;
}

export const TECH_NODES: TechNode[] = [
  {
    id: "ai-core",
    label: "Applied AI",
    category: "Intelligence",
    description: "LLM orchestration, retrieval pipelines, and domain-tuned models.",
  },
  {
    id: "vision",
    label: "Computer Vision",
    category: "Perception",
    description: "Low-latency frame analysis and multi-stream CCTV intelligence.",
  },
  {
    id: "ml",
    label: "Machine Learning",
    category: "Prediction",
    description: "Anomaly detection, forecasting, and continuous evaluation.",
  },
  {
    id: "cloud",
    label: "Cloud & Edge",
    category: "Infrastructure",
    description: "Containerized workloads designed for reliability and cost control.",
  },
  {
    id: "apis",
    label: "APIs & Events",
    category: "Connectivity",
    description: "Typed REST, WebSockets, and event-driven integration layers.",
  },
  {
    id: "engineering",
    label: "Software Craft",
    category: "Foundation",
    description: "Modular TypeScript and Python codebases built to evolve.",
  },
];

export interface ProjectItem {
  id: string;
  tag: string;
  status: string;
  title: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "safesphere",
    tag: "Flagship R&D • Computer Vision",
    status: "Active Development & Testing",
    title: "SafeSphere — Intelligent Video Analytics",
    summary:
      "An intelligent CCTV monitoring and safety platform designed to detect critical events across live camera feeds and surface actionable alerts without replacing existing hardware.",
    highlights: [
      "Multi-stream RTSP ingestion & frame pipeline",
      "Automated incident tagging & alert routing",
      "Operator-first dashboard for rapid verification",
    ],
    stack: ["Computer Vision", "Python", "TypeScript", "WebSockets"],
  },
  {
    id: "ops-automation",
    tag: "Enterprise Workflow • Automation",
    status: "Solution Blueprint",
    title: "Unified Operations & Approval Engine",
    summary:
      "A modular automation layer that connects intake forms, internal databases, and notification channels to remove manual bottlenecks across operations teams.",
    highlights: [
      "Event-driven task routing & SLA tracking",
      "Structured audit logs for every handoff",
      "Role-aware web portal for team visibility",
    ],
    stack: ["Next.js / React", "Node.js", "PostgreSQL", "REST APIs"],
  },
  {
    id: "knowledge-copilot",
    tag: "Applied AI • Knowledge Systems",
    status: "Solution Blueprint",
    title: "Private Enterprise Knowledge Assistant",
    summary:
      "A citation-grounded AI workspace that lets teams query internal SOPs, technical documentation, and policies with strict access boundaries.",
    highlights: [
      "Source-cited answers from internal documents",
      "Role-scoped retrieval & zero public training",
      "Fast semantic search across PDFs & wikis",
    ],
    stack: ["Applied AI", "Embeddings", "TypeScript", "Cloud APIs"],
  },
];

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
}

export const APPROACH_STEPS: ApproachStep[] = [
  {
    step: "01",
    title: "Discover.",
    description:
      "We map your operational bottlenecks, existing infrastructure, and success criteria before writing a single line of code.",
  },
  {
    step: "02",
    title: "Strategize.",
    description:
      "We design a clear system architecture, select pragmatic technologies, and define phased milestones with zero fluff.",
  },
  {
    step: "03",
    title: "Develop.",
    description:
      "We build in focused sprints—combining clean software engineering, AI integration, and responsive interfaces.",
  },
  {
    step: "04",
    title: "Deliver.",
    description:
      "We deploy, validate performance and accessibility, hand over clean documentation, and support ongoing iteration.",
  },
];

export interface IndustryItem {
  title: string;
  description: string;
  useCases: string[];
}

export const INDUSTRIES: IndustryItem[] = [
  {
    title: "Security & Facility Operations",
    description:
      "Upgrade passive CCTV networks into proactive monitoring systems with real-time event detection and alert workflows.",
    useCases: [
      "Perimeter & restricted-zone monitoring",
      "Automated incident clip indexing",
      "Centralized multi-site alert dashboards",
    ],
  },
  {
    title: "Logistics & Supply Chain",
    description:
      "Streamline dispatch, inventory visibility, and exception handling with custom software and automated data pipelines.",
    useCases: [
      "Automated document & manifest processing",
      "Real-time shipment status portals",
      "Warehouse workflow automation",
    ],
  },
  {
    title: "Professional Services & B2B",
    description:
      "Replace disconnected spreadsheets with tailored client portals, internal knowledge assistants, and automated reporting.",
    useCases: [
      "Client onboarding & approval portals",
      "Private SOP & document search",
      "Automated billing & KPI summaries",
    ],
  },
  {
    title: "Retail & Multi-Branch Commerce",
    description:
      "Unify store operations, web storefronts, and analytics into a cohesive technology stack.",
    useCases: [
      "Custom web & mobile commerce experiences",
      "Cross-branch inventory & POS sync",
      "Demand & staffing insights",
    ],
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
    audience: "For teams drowning in scattered documents and manual triage",
    summary:
      "Embed reliable, source-grounded AI assistants and classification pipelines directly into your existing tools.",
    deliverables: [
      "Private document indexing & retrieval",
      "Human-in-the-loop review workflows",
      "Usage & accuracy evaluation harness",
    ],
  },
  {
    title: "Intelligent Video & Edge Monitoring",
    audience: "For facilities seeking smarter situational awareness",
    summary:
      "Connect existing IP cameras to computer vision pipelines that surface meaningful events in real time.",
    deliverables: [
      "Camera stream connector & health monitor",
      "Configurable detection rules & alert routing",
      "Clean operator dashboard & event timeline",
    ],
  },
  {
    title: "Custom Digital Platforms",
    audience: "For growing businesses outgrowing off-the-shelf tools",
    summary:
      "Design and engineer fast, accessible web and mobile applications tailored to your exact operational model.",
    deliverables: [
      "Responsive React / Next.js frontend",
      "Typed API & database architecture",
      "Automated deployment & monitoring",
    ],
  },
];
