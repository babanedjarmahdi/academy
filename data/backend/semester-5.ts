import { Network } from "lucide-react";
import type { Capstone } from "@/types";
import {
  defineLesson,
  defineModule,
  defineSemester,
  resources as r,
} from "../builders";

const systemDesign = [
  defineLesson({
    id: "backend-s5-m1-l1",
    title: "Scalability, Load Balancing and Caching",
    description:
      "Learn how a backend grows from one process to many without losing correctness. Cover horizontal scaling, load balancing, statelessness, and cache tiers.",
    topics: [
      "Horizontal and vertical scaling",
      "Stateless services",
      "Load balancing",
      "Session affinity",
      "Cache tiers",
      "Bottleneck analysis",
    ],
    objectives: [
      "Explain why stateless services scale more easily",
      "Choose a load-balancing strategy",
      "Identify the first bottleneck in a growing system",
      "Design a cache hierarchy with clear invalidation",
      "Recognize when scaling adds more complexity than value",
    ],
    technologies: ["system-design", "performance", "architecture"],
    whyLearn:
      "Scaling is not only adding servers. It is removing state from the wrong places and understanding where the bottleneck actually is.",
    officialDocs: [r.nodeLearn],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Design a stateless version of a session-based service",
      "Compare round-robin and least-connections balancing",
      "Identify three bottlenecks in a sample architecture",
      "Design a two-tier cache",
    ],
    miniProject: {
      title: "Scalability Case Study",
      description:
        "Write a scalability case study for an API at 10x and 100x traffic, including bottlenecks, scaling steps, and cache decisions.",
      checklist: [
        "Describe the current architecture",
        "Identify bottlenecks at each stage",
        "Propose a scaling plan",
        "Include cache and session strategy",
        "Explain the trade-offs",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Backend Semester 4"],
    useCases: [
      "Planning for traffic growth",
      "Removing sticky sessions",
      "Designing a cache layer",
    ],
    commonMistakes: [
      "Scaling before measuring",
      "Keeping session state in one process",
      "Adding caches with no invalidation plan",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "backend-s5-m1-l2",
    title: "Consistency, Availability and Partitioning Awareness",
    description:
      "Develop awareness-level understanding of distributed-systems trade-offs: consistency models, availability, partitioning, and the CAP theorem.",
    topics: [
      "Consistency models",
      "Availability",
      "Partition tolerance",
      "CAP awareness",
      "Eventual consistency",
      "Read-your-writes",
    ],
    objectives: [
      "Explain strong vs eventual consistency in practical terms",
      "Describe the CAP trade-off without treating it as a slogan",
      "Recognize read-your-writes problems",
      "Choose a consistency requirement for a feature",
      "Know when a single database is the right answer",
    ],
    technologies: ["system-design", "distributed-systems", "database"],
    whyLearn:
      "Distributed systems introduce trade-offs that do not exist in a single database. Awareness prevents accidental promises of impossible guarantees.",
    officialDocs: [r.postgresMvcc],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Classify five features by consistency requirement",
      "Describe a read-your-writes failure",
      "Explain why a single primary database is often enough",
      "Compare strong and eventual consistency for a feed",
    ],
    miniProject: {
      title: "Consistency Decision Record",
      description:
        "Write an ADR that chooses a consistency model for two features and explains the user-visible consequences.",
      checklist: [
        "State the user-visible guarantee",
        "Compare at least two models",
        "Explain the failure behavior",
        "Document the decision",
        "List the consequences",
      ],
    },
    durationMinutes: 150,
    difficulty: "advanced",
    prerequisites: ["Scalability, Load Balancing and Caching"],
    useCases: [
      "Designing feeds and dashboards",
      "Multi-region awareness",
      "Choosing between synchronous and asynchronous flows",
    ],
    commonMistakes: [
      "Promising strong consistency without paying for it",
      "Using CAP as a complete design framework",
      "Ignoring user-visible staleness",
    ],
    depth: "awareness",
  }),
  defineLesson({
    id: "backend-s5-m1-l3",
    title: "Designing a Backend for Growth",
    description:
      "Bring system design together in a structured design exercise: requirements, constraints, components, data flow, failure modes, and trade-offs.",
    topics: [
      "Requirements gathering",
      "Capacity estimation",
      "Component design",
      "Data flow",
      "Failure analysis",
      "Trade-off documentation",
    ],
    objectives: [
      "Turn product requirements into technical constraints",
      "Estimate capacity at a high level",
      "Draw a component diagram with clear responsibilities",
      "Identify failure modes and mitigations",
      "Present and defend a design trade-off",
    ],
    technologies: ["system-design", "architecture"],
    whyLearn:
      "System design is the skill of making coherent decisions under uncertainty. A structured exercise makes the reasoning visible and reviewable.",
    officialDocs: [r.postgresDocs],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Write requirements for a URL shortener or task queue",
      "Estimate storage and request volume",
      "Draw the component diagram",
      "List five failure modes and mitigations",
    ],
    miniProject: {
      title: "System Design Document",
      description:
        "Produce a complete system design document for a small production service, including requirements, capacity, components, data model, and failure analysis.",
      checklist: [
        "Define functional and non-functional requirements",
        "Estimate capacity",
        "Draw components and data flow",
        "Identify failure modes",
        "Document trade-offs",
      ],
    },
    durationMinutes: 210,
    difficulty: "expert",
    prerequisites: ["Consistency, Availability and Partitioning Awareness"],
    useCases: [
      "Designing a new service",
      "Preparing for architecture review",
      "Communicating a technical plan",
    ],
    commonMistakes: [
      "Jumping to technology before requirements",
      "Ignoring non-functional requirements",
      "Presenting one option as having no trade-offs",
    ],
    depth: "implement",
  }),
];

