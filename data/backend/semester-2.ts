import { Globe } from "lucide-react";
import {
  defineLesson,
  defineModule,
  defineSemester,
  resources as r,
} from "../builders";
import { capstone2, networking, restDesign } from "./phase-2";

const dataStructures = [
  defineLesson({
    id: "backend-s2-m1-l1",
    title: "Arrays, Linked Lists and Hash Maps",
    description:
      "Compare the core data structures behind lists, indexes, and caches. Learn their operation costs and when each one is the right choice.",
    topics: [
      "Arrays",
      "Linked lists",
      "Hash maps",
      "Lookup cost",
      "Insertion cost",
      "Memory trade-offs",
    ],
    objectives: [
      "Explain array indexing and its constant-time access",
      "Describe the trade-offs of a linked list",
      "Use a hash map for keyed lookup and counting",
      "Choose a structure based on read/write patterns",
      "Recognize when a database index is a hash-map-like structure",
    ],
    technologies: ["algorithms", "javascript", "performance"],
    whyLearn:
      "Data-structure choices determine whether a feature is fast or accidentally quadratic. They also explain how databases and caches work under the hood.",
    officialDocs: [r.mdnArrays],
    youtubeVideo: r.fccJs,
    exercises: [
      "Implement a simple linked list with insert and remove",
      "Build a frequency counter with a Map",
      "Compare array includes with Set has for membership",
      "Explain why an array is a poor choice for frequent middle insertions",
    ],
    miniProject: {
      title: "Data Structure Benchmarks",
      description:
        "Build a benchmark comparing arrays, sets, maps, and a linked list for lookup, insertion, and deletion on realistic input sizes.",
      checklist: [
        "Implement each structure or use the built-in equivalent",
        "Benchmark at three input sizes",
        "Record results in a table",
        "Explain the observed differences",
        "State one practical recommendation",
      ],
    },
    durationMinutes: 150,
    difficulty: "intermediate",
    prerequisites: ["Backend Semester 1"],
    useCases: [
      "Choosing an in-memory cache structure",
      "Deduplicating and counting records",
      "Understanding index and lookup behavior",
    ],
    commonMistakes: [
      "Using array includes in a hot loop",
      "Assuming a linked list is always faster for insertion",
      "Ignoring memory overhead",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s2-m1-l2",
    title: "Stacks, Queues and Recursion",
    description:
      "Learn the structures behind parsing, scheduling, breadth-first search, and asynchronous work queues, then connect recursion to the call stack you studied earlier.",
    topics: [
      "Stacks",
      "Queues",
      "Deques",
      "Recursion",
      "Call stack",
      "Breadth-first and depth-first intuition",
    ],
    objectives: [
      "Implement a stack and a queue",
      "Use a stack for balanced-symbol validation",
      "Use a queue for breadth-first traversal",
      "Write a recursive function with a clear base case",
      "Explain how recursion uses the call stack",
    ],
    technologies: ["algorithms", "javascript"],
    whyLearn:
      "Queues and stacks appear in job processing, request pipelines, undo systems, and graph traversal. Recursion is also the foundation of tree and JSON processing.",
    officialDocs: [r.mdnJsGuide],
    youtubeVideo: r.fccJs,
    exercises: [
      "Validate balanced brackets with a stack",
      "Implement a queue with two stacks",
      "Traverse a tree depth-first and breadth-first",
      "Convert a recursive function to an iterative one",
    ],
    miniProject: {
      title: "Task Queue Simulator",
      description:
        "Build a small task queue simulator that processes jobs in order, supports priority, and records wait times.",
      checklist: [
        "Implement enqueue and dequeue",
        "Process at least twenty simulated jobs",
        "Record wait and processing times",
        "Handle an empty queue",
        "Explain the difference between FIFO and priority order",
      ],
    },
    durationMinutes: 150,
    difficulty: "intermediate",
    prerequisites: ["Arrays, Linked Lists and Hash Maps"],
    useCases: [
      "Background job queues",
      "Request pipelines and middleware",
      "Tree and graph traversal",
    ],
    commonMistakes: [
      "Forgetting a base case and causing a stack overflow",
      "Using shift on a large array as a queue",
      "Mixing stack and queue order",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s2-m1-l3",
    title: "Searching, Sorting and Complexity in Practice",
    description:
      "Apply algorithmic reasoning to real backend tasks: searching records, sorting results, paginating, and keeping query costs under control.",
    topics: [
      "Linear and binary search",
      "Sorting comparators",
      "Stable sorting",
      "Pagination trade-offs",
      "Complexity in practice",
      "Measuring performance",
    ],
    objectives: [
      "Choose between linear and binary search",
      "Write correct multi-field comparators",
      "Explain why pagination changes the cost profile",
      "Measure an operation instead of guessing",
      "Recognize when to push work to the database",
    ],
    technologies: ["algorithms", "performance", "postgresql"],
    whyLearn:
      "Backend performance is often decided by search and sort strategy. The same reasoning applies to in-memory processing and SQL query design.",
    officialDocs: [r.postgresDocs, r.mdnArrays],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Implement binary search and test its boundaries",
      "Sort records by status, then createdAt",
      "Compare in-memory sorting with an indexed database query",
      "Measure the cost of sorting a large array",
    ],
    miniProject: {
      title: "Search and Pagination Report",
      description:
        "Build a small dataset, implement search and sort in memory, then compare the approach with an indexed SQL query and write a recommendation.",
      checklist: [
        "Generate a realistic dataset",
        "Implement search and sort",
        "Measure at multiple sizes",
        "Compare with a database query plan",
        "Write a clear recommendation",
      ],
    },
    durationMinutes: 150,
    difficulty: "intermediate",
    prerequisites: ["Stacks, Queues and Recursion"],
    useCases: [
      "Search endpoints and admin tables",
      "Choosing between application and database sorting",
      "Diagnosing slow list endpoints",
    ],
    commonMistakes: [
      "Sorting in the application when the database can use an index",
      "Forgetting a comparator and getting string order",
      "Measuring only one input size",
    ],
    depth: "implement",
  }),
];

const databases = [
  defineLesson({
    id: "backend-s2-m4-l1",
    title: "Relational Model, Tables and Keys",
    description:
      "Understand how relational databases represent application data: tables, rows, primary keys, foreign keys, and constraints.",
    topics: [
      "Tables and records",
      "Primary keys",
      "Foreign keys",
      "Relationships",
      "Constraints",
      "Data types",
    ],
    objectives: [
      "Model a small domain as related tables",
      "Choose a primary key deliberately",
      "Create foreign keys that preserve referential integrity",
      "Use constraints to encode business rules",
      "Choose appropriate column data types",
    ],
    technologies: ["postgresql", "sql", "database"],
    whyLearn:
      "Relational modeling is the foundation of most backend data. A weak schema creates bugs that application code cannot reliably fix.",
    officialDocs: [r.postgresTutorial, r.postgresDocs],
    youtubeVideo: r.fccSql,
    exercises: [
      "Model users, projects, and tasks as three related tables",
      "Write CREATE TABLE statements with primary and foreign keys",
      "Add a unique constraint and a check constraint",
      "Explain what happens when a referenced row is deleted",
    ],
    miniProject: {
      title: "Relational Schema Draft",
      description:
        "Design and create a small relational schema for a project-management application, including keys, relationships, and constraints.",
      checklist: [
        "Create at least three tables",
        "Use primary and foreign keys",
        "Add unique and check constraints",
        "Document each relationship",
        "Insert sample data that satisfies the schema",
      ],
    },
    durationMinutes: 150,
    difficulty: "beginner",
    prerequisites: ["Backend Semester 1"],
    useCases: [
      "Designing application data models",
      "Preventing orphaned records",
      "Encoding invariants in the database",
    ],
    commonMistakes: [
      "Using a natural key that can change",
      "Forgetting foreign-key indexes",
      "Storing multiple values in one column",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s2-m4-l2",
    title: "SQL Queries: SELECT, INSERT, UPDATE, DELETE",
    description:
      "Learn the four core SQL operations and the clauses that make them useful: filtering, ordering, limiting, and returning data safely.",
    topics: [
      "SELECT",
      "INSERT",
      "UPDATE",
      "DELETE",
      "WHERE",
      "ORDER BY and LIMIT",
    ],
    objectives: [
      "Write SELECT queries with filtering and ordering",
      "Insert single and multiple rows",
      "Update and delete rows with a precise WHERE clause",
      "Use RETURNING to get affected data",
      "Avoid accidental full-table updates and deletes",
    ],
    technologies: ["sql", "postgresql", "database"],
    whyLearn:
      "SQL is the language of relational data. Every backend engineer needs to read and write it confidently, even when using an ORM.",
    officialDocs: [r.postgresTutorial, r.postgresDocs],
    youtubeVideo: r.fccSql,
    exercises: [
      "Write ten SELECT queries against a sample schema",
      "Insert a project and its tasks in one transaction",
      "Update a task status with a WHERE clause",
      "Delete inactive records and verify the row count",
    ],
    miniProject: {
      title: "SQL Query Workbook",
      description:
        "Create a workbook of at least twenty SQL queries covering common read and write operations, with the expected result and one safety note for each.",
      checklist: [
        "Include filtering, ordering, and limiting",
        "Include multi-row inserts",
        "Include updates and deletes with WHERE",
        "Use RETURNING where useful",
        "Document one dangerous query pattern",
      ],
    },
    durationMinutes: 150,
    difficulty: "beginner",
    prerequisites: ["Relational Model, Tables and Keys"],
    useCases: [
      "Reading and modifying application data",
      "Debugging data issues",
      "Reviewing ORM-generated SQL",
    ],
    commonMistakes: [
      "Running UPDATE or DELETE without WHERE",
      "Forgetting that NULL comparisons need IS NULL",
      "Assuming row order without ORDER BY",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s2-m4-l3",
    title: "JOINs, Aggregations and Subqueries",
    description:
      "Combine data across tables with joins, summarize it with GROUP BY, and use subqueries to answer multi-step questions.",
    topics: [
      "INNER and LEFT JOIN",
      "GROUP BY",
      "Aggregate functions",
      "HAVING",
      "Subqueries",
      "Query composition",
    ],
    objectives: [
      "Choose between INNER JOIN and LEFT JOIN",
      "Aggregate rows with COUNT, SUM, AVG, MIN, and MAX",
      "Filter grouped results with HAVING",
      "Use a subquery for a multi-step question",
      "Read a query and predict its result shape",
    ],
    technologies: ["sql", "postgresql", "database"],
    whyLearn:
      "Real questions span multiple tables: revenue per customer, tasks per project, errors per day. Joins and aggregation are how you answer them.",
    officialDocs: [r.postgresTutorial, r.postgresDocs],
    youtubeVideo: r.fccSql,
    exercises: [
      "Join projects and tasks and count tasks per project",
      "Find users with no projects using a LEFT JOIN",
      "Compute monthly totals with GROUP BY",
      "Use a subquery to find the most recent task per project",
    ],
    miniProject: {
      title: "Analytics Query Pack",
      description:
        "Build a pack of at least eight analytical SQL queries for a sample application, each with a business question and expected output.",
      checklist: [
        "Use INNER and LEFT JOIN",
        "Use at least three aggregate functions",
        "Use GROUP BY and HAVING",
        "Include one subquery",
        "Explain the result shape of each query",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["SQL Queries: SELECT, INSERT, UPDATE, DELETE"],
    useCases: [
      "Dashboard and reporting queries",
      "Data quality checks",
      "Understanding ORM relationship loading",
    ],
    commonMistakes: [
      "Using INNER JOIN when unmatched rows should be kept",
      "Filtering with WHERE instead of HAVING after grouping",
      "Multiplying rows with an unintended join",
    ],
    depth: "implement",
  }),
];

const testing = [
  defineLesson({
    id: "backend-s2-m5-l1",
    title: "Unit Testing and Test Doubles",
    description:
      "Write fast, focused tests for domain logic and learn when to use stubs, spies, and fakes instead of real dependencies.",
    topics: [
      "Unit testing",
      "Assertions",
      "Test structure",
      "Stubs and spies",
      "Fakes",
      "Test isolation",
    ],
    objectives: [
      "Structure tests with arrange, act, assert",
      "Write tests for pure functions and services",
      "Replace a slow dependency with a test double",
      "Keep tests independent and deterministic",
      "Recognize when a test is too coupled to implementation",
    ],
    technologies: ["testing", "javascript", "typescript"],
    whyLearn:
      "Unit tests give fast feedback and document behavior. Test doubles let you verify domain logic without a database or network.",
    officialDocs: [r.vitest, r.nodeTest],
    youtubeVideo: r.fccTesting,
    exercises: [
      "Write tests for a pricing function",
      "Replace an email sender with a fake",
      "Write a test that fails for the right reason",
      "Refactor a test that depends on execution order",
    ],
    miniProject: {
      title: "Service Test Suite",
      description:
        "Build a service with a repository dependency and a complete unit-test suite using a fake repository.",
      checklist: [
        "Test the happy path",
        "Test invalid input",
        "Test a dependency failure",
        "Use a fake instead of a real database",
        "Keep every test independent",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Debugging and Testing Fundamentals", "API Engineering"],
    useCases: [
      "Testing business rules quickly",
      "Isolating slow external dependencies",
      "Preventing regressions during refactoring",
    ],
    commonMistakes: [
      "Testing implementation details instead of behavior",
      "Sharing mutable state between tests",
      "Mocking everything and testing nothing",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s2-m5-l2",
    title: "Integration and API Testing",
    description:
      "Test the whole request path: routing, validation, database access, and response shape. Learn to create isolated test data and clean up after each test.",
    topics: [
      "Integration testing",
      "API testing",
      "Test database",
      "Fixtures",
      "Cleanup",
      "Contract verification",
    ],
    objectives: [
      "Start an application against a test database",
      "Send HTTP requests in tests and assert status and body",
      "Create and clean up test data reliably",
      "Test authentication and authorization paths",
      "Verify the response contract, not only the status code",
    ],
    technologies: ["testing", "rest-api", "postgresql", "nodejs"],
    whyLearn:
      "Unit tests cannot catch wiring bugs between routing, validation, and persistence. Integration tests prove the system works as a whole.",
    officialDocs: [r.vitest, r.nodeTest, r.postgresDocs],
    youtubeVideo: r.fccTesting,
    exercises: [
      "Write an integration test for a create-and-read flow",
      "Test a validation failure and assert the error envelope",
      "Test a forbidden request with a non-admin user",
      "Reset the database between tests",
    ],
    miniProject: {
      title: "API Integration Test Suite",
      description:
        "Build an integration-test suite for the semester API capstone covering success, validation, authentication, authorization, and not-found paths.",
      checklist: [
        "Use an isolated test database",
        "Cover at least five endpoints",
        "Assert status, headers, and body",
        "Clean up test data",
        "Run the suite from a single command",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Unit Testing and Test Doubles"],
    useCases: [
      "Verifying API contracts",
      "Catching wiring and middleware bugs",
      "Building confidence before deployment",
    ],
    commonMistakes: [
      "Sharing a development database with tests",
      "Asserting only the status code",
      "Leaving test data behind and causing order-dependent failures",
    ],
    depth: "implement",
  }),
];

const capstone = {
  ...capstone2,
  id: "backend-capstone-2",
  title: "Database-Backed REST API",
  description:
    "Integrate data structures, HTTP, API engineering, SQL, and testing in a REST API backed by PostgreSQL, with secure authentication, validation, and an integration-test suite.",
  objectives: [
    "Choose appropriate data structures and query strategies",
    "Design resource-oriented endpoints",
    "Model and query relational data with SQL",
    "Implement authentication, authorization, and validation",
    "Test the API at the unit and integration layers",
  ],
  requiredSkills: [
    "HTTP",
    "REST API design",
    "SQL",
    "PostgreSQL",
    "Node.js",
    "Testing",
    "Authentication",
  ],
  technologies: [
    "http",
    "rest-api",
    "postgresql",
    "sql",
    "nodejs",
    "security",
    "testing",
  ],
  checklist: [
    "Resource model and relational schema documented",
    "Endpoints backed by real SQL queries",
    "Input validated with a consistent error envelope",
    "Authentication and authorization enforced",
    "Unit and integration tests cover success and failure paths",
    "README documents setup, schema, and API contract",
  ],
};

export const backendSemester2 = defineSemester({
  id: "backend-semester-2",
  number: 2,
  title: "Data, HTTP and API Foundations",
  description:
    "A parallel semester in which data structures, networking, API engineering, relational databases, and testing progress together. Each subject supplies a capability the others need.",
  tagline: "Connect data, transport, and application design",
  icon: Globe,
  color: "#0EA5E9",
  duration: "6 weeks",
  trackId: "backend-engineering",
  unitLabel: "Semester",
  modules: [
    defineModule(
      "backend-s2-m1",
      "Data Structures and Algorithms",
      "Arrays, linked lists, hash maps, stacks, queues, recursion, searching, sorting, and complexity in practice. This subject supports API performance and database reasoning.",
      ["algorithms", "javascript", "performance"],
      dataStructures
    ),
    defineModule(
      "backend-s2-m2",
      "HTTP and Networking",
      "The request path, DNS, IP, ports, TCP, TLS, HTTPS, HTTP semantics, headers, cookies, caching, and CORS.",
      ["http", "networking", "security"],
      networking
    ),
    defineModule(
      "backend-s2-m3",
      "API Engineering",
      "Resources, routing, controllers, services, middleware, validation, errors, pagination, filtering, and versioning.",
      ["rest-api", "http", "architecture"],
      restDesign
    ),
    defineModule(
      "backend-s2-m4",
      "Databases and SQL",
      "Relational modeling, keys, constraints, core SQL, joins, aggregation, and subqueries. This subject provides the persistence layer used by the API capstone.",
      ["sql", "postgresql", "database"],
      databases
    ),
    defineModule(
      "backend-s2-m5",
      "Testing and Debugging",
      "Unit testing, test doubles, integration testing, API testing, fixtures, and cleanup. This subject verifies the behavior of every other subject.",
      ["testing", "rest-api", "nodejs"],
      testing
    ),
  ],
  capstone,
});
