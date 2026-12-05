import { Gauge } from "lucide-react";
import type { Capstone } from "@/types";
import {
  defineLesson,
  defineModule,
  defineSemester,
  resources as r,
} from "../builders";

const performance = [
  defineLesson({
    id: "backend-s4-m1-l1",
    title: "Profiling Node.js and the Event Loop",
    description:
      "Measure before optimizing. Learn to profile CPU, inspect the event loop, and find the real bottleneck in a Node.js service.",
    topics: [
      "Profiling",
      "CPU profiles",
      "Event-loop lag",
      "Flame graphs",
      "Benchmarking",
      "Measurement discipline",
    ],
    objectives: [
      "Capture and read a CPU profile",
      "Measure event-loop lag under load",
      "Distinguish CPU-bound from I/O-bound work",
      "Write a reproducible benchmark",
      "Avoid optimizing based on intuition alone",
    ],
    technologies: ["performance", "nodejs", "observability"],
    whyLearn:
      "Performance work without measurement is guessing. Profiling tells you where the time actually goes.",
    officialDocs: [r.nodeLearn],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Profile a CPU-heavy endpoint",
      "Measure event-loop lag with a blocking task",
      "Benchmark two implementations of the same function",
      "Identify the hottest function in a profile",
    ],
    miniProject: {
      title: "Performance Profile Report",
      description:
        "Profile a small API under load, identify the bottleneck, apply one fix, and measure the before-and-after result.",
      checklist: [
        "Capture a baseline profile",
        "Identify the bottleneck",
        "Apply one targeted fix",
        "Measure after the fix",
        "Document the evidence",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Backend Semester 3"],
    useCases: [
      "Diagnosing slow endpoints",
      "Finding event-loop blocking code",
      "Validating performance changes",
    ],
    commonMistakes: [
      "Optimizing without a baseline",
      "Benchmarking with unrealistic data",
      "Confusing CPU time with wall-clock time",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s4-m1-l2",
    title: "Caching Strategies and Database Optimization",
    description:
      "Reduce latency and database load with deliberate caching, query optimization, and invalidation strategies that do not sacrifice correctness.",
    topics: [
      "Cache layers",
      "Cache keys",
      "TTL and invalidation",
      "Read-through and write-through",
      "Query optimization",
      "Cache stampedes",
    ],
    objectives: [
      "Choose where to cache in a request path",
      "Design cache keys and expiry policies",
      "Invalidate cached data correctly",
      "Optimize a query using indexes and projections",
      "Recognize and mitigate a cache stampede",
    ],
    technologies: ["performance", "postgresql", "caching"],
    whyLearn:
      "Caching can make a system ten times faster or ten times more wrong. The engineering is in invalidation and correctness, not in adding Redis.",
    officialDocs: [r.postgresIndexes, r.nodeLearn],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Add an in-memory cache with TTL to a read endpoint",
      "Design an invalidation strategy for an update endpoint",
      "Optimize a query with a covering index",
      "Simulate a cache stampede and add request coalescing",
    ],
    miniProject: {
      title: "Caching and Query Optimization Lab",
      description:
        "Add a cache layer to one endpoint and optimize one SQL query, then measure latency, hit rate, and correctness under updates.",
      checklist: [
        "Measure baseline latency",
        "Add a cache with TTL",
        "Invalidate on writes",
        "Optimize one query",
        "Document hit rate and correctness",
      ],
    },
    durationMinutes: 210,
    difficulty: "advanced",
    prerequisites: ["Profiling Node.js and the Event Loop"],
    useCases: [
      "High-read endpoints",
      "Expensive aggregate queries",
      "Reducing database load",
    ],
    commonMistakes: [
      "Caching without an invalidation plan",
      "Using user-specific data in a shared cache key",
      "Adding a cache before measuring the bottleneck",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s4-m1-l3",
    title: "Memory Management and Load Awareness",
    description:
      "Understand memory growth, leaks, backpressure, and the limits of a single Node.js process under load.",
    topics: [
      "Memory lifecycle",
      "Leaks",
      "Heap snapshots",
      "Backpressure",
      "Concurrency limits",
      "Horizontal scaling awareness",
    ],
    objectives: [
      "Explain how garbage collection affects latency",
      "Capture and inspect a heap snapshot",
      "Identify a common memory leak",
      "Apply backpressure to a stream or queue",
      "Recognize when to scale horizontally",
    ],
    technologies: ["performance", "nodejs", "reliability"],
    whyLearn:
      "Memory problems often appear only in production. Understanding growth and backpressure prevents crashes under real traffic.",
    officialDocs: [r.nodeLearn],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Capture a heap snapshot and find the largest object types",
      "Create and fix a listener leak",
      "Add a concurrency limit to an async worker",
      "Explain how backpressure protects a slow consumer",
    ],
    miniProject: {
      title: "Memory and Load Investigation",
      description:
        "Investigate a simulated memory leak and a load spike, document the evidence, and apply one fix for each.",
      checklist: [
        "Reproduce memory growth",
        "Capture a heap snapshot",
        "Identify the retained object",
        "Apply a fix",
        "Add a concurrency limit or backpressure",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Caching Strategies and Database Optimization"],
    useCases: [
      "Long-running Node services",
      "Streaming and file processing",
      "Preventing out-of-memory crashes",
    ],
    commonMistakes: [
      "Keeping unbounded caches",
      "Ignoring backpressure in streams",
      "Scaling vertically before fixing a leak",
    ],
    depth: "understand",
  }),
];

const reliability = [
  defineLesson({
    id: "backend-s4-m2-l1",
    title: "Timeouts, Retries and Idempotency",
    description:
      "Design calls that fail safely: bounded timeouts, retry policies, idempotency keys, and circuit-breaker awareness.",
    topics: [
      "Timeouts",
      "Retries",
      "Exponential backoff",
      "Jitter",
      "Idempotency keys",
      "Circuit breakers",
    ],
    objectives: [
      "Set timeouts on every external call",
      "Retry only safe or idempotent operations",
      "Add exponential backoff with jitter",
      "Implement an idempotency key for a write operation",
      "Recognize when to stop retrying",
    ],
    technologies: ["reliability", "distributed-systems", "nodejs"],
    whyLearn:
      "Networks fail partially. Timeouts and idempotency prevent a temporary failure from becoming duplicated data or a hung request.",
    officialDocs: [r.nodeLearn],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Add a timeout to an HTTP client call",
      "Implement retry with backoff and jitter",
      "Add an idempotency key to a payment-like endpoint",
      "Simulate a slow dependency and verify the timeout",
    ],
    miniProject: {
      title: "Resilient Client Library",
      description:
        "Build a small client wrapper with timeouts, bounded retries, jitter, and idempotency support, then test it against a flaky server.",
      checklist: [
        "Set a timeout on every call",
        "Retry with backoff and jitter",
        "Cap attempts",
        "Support an idempotency key",
        "Test success, timeout, and retry paths",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Backend Semester 3"],
    useCases: [
      "Calling third-party APIs",
      "Service-to-service communication",
      "Payment and order workflows",
    ],
    commonMistakes: [
      "Retrying non-idempotent writes",
      "Using a fixed retry delay without jitter",
      "Setting no timeout and waiting forever",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s4-m2-l2",
    title: "Race Conditions, Locks and Consistency",
    description:
      "Recognize concurrency hazards in application and database code, and choose the right coordination mechanism.",
    topics: [
      "Race conditions",
      "Lost updates",
      "Optimistic and pessimistic locking",
      "Database constraints",
      "Distributed locks awareness",
      "Consistency trade-offs",
    ],
    objectives: [
      "Identify a lost-update race condition",
      "Use a database constraint as a correctness backstop",
      "Choose optimistic or pessimistic locking",
      "Explain the limits of an in-process lock",
      "Recognize when distributed coordination is required",
    ],
    technologies: ["reliability", "postgresql", "distributed-systems"],
    whyLearn:
      "Concurrency bugs are intermittent and expensive. The right lock or constraint is often simpler than an application-level workaround.",
    officialDocs: [r.postgresMvcc, r.postgresTransactions],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Reproduce a lost update with two concurrent requests",
      "Fix it with optimistic concurrency",
      "Fix it with a database constraint",
      "Explain why an in-memory lock fails across processes",
    ],
    miniProject: {
      title: "Concurrency Correctness Lab",
      description:
        "Build a concurrent update scenario, reproduce the race, and implement two correct solutions with tests.",
      checklist: [
        "Reproduce the race",
        "Implement optimistic locking",
        "Add a database constraint",
        "Test under concurrency",
        "Document the trade-offs",
      ],
    },
    durationMinutes: 210,
    difficulty: "expert",
    prerequisites: ["Timeouts, Retries and Idempotency"],
    useCases: [
      "Inventory and booking systems",
      "Balance and quota updates",
      "Distributed job claiming",
    ],
    commonMistakes: [
      "Assuming a single Node process equals a single writer",
      "Using an in-process lock across multiple instances",
      "Ignoring database isolation behavior",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "backend-s4-m2-l3",
    title: "Graceful Degradation and Failure Handling",
    description:
      "Keep the system useful when dependencies fail. Learn fallbacks, bulkheads, circuit breakers, and clear failure modes.",
    topics: [
      "Failure modes",
      "Graceful degradation",
      "Bulkheads",
      "Circuit breakers",
      "Fallback strategies",
      "Dead-letter queues",
    ],
    objectives: [
      "Identify critical vs optional dependencies",
      "Design a fallback for a non-critical feature",
      "Isolate failures with a bulkhead",
      "Explain circuit-breaker states",
      "Route permanently failing work to a dead-letter queue",
    ],
    technologies: ["reliability", "distributed-systems", "observability"],
    whyLearn:
      "Production systems fail partially. Graceful degradation keeps the core product usable while the team investigates.",
    officialDocs: [r.nodeLearn],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Add a fallback for a recommendation service",
      "Implement a simple circuit breaker",
      "Isolate a slow dependency with a bulkhead",
      "Move failed jobs to a dead-letter queue",
    ],
    miniProject: {
      title: "Failure Mode Playbook",
      description:
        "Create a failure-mode playbook for an API, implement two degradation strategies, and test them by injecting dependency failures.",
      checklist: [
        "List critical and optional dependencies",
        "Implement a fallback",
        "Add a circuit breaker or bulkhead",
        "Add a dead-letter path",
        "Test each failure mode",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Race Conditions, Locks and Consistency"],
    useCases: [
      "Third-party service outages",
      "Recommendation and personalization features",
      "Background job failure handling",
    ],
    commonMistakes: [
      "Failing the whole request for an optional feature",
      "Retrying into an already failing dependency",
      "Dropping failed jobs silently",
    ],
    depth: "understand",
  }),
];

const deployment = [
  defineLesson({
    id: "backend-s4-m3-l1",
    title: "Linux, Processes and Services",
    description:
      "Run a Node.js service on Linux with confidence: processes, signals, environment variables, logs, and service supervision.",
    topics: [
      "Linux fundamentals",
      "Processes",
      "Signals",
      "Services",
      "Environment variables",
      "Logs",
    ],
    objectives: [
      "Inspect and manage processes on Linux",
      "Send SIGTERM and handle it in a Node.js service",
      "Run a service under a process supervisor",
      "Configure environment variables for a deployment",
      "Locate and read service logs",
    ],
    technologies: ["linux", "deployment", "nodejs"],
    whyLearn:
      "Deployment is where code meets the operating system. Process and service knowledge is essential when something fails at 2 a.m.",
    officialDocs: [r.linuxCommandLine, r.nodeLearn],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Start a Node service and inspect it with ps",
      "Send SIGTERM and verify graceful shutdown",
      "Run the service under a supervisor",
      "Read logs and find a startup error",
    ],
    miniProject: {
      title: "Linux Service Deployment",
      description:
        "Deploy a Node.js service on a Linux host with a supervisor, environment configuration, logging, and graceful shutdown.",
      checklist: [
        "Create a service definition",
        "Configure environment variables",
        "Write logs to a known location",
        "Handle SIGTERM",
        "Verify restart behavior",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Backend Semester 3"],
    useCases: [
      "Deploying to a VPS or cloud VM",
      "Debugging process crashes",
      "Running long-lived workers",
    ],
    commonMistakes: [
      "Using SIGKILL before SIGTERM",
      "Running as root unnecessarily",
      "Ignoring log rotation",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s4-m3-l2",
    title: "Docker Fundamentals",
    description:
      "Package a backend service into a reproducible container image and run it with the right configuration and health checks.",
    topics: [
      "Images and containers",
      "Dockerfile",
      "Build context",
      "Multi-stage builds",
      "Environment configuration",
      "Health checks",
    ],
    objectives: [
      "Write a Dockerfile for a Node.js service",
      "Use a multi-stage build to keep the image small",
      "Pass configuration through environment variables",
      "Add a health check",
      "Run the container and inspect logs",
    ],
    technologies: ["docker", "deployment", "nodejs"],
    whyLearn:
      "Containers make deployments reproducible. A good Dockerfile is a contract between development and production.",
    officialDocs: [r.dockerDocs],
    youtubeVideo: r.fccDocker,
    exercises: [
      "Write a Dockerfile for the semester API",
      "Convert it to a multi-stage build",
      "Add a health check",
      "Run the container with environment variables",
    ],
    miniProject: {
      title: "Production Docker Image",
      description:
        "Package the semester API into a small, secure, multi-stage Docker image with a health check and documented run command.",
      checklist: [
        "Use a multi-stage build",
        "Run as a non-root user",
        "Exclude development dependencies",
        "Add a health check",
        "Document the run command",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Linux, Processes and Services"],
    useCases: [
      "Reproducible deployments",
      "Local production-like environments",
      "CI/CD build artifacts",
    ],
    commonMistakes: [
      "Copying node_modules into the image",
      "Running as root",
      "Putting secrets in the Dockerfile",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s4-m3-l3",
    title: "CI/CD and Environment Separation",
    description:
      "Automate checks and deployments. Separate development, staging, and production configuration while keeping the pipeline trustworthy.",
    topics: [
      "CI/CD concepts",
      "Build and test pipelines",
      "Environment separation",
      "Deployment strategies",
      "Rollbacks",
      "Pipeline security",
    ],
    objectives: [
      "Create a pipeline that installs, tests, and builds",
      "Separate environment-specific configuration",
      "Require checks before deployment",
      "Plan a rollback strategy",
      "Keep secrets out of pipeline logs",
    ],
    technologies: ["cicd", "deployment", "testing"],
    whyLearn:
      "Manual deployment does not scale and is error-prone. A trustworthy pipeline is how teams ship frequently without breaking production.",
    officialDocs: [r.githubActions, r.dockerDocs],
    youtubeVideo: r.fccDocker,
    exercises: [
      "Create a CI workflow that runs typecheck and tests",
      "Add a build step for the Docker image",
      "Define staging and production environment variables",
      "Write a rollback procedure",
    ],
    miniProject: {
      title: "CI/CD Pipeline",
      description:
        "Build a GitHub Actions pipeline for the semester API that typechecks, tests, builds an image, and documents staging and production deployment.",
      checklist: [
        "Run typecheck and tests on every push",
        "Build the image",
        "Separate environment configuration",
        "Document deployment steps",
        "Document rollback",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Docker Fundamentals"],
    useCases: [
      "Automated quality gates",
      "Repeatable releases",
      "Safe rollbacks",
    ],
    commonMistakes: [
      "Deploying without tests",
      "Using production secrets in pull-request workflows",
      "Having no rollback plan",
    ],
    depth: "implement",
  }),
];

const security = [
  defineLesson({
    id: "backend-s4-m4-l1",
    title: "OWASP Top 10 and Input Validation",
    description:
      "Understand the most common web security risks and build validation that treats every request as hostile.",
    topics: [
      "OWASP Top 10",
      "Broken access control",
      "Injection",
      "Security misconfiguration",
      "Input validation",
      "Secure defaults",
    ],
    objectives: [
      "Map the OWASP Top 10 to backend code",
      "Validate input at every boundary",
      "Apply allowlist validation",
      "Recognize broken access control",
      "Choose secure defaults for configuration",
    ],
    technologies: ["security", "owasp", "rest-api"],
    whyLearn:
      "Most breaches exploit known, preventable classes of bugs. OWASP awareness turns security from a vague concern into concrete checks.",
    officialDocs: [r.owaspTop10, r.owaspCheatsheets],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Map five OWASP risks to your API",
      "Write allowlist validation for a query parameter",
      "Find an access-control flaw in a sample handler",
      "Harden a default configuration",
    ],
    miniProject: {
      title: "Security Review Checklist",
      description:
        "Create a security review checklist for the semester API and apply it to at least five endpoints.",
      checklist: [
        "Cover the OWASP Top 10",
        "Include validation checks",
        "Include access-control checks",
        "Include secure configuration",
        "Record findings and fixes",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Backend Semester 3"],
    useCases: [
      "Security reviews",
      "Threat modeling a new feature",
      "Hardening an API before launch",
    ],
    commonMistakes: [
      "Validating only the body",
      "Trusting client-side validation",
      "Leaving debug configuration enabled in production",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "backend-s4-m4-l2",
    title: "SQL Injection, XSS and CSRF",
    description:
      "Understand three classic vulnerability classes, how they appear in real code, and the concrete defenses that prevent them.",
    topics: [
      "SQL injection",
      "Parameterized queries",
      "XSS awareness",
      "Output encoding",
      "CSRF",
      "SameSite cookies",
    ],
    objectives: [
      "Explain how SQL injection works",
      "Use parameterized queries everywhere",
      "Recognize stored and reflected XSS",
      "Apply output encoding and content security headers",
      "Protect cookie-based auth from CSRF",
    ],
    technologies: ["security", "sql", "http"],
    whyLearn:
      "These vulnerabilities are old, well-understood, and still common. Knowing the defense is a baseline professional skill.",
    officialDocs: [r.owaspTop10, r.owaspCheatsheets],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Exploit a deliberately vulnerable SQL query in a local lab",
      "Rewrite it with parameterized queries",
      "Identify an XSS sink in a sample response",
      "Add SameSite and CSRF protection to a cookie-based flow",
    ],
    miniProject: {
      title: "Injection Defense Lab",
      description:
        "Build a local lab demonstrating SQL injection and XSS, then implement and test the defenses.",
      checklist: [
        "Demonstrate the vulnerability",
        "Implement parameterized queries",
        "Encode untrusted output",
        "Add CSRF protection",
        "Document the before and after",
      ],
    },
    durationMinutes: 210,
    difficulty: "advanced",
    prerequisites: ["OWASP Top 10 and Input Validation"],
    useCases: [
      "Reviewing database access code",
      "Securing cookie-based authentication",
      "Building a security training lab",
    ],
    commonMistakes: [
      "Concatenating SQL strings",
      "Sanitizing instead of parameterizing",
      "Assuming JSON responses are immune to XSS",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s4-m4-l3",
    title: "Secrets Management and Rate Limiting",
    description:
      "Protect credentials and abuse-prone endpoints with secret management, rotation, and layered rate limits.",
    topics: [
      "Secrets management",
      "Environment separation",
      "Rotation",
      "Rate limiting",
      "Quotas",
      "Abuse prevention",
    ],
    objectives: [
      "Store secrets outside source control",
      "Separate secrets by environment",
      "Plan a rotation procedure",
      "Implement rate limiting per user or IP",
      "Choose limits that protect without harming legitimate users",
    ],
    technologies: ["security", "deployment", "reliability"],
    whyLearn:
      "Leaked secrets and unthrottled endpoints are common production incidents. Both are preventable with simple, deliberate controls.",
    officialDocs: [r.owaspCheatsheets, r.nodeLearn],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Move a hardcoded secret into a secret store or environment variable",
      "Write a rotation checklist",
      "Add rate limiting to a login endpoint",
      "Test the limit and the error response",
    ],
    miniProject: {
      title: "Secrets and Abuse Protection Plan",
      description:
        "Create a secrets-management and rate-limiting plan for the semester API, implement rate limits on two endpoints, and document rotation.",
      checklist: [
        "Remove secrets from source",
        "Separate environments",
        "Document rotation",
        "Implement rate limits",
        "Test the limit response",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["SQL Injection, XSS and CSRF"],
    useCases: [
      "Protecting API keys and database credentials",
      "Login and password-reset endpoints",
      "Preventing scraping and abuse",
    ],
    commonMistakes: [
      "Committing .env files",
      "Using one shared secret across environments",
      "Rate limiting only by IP behind a proxy",
    ],
    depth: "implement",
  }),
];

const capstone: Capstone = {
  id: "backend-capstone-4",
  title: "Production-Oriented Backend",
  description:
    "Take the modular backend into production: profile and optimize it, make it resilient, package it with Docker, automate CI/CD, and harden its security.",
  objectives: [
    "Measure and improve performance with evidence",
    "Handle failure with timeouts, retries, and degradation",
    "Deploy the service with Linux, Docker, and CI/CD",
    "Harden the API against common security risks",
    "Document operations, security, and rollback procedures",
  ],
  requiredSkills: [
    "Performance engineering",
    "Reliability",
    "Linux",
    "Docker",
    "CI/CD",
    "Security",
    "Observability",
  ],
  difficulty: "expert",
  estimatedHours: 40,
  xp: 1000,
  technologies: [
    "performance",
    "reliability",
    "docker",
    "cicd",
    "security",
    "observability",
  ],
  checklist: [
    "Performance baseline and one measured optimization",
    "Timeouts, retries, and a degradation strategy",
    "Docker image builds and runs with a health check",
    "CI pipeline runs typecheck, tests, and build",
    "Security checklist applied to all endpoints",
    "Secrets and rate limits configured",
    "Runbook, rollback, and architecture docs complete",
  ],
};

export const backendSemester4 = defineSemester({
  id: "backend-semester-4",
  number: 4,
  title: "Production Reliability, Performance and Deployment",
  description:
    "A parallel production semester: performance, reliability, deployment, and security are studied together because production failures rarely respect subject boundaries.",
  tagline: "Operate the system under real-world pressure",
  icon: Gauge,
  color: "#F59E0B",
  duration: "6 weeks",
  trackId: "backend-engineering",
  unitLabel: "Semester",
  modules: [
    defineModule(
      "backend-s4-m1",
      "Performance Engineering",
      "Profiling, event-loop analysis, caching, database optimization, memory management, and load awareness.",
      ["performance", "nodejs", "observability"],
      performance
    ),
    defineModule(
      "backend-s4-m2",
      "Reliability and Distributed Systems",
      "Timeouts, retries, idempotency, race conditions, locks, consistency, graceful degradation, and failure handling.",
      ["reliability", "distributed-systems", "postgresql"],
      reliability
    ),
    defineModule(
      "backend-s4-m3",
      "Deployment and Operations",
      "Linux, processes, services, Docker, CI/CD, environment separation, deployment strategies, and rollbacks.",
      ["linux", "docker", "cicd", "deployment"],
      deployment
    ),
    defineModule(
      "backend-s4-m4",
      "Security Engineering",
      "OWASP Top 10, input validation, SQL injection, XSS, CSRF, secrets management, and rate limiting.",
      ["security", "owasp", "rest-api"],
      security
    ),
  ],
  capstone,
});
