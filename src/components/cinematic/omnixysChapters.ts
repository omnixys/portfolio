export const OMNIXYS_CHAPTER_ORDER = [
  "vision",
  "architecture",
  "technology",
  "security",
  "compliance",
  "history",
  "team",
  "careers",
] as const;

export type OmnixysChapterSlug = (typeof OMNIXYS_CHAPTER_ORDER)[number];

type ChapterPrinciple = {
  signal: string;
  title: string;
  text: string;
};

type OmnixysChapter = {
  number: string;
  eyebrow: string;
  title: string;
  lead: string;
  thesis: string;
  thesisDetail: string;
  rail: string[];
  principles: ChapterPrinciple[];
  focusEyebrow: string;
  focusTitle: string;
  focusText: string;
  focusPoints: string[];
  closing: string;
};

export const OMNIXYS_CHAPTERS: Record<OmnixysChapterSlug, OmnixysChapter> = {
  vision: {
    number: "01",
    eyebrow: "The Vision",
    title: "A platform family, not another product.",
    lead: "Omnixys exists to make specialized digital worlds feel coherent without forcing them into one monolith.",
    thesis: "The future does not need one enormous platform.",
    thesisDetail:
      "It needs purposeful systems that can evolve independently and still recognize each other as part of the same world.",
    rail: ["Omnixys", "Nexys", "Platform domains", "Future systems"],
    principles: [
      {
        signal: "Purpose",
        title: "Domains remain purposeful",
        text: "Finance, travel and social connection each deserve a platform shaped around their own reality.",
      },
      {
        signal: "Coherence",
        title: "The experience remains connected",
        text: "Shared identity, contracts and trust prevent independence from becoming fragmentation.",
      },
      {
        signal: "Evolution",
        title: "Change stays reversible",
        text: "Clear boundaries let a platform change its technology without breaking the family around it.",
      },
      {
        signal: "Possibility",
        title: "The family stays unfinished",
        text: "New platform domains can join without redesigning the foundation that made them possible.",
      },
    ],
    focusEyebrow: "The Family Model",
    focusTitle: "One direction. Many systems.",
    focusText:
      "Omnixys is the ecosystem umbrella. Nexys is its shared foundation. FinanXys, JourneyXys and ConeXys turn that foundation into distinct platform domains.",
    focusPoints: [
      "Omnixys defines the systems philosophy and long-term direction.",
      "Nexys carries shared capabilities such as identity, trust and integration.",
      "Each Xys platform owns its domain, data and evolution.",
      "Future platforms inherit coherence without inheriting unnecessary coupling.",
    ],
    closing:
      "Omnixys is designed for a digital world that grows through connection, not consolidation.",
  },
  architecture: {
    number: "02",
    eyebrow: "The Architecture",
    title: "Boundaries strong enough to create freedom.",
    lead: "The architecture separates what must evolve independently and formalizes every connection that keeps the ecosystem coherent.",
    thesis: "Modularity is not the number of services.",
    thesisDetail:
      "It is the quality of the boundaries between responsibility, data, deployment and change.",
    rail: ["Domain", "Contract", "Event", "Observation"],
    principles: [
      {
        signal: "Domain",
        title: "Ownership begins with a boundary",
        text: "Every domain controls its decisions, service lifecycle and data model instead of sharing hidden dependencies.",
      },
      {
        signal: "Graph",
        title: "GraphQL forms the public language",
        text: "Typed contracts make capabilities discoverable while preserving the autonomy behind each field.",
      },
      {
        signal: "Events",
        title: "Change travels asynchronously",
        text: "Kafka carries meaningful domain events without turning every platform into a synchronous dependency chain.",
      },
      {
        signal: "Runtime",
        title: "Deployment remains independent",
        text: "Container-native services can scale, release and recover according to their own operational profile.",
      },
    ],
    focusEyebrow: "Architecture Rail",
    focusTitle: "From intent to observable operation.",
    focusText:
      "A request enters through an explicit contract, reaches a domain that owns the decision, emits meaningful change and remains visible through the full path.",
    focusPoints: [
      "No cross-service database access or implicit ownership.",
      "API and GraphQL contracts are the allowed integration surface.",
      "Events decouple workflows that do not require immediate coordination.",
      "Security and observability travel with every interaction.",
    ],
    closing:
      "A platform can move quickly when the architecture makes responsibility impossible to misunderstand.",
  },
  technology: {
    number: "03",
    eyebrow: "The Engineering System",
    title: "Technology follows the domain.",
    lead: "Omnixys uses a shared engineering system without forcing every platform into the same implementation.",
    thesis: "A stack is temporary. Engineering principles endure.",
    thesisDetail:
      "The ecosystem standardizes contracts, quality and operation while leaving room for the technology each domain actually needs.",
    rail: ["GraphQL", "Microservices", "Observability", "Open source"],
    principles: [
      {
        signal: "Interfaces",
        title: "GraphQL-first integration",
        text: "A typed graph connects interfaces and platforms while keeping domain internals private.",
      },
      {
        signal: "Services",
        title: "Polyglot by responsibility",
        text: "Java, TypeScript and Python can serve different operational needs without weakening common contracts.",
      },
      {
        signal: "Signals",
        title: "Observable by default",
        text: "Structured logs, metrics and traces make the behavior of distributed systems legible.",
      },
      {
        signal: "Source",
        title: "Open engineering",
        text: "Inspectable foundations, documented decisions and reproducible automation turn code into a shared system.",
      },
    ],
    focusEyebrow: "The Foundation",
    focusTitle: "A coherent path from source to production.",
    focusText:
      "Nexys combines GraphQL, Kafka, service-owned data, automated delivery and runtime signals into a foundation every platform can build on.",
    focusPoints: [
      "Java and Spring Boot for core and financial domains.",
      "TypeScript and NestJS for gateways and business services.",
      "Python and FastAPI for analytics and event-oriented capabilities.",
      "PostgreSQL, MySQL, MongoDB and Redis selected by domain need.",
    ],
    closing:
      "Omnixys does not celebrate technology for its own sake. It uses technology to keep systems adaptable.",
  },
  security: {
    number: "04",
    eyebrow: "Security & Trust",
    title: "Trust is established at every connection.",
    lead: "Security is part of the foundation, carried through identity, service communication, data ownership and operation.",
    thesis: "Never trust. Always verify.",
    thesisDetail:
      "No request becomes safe because it came from inside. Identity, intent and permission remain explicit across the ecosystem.",
    rail: ["Identity", "Policy", "Transport", "Audit"],
    principles: [
      {
        signal: "Identity",
        title: "Every actor is explicit",
        text: "Keycloak, JWT and separated user and service identities establish who is acting before access is evaluated.",
      },
      {
        signal: "Privilege",
        title: "Access stays minimal",
        text: "Roles and service policies grant only the capabilities required for a specific responsibility.",
      },
      {
        signal: "Isolation",
        title: "Boundaries contain risk",
        text: "Services, databases, deployments and runtime environments remain isolated instead of sharing implicit trust.",
      },
      {
        signal: "Evidence",
        title: "Critical actions leave a trace",
        text: "Audit trails and operational signals make security-relevant behavior reviewable and accountable.",
      },
    ],
    focusEyebrow: "Trust Path",
    focusTitle: "Identity before capability.",
    focusText:
      "Every interaction is authenticated, authorized, encrypted and observable before it becomes part of the wider platform state.",
    focusPoints: [
      "Central identity management with fine-grained authorization.",
      "Authenticated service-to-service communication and end-to-end TLS.",
      "Purpose-bound data access and strict tenant separation.",
      "Secure secret handling and auditable security changes.",
    ],
    closing:
      "Security enables the ecosystem to share capabilities without sharing assumptions.",
  },
  compliance: {
    number: "05",
    eyebrow: "Compliance & Governance",
    title: "Governance made executable.",
    lead: "Omnixys treats regulatory requirements as architecture inputs, not paperwork added after the system is built.",
    thesis: "A rule matters when the system can enforce it.",
    thesisDetail:
      "Clear ownership, visible data flows and durable evidence turn governance into a property of the platform.",
    rail: ["Purpose", "Policy", "Evidence", "Review"],
    principles: [
      {
        signal: "Privacy",
        title: "Purpose remains attached to data",
        text: "Data minimization, purpose limitation and deletion concepts begin inside the owning service.",
      },
      {
        signal: "Evidence",
        title: "Critical change is reconstructable",
        text: "Versioned events and audit records preserve who changed what, when and through which authority.",
      },
      {
        signal: "Control",
        title: "Policies cross every interface",
        text: "Central policy direction and domain-level enforcement keep organizational rules technically meaningful.",
      },
      {
        signal: "Separation",
        title: "Responsibilities remain visible",
        text: "User, employee, administrator and service capabilities stay distinct throughout the system.",
      },
    ],
    focusEyebrow: "Governance Loop",
    focusTitle: "From requirement to evidence.",
    focusText:
      "Compliance by design translates an external obligation into an explicit policy, an enforceable control and reviewable evidence.",
    focusPoints: [
      "GDPR-aware data minimization, purpose limitation and deletion.",
      "No hidden cross-service data access or undocumented flows.",
      "Fine-grained role and permission models.",
      "Audit-ready records for business-critical operations.",
    ],
    closing:
      "Governance becomes a source of clarity when it is embedded into the system instead of placed around it.",
  },
  history: {
    number: "06",
    eyebrow: "The Origin",
    title: "Born from systems that could no longer move.",
    lead: "Omnixys began with a recurring observation: software becomes fragile when boundaries, ownership and direction disappear.",
    thesis: "The answer was not another rebuild.",
    thesisDetail:
      "It was a foundation designed to let systems evolve continuously without recreating the same structural problems.",
    rail: ["Fragmentation", "Principles", "Nexys", "Platform family"],
    principles: [
      {
        signal: "Origin",
        title: "Complexity exposed the need",
        text: "Tightly coupled domains, inherited monoliths and invisible dependencies showed where software loses its ability to change.",
      },
      {
        signal: "Choice",
        title: "Architecture came before features",
        text: "The early priority was not a larger feature list, but durable rules for responsibility and integration.",
      },
      {
        signal: "Reality",
        title: "Production became the measure",
        text: "Operational stability, security and maintainability shaped decisions more than theoretical elegance.",
      },
      {
        signal: "Identity",
        title: "Xys named the philosophy",
        text: "The shared suffix made every platform legible as a durable system within one expanding family.",
      },
    ],
    focusEyebrow: "Evolution",
    focusTitle: "From a systems idea to a platform family.",
    focusText:
      "Omnixys defines the direction. Nexys turns the shared foundation into an operating reality. Domain platforms extend the family without dissolving their identity.",
    focusPoints: [
      "A modular foundation designed before individual platform growth.",
      "Nexys as the productive core for identity, trust and integration.",
      "Independent platform domains with explicit ownership.",
      "An open source engineering system shaped by production needs.",
    ],
    closing:
      "Omnixys is a long-term response to structural problems, not a short-term response to a trend.",
  },
  team: {
    number: "07",
    eyebrow: "The People System",
    title: "A platform is shaped by how its teams think.",
    lead: "Omnixys is built by engineers who treat architecture, operation and documentation as one continuous responsibility.",
    thesis: "Ownership does not end at the merge.",
    thesisDetail:
      "The people who shape a capability stay accountable for how it behaves, evolves and communicates with the wider ecosystem.",
    rail: ["Intent", "Decision", "Delivery", "Operation"],
    principles: [
      {
        signal: "Ownership",
        title: "Teams own complete lifecycles",
        text: "Design, implementation, deployment and operation remain connected instead of passing through anonymous handoffs.",
      },
      {
        signal: "Context",
        title: "Changes are understood as system changes",
        text: "A local implementation is evaluated through its effect on contracts, operation and neighboring domains.",
      },
      {
        signal: "Clarity",
        title: "Decisions remain explicit",
        text: "Architecture decisions, assumptions and risks are documented so future teams inherit reasoning, not mystery.",
      },
      {
        signal: "Automation",
        title: "Repeatability protects quality",
        text: "Builds, tests, deployments and observation are automated wherever repetition would create uncertainty.",
      },
    ],
    focusEyebrow: "Engineering Culture",
    focusTitle: "Responsibility scales better than hierarchy.",
    focusText:
      "Platform architects, frontend and backend engineers, platform specialists and security contributors share one quality standard while owning distinct responsibilities.",
    focusPoints: [
      "Small teams with clear domain responsibility.",
      "Code review and architecture decisions as quality instruments.",
      "Documentation as part of the definition of done.",
      "Operational feedback carried back into design.",
    ],
    closing:
      "The ecosystem stays coherent because its teams share principles, not because every decision is centralized.",
  },
  careers: {
    number: "08",
    eyebrow: "Build With Us",
    title: "Work on systems intended to outlast the next trend.",
    lead: "Omnixys is for engineers who want to understand the whole path from domain intent to dependable operation.",
    thesis: "We are not optimizing for ticket velocity.",
    thesisDetail:
      "We are building the judgment, architecture and automation required for platforms that can keep evolving.",
    rail: ["Curiosity", "Ownership", "Craft", "Impact"],
    principles: [
      {
        signal: "Platform",
        title: "Think beyond one feature",
        text: "Platform and backend engineers shape boundaries, contracts, data and runtime behavior across the ecosystem.",
      },
      {
        signal: "Interface",
        title: "Make complex systems understandable",
        text: "Frontend engineers turn deep platform capabilities into precise, accessible and trustworthy experiences.",
      },
      {
        signal: "Operation",
        title: "Design for production reality",
        text: "Platform specialists improve delivery, observability, reliability and the feedback loops around every service.",
      },
      {
        signal: "Range",
        title: "Connect disciplines",
        text: "Technical generalists reveal relationships between domains and help decisions remain coherent across boundaries.",
      },
    ],
    focusEyebrow: "Working Principles",
    focusTitle: "High autonomy requires high clarity.",
    focusText:
      "The work is organized around small teams, explicit domain responsibility, asynchronous communication and technical decisions that can be explained.",
    focusPoints: [
      "Architecture-led development with meaningful design ownership.",
      "A heterogeneous stack chosen by domain responsibility.",
      "Transparent decisions and room to challenge them.",
      "Long-term maintainability treated as product work.",
    ],
    closing:
      "The strongest contribution is not more code. It is a system that becomes clearer because you worked on it.",
  },
};

export const OMNIXYS_CHAPTER_LABELS: Record<OmnixysChapterSlug, string> = {
  vision: "Vision",
  architecture: "Architecture",
  technology: "Technology",
  security: "Security",
  compliance: "Governance",
  history: "Origin",
  team: "Team",
  careers: "Careers",
};
