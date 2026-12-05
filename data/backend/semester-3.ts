import { Layers } from "lucide-react";
import type { Capstone } from "@/types";
import {
  defineLesson,
  defineModule,
  defineSemester,
  resources as r,
} from "../builders";
import { auth } from "./phase-2";

const advancedTypeScript = [
  defineLesson({
    id: "backend-s3-m1-l1",
    title: "Generics, Unions and Type-Safe Boundaries",
    description:
      "Use advanced TypeScript to model API results, domain states, and reusable infrastructure without falling back to any.",
    topics: [
      "Generics",
      "Union and intersection types",
      "Discriminated unions",
      "Type narrowing",
      "Unknown and runtime validation",
      "Type-safe boundaries",
    ],
    objectives: [
      "Write generic functions with meaningful constraints",
      "Model success and failure as a discriminated union",
      "Narrow unknown input with runtime guards",
      "Keep any out of application boundaries",
      "Design types that make invalid states hard to represent",
    ],
    technologies: ["typescript", "architecture"],
    whyLearn:
      "TypeScript only pays off when the types describe real states. Advanced types prevent entire classes of runtime bugs at API and database boundaries.",
    officialDocs: [r.tsGenerics, r.tsHandbook],
    youtubeVideo: r.fccTypescript,
    exercises: [
      "Build a Result<T, E> type with success and failure helpers",
      "Write a generic paginated response type",
      "Parse unknown JSON into a validated domain object",
      "Refactor a stringly-typed status field into a union",
    ],
    miniProject: {
      title: "Type-Safe API Boundary",
      description:
        "Build a typed boundary module that validates unknown request data and returns a discriminated result for the service layer.",
      checklist: [
        "Define request and response types",
        "Use unknown at the boundary",
        "Validate before casting",
        "Return a discriminated Result",
        "Add tests for valid and invalid input",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Backend Semester 2"],
    useCases: [
      "Typing API contracts",
      "Modeling domain states",
      "Validating untrusted JSON",
    ],
    commonMistakes: [
      "Using as instead of runtime validation",
      "Making every generic unconstrained",
      "Representing invalid combinations in one broad interface",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s3-m1-l2",
    title: "Interfaces, Dependency Injection and Design Patterns",
    description:
      "Design seams between components so business logic can be tested and replaced. Apply dependency injection and a small set of useful patterns.",
    topics: [
      "Interfaces and boundaries",
      "Dependency injection",
      "Repository pattern",
      "Strategy pattern",
      "Factory pattern",
      "Avoiding pattern overuse",
    ],
    objectives: [
      "Define interfaces at architectural boundaries",
      "Inject dependencies instead of constructing them inside services",
      "Use a repository interface to isolate persistence",
      "Apply strategy and factory patterns where they simplify change",
      "Recognize when a pattern adds unnecessary complexity",
    ],
    technologies: ["typescript", "architecture", "software-engineering"],
    whyLearn:
      "Dependency injection and clear interfaces are what make a backend testable and replaceable. They are the practical core of software design.",
    officialDocs: [r.tsHandbook],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Refactor a service to accept a repository interface",
      "Implement two interchangeable payment strategies",
      "Write a factory for creating configured clients",
      "Replace a hardcoded dependency with an injected fake in a test",
    ],
    miniProject: {
      title: "Replaceable Persistence Layer",
      description:
        "Refactor a service to depend on a repository interface, provide an in-memory implementation and a SQL implementation, and test both.",
      checklist: [
        "Define the repository interface",
        "Inject it into the service",
        "Provide two implementations",
        "Test the service with a fake",
        "Document the boundary",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Generics, Unions and Type-Safe Boundaries"],
    useCases: [
      "Testing business logic without a database",
      "Swapping infrastructure implementations",
      "Keeping domain code framework-independent",
    ],
    commonMistakes: [
      "Injecting a container everywhere instead of explicit dependencies",
      "Creating interfaces with only one implementation and no boundary",
      "Using patterns to look sophisticated",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s3-m1-l3",
    title: "Configuration Management and Architecture Decision Records",
    description:
      "Manage configuration across environments and record important technical decisions so the team understands why the system looks the way it does.",
    topics: [
      "Configuration management",
      "Environment separation",
      "Secrets vs configuration",
      "Architecture Decision Records",
      "Trade-off documentation",
      "Decision lifecycle",
    ],
    objectives: [
      "Separate configuration from code",
      "Validate required configuration at startup",
      "Keep secrets out of source control",
      "Write a concise Architecture Decision Record",
      "Document the context, decision, and consequences of a choice",
    ],
    technologies: ["architecture", "security", "deployment"],
    whyLearn:
      "Configuration mistakes cause outages, and undocumented decisions cause repeated debates. Both are engineering hygiene that scales with the team.",
    officialDocs: [r.nodeLearn, r.owaspCheatsheets],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Move hardcoded settings into a validated configuration module",
      "Write an ADR for choosing PostgreSQL",
      "Write an ADR for choosing session auth vs JWT",
      "Review an ADR and identify a missing consequence",
    ],
    miniProject: {
      title: "Configuration and ADR Pack",
      description:
        "Create a validated configuration module and three ADRs for the semester capstone, covering database, authentication, and deployment choices.",
      checklist: [
        "Validate configuration at startup",
        "Separate secrets from non-secret config",
        "Write three ADRs",
        "Include context, decision, and consequences",
        "Link the ADRs from the README",
      ],
    },
    durationMinutes: 150,
    difficulty: "intermediate",
    prerequisites: ["Interfaces, Dependency Injection and Design Patterns"],
    useCases: [
      "Onboarding new engineers",
      "Avoiding repeated architecture debates",
      "Preventing production misconfiguration",
    ],
    commonMistakes: [
      "Committing secrets to the repository",
      "Reading configuration lazily throughout the codebase",
      "Writing ADRs that record only the chosen option",
    ],
    depth: "understand",
  }),
];

const databaseEngineering = [
  defineLesson({
    id: "backend-s3-m2-l1",
    title: "Normalization and Schema Design",
    description:
      "Design schemas that preserve integrity and avoid duplication, while knowing when deliberate denormalization is the right engineering choice.",
    topics: [
      "Entity relationships",
      "Normalization",
      "Functional dependency intuition",
      "Denormalization",
      "Schema design",
      "Data integrity",
    ],
    objectives: [
      "Identify entities and relationships in a domain",
      "Apply first, second, and third normal form in practice",
      "Recognize update anomalies caused by duplication",
      "Choose deliberate denormalization for read performance",
      "Document schema invariants",
    ],
    technologies: ["postgresql", "database", "architecture"],
    whyLearn:
      "A normalized schema prevents contradictory data. Knowing when to denormalize prevents normalization from becoming dogma.",
    officialDocs: [r.postgresDocs],
    youtubeVideo: r.fccSql,
    exercises: [
      "Normalize a denormalized orders table to third normal form",
      "Identify three update anomalies in a sample schema",
      "Design a many-to-many relationship with a join table",
      "Propose one deliberate denormalization and its trade-off",
    ],
    miniProject: {
      title: "Schema Design Review",
      description:
        "Produce a normalized schema for a real application, with an ER diagram, invariants, and a documented denormalization decision.",
      checklist: [
        "Draw the entity relationships",
        "Normalize to at least third normal form",
        "Document invariants",
        "Include one justified denormalization",
        "Explain the trade-offs",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Databases and SQL"],
    useCases: [
      "Designing a new application schema",
      "Fixing inconsistent production data",
      "Reviewing migrations",
    ],
    commonMistakes: [
      "Storing repeated groups in one column",
      "Denormalizing before understanding query patterns",
      "Ignoring many-to-many relationships",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s3-m2-l2",
    title: "Indexes and Query Plans",
    description:
      "Understand how indexes work, when the planner uses them, and how to read a query plan to diagnose slow queries.",
    topics: [
      "B-tree indexes",
      "Composite indexes",
      "Covering indexes",
      "Query plans",
      "Sequential vs index scans",
      "Index trade-offs",
    ],
    objectives: [
      "Create indexes that match real query patterns",
      "Read EXPLAIN and EXPLAIN ANALYZE output",
      "Explain why an index may be ignored",
      "Design a composite index for a multi-column query",
      "Balance read speed against write and storage cost",
    ],
    technologies: ["postgresql", "sql", "performance"],
    whyLearn:
      "Indexes are the highest-leverage database optimization. Reading query plans turns guesswork into evidence.",
    officialDocs: [r.postgresIndexes, r.postgresDocs],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Run EXPLAIN ANALYZE on a slow query",
      "Add an index and compare the plan",
      "Design a composite index for a filter-and-sort query",
      "Find an unused index and explain its cost",
    ],
    miniProject: {
      title: "Query Optimization Report",
      description:
        "Take three slow queries, capture their plans, add or adjust indexes, and document the measured improvement and trade-offs.",
      checklist: [
        "Capture before plans",
        "Explain the bottleneck",
        "Add or adjust indexes",
        "Capture after plans",
        "Document write and storage trade-offs",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Normalization and Schema Design"],
    useCases: [
      "Speeding up list and search endpoints",
      "Diagnosing production latency",
      "Reviewing index bloat",
    ],
    commonMistakes: [
      "Indexing every column",
      "Assuming an index is always used",
      "Ignoring the cost of writes and storage",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s3-m2-l3",
    title: "Transactions, ACID, Isolation and Locks",
    description:
      "Protect multi-step operations with transactions and understand the concurrency guarantees and anomalies behind isolation levels.",
    topics: [
      "Transactions",
      "ACID",
      "Isolation levels",
      "Read anomalies",
      "Locks",
      "Deadlocks",
    ],
    objectives: [
      "Wrap related writes in a transaction",
      "Explain atomicity, consistency, isolation, and durability",
      "Compare read committed, repeatable read, and serializable",
      "Recognize dirty reads, non-repeatable reads, and phantom reads",
      "Diagnose and avoid deadlocks",
    ],
    technologies: ["postgresql", "database", "reliability"],
    whyLearn:
      "Concurrency bugs are among the hardest to reproduce. Transactions and isolation are the tools that make correctness possible under load.",
    officialDocs: [r.postgresTransactions, r.postgresMvcc],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Transfer a value between two rows inside a transaction",
      "Demonstrate a non-repeatable read in two sessions",
      "Create a deadlock and resolve it with consistent lock ordering",
      "Choose an isolation level for a booking workflow",
    ],
    miniProject: {
      title: "Concurrency Lab",
      description:
        "Build a lab with two database sessions demonstrating isolation anomalies, then implement a transaction-based fix for a booking or inventory workflow.",
      checklist: [
        "Demonstrate at least two anomalies",
        "Explain the isolation level used",
        "Implement a correct transaction",
        "Handle a deadlock",
        "Document the guarantees",
      ],
    },
    durationMinutes: 210,
    difficulty: "advanced",
    prerequisites: ["Indexes and Query Plans"],
    useCases: [
      "Payments and inventory updates",
      "Booking and reservation systems",
      "Preventing lost updates",
    ],
    commonMistakes: [
      "Leaving a transaction open while waiting on user input",
      "Assuming the default isolation level prevents every anomaly",
      "Taking locks in inconsistent order",
    ],
    depth: "implement",
  }),
];

const architecture = [
  defineLesson({
    id: "backend-s3-m4-l1",
    title: "Separation of Concerns, Coupling and Cohesion",
    description:
      "Learn the principles that make a backend easy to change: clear responsibilities, low coupling, high cohesion, and explicit boundaries.",
    topics: [
      "Separation of concerns",
      "Modularity",
      "Coupling",
      "Cohesion",
      "Boundaries",
      "Change amplification",
    ],
    objectives: [
      "Identify mixed responsibilities in a module",
      "Measure coupling by counting reasons a module changes",
      "Group related behavior into cohesive modules",
      "Define a boundary between domain and infrastructure",
      "Explain how poor boundaries amplify the cost of change",
    ],
    technologies: ["architecture", "software-engineering"],
    whyLearn:
      "Architecture is mostly about where change goes. Good boundaries keep a small feature from touching ten unrelated files.",
    officialDocs: [r.tsHandbook],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Map the responsibilities of an existing API module",
      "Find three examples of tight coupling",
      "Refactor a mixed module into domain and infrastructure parts",
      "Explain one change that currently touches too many files",
    ],
    miniProject: {
      title: "Responsibility Map",
      description:
        "Create a responsibility map for an existing project, identify coupling hotspots, and propose a boundary refactor.",
      checklist: [
        "List modules and responsibilities",
        "Identify coupling hotspots",
        "Propose a target boundary",
        "Explain the expected benefit",
        "Document the risks",
      ],
    },
    durationMinutes: 150,
    difficulty: "intermediate",
    prerequisites: ["Interfaces, Dependency Injection and Design Patterns"],
    useCases: [
      "Refactoring a growing codebase",
      "Reviewing a design",
      "Planning a modular monolith",
    ],
    commonMistakes: [
      "Confusing cohesion with similarity",
      "Creating layers that only pass data through",
      "Sharing database models across every module",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "backend-s3-m4-l2",
    title: "Layered Architecture and Modular Monolith",
    description:
      "Apply layered architecture and modular-monolith design to a real API, keeping modules independent while deploying as one system.",
    topics: [
      "Layered architecture",
      "Modular monolith",
      "Module boundaries",
      "Public module APIs",
      "Internal implementation hiding",
      "Deployment simplicity",
    ],
    objectives: [
      "Describe the responsibilities of presentation, application, domain, and infrastructure layers",
      "Design a modular monolith with explicit module APIs",
      "Prevent modules from reaching into each other's internals",
      "Explain why a modular monolith is often better than premature microservices",
      "Plan a module extraction path",
    ],
    technologies: ["architecture", "nodejs", "system-design"],
    whyLearn:
      "Most applications should start as a modular monolith. It gives strong boundaries without the operational cost of distributed systems.",
    officialDocs: [r.tsHandbook],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Draw the layers of an existing API",
      "Define public interfaces for two modules",
      "Find a cross-module database access violation",
      "Write a plan for extracting one module later",
    ],
    miniProject: {
      title: "Modular Monolith Blueprint",
      description:
        "Design a modular-monolith blueprint for a multi-feature backend, including modules, public APIs, data ownership, and deployment.",
      checklist: [
        "Define at least four modules",
        "Assign data ownership",
        "Define public module interfaces",
        "Document dependency rules",
        "Explain the deployment model",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Separation of Concerns, Coupling and Cohesion"],
    useCases: [
      "Scaling a codebase without microservices",
      "Organizing a team around modules",
      "Preparing for future service extraction",
    ],
    commonMistakes: [
      "Creating a distributed monolith with microservices",
      "Letting every module query every table",
      "Adding layers without behavior",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s3-m4-l3",
    title: "Refactoring an API into Modules",
    description:
      "Apply the semester's design ideas in a guided refactor: identify boundaries, introduce interfaces, move persistence behind repositories, and keep tests green.",
    topics: [
      "Refactoring strategy",
      "Strangler pattern",
      "Repository extraction",
      "Test coverage",
      "Incremental migration",
      "Regression safety",
    ],
    objectives: [
      "Plan a refactor in small, reversible steps",
      "Use tests as a safety net during restructuring",
      "Extract a repository without changing behavior",
      "Introduce module boundaries incrementally",
      "Document the before and after architecture",
    ],
    technologies: ["architecture", "typescript", "testing"],
    whyLearn:
      "Architecture knowledge only matters if you can apply it safely to an existing codebase. Incremental refactoring is the practical skill.",
    officialDocs: [r.vitest, r.tsHandbook],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Write a refactor plan with five reversible steps",
      "Add characterization tests before moving code",
      "Extract one repository and verify tests still pass",
      "Document the dependency direction before and after",
    ],
    miniProject: {
      title: "Incremental Modular Refactor",
      description:
        "Refactor the semester API into at least three modules with repository boundaries, keeping all tests green throughout.",
      checklist: [
        "Add characterization tests",
        "Extract repositories",
        "Define module public APIs",
        "Keep behavior unchanged",
        "Document the architecture change",
      ],
    },
    durationMinutes: 210,
    difficulty: "advanced",
    prerequisites: ["Layered Architecture and Modular Monolith"],
    useCases: [
      "Modernizing a legacy API",
      "Reducing change amplification",
      "Preparing a codebase for team growth",
    ],
    commonMistakes: [
      "Rewriting everything at once",
      "Refactoring without tests",
      "Changing behavior and structure in the same step",
    ],
    depth: "implement",
  }),
];

const reliability = [
  defineLesson({
    id: "backend-s3-m5-l1",
    title: "Structured Logging and Metrics",
    description:
      "Make production behavior observable with structured logs, correlation IDs, and meaningful metrics instead of scattered console output.",
    topics: [
      "Structured logging",
      "Log levels",
      "Correlation IDs",
      "Metrics",
      "Counters and histograms",
      "Sensitive data handling",
    ],
    objectives: [
      "Emit structured JSON logs with consistent fields",
      "Use log levels deliberately",
      "Propagate a correlation ID through a request",
      "Choose counters, gauges, and histograms for key signals",
      "Avoid logging secrets and personal data",
    ],
    technologies: ["observability", "monitoring", "nodejs"],
    whyLearn:
      "You cannot operate what you cannot see. Structured logs and metrics are the minimum observability for a production backend.",
    officialDocs: [r.nodeLearn, r.owaspCheatsheets],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Replace console.log calls with structured logs",
      "Add a correlation ID to a request pipeline",
      "Define three metrics for an API",
      "Redact sensitive fields from logs",
    ],
    miniProject: {
      title: "Observability Baseline",
      description:
        "Add structured logging, correlation IDs, and three metrics to the semester API, with a short dashboard specification.",
      checklist: [
        "Use JSON logs with consistent fields",
        "Propagate a request ID",
        "Define request-count, latency, and error metrics",
        "Redact sensitive data",
        "Document the signals",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Refactoring an API into Modules"],
    useCases: [
      "Debugging production incidents",
      "Building dashboards and alerts",
      "Auditing sensitive operations",
    ],
    commonMistakes: [
      "Logging entire request bodies with secrets",
      "Using string concatenation instead of structured fields",
      "Creating metrics nobody uses",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s3-m5-l2",
    title: "Health Checks, Error Tracking and Monitoring",
    description:
      "Design health endpoints, capture errors with context, and build monitoring that tells you when users are affected.",
    topics: [
      "Health checks",
      "Readiness and liveness",
      "Error tracking",
      "Alerting",
      "Service-level indicators",
      "Runbooks",
    ],
    objectives: [
      "Design liveness and readiness checks",
      "Capture errors with request context",
      "Distinguish symptoms from causes in monitoring",
      "Define a basic service-level indicator",
      "Write a runbook for a common failure",
    ],
    technologies: ["observability", "monitoring", "reliability"],
    whyLearn:
      "Health checks and error tracking shorten outages. A runbook turns an incident from improvisation into a repeatable response.",
    officialDocs: [r.nodeLearn],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Add liveness and readiness endpoints",
      "Capture an error with a correlation ID",
      "Define one SLI and one alert",
      "Write a runbook for database connection failures",
    ],
    miniProject: {
      title: "Incident Readiness Kit",
      description:
        "Create health checks, error tracking, one alert, and a runbook for the semester API.",
      checklist: [
        "Add liveness and readiness endpoints",
        "Capture errors with context",
        "Define an SLI and alert",
        "Write a runbook",
        "Test the failure path",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Structured Logging and Metrics"],
    useCases: [
      "Kubernetes-style health probes",
      "On-call incident response",
      "Reducing mean time to recovery",
    ],
    commonMistakes: [
      "Making readiness depend on every optional dependency",
      "Alerting on every error instead of user impact",
      "Writing runbooks that only say 'restart the service'",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s3-m5-l3",
    title: "Background Jobs, Retries and Graceful Shutdown",
    description:
      "Move slow work out of the request path, retry safely, and shut down without losing in-flight jobs.",
    topics: [
      "Background jobs",
      "Queues",
      "Retries and backoff",
      "Idempotency",
      "Graceful shutdown",
      "Job observability",
    ],
    objectives: [
      "Identify work that belongs in a background job",
      "Implement retry with exponential backoff",
      "Make a job handler idempotent",
      "Handle shutdown signals without dropping work",
      "Observe queue depth and failure rate",
    ],
    technologies: ["reliability", "nodejs", "observability"],
    whyLearn:
      "Synchronous request handlers should not wait for slow, failure-prone work. Background jobs and safe retries are how reliable systems handle it.",
    officialDocs: [r.nodeLearn],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Move an email send into a background job",
      "Add retry with backoff and a maximum attempt count",
      "Make a job handler idempotent with a deduplication key",
      "Handle SIGTERM and finish in-flight work",
    ],
    miniProject: {
      title: "Reliable Job Worker",
      description:
        "Build a small worker that processes jobs from a queue, retries failures, deduplicates work, and shuts down gracefully.",
      checklist: [
        "Process jobs outside the request path",
        "Retry with backoff",
        "Deduplicate idempotent jobs",
        "Handle SIGTERM",
        "Expose queue metrics",
      ],
    },
    durationMinutes: 210,
    difficulty: "advanced",
    prerequisites: ["Health Checks, Error Tracking and Monitoring"],
    useCases: [
      "Sending email and notifications",
      "Generating reports",
      "Processing uploads and webhooks",
    ],
    commonMistakes: [
      "Retrying non-idempotent work and duplicating effects",
      "Retrying forever without a dead-letter path",
      "Killing the process before in-flight jobs finish",
    ],
    depth: "implement",
  }),
];

const capstone: Capstone = {
  id: "backend-capstone-3",
  title: "Secure Modular Backend",
  description:
    "Integrate advanced TypeScript, database engineering, authentication, backend architecture, and reliability in a secure modular backend with PostgreSQL, observability, and background processing.",
  objectives: [
    "Design type-safe module boundaries",
    "Engineer a reliable PostgreSQL data layer",
    "Implement secure authentication and authorization",
    "Structure the application as a modular monolith",
    "Add logging, metrics, health checks, and background jobs",
  ],
  requiredSkills: [
    "TypeScript",
    "PostgreSQL",
    "Authentication",
    "Authorization",
    "Backend architecture",
    "Observability",
    "Reliability",
  ],
  difficulty: "advanced",
  estimatedHours: 32,
  xp: 800,
  technologies: [
    "typescript",
    "postgresql",
    "security",
    "architecture",
    "observability",
    "reliability",
  ],
  checklist: [
    "Module boundaries and data ownership documented",
    "Type-safe API and persistence boundaries",
    "Schema normalized with appropriate indexes",
    "Transactions protect multi-step writes",
    "Authentication and authorization enforced",
    "Structured logs, metrics, and health checks present",
    "Background job handles retries and graceful shutdown",
    "README and ADRs document the architecture",
  ],
};

export const backendSemester3 = defineSemester({
  id: "backend-semester-3",
  number: 3,
  title: "Databases, Security and Backend Architecture",
  description:
    "A parallel semester where advanced TypeScript, database engineering, authentication, architecture, and reliability mature together. The capstone integrates all five subjects.",
  tagline: "Make the backend secure, structured, and observable",
  icon: Layers,
  color: "#6366F1",
  duration: "6 weeks",
  trackId: "backend-engineering",
  unitLabel: "Semester",
  modules: [
    defineModule(
      "backend-s3-m1",
      "Advanced TypeScript and Software Design",
      "Generics, discriminated unions, type-safe boundaries, dependency injection, design patterns, configuration, and ADRs.",
      ["typescript", "architecture", "software-engineering"],
      advancedTypeScript
    ),
    defineModule(
      "backend-s3-m2",
      "Database Engineering",
      "Normalization, schema design, indexes, query plans, transactions, isolation, locks, and concurrency.",
      ["postgresql", "database", "performance"],
      databaseEngineering
    ),
    defineModule(
      "backend-s3-m3",
      "Authentication and Security",
      "Sessions, cookies, password hashing, JWTs, RBAC, permissions, ownership checks, and OWASP awareness.",
      ["security", "jwt", "rest-api"],
      auth
    ),
    defineModule(
      "backend-s3-m4",
      "Backend Architecture",
      "Separation of concerns, coupling and cohesion, layered architecture, modular monoliths, and incremental refactoring.",
      ["architecture", "system-design", "typescript"],
      architecture
    ),
    defineModule(
      "backend-s3-m5",
      "Reliability and Observability",
      "Structured logging, metrics, health checks, error tracking, background jobs, retries, and graceful shutdown.",
      ["observability", "reliability", "nodejs"],
      reliability
    ),
  ],
  capstone,
});