const advancedData = [
  defineLesson({
    id: "backend-s5-m2-l1",
    title: "Replication, Sharding and Read Models",
    description:
      "Understand the main data-scaling techniques at an awareness level: replication, read replicas, sharding, and materialized read models.",
    topics: [
      "Replication",
      "Read replicas",
      "Sharding",
      "Partition keys",
      "Read models",
      "Replication lag",
    ],
    objectives: [
      "Explain primary-replica replication",
      "Recognize replication lag and its user impact",
      "Describe how a shard key affects access patterns",
      "Use a read model for an expensive query",
      "Know when these techniques are premature",
    ],
    technologies: ["database", "system-design", "postgresql"],
    whyLearn:
      "Data eventually becomes the hardest part of scaling. Awareness of replication and sharding prevents both premature complexity and painful surprises.",
    officialDocs: [r.postgresDocs],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Design a read-replica strategy for a reporting feature",
      "Choose a shard key for a multi-tenant application",
      "Describe a materialized read model",
      "Explain one replication-lag failure",
    ],
    miniProject: {
      title: "Data Scaling Options Brief",
      description:
        "Write a brief comparing single-primary, read-replica, and sharded designs for a growing application, with clear recommendations.",
      checklist: [
        "Describe each option",
        "Explain the trade-offs",
        "Include failure behavior",
        "Recommend a path",
        "State when not to shard",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Designing a Backend for Growth"],
    useCases: [
      "Reporting and analytics workloads",
      "Multi-tenant data growth",
      "Reducing primary database load",
    ],
    commonMistakes: [
      "Sharding before exhausting simpler options",
      "Choosing a shard key that causes hot partitions",
      "Reading critical data from a lagging replica",
    ],
    depth: "awareness",
  }),
  defineLesson({
    id: "backend-s5-m2-l2",
    title: "Event-Driven Architecture and the Outbox Pattern",
    description:
      "Decouple side effects with events, and learn the outbox pattern that keeps database writes and event publishing consistent.",
    topics: [
      "Events and commands",
      "Publish-subscribe",
      "Transactional outbox",
      "At-least-once delivery",
      "Idempotent consumers",
      "Event schemas",
    ],
    objectives: [
      "Distinguish an event from a command",
      "Explain why publishing after a commit can lose events",
      "Implement a transactional outbox",
      "Design an idempotent consumer",
      "Version an event schema",
    ],
    technologies: ["architecture", "distributed-systems", "postgresql"],
    whyLearn:
      "Events are powerful but easy to lose or duplicate. The outbox pattern is the practical bridge between a database transaction and reliable messaging.",
    officialDocs: [r.postgresDocs],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Model an order-created event",
      "Write an outbox table and publisher",
      "Make a consumer idempotent",
      "Design an event schema versioning strategy",
    ],
    miniProject: {
      title: "Outbox Event Pipeline",
      description:
        "Implement a transactional outbox and an idempotent consumer for one domain event, with tests for duplicate delivery.",
      checklist: [
        "Write the outbox row in the same transaction",
        "Publish asynchronously",
        "Mark rows as published",
        "Make the consumer idempotent",
        "Test duplicate delivery",
      ],
    },
    durationMinutes: 210,
    difficulty: "expert",
    prerequisites: ["Replication, Sharding and Read Models"],
    useCases: [
      "Sending email after an order",
      "Updating read models",
      "Integrating with external systems",
    ],
    commonMistakes: [
      "Publishing before the transaction commits",
      "Assuming exactly-once delivery",
      "Changing event schemas without versioning",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "backend-s5-m2-l3",
    title: "Data Migrations and Zero-Downtime Changes",
    description:
      "Evolve a production schema without breaking running code. Learn expand-and-contract migrations, backfills, and rollback planning.",
    topics: [
      "Migration strategy",
      "Expand and contract",
      "Backfills",
      "Online schema changes",
      "Rollback planning",
      "Data validation",
    ],
    objectives: [
      "Plan a backward-compatible schema change",
      "Use expand-and-contract for a rename",
      "Backfill data in batches",
      "Validate data before and after a migration",
      "Plan a rollback for a failed migration",
    ],
    technologies: ["postgresql", "database", "deployment"],
    whyLearn:
      "Schema changes are one of the riskiest parts of deployment. A disciplined migration process prevents downtime and data loss.",
    officialDocs: [r.postgresDocs],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Plan a column rename with expand-and-contract",
      "Write a batched backfill",
      "Add a validation query",
      "Write a rollback plan",
    ],
    miniProject: {
      title: "Zero-Downtime Migration Plan",
      description:
        "Design and rehearse a zero-downtime migration for a real schema change, including expand, backfill, contract, validation, and rollback.",
      checklist: [
        "Describe the current and target schema",
        "Write expand and contract steps",
        "Write a batched backfill",
        "Validate data",
        "Document rollback",
      ],
    },
    durationMinutes: 210,
    difficulty: "expert",
    prerequisites: ["Event-Driven Architecture and the Outbox Pattern"],
    useCases: [
      "Renaming or splitting a column",
      "Adding a non-null constraint safely",
      "Migrating millions of rows",
    ],
    commonMistakes: [
      "Dropping a column still used by running code",
      "Backfilling in one huge transaction",
      "Having no rollback path",
    ],
    depth: "implement",
  }),
];

