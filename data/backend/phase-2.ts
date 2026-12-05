import type { Capstone } from "@/types";
import { defineLesson, resources as r } from "../builders";

export const networking = [
  defineLesson({
    id: "backend-s2-m2-l1",
    title: "Client-Server, DNS, IP and Ports",
    description:
      "Understand what actually happens between a browser and a backend service: name resolution, addressing, ports, and the client-server request path.",
    topics: [
      "Client-server architecture",
      "DNS overview",
      "IP addresses",
      "Ports",
      "Request path",
      "Local development networking",
    ],
    objectives: [
      "Trace a request from a URL to a server process",
      "Explain the roles of DNS, IP addresses, and ports",
      "Use localhost, loopback, and private addresses correctly",
      "Inspect DNS resolution and open ports on your machine",
      "Describe why reverse proxies and load balancers exist",
    ],
    technologies: ["http", "networking"],
    whyLearn:
      "When an API is unreachable, the cause may be DNS, a port, a firewall, or the application. Networking fundamentals tell you where to look first.",
    officialDocs: [r.httpMdn, r.nodeLearn],
    youtubeVideo: r.husseinNasser,
    readings: [
      {
        label: "MDN — What is a URL?",
        url: "https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Web_mechanics/What_is_a_URL",
      },
    ],
    exercises: [
      "Resolve three domain names and record their IP addresses",
      "Start a local server on a chosen port and connect to it with curl",
      "Explain why two services cannot bind the same port on the same interface",
      "Draw the request path for a browser calling a local API",
    ],
    miniProject: {
      title: "Request Path Map",
      description:
        "Create a diagram and a short write-up that traces a request from a browser to a local Node.js server, including DNS, IP, port, and process boundaries.",
      checklist: [
        "Include DNS resolution",
        "Include IP and port selection",
        "Include the local server process",
        "Explain what happens when the port is already in use",
        "Add one note about reverse proxies",
      ],
    },
    durationMinutes: 180,
    difficulty: "beginner",
    prerequisites: ["Backend Phase 1"],
    useCases: [
      "Diagnosing connection refused and DNS errors",
      "Choosing ports for local services",
      "Understanding load balancers and reverse proxies",
    ],
    commonMistakes: [
      "Confusing a hostname with an IP address",
      "Assuming localhost is reachable from another machine",
      "Ignoring firewall rules when a service is unreachable",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "backend-s2-m2-l2",
    title: "TCP, TLS and HTTPS",
    description:
      "Learn the transport and security layer beneath HTTP: reliable byte streams, the TLS handshake, certificates, and what HTTPS actually protects.",
    topics: [
      "TCP basics",
      "Reliable delivery",
      "TLS handshake",
      "Certificates",
      "HTTPS",
      "Secure local development",
    ],
    objectives: [
      "Explain why HTTP uses TCP as a reliable transport",
      "Describe the purpose of the TLS handshake",
      "Explain what a certificate proves and what it does not",
      "Recognize mixed content and insecure transport",
      "Use curl to inspect TLS connection details",
    ],
    technologies: ["http", "security", "networking"],
    whyLearn:
      "Authentication tokens and passwords are only as safe as the transport carrying them. HTTPS is a baseline production requirement.",
    officialDocs: [r.httpMdn, r.owaspCheatsheets],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Use curl -v to inspect the TLS handshake for a public HTTPS endpoint",
      "List the certificate issuer and expiry for two domains",
      "Explain why HTTPS does not make a vulnerable application secure",
      "Describe what happens when a certificate is expired or mismatched",
    ],
    miniProject: {
      title: "Transport Security Checklist",
      description:
        "Produce a practical checklist for securing HTTP traffic in a Node.js service, including TLS termination, redirects, HSTS, and local development certificates.",
      checklist: [
        "Cover TLS termination options",
        "Include HTTP-to-HTTPS redirects",
        "Explain HSTS",
        "Include a local development certificate approach",
        "Document one common misconfiguration",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Client-Server, DNS, IP and Ports"],
    useCases: [
      "Deploying an API behind a reverse proxy",
      "Protecting credentials in transit",
      "Debugging certificate errors",
    ],
    commonMistakes: [
      "Assuming HTTPS fixes injection or authorization bugs",
      "Disabling certificate verification to make an error go away",
      "Serving mixed HTTP and HTTPS content",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "backend-s2-m2-l3",
    title: "HTTP Requests, Responses, Methods and Status Codes",
    description:
      "Learn the grammar of HTTP: requests, responses, methods, status codes, and how to choose semantics that clients and intermediaries understand.",
    topics: [
      "Request and response",
      "HTTP methods",
      "Status codes",
      "Idempotency",
      "Safe methods",
      "Error semantics",
    ],
    objectives: [
      "Read a raw HTTP request and response",
      "Choose GET, POST, PUT, PATCH, and DELETE deliberately",
      "Select accurate 2xx, 3xx, 4xx, and 5xx status codes",
      "Explain safe and idempotent methods",
      "Avoid leaking implementation details through error responses",
    ],
    technologies: ["http", "rest-api"],
    whyLearn:
      "Correct HTTP semantics make APIs predictable, cacheable, and easier to debug. Incorrect status codes force every client to guess.",
    officialDocs: [r.httpMethods, r.httpStatus, r.httpMdn],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Map ten common API actions to methods and status codes",
      "Inspect a real request and response with curl -i",
      "Explain why PUT should be idempotent and POST usually is not",
      "Rewrite a vague 200-with-error response into proper status codes",
    ],
    miniProject: {
      title: "HTTP Semantics Reference",
      description:
        "Build a concise reference table for the methods and status codes your API will use, including when each is appropriate and one anti-pattern to avoid.",
      checklist: [
        "Cover all common methods",
        "Cover 200, 201, 204, 400, 401, 403, 404, 409, 422, 429, and 500",
        "Include idempotency notes",
        "Include one example request per method",
        "Document the error response shape",
      ],
    },
    durationMinutes: 180,
    difficulty: "beginner",
    prerequisites: ["TCP, TLS and HTTPS"],
    useCases: [
      "Designing predictable REST endpoints",
      "Debugging client retries and caching",
      "Writing API documentation",
    ],
    commonMistakes: [
      "Returning 200 for every response, including errors",
      "Using GET for state-changing operations",
      "Returning 500 for validation errors",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s2-m2-l4",
    title: "Headers, Cookies, Content Types and Request Lifecycle",
    description:
      "Understand the metadata of HTTP: headers, cookies, content negotiation, caching, CORS, and the lifecycle of a request through a Node.js service.",
    topics: [
      "Headers",
      "Cookies",
      "Content types",
      "Content negotiation",
      "Caching",
      "CORS",
      "Request lifecycle",
    ],
    objectives: [
      "Read and set common request and response headers",
      "Explain how cookies are scoped, secured, and sent",
      "Choose correct Content-Type and Accept values",
      "Describe cache-control and conditional requests",
      "Explain why CORS is enforced by browsers and how to configure it",
    ],
    technologies: ["http", "rest-api", "security"],
    whyLearn:
      "Most API integration bugs are header, cookie, or content-type bugs. Understanding the metadata layer prevents mysterious client failures.",
    officialDocs: [r.httpHeaders, r.httpCookies, r.httpCaching, r.mdnCors],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Send JSON and form data with curl and compare the headers",
      "Inspect Set-Cookie and explain HttpOnly, Secure, and SameSite",
      "Add Cache-Control to a static response and observe a conditional request",
      "Reproduce and fix a CORS preflight failure",
    ],
    miniProject: {
      title: "HTTP Metadata Inspector",
      description:
        "Build a small Node.js server that echoes request headers and cookies and returns a JSON explanation of the important metadata it received.",
      checklist: [
        "Parse and display request headers",
        "Parse cookies safely",
        "Return a JSON response with the correct content type",
        "Handle a CORS preflight request",
        "Document one security-relevant header",
      ],
    },
    durationMinutes: 240,
    difficulty: "intermediate",
    prerequisites: ["HTTP Requests, Responses, Methods and Status Codes"],
    useCases: [
      "Debugging authentication cookies",
      "Serving JSON and file downloads correctly",
      "Configuring a browser-facing API",
    ],
    commonMistakes: [
      "Storing sensitive data in non-HttpOnly cookies",
      "Forgetting the JSON content type",
      "Treating CORS as server-side authorization",
    ],
    depth: "implement",
  }),
];

export const restDesign = [
  defineLesson({
    id: "backend-s2-m3-l1",
    title: "Resources, Endpoints and Routing",
    description:
      "Design APIs around resources rather than remote procedure calls. Learn route structure, naming, nesting, and the difference between a good and a merely working endpoint.",
    topics: [
      "Resources",
      "Endpoint naming",
      "Routing",
      "Nested resources",
      "Route parameters",
      "API surface design",
    ],
    objectives: [
      "Model a domain as a set of resources and relationships",
      "Name endpoints consistently with nouns and HTTP methods",
      "Choose when to nest resources and when to avoid it",
      "Design route parameters and query parameters",
      "Identify endpoints that should be actions instead of resources",
    ],
    technologies: ["rest-api", "http", "nodejs"],
    whyLearn:
      "API shape is a long-lived contract. A clear resource model reduces client complexity and makes the backend easier to evolve.",
    officialDocs: [r.restGuidelines, r.httpMdn],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Model users, projects, and tasks as resources",
      "Write the endpoint table for CRUD operations",
      "Decide whether /users/:id/tasks should be nested or filtered",
      "Rename three RPC-style endpoints into resource-oriented ones",
    ],
    miniProject: {
      title: "Resource Model and Route Table",
      description:
        "Produce a resource model and complete route table for a small project-management API, including methods, paths, request bodies, and responses.",
      checklist: [
        "List every resource and relationship",
        "Define CRUD routes",
        "Use consistent plural nouns",
        "Document query parameters",
        "Identify one action endpoint and justify it",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Headers, Cookies, Content Types and Request Lifecycle"],
    useCases: [
      "Designing a new public or internal API",
      "Reviewing an inconsistent API surface",
      "Generating client SDKs from a stable contract",
    ],
    commonMistakes: [
      "Putting verbs in URLs",
      "Nesting resources more than two levels deep",
      "Using different naming conventions across endpoints",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s2-m3-l2",
    title: "Controllers, Services and Middleware",
    description:
      "Structure an API so HTTP concerns, business rules, and cross-cutting behavior stay separate. Build a request pipeline you can reason about.",
    topics: [
      "Controllers",
      "Services",
      "Middleware",
      "Request pipeline",
      "Dependency direction",
      "Error middleware",
    ],
    objectives: [
      "Separate parsing and HTTP concerns from domain logic",
      "Write controllers that delegate to services",
      "Implement middleware for logging, authentication, and errors",
      "Explain the order of middleware execution",
      "Keep domain code independent of the HTTP framework",
    ],
    technologies: ["rest-api", "nodejs", "architecture"],
    whyLearn:
      "A controller that contains SQL, business rules, and response formatting is impossible to test and reuse. Layering is the first step toward maintainable backend code.",
    officialDocs: [r.nodeLearn, r.restGuidelines],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Refactor a monolithic route handler into controller, service, and repository functions",
      "Add request logging middleware",
      "Add a centralized error-handling middleware",
      "Write a unit test for the service without starting an HTTP server",
    ],
    miniProject: {
      title: "Layered API Skeleton",
      description:
        "Build an API skeleton with routes, controllers, services, a repository interface, and error middleware for a single resource.",
      checklist: [
        "Keep HTTP types out of the service layer",
        "Use dependency injection for the repository",
        "Add logging middleware",
        "Add centralized error handling",
        "Test the service independently",
      ],
    },
    durationMinutes: 240,
    difficulty: "intermediate",
    prerequisites: ["Resources, Endpoints and Routing"],
    useCases: [
      "Building a maintainable REST API",
      "Testing business logic without HTTP",
      "Reusing domain services from background jobs",
    ],
    commonMistakes: [
      "Putting database queries directly in controllers",
      "Throwing raw strings instead of structured errors",
      "Registering error middleware in the wrong order",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s2-m3-l3",
    title: "Validation, Error Handling and API Contracts",
    description:
      "Treat every request as untrusted input. Validate at the boundary, return consistent errors, and document the contract clients can rely on.",
    topics: [
      "Input validation",
      "Schema validation",
      "Error shapes",
      "HTTP status mapping",
      "API contracts",
      "Backward compatibility",
    ],
    objectives: [
      "Validate body, query, and route parameters",
      "Return a consistent error envelope with actionable details",
      "Map domain errors to HTTP status codes",
      "Document request and response schemas",
      "Identify breaking vs non-breaking API changes",
    ],
    technologies: ["rest-api", "security", "typescript"],
    whyLearn:
      "Validation is the boundary between untrusted input and trusted domain logic. Consistent errors make clients easier to build and incidents easier to diagnose.",
    officialDocs: [r.owaspCheatsheets, r.restGuidelines],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Write a validator for a create-user request",
      "Define an error envelope with code, message, and details",
      "Map validation, not-found, conflict, and internal errors to status codes",
      "Identify three breaking changes in a sample API diff",
    ],
    miniProject: {
      title: "Validated API Contract",
      description:
        "Create a contract document and a runtime validator for one resource, including success responses and every expected error case.",
      checklist: [
        "Validate all input sources",
        "Use a consistent error envelope",
        "Document every status code",
        "Include at least five invalid request examples",
        "Add tests for validation failures",
      ],
    },
    durationMinutes: 240,
    difficulty: "intermediate",
    prerequisites: ["Controllers, Services and Middleware"],
    useCases: [
      "Preventing malformed data from reaching the database",
      "Building reliable client error handling",
      "Evolving an API without breaking consumers",
    ],
    commonMistakes: [
      "Validating only the body and ignoring query parameters",
      "Returning stack traces to clients",
      "Changing response shapes without versioning or notice",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s2-m3-l4",
    title: "Pagination, Filtering and API Versioning",
    description:
      "Design APIs that stay fast and predictable as data grows. Learn pagination strategies, filtering conventions, sorting, and versioning.",
    topics: [
      "Offset pagination",
      "Cursor pagination",
      "Filtering",
      "Sorting",
      "API versioning",
      "Deprecation",
    ],
    objectives: [
      "Choose between offset and cursor pagination",
      "Design consistent filter and sort query parameters",
      "Return pagination metadata that clients can use",
      "Compare URI, header, and media-type versioning",
      "Plan a deprecation path for an old API version",
    ],
    technologies: ["rest-api", "postgresql", "architecture"],
    whyLearn:
      "Unbounded list endpoints are a production incident waiting to happen. Pagination and versioning are how APIs survive real data growth.",
    officialDocs: [r.restGuidelines, r.postgresDocs],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Implement offset pagination with limit and page parameters",
      "Design a cursor pagination response for a timestamp-ordered feed",
      "Add filtering by status and sorting by createdAt",
      "Write a deprecation notice for a v1 endpoint",
    ],
    miniProject: {
      title: "Scalable List Endpoint",
      description:
        "Build a list endpoint with pagination, filtering, sorting, and a documented response envelope, then test it with a large seed dataset.",
      checklist: [
        "Support limit and cursor or page parameters",
        "Return next-page metadata",
        "Validate filter and sort inputs",
        "Document default and maximum limits",
        "Test behavior at the boundaries",
      ],
    },
    durationMinutes: 240,
    difficulty: "advanced",
    prerequisites: ["Validation, Error Handling and API Contracts"],
    useCases: [
      "Feeds, search results, and admin tables",
      "Public APIs with long-lived consumers",
      "Preventing expensive unbounded queries",
    ],
    commonMistakes: [
      "Returning every row by default",
      "Using offset pagination for fast-changing feeds",
      "Breaking clients without a version or deprecation window",
    ],
    depth: "implement",
  }),
];

export const auth = [
  defineLesson({
    id: "backend-s3-m3-l1",
    title: "Authentication vs Authorization, Sessions and Cookies",
    description:
      "Clarify the difference between proving identity and granting permission, then implement the session-and-cookie model that many production applications still use.",
    topics: [
      "Authentication vs authorization",
      "Sessions",
      "Cookies",
      "Session stores",
      "Logout and expiry",
      "CSRF awareness",
    ],
    objectives: [
      "Distinguish authentication from authorization",
      "Explain how a server-side session works",
      "Set secure, HttpOnly, SameSite cookies",
      "Invalidate sessions on logout and expiry",
      "Recognize the CSRF risk of cookie-based auth",
    ],
    technologies: ["security", "http", "nodejs"],
    whyLearn:
      "Most access-control bugs come from confusing identity with permission. Sessions are also the clearest way to understand stateful auth.",
    officialDocs: [r.owaspCheatsheets, r.httpCookies],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Implement a session store and login/logout flow",
      "Set a session cookie with HttpOnly, Secure, and SameSite",
      "Expire a session server-side and verify the client is logged out",
      "Explain how CSRF applies to cookie-based sessions",
    ],
    miniProject: {
      title: "Session-Based Auth Flow",
      description:
        "Build a small login, logout, and protected-profile flow using server-side sessions and secure cookies.",
      checklist: [
        "Store sessions server-side",
        "Set secure cookie attributes",
        "Rotate the session ID after login",
        "Invalidate the session on logout",
        "Add a protected route",
      ],
    },
    durationMinutes: 240,
    difficulty: "intermediate",
    prerequisites: ["Pagination, Filtering and API Versioning"],
    useCases: [
      "Server-rendered applications",
      "Admin dashboards",
      "Services that need immediate session revocation",
    ],
    commonMistakes: [
      "Storing the whole user object in a cookie",
      "Forgetting HttpOnly and exposing the cookie to JavaScript",
      "Keeping sessions valid after logout",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s3-m3-l2",
    title: "Password Hashing and Secure Credential Storage",
    description:
      "Store passwords in a way that survives a database breach. Learn salting, adaptive hashing, timing considerations, and credential-handling hygiene.",
    topics: [
      "Password hashing",
      "Salting",
      "Adaptive hashing",
      "Argon2 and bcrypt",
      "Timing attacks",
      "Credential hygiene",
    ],
    objectives: [
      "Explain why passwords must be hashed, not encrypted",
      "Use a modern adaptive password-hashing algorithm",
      "Explain the role of a unique salt",
      "Compare Argon2 and bcrypt at a practical level",
      "Avoid leaking whether an email or password was wrong",
    ],
    technologies: ["security", "nodejs"],
    whyLearn:
      "Password storage is one of the few security decisions that cannot be fixed after a breach. Getting it right is non-negotiable.",
    officialDocs: [r.owaspCheatsheets],
    youtubeVideo: r.husseinNasser,
    readings: [
      {
        label: "OWASP — Password Storage Cheat Sheet",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html",
      },
    ],
    exercises: [
      "Hash and verify a password with a modern library",
      "Inspect the hash format and identify the algorithm parameters",
      "Explain why two identical passwords produce different hashes",
      "Write a login response that does not reveal which field was wrong",
    ],
    miniProject: {
      title: "Credential Storage Module",
      description:
        "Build a reusable credential module that hashes passwords, verifies them, and returns generic authentication errors.",
      checklist: [
        "Use a modern adaptive hashing algorithm",
        "Generate a unique salt per password",
        "Verify without leaking timing information unnecessarily",
        "Return generic login errors",
        "Document the algorithm and parameters",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Authentication vs Authorization, Sessions and Cookies"],
    useCases: [
      "User registration and login",
      "Migrating legacy password hashes",
      "Security reviews of credential storage",
    ],
    commonMistakes: [
      "Using SHA-256 or MD5 for passwords",
      "Encrypting passwords instead of hashing them",
      "Returning 'user not found' vs 'wrong password' to attackers",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s3-m3-l3",
    title: "JWT and Token-Based Authentication",
    description:
      "Understand JSON Web Tokens: structure, signing, verification, expiry, refresh strategies, and the trade-offs compared with server-side sessions.",
    topics: [
      "JWT structure",
      "Signing and verification",
      "Claims",
      "Expiry",
      "Refresh tokens",
      "Token storage",
    ],
    objectives: [
      "Explain the three parts of a JWT",
      "Sign and verify a token with a strong secret or key pair",
      "Use expiry and audience claims correctly",
      "Design a refresh-token flow",
      "Explain why a JWT is not encrypted by default",
    ],
    technologies: ["security", "jwt", "nodejs"],
    whyLearn:
      "JWTs are common in APIs and microservices, but they are easy to misuse. Understanding the trade-offs prevents insecure token storage and broken logout.",
    officialDocs: [r.jwtIntro, r.owaspCheatsheets],
    youtubeVideo: r.husseinNasser,
    readings: [
      {
        label: "OWASP — JSON Web Token Cheat Sheet",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html",
      },
    ],
    exercises: [
      "Decode a sample JWT and explain each part",
      "Sign and verify a token with expiry",
      "Attempt to verify a token with the wrong secret and observe the failure",
      "Design a refresh-token rotation flow",
    ],
    miniProject: {
      title: "Token Authentication Service",
      description:
        "Build a small token-based auth service with access tokens, refresh tokens, expiry, and a protected endpoint.",
      checklist: [
        "Sign tokens with a strong secret",
        "Set a short access-token expiry",
        "Implement refresh rotation",
        "Reject expired and tampered tokens",
        "Document token storage guidance for clients",
      ],
    },
    durationMinutes: 240,
    difficulty: "advanced",
    prerequisites: ["Password Hashing and Secure Credential Storage"],
    useCases: [
      "Stateless API authentication",
      "Service-to-service authentication",
      "Mobile and single-page application clients",
    ],
    commonMistakes: [
      "Storing JWTs in localStorage without considering XSS",
      "Using the alg:none header or accepting arbitrary algorithms",
      "Putting sensitive data in the payload because it looks encoded",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s3-m3-l4",
    title: "Role-Based Access Control and Permissions",
    description:
      "Move from 'logged in' to 'allowed to do this'. Design roles, permissions, ownership checks, and authorization tests that hold under pressure.",
    topics: [
      "Role-based access control",
      "Permissions",
      "Ownership checks",
      "Policy enforcement",
      "Least privilege",
      "Authorization testing",
    ],
    objectives: [
      "Model roles and permissions separately",
      "Enforce authorization at the service boundary",
      "Check resource ownership, not only role membership",
      "Apply least privilege to internal operations",
      "Write tests for forbidden access paths",
    ],
    technologies: ["security", "rest-api", "nodejs"],
    whyLearn:
      "Authentication without authorization is an open door. Broken access control is consistently one of the most serious web security risks.",
    officialDocs: [r.owaspTop10, r.owaspCheatsheets],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Define roles and permissions for a multi-tenant project API",
      "Implement a policy that checks role and resource ownership",
      "Write tests for allowed and forbidden access",
      "Identify an endpoint that leaks data through an ownership bug",
    ],
    miniProject: {
      title: "Authorization Policy Module",
      description:
        "Build a policy module that answers can(user, action, resource) and integrate it into a protected API route.",
      checklist: [
        "Separate roles from permissions",
        "Check ownership for resource-level actions",
        "Return 403 without leaking resource existence",
        "Add tests for every role and action",
        "Document the policy matrix",
      ],
    },
    durationMinutes: 240,
    difficulty: "advanced",
    prerequisites: ["JWT and Token-Based Authentication"],
    useCases: [
      "Multi-tenant SaaS applications",
      "Admin and support roles",
      "Auditing who can access sensitive records",
    ],
    commonMistakes: [
      "Checking only the role and ignoring ownership",
      "Enforcing authorization only in the UI",
      "Returning 404 vs 403 inconsistently and leaking information",
    ],
    depth: "implement",
  }),
];

export const capstone2: Capstone = {
  id: "backend-capstone-template-2",
  title: "Authenticated REST API",
  description:
    "Design and build a REST API with clear resource routes, layered controllers and services, validation, consistent errors, secure authentication, and role-based authorization.",
  objectives: [
    "Design a resource-oriented API contract",
    "Implement a layered request pipeline",
    "Validate all input and return consistent errors",
    "Implement secure authentication and authorization",
    "Test the API at the HTTP and service layers",
  ],
  requiredSkills: [
    "HTTP",
    "REST API design",
    "Node.js",
    "Authentication",
    "Authorization",
    "Validation",
  ],
  difficulty: "advanced",
  estimatedHours: 24,
  xp: 600,
  technologies: ["http", "rest-api", "nodejs", "security", "jwt", "testing"],
  checklist: [
    "Resource model and route table documented",
    "Controllers, services, and middleware separated",
    "All input validated with a consistent error envelope",
    "Secure session or token authentication implemented",
    "Role and ownership authorization enforced",
    "Integration tests cover success and failure paths",
    "README documents the API contract and security decisions",
  ],
};