const platform = [
  defineLesson({
    id: "backend-s5-m3-l1",
    title: "Infrastructure as Code and Cloud Fundamentals",
    description:
      "Understand the cloud primitives behind a backend deployment and the value of describing infrastructure as versioned code.",
    topics: [
      "Cloud fundamentals",
      "Compute, storage, networking",
      "Infrastructure as Code",
      "Declarative configuration",
      "State management",
      "Environment parity",
    ],
    objectives: [
      "Map a backend service to cloud primitives",
      "Explain the benefits of Infrastructure as Code",
      "Describe declarative vs imperative provisioning",
      "Recognize the risk of configuration drift",
      "Keep development and production parity",
    ],
    technologies: ["deployment", "cloud", "architecture"],
    whyLearn:
      "Manual infrastructure does not scale and cannot be reviewed. Infrastructure as Code brings engineering discipline to operations.",
    officialDocs: [r.dockerDocs],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Map a service to compute, database, storage, and network resources",
      "Write a declarative resource description",
      "Identify configuration drift in a scenario",
      "Explain state management risk",
    ],
    miniProject: {
      title: "Infrastructure Blueprint",
      description:
        "Create a versioned infrastructure blueprint for the semester API, including compute, database, storage, networking, and environments.",
      checklist: [
        "Describe every resource",
        "Use declarative configuration",
        "Separate environments",
        "Document state management",
        "Explain the deployment flow",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Backend Semester 4"],
    useCases: [
      "Provisioning cloud environments",
      "Reviewing infrastructure changes",
      "Reproducing a staging environment",
    ],
    commonMistakes: [
      "Clicking resources manually and losing reproducibility",
      "Sharing state between environments",
      "Ignoring drift",
    ],
    depth: "awareness",
  }),
  defineLesson({
    id: "backend-s5-m3-l2",
    title: "Container Orchestration Awareness",
    description:
      "Understand what orchestration platforms provide, when they are justified, and how a backend service must behave to run well on them.",
    topics: [
      "Orchestration",
      "Scheduling",
      "Service discovery",
      "Health probes",
      "Rolling updates",
      "Operational cost",
    ],
    objectives: [
      "Explain what an orchestrator does",
      "Describe readiness and liveness in an orchestrated environment",
      "Understand rolling updates and replica management",
      "Recognize the operational cost of orchestration",
      "Decide when a single container host is enough",
    ],
    technologies: ["deployment", "kubernetes", "reliability"],
    whyLearn:
      "Orchestration is powerful but not free. Awareness prevents adopting a platform the team cannot operate.",
    officialDocs: [r.dockerDocs],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Describe a rolling update",
      "Define readiness and liveness for a service",
      "Compare a single host with an orchestrator",
      "List three operational responsibilities of the platform",
    ],
    miniProject: {
      title: "Orchestration Decision Brief",
      description:
        "Write a decision brief on whether the semester API should use an orchestrator, with costs, benefits, and a recommended path.",
      checklist: [
        "Describe the workload",
        "Compare at least two deployment options",
        "Explain operational cost",
        "Recommend an option",
        "List the consequences",
      ],
    },
    durationMinutes: 150,
    difficulty: "advanced",
    prerequisites: ["Infrastructure as Code and Cloud Fundamentals"],
    useCases: [
      "Growing from one host to many",
      "Standardizing deployments",
      "Planning platform investment",
    ],
    commonMistakes: [
      "Adopting orchestration without operational skills",
      "Using liveness probes for dependency checks",
      "Ignoring local development parity",
    ],
    depth: "awareness",
  }),
  defineLesson({
    id: "backend-s5-m3-l3",
    title: "Observability and Incident Response",
    description:
      "Operate a production service with logs, metrics, traces, alerts, and a disciplined incident-response process.",
    topics: [
      "Logs, metrics, and traces",
      "Alert design",
      "Dashboards",
      "Incident roles",
      "Postmortems",
      "Service-level objectives",
    ],
    objectives: [
      "Design a dashboard for a backend service",
      "Choose alerts based on user impact",
      "Describe the phases of incident response",
      "Write a blameless postmortem",
      "Connect SLOs to operational decisions",
    ],
    technologies: ["observability", "monitoring", "reliability"],
    whyLearn:
      "Observability is how a team understands a live system. Incident response is how it recovers and learns.",
    officialDocs: [r.nodeLearn],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Design a service dashboard",
      "Write two user-impact alerts",
      "Draft an incident timeline",
      "Write a blameless postmortem",
    ],
    miniProject: {
      title: "Operational Readiness Pack",
      description:
        "Create a dashboard spec, alert definitions, an incident checklist, and a postmortem template for the semester API.",
      checklist: [
        "Define key metrics",
        "Design the dashboard",
        "Write user-impact alerts",
        "Include an incident checklist",
        "Include a postmortem template",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Container Orchestration Awareness"],
    useCases: [
      "On-call readiness",
      "Reducing mean time to recovery",
      "Learning from incidents",
    ],
    commonMistakes: [
      "Alerting on causes instead of symptoms",
      "Blaming individuals in a postmortem",
      "Building dashboards nobody uses",
    ],
    depth: "implement",
  }),
];

const practice = [
  defineLesson({
    id: "backend-s5-m4-l1",
    title: "Architecture Decision Records and Documentation",
    description:
      "Document the architecture so decisions survive team changes. Write ADRs, system overviews, and runbooks that people actually use.",
    topics: [
      "ADRs",
      "System overviews",
      "C4 awareness",
      "Runbooks",
      "Documentation maintenance",
      "Decision records",
    ],
    objectives: [
      "Write an ADR with context, decision, and consequences",
      "Create a system overview for a backend service",
      "Write a runbook for a recurring operational task",
      "Keep documentation close to the code",
      "Review documentation for accuracy",
    ],
    technologies: ["architecture", "documentation", "software-engineering"],
    whyLearn:
      "Undocumented architecture becomes tribal knowledge. Good documentation is a scalability tool for the team.",
    officialDocs: [r.githubActions],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Write an ADR for the deployment platform",
      "Create a one-page system overview",
      "Write a runbook for a failed migration",
      "Review an outdated document and update it",
    ],
    miniProject: {
      title: "Architecture Documentation Set",
      description:
        "Produce an ADR, a system overview, and a runbook for the semester capstone, all linked from the README.",
      checklist: [
        "Write at least two ADRs",
        "Create a system overview",
        "Write a runbook",
        "Link everything from the README",
        "Review for accuracy",
      ],
    },
    durationMinutes: 150,
    difficulty: "intermediate",
    prerequisites: ["Backend Semester 4"],
    useCases: [
      "Onboarding new engineers",
      "Reviewing architecture changes",
      "Operating a service safely",
    ],
    commonMistakes: [
      "Writing documentation that is never updated",
      "Recording decisions without consequences",
      "Creating diagrams that do not match the code",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s5-m4-l2",
    title: "Code Review and Technical Debt",
    description:
      "Review code for correctness, design, security, and maintainability. Learn to name and manage technical debt deliberately.",
    topics: [
      "Code review",
      "Review checklists",
      "Technical debt",
      "Debt registers",
      "Refactoring economics",
      "Team conventions",
    ],
    objectives: [
      "Review a pull request for correctness and design",
      "Give specific, actionable feedback",
      "Distinguish deliberate and accidental debt",
      "Maintain a technical-debt register",
      "Decide when to pay down debt",
    ],
    technologies: ["software-engineering", "architecture", "testing"],
    whyLearn:
      "Code review is the main quality gate in a team. Technical-debt management keeps a codebase from slowly becoming unmaintainable.",
    officialDocs: [r.githubActions],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Review a sample pull request and leave five comments",
      "Create a technical-debt register with five items",
      "Prioritize debt by risk and cost",
      "Write a refactoring proposal",
    ],
    miniProject: {
      title: "Review and Debt Register",
      description:
        "Review the semester capstone codebase, produce a prioritized debt register, and write one refactoring proposal.",
      checklist: [
        "Review at least five files",
        "Identify correctness and design issues",
        "Create a debt register",
        "Prioritize by risk",
        "Write a refactoring proposal",
      ],
    },
    durationMinutes: 150,
    difficulty: "intermediate",
    prerequisites: ["Architecture Decision Records and Documentation"],
    useCases: [
      "Team code review",
      "Planning maintenance work",
      "Preparing a codebase for growth",
    ],
    commonMistakes: [
      "Reviewing style only and missing design issues",
      "Treating all debt as equally urgent",
      "Giving vague feedback",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "backend-s5-m4-l3",
    title: "Capstone Studio — Production Backend Platform",
    description:
      "Use the final studio session to integrate system design, advanced data, platform engineering, and engineering practice into a coherent production backend platform.",
    topics: [
      "Integrated architecture",
      "Production readiness",
      "Security and reliability review",
      "Deployment",
      "Documentation",
      "Final presentation",
    ],
    objectives: [
      "Integrate the semester's subjects in one platform",
      "Perform a production-readiness review",
      "Document architecture and operational procedures",
      "Deploy and verify the system",
      "Present and defend the design decisions",
    ],
    technologies: ["architecture", "system-design", "deployment", "reliability"],
    whyLearn:
      "The final studio is where separate subjects become one engineering capability. The goal is a system you can explain, operate, and defend.",
    officialDocs: [r.postgresDocs, r.dockerDocs, r.githubActions],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Run a production-readiness review",
      "Complete the architecture document",
      "Deploy the platform",
      "Prepare a ten-minute design presentation",
    ],
    miniProject: {
      title: "Production Backend Platform",
      description:
        "Deliver a production-oriented backend platform with documented architecture, security, reliability, deployment, and a final design defense.",
      checklist: [
        "Architecture and ADRs complete",
        "Security and reliability review complete",
        "Deployment verified",
        "Runbook and rollback documented",
        "Final presentation delivered",
      ],
    },
    durationMinutes: 240,
    difficulty: "expert",
    prerequisites: ["Code Review and Technical Debt"],
    useCases: [
      "Portfolio-grade backend project",
      "Production readiness review",
      "Architecture interview preparation",
    ],
    commonMistakes: [
      "Building features without operational readiness",
      "Skipping the final review",
      "Being unable to explain a design trade-off",
    ],
    depth: "implement",
  }),
];

const capstone: Capstone = {
  id: "backend-capstone-5",
  title: "Production Backend Platform",
  description:
    "Design, implement, test, secure, deploy, and document a production-oriented backend platform that integrates the entire Backend Engineering curriculum.",
  objectives: [
    "Design a coherent backend architecture for growth",
    "Apply advanced data and event-driven patterns where justified",
    "Deploy with infrastructure automation and CI/CD",
    "Operate the system with observability and incident readiness",
    "Document and defend the architecture",
  ],
  requiredSkills: [
    "System design",
    "Advanced data engineering",
    "Platform engineering",
    "Security",
    "Reliability",
    "Technical communication",
  ],
  difficulty: "expert",
  estimatedHours: 60,
  xp: 1500,
  technologies: [
    "system-design",
    "architecture",
    "postgresql",
    "docker",
    "cicd",
    "observability",
    "security",
  ],
  checklist: [
    "Architecture, ADRs, and system overview complete",
    "Data model, indexes, and migrations documented",
    "Authentication, authorization, and security review complete",
    "Reliability: timeouts, retries, idempotency, and failure handling",
    "Deployment automated with CI/CD and infrastructure configuration",
    "Observability: logs, metrics, dashboards, alerts, runbooks",
    "Final design presentation and self-assessment",
  ],
};

export const backendSemester5 = defineSemester({
  id: "backend-semester-5",
  number: 5,
  title: "Advanced Architecture and Production Engineering",
  description:
    "The final Backend semester brings system design, advanced data, platform engineering, and engineering practice together in a production-focused studio.",
  tagline: "Design, operate, and defend a production backend",
  icon: Network,
  color: "#14B8A6",
  duration: "6 weeks",
  trackId: "backend-engineering",
  unitLabel: "Semester",
  modules: [
    defineModule(
      "backend-s5-m1",
      "System Design and Scalability",
      "Scalability, load balancing, caching, consistency, availability, partitioning, and structured design.",
      ["system-design", "architecture", "performance"],
      systemDesign
    ),
    defineModule(
      "backend-s5-m2",
      "Advanced Data and Event-Driven Systems",
      "Replication, sharding, read models, event-driven architecture, the outbox pattern, and zero-downtime migrations.",
      ["database", "distributed-systems", "architecture"],
      advancedData
    ),
    defineModule(
      "backend-s5-m3",
      "Platform and Deployment Engineering",
      "Infrastructure as Code, cloud fundamentals, orchestration awareness, observability, and incident response.",
      ["deployment", "cloud", "observability"],
      platform
    ),
    defineModule(
      "backend-s5-m4",
      "Engineering Practice and Capstone Studio",
      "Documentation, ADRs, code review, technical debt, and the integrated production capstone.",
      ["software-engineering", "architecture", "documentation"],
      practice
    ),
  ],
  capstone,
});
