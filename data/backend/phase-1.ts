import type { Capstone } from "@/types";
import { defineLesson, resources as r } from "../builders";

export const weekOne = [
  defineLesson({
    id: "backend-s1-m1-l1",
    title: "Day 1 — JavaScript Fundamentals",
    description:
      "Start with the mental model of JavaScript: what it is, where it runs, how values and variables work, and how to observe a program with the console. This is the first two-hour backend session of the track.",
    topics: [
      "What JavaScript is",
      "JavaScript in the browser vs Node.js",
      "Variables: let and const",
      "Primitive data types",
      "Basic operators",
      "Console and basic debugging",
    ],
    objectives: [
      "Explain what JavaScript is and why the same language runs in browsers and Node.js",
      "Use let and const correctly and avoid accidental reassignment",
      "Identify strings, numbers, booleans, null, undefined, and symbols",
      "Write expressions with arithmetic, comparison, and logical operators",
      "Use console.log and breakpoints to inspect a running program",
    ],
    technologies: ["javascript", "nodejs"],
    whyLearn:
      "Every backend abstraction you will build later — HTTP handlers, database queries, queues, and tests — is ultimately JavaScript values, functions, and control flow. A precise foundation prevents years of avoidable bugs.",
    officialDocs: [r.mdnGrammar, r.mdnJsGuide],
    youtubeVideo: r.fccJs,
    readings: [
      r.fccJs,
      {
        label: "javascript.info — The modern JavaScript tutorial",
        url: "https://javascript.info/",
      },
    ],
    resources: [
      {
        label: "MDN JavaScript playground",
        url: "https://developer.mozilla.org/en-US/play",
      },
    ],
    exercises: [
      "Create variables for an application name, version, user count, and whether the service is healthy; print a formatted status line",
      "Write a small program that calculates a monthly cost from a daily price and a number of days, then formats the result",
      "Use comparison and logical operators to validate a user record (age, email present, account active)",
      "Open the same small script in the browser console and in Node.js and explain one difference you observe",
    ],
    miniProject: {
      title: "Application Status Reporter",
      description:
        "Build a small JavaScript program that stores application data, performs calculations, and prints a readable report with labels and aligned values.",
      checklist: [
        "Store at least six values using let and const",
        "Perform at least two calculations",
        "Print a formatted multi-line report",
        "Handle one invalid input with a clear message",
        "Run the program in Node.js and confirm the output",
      ],
    },
    checklist: [
      "Watch the first sections of the freeCodeCamp JavaScript course",
      "Read the MDN grammar and types page",
      "Complete all four exercises in a real file, not only in the console",
      "Build and run the Application Status Reporter",
      "Write a short note explaining let vs const and browser vs Node.js",
    ],
    knowledgeCheck: [
      "Why can JavaScript run both in a browser and in Node.js?",
      "When should you use const instead of let?",
      "What is the difference between null and undefined?",
    ],
    durationMinutes: 120,
    difficulty: "beginner",
    prerequisites: ["Basic computer literacy", "A modern browser", "A code editor"],
    useCases: [
      "Representing configuration and application state",
      "Performing price, quota, and usage calculations",
      "Printing diagnostic information during development",
    ],
    commonMistakes: [
      "Using var by habit and misunderstanding its function scope",
      "Comparing values with == and triggering unexpected coercion",
      "Confusing null, undefined, and an empty string",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s1-m1-l2",
    title: "Day 2 — Control Flow and Functions",
    description:
      "Learn to make decisions and repeat work with conditions and loops, then package behavior into reusable functions with clear inputs and outputs.",
    topics: [
      "Conditions",
      "Comparison operators",
      "Logical operators",
      "Loops",
      "Functions",
      "Parameters",
      "Return values",
    ],
    objectives: [
      "Write if / else if / else chains for multi-branch decisions",
      "Choose between for, while, and do-while loops",
      "Write functions with parameters, defaults, and return values",
      "Keep functions small and give them intention-revealing names",
      "Validate inputs before using them in calculations",
    ],
    technologies: ["javascript", "nodejs"],
    whyLearn:
      "Backend code is mostly decisions and transformations: validate a request, choose a branch, transform a list, return a result. Functions are the unit of reuse and the unit you will later test.",
    officialDocs: [r.mdnFunctions, r.mdnJsGuide],
    youtubeVideo: r.fccJs,
    exercises: [
      "Build a calculator with add, subtract, multiply, and divide functions",
      "Write a validateEmail function that returns a structured result instead of only true or false",
      "Print the numbers 1 to 50, replacing multiples of 3 with Fizz and multiples of 5 with Buzz",
      "Refactor a long script into at least four small functions with clear names",
    ],
    miniProject: {
      title: "Validated Calculator",
      description:
        "Build a calculator that accepts two numbers and an operation, validates every input, returns a structured result, and prints a helpful error when the operation is invalid.",
      checklist: [
        "Implement one function per operation",
        "Validate that inputs are finite numbers",
        "Reject division by zero with a clear message",
        "Return a consistent result shape",
        "Exercise every branch with at least five manual test cases",
      ],
    },
    checklist: [
      "Continue the freeCodeCamp JavaScript course through functions and loops",
      "Read the MDN functions guide",
      "Complete all four exercises",
      "Build the Validated Calculator",
      "Write notes on when a function should return a value vs print directly",
    ],
    knowledgeCheck: [
      "When is a while loop a better fit than a for loop?",
      "What happens when a function reaches a return statement?",
      "Why is returning a structured result often better than returning only true or false?",
    ],
    durationMinutes: 120,
    difficulty: "beginner",
    prerequisites: ["Day 1 — JavaScript Fundamentals"],
    useCases: [
      "Validating request payloads before persistence",
      "Implementing pricing and permission rules",
      "Transforming lists of records into summaries",
    ],
    commonMistakes: [
      "Forgetting that a function without return returns undefined",
      "Writing deeply nested if statements instead of early returns",
      "Using a loop when map, filter, or reduce would be clearer",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s1-m1-l3",
    title: "Day 3 — Objects, Arrays and Scope",
    description:
      "Model real application data with objects and arrays, use the array methods that dominate backend code, and build an accurate mental model of lexical scope and closures.",
    topics: [
      "Arrays",
      "Objects",
      "Object properties",
      "Array methods",
      "Scope",
      "Function scope",
      "Basic closures intuition",
    ],
    objectives: [
      "Create and update objects that represent users, products, and orders",
      "Use map, filter, find, some, every, and reduce appropriately",
      "Explain block scope, function scope, and the scope chain",
      "Recognize a closure and explain why it can preserve state",
      "Avoid accidental mutation when copying objects and arrays",
    ],
    technologies: ["javascript", "nodejs"],
    whyLearn:
      "Almost every API response and database row becomes an object, and almost every list operation becomes an array method. Scope and closures explain why callbacks and async code behave the way they do.",
    officialDocs: [r.mdnObjects, r.mdnArrays],
    youtubeVideo: r.traversyJs,
    readings: [
      {
        label: "javascript.info — Objects",
        url: "https://javascript.info/object",
      },
      {
        label: "javascript.info — Array methods",
        url: "https://javascript.info/array-methods",
      },
    ],
    exercises: [
      "Represent a collection of users as objects and filter active users by role",
      "Use reduce to compute the total value of a list of orders",
      "Write a function that returns a copy of an object with one property changed",
      "Explain, with a small example, why a callback created inside a loop can capture the wrong value",
    ],
    miniProject: {
      title: "User Directory",
      description:
        "Build a small in-memory user directory that supports searching by name, filtering by role, and summarizing users by active status.",
      checklist: [
        "Model users with id, name, role, active, and createdAt",
        "Implement search, filter, and summary functions",
        "Use at least four different array methods",
        "Avoid mutating the original collection",
        "Print a readable summary of the results",
      ],
    },
    checklist: [
      "Continue the freeCodeCamp JavaScript course through objects and arrays",
      "Read both MDN object and array guides",
      "Complete all four exercises",
      "Build the User Directory",
      "Write notes on shallow vs deep copying and one closure example",
    ],
    knowledgeCheck: [
      "What is the difference between map and forEach?",
      "Why does mutating an object inside a function sometimes surprise the caller?",
      "What is a closure in one sentence?",
    ],
    durationMinutes: 120,
    difficulty: "beginner",
    prerequisites: ["Day 2 — Control Flow and Functions"],
    useCases: [
      "Normalizing API responses into domain objects",
      "Filtering and aggregating database rows",
      "Building reusable helper functions with private state",
    ],
    commonMistakes: [
      "Using sort without a comparator and getting lexicographic order",
      "Assuming spread performs a deep clone",
      "Mutating an array while iterating over it",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s1-m1-l4",
    title: "Day 4 — Asynchronous JavaScript",
    description:
      "Understand why JavaScript can stay responsive while waiting for files, network calls, and databases. Learn promises, async/await, and disciplined error handling.",
    topics: [
      "Synchronous vs asynchronous execution",
      "Call stack",
      "Event loop intuition",
      "Promises",
      "Async / await",
      "Error handling",
    ],
    objectives: [
      "Explain the call stack and the event loop with a small example",
      "Create and consume promises",
      "Write async functions with try / catch and meaningful errors",
      "Run independent asynchronous tasks concurrently",
      "Recognize unhandled rejections and race conditions",
    ],
    technologies: ["javascript", "nodejs"],
    whyLearn:
      "Backend work is dominated by waiting: database queries, HTTP calls, file reads, and queue operations. Async mistakes cause hangs, duplicated work, and corrupted state.",
    officialDocs: [r.mdnPromises, r.mdnEventLoop, r.nodeEventLoop],
    youtubeVideo: r.husseinNasser,
    readings: [
      {
        label: "javascript.info — Promises, async/await",
        url: "https://javascript.info/async",
      },
      {
        label: "MDN — async function",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
      },
    ],
    resources: [
      {
        label: "Loupe — event loop visualizer",
        url: "http://latentflip.com/loupe/",
      },
    ],
    exercises: [
      "Write a function that simulates fetching a record after a delay and returns a promise",
      "Convert a promise chain into async/await without changing behavior",
      "Add try / catch and return a structured error instead of crashing",
      "Run three simulated requests with Promise.all and compare the total time with sequential awaits",
    ],
    miniProject: {
      title: "Async Record Fetcher",
      description:
        "Build an asynchronous function that simulates retrieving records, validates the response, handles failures, and returns a structured summary.",
      checklist: [
        "Simulate at least three asynchronous record fetches",
        "Use Promise.all for independent work",
        "Handle one rejected request without losing the other results",
        "Return a summary with success and failure counts",
        "Log a clear error message for each failure",
      ],
    },
    checklist: [
      "Read the MDN promises guide and the Node.js event loop page",
      "Watch a Hussein Nasser event-loop or async explanation",
      "Complete all four exercises",
      "Build the Async Record Fetcher",
      "Write notes on Promise.all vs Promise.allSettled",
    ],
    knowledgeCheck: [
      "Why does a setTimeout callback run after synchronous code?",
      "What does an async function always return?",
      "What happens if a promise rejection is never handled?",
    ],
    durationMinutes: 120,
    difficulty: "intermediate",
    prerequisites: ["Day 3 — Objects, Arrays and Scope"],
    useCases: [
      "Calling external APIs concurrently",
      "Reading and writing files without blocking the process",
      "Retrying failed network operations with backoff",
    ],
    commonMistakes: [
      "Forgetting await and working with a promise instead of its value",
      "Awaiting independent tasks sequentially and wasting time",
      "Using Promise.all when one failure should not cancel the rest",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s1-m1-l5",
    title: "Day 5 — Node.js Introduction",
    description:
      "Move from browser JavaScript to the Node.js runtime. Create a real project, use npm and ES modules, and work with built-in modules for files and paths.",
    topics: [
      "What Node.js is",
      "Node runtime",
      "Browser runtime vs Node runtime",
      "npm",
      "package.json",
      "ES Modules",
      "Built-in modules",
    ],
    objectives: [
      "Explain what the Node.js runtime adds to JavaScript",
      "Initialize a project with package.json and install a dependency",
      "Use ES module import and export syntax",
      "Read and write files with the fs/promises API",
      "Use path and process to build portable scripts",
    ],
    technologies: ["nodejs", "javascript"],
    whyLearn:
      "Node.js is the runtime for the backend track. Understanding its module system, package manager, and built-in APIs is the difference between writing a browser script and shipping a service.",
    officialDocs: [r.nodeLearn, r.nodeFs, r.packageJson],
    youtubeVideo: r.fccNode,
    readings: [
      {
        label: "Node.js — Getting started guide",
        url: "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs",
      },
      {
        label: "Node.js — Modules: ECMAScript modules",
        url: "https://nodejs.org/api/esm.html",
      },
    ],
    exercises: [
      "Create a Node project with package.json and at least two local modules",
      "Read a text file with fs/promises and print a summary",
      "Use path.join and process.argv to make a script work from any directory",
      "Add a dependency and use it in a small script",
    ],
    miniProject: {
      title: "Multi-Module File Processor",
      description:
        "Create a Node.js project with separate modules for reading, validating, and summarizing a data file. Run it from the command line and print a report.",
      checklist: [
        "Initialize package.json with type module",
        "Create at least three modules with clear responsibilities",
        "Read a file using fs/promises",
        "Validate the file contents before processing",
        "Print a summary and exit with a non-zero code on failure",
      ],
    },
    checklist: [
      "Read the Node.js Learn introduction",
      "Initialize and run a real Node project",
      "Complete all four exercises",
      "Build the Multi-Module File Processor",
      "Write notes on ES Modules vs CommonJS and package.json fields",
    ],
    knowledgeCheck: [
      "What does Node.js provide that a browser does not?",
      "Why is package.json important for reproducibility?",
      "When would you use process.argv in a script?",
    ],
    durationMinutes: 120,
    difficulty: "beginner",
    prerequisites: ["Day 4 — Asynchronous JavaScript", "Node.js installed"],
    useCases: [
      "Building command-line tools and automation scripts",
      "Reading configuration and data files",
      "Creating the entry point for a backend service",
    ],
    commonMistakes: [
      "Mixing CommonJS require with ES module import in the same project",
      "Hardcoding absolute paths that only work on one machine",
      "Ignoring the exit code when a script fails",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s1-m1-l6",
    title: "Day 6 — Consolidation and Mini Project",
    description:
      "Consolidate the first week by building one modular Node.js command-line application that combines functions, objects, async work, modules, validation, and error handling.",
    topics: [
      "JavaScript fundamentals review",
      "Functions and objects",
      "Async / await",
      "Node.js modules",
      "Input validation",
      "Error handling",
    ],
    objectives: [
      "Combine the week's concepts in one cohesive program",
      "Separate reading, validation, processing, and reporting responsibilities",
      "Handle invalid records without crashing the whole run",
      "Produce a deterministic summary from structured input",
      "Review the code and identify one improvement",
    ],
    technologies: ["nodejs", "javascript"],
    whyLearn:
      "A curriculum only becomes real when concepts are combined. This project is the first proof that you can build a small backend-shaped program end to end.",
    officialDocs: [r.nodeFs, r.nodeProcess],
    youtubeVideo: r.fccNode,
    exercises: [
      "Create a sample JSON file with at least five records, including one invalid record",
      "Implement validation that reports the index and reason for each invalid record",
      "Process valid records asynchronously and produce a summary",
      "Make the program exit with code 1 when no valid records remain",
    ],
    miniProject: {
      title: "Modular CLI Data Reporter",
      description:
        "Build a modular Node.js command-line application that reads structured data from a file, processes records asynchronously, validates input, handles errors, and produces a summarized output.",
      checklist: [
        "Read structured data from a file",
        "Process records asynchronously",
        "Validate each record and collect errors",
        "Handle missing files and malformed JSON",
        "Print a summary with totals and rejected records",
        "Keep the code split into at least three modules",
      ],
    },
    checklist: [
      "Review the week's notes and weak points",
      "Complete all four consolidation exercises",
      "Build the Modular CLI Data Reporter",
      "Run the program against valid, invalid, and missing input",
      "Write a one-page summary of what you learned this week",
      "Day 7: rest, finish incomplete tasks, and update your progress",
    ],
    knowledgeCheck: [
      "Where does validation belong in the pipeline and why?",
      "What should happen when one record is invalid but others are valid?",
      "How would you test this program without manually running it every time?",
    ],
    durationMinutes: 120,
    difficulty: "intermediate",
    prerequisites: ["Day 5 — Node.js Introduction"],
    useCases: [
      "Importing and validating CSV or JSON data",
      "Building internal automation utilities",
      "Preparing the structure for a future HTTP service",
    ],
    commonMistakes: [
      "Letting one bad record crash the entire import",
      "Mixing validation, processing, and printing in one giant file",
      "Not testing missing files and malformed JSON",
    ],
    depth: "implement",
  }),
];

export const runtimeAndTypes = [
  defineLesson({
    id: "backend-s1-m3-l1",
    title: "Execution Context, Call Stack and Memory",
    description:
      "Go deeper into how JavaScript executes code: execution contexts, the call stack, hoisting, and the lifetime of values in memory.",
    topics: [
      "Execution context",
      "Call stack",
      "Hoisting",
      "Memory basics",
      "Garbage collection awareness",
      "Stack overflow",
    ],
    objectives: [
      "Describe global and function execution contexts",
      "Trace a call stack for a small recursive and non-recursive program",
      "Explain hoisting for var, let, const, and function declarations",
      "Recognize stack overflow and runaway recursion",
      "Explain why long-lived references can prevent garbage collection",
    ],
    technologies: ["javascript", "nodejs"],
    whyLearn:
      "Debugging production incidents often means understanding exactly what the runtime was doing. The call stack and memory model turn vague bugs into traceable behavior.",
    officialDocs: [r.mdnJsGuide],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Trace the output of a hoisting puzzle before running it",
      "Cause and fix a stack overflow with a recursive function",
      "Use console.trace to inspect a call stack",
      "Write a function that accidentally retains a large object and explain the fix",
    ],
    miniProject: {
      title: "Execution Trace Notebook",
      description:
        "Create a small notebook of five JavaScript snippets with predicted output, actual output, and an explanation of the execution context and stack behavior.",
      checklist: [
        "Include at least five snippets",
        "Predict output before running each snippet",
        "Explain hoisting and scope for each case",
        "Include one stack overflow example",
        "Write a short memory-retention example",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Day 6 — Consolidation and Mini Project"],
    useCases: [
      "Debugging unexpected undefined values",
      "Diagnosing stack overflows in recursive code",
      "Understanding memory growth in long-running processes",
    ],
    commonMistakes: [
      "Assuming let and var hoist in the same way",
      "Ignoring asynchronous stack traces",
      "Keeping large caches alive without an eviction policy",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "backend-s1-m3-l2",
    title: "Event Loop, Promises and Microtasks",
    description:
      "Build a precise model of the Node.js event loop, microtasks, macrotasks, timers, and I/O callbacks so asynchronous behavior stops feeling magical.",
    topics: [
      "Event loop phases",
      "Microtasks and macrotasks",
      "Promise scheduling",
      "Timers",
      "I/O callbacks",
      "Async error propagation",
    ],
    objectives: [
      "Order synchronous code, microtasks, and timers correctly",
      "Explain the difference between a promise callback and a setTimeout callback",
      "Use queueMicrotask and process.nextTick deliberately",
      "Recognize starvation caused by long microtask chains",
      "Write async code that propagates errors predictably",
    ],
    technologies: ["javascript", "nodejs"],
    whyLearn:
      "Subtle async ordering bugs are common in backend code, especially around logging, transactions, and cleanup. A precise event-loop model makes them reproducible.",
    officialDocs: [r.nodeEventLoop, r.mdnEventLoop],
    youtubeVideo: r.husseinNasser,
    readings: [
      {
        label: "Node.js — Don't block the event loop",
        url: "https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop",
      },
    ],
    exercises: [
      "Predict the output order of a program mixing console.log, promises, queueMicrotask, and setTimeout",
      "Write an async function that rejects and observe how the rejection propagates",
      "Create a microtask starvation example and explain how to avoid it",
      "Measure the difference between blocking and non-blocking file access",
    ],
    miniProject: {
      title: "Async Ordering Lab",
      description:
        "Build a small lab with ten ordering puzzles, each with a predicted order, actual order, and explanation of the event-loop phases involved.",
      checklist: [
        "Include timers, promises, and microtasks",
        "Include one process.nextTick example",
        "Include one starvation example",
        "Record actual output for every puzzle",
        "Write a one-page event-loop summary",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Execution Context, Call Stack and Memory"],
    useCases: [
      "Debugging out-of-order logs",
      "Ensuring cleanup runs after async work",
      "Avoiding event-loop blocking in API handlers",
    ],
    commonMistakes: [
      "Assuming setTimeout runs immediately after the current line",
      "Blocking the event loop with CPU-heavy work",
      "Relying on undefined callback ordering",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "backend-s1-m3-l3",
    title: "Modules, npm and Environment Configuration",
    description:
      "Organize a Node.js project like a real service: ES modules, package scripts, dependencies, environment variables, and debugging configuration.",
    topics: [
      "ES Modules",
      "CommonJS awareness",
      "npm scripts",
      "package.json",
      "Dependencies and lockfiles",
      "Environment variables",
      "Debugging",
    ],
    objectives: [
      "Structure a project with clear module boundaries",
      "Use npm scripts for repeatable development tasks",
      "Explain dependencies vs devDependencies and the lockfile",
      "Load and validate environment variables at startup",
      "Debug a Node.js process with the inspector",
    ],
    technologies: ["nodejs", "javascript"],
    whyLearn:
      "Projects fail from unclear boundaries and unreproducible environments more often than from missing features. Tooling discipline is a backend skill.",
    officialDocs: [r.packageJson, r.npmDocs, r.nodeLearn],
    youtubeVideo: r.fccNode,
    exercises: [
      "Create a project with src, scripts, and test folders and path-based imports",
      "Add dev, start, and test scripts to package.json",
      "Move a hardcoded configuration value into an environment variable",
      "Start the Node inspector and pause on a breakpoint",
    ],
    miniProject: {
      title: "Reproducible Node Project Template",
      description:
        "Create a reusable Node.js project template with module structure, npm scripts, environment validation, a lockfile, and a debugging setup.",
      checklist: [
        "Define a clear folder structure",
        "Add start, dev, and test scripts",
        "Validate required environment variables at startup",
        "Commit the lockfile",
        "Document the setup in README.md",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Event Loop, Promises and Microtasks"],
    useCases: [
      "Onboarding a new developer quickly",
      "Keeping local and production configuration separate",
      "Reproducing builds and debugging sessions",
    ],
    commonMistakes: [
      "Committing secrets in .env files",
      "Using floating dependency versions without a lockfile",
      "Reading environment variables deep inside business logic",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s1-m4-l3",
    title: "TypeScript Foundations for Backend Code",
    description:
      "Bring static typing to the backend: types, interfaces, inference, unions, generics, and a type-safe application structure.",
    topics: [
      "Types and interfaces",
      "Type inference",
      "Functions and object types",
      "Union and intersection types",
      "Generics introduction",
      "Type-safe application structure",
    ],
    objectives: [
      "Configure a strict TypeScript project",
      "Model domain objects with interfaces and type aliases",
      "Use unions to represent valid states and results",
      "Write a generic function with meaningful constraints",
      "Convert a JavaScript module to TypeScript without using any",
    ],
    technologies: ["typescript", "nodejs"],
    whyLearn:
      "TypeScript catches contract violations before they reach production, especially at API boundaries where untrusted JSON enters the system.",
    officialDocs: [r.tsHandbook, r.tsEveryday, r.tsGenerics],
    youtubeVideo: r.fccTypescript,
    exercises: [
      "Convert the CLI data reporter to TypeScript with strict mode",
      "Model a Result<T, E> union and use it in a function",
      "Write a generic first<T> helper and a generic paginate<T> helper",
      "Replace every any with a precise type or unknown plus validation",
    ],
    miniProject: {
      title: "Typed Data Pipeline",
      description:
        "Rebuild the week-one data reporter in TypeScript with typed records, a Result type, and a validated configuration object.",
      checklist: [
        "Enable strict mode",
        "Define types for raw and validated records",
        "Use a discriminated union for success and failure",
        "Avoid any entirely",
        "Run typecheck and fix every error",
      ],
    },
    durationMinutes: 240,
    difficulty: "intermediate",
    prerequisites: ["Modules, npm and Environment Configuration"],
    useCases: [
      "Typing API request and response contracts",
      "Validating untrusted JSON",
      "Refactoring a growing backend safely",
    ],
    commonMistakes: [
      "Using any to silence errors",
      "Treating a type assertion as runtime validation",
      "Defining interfaces that are too broad to be useful",
    ],
    depth: "implement",
  }),
];

export const nodeProject = [
  defineLesson({
    id: "backend-s1-m5-l1",
    title: "Node.js Runtime and Built-in Modules",
    description:
      "Learn how the Node.js runtime is organized and use the built-in modules that every backend project depends on: fs, path, process, os, events, and streams.",
    topics: [
      "Node.js runtime",
      "Built-in modules",
      "File system",
      "Path and process",
      "Environment configuration",
      "Event-driven architecture",
    ],
    objectives: [
      "Explain the responsibilities of the Node.js runtime",
      "Use fs/promises for safe file operations",
      "Build portable paths with path and read process metadata",
      "Create and consume an EventEmitter",
      "Process a large file with streams instead of loading it all into memory",
    ],
    technologies: ["nodejs", "javascript", "typescript"],
    whyLearn:
      "The built-in modules are the standard library of the backend. Knowing them prevents unnecessary dependencies and makes scripts portable.",
    officialDocs: [r.nodeFs, r.nodePath, r.nodeProcess, r.nodeLearn],
    youtubeVideo: r.fccNode,
    exercises: [
      "Build a script that copies a directory and reports file sizes",
      "Create an EventEmitter-based task runner",
      "Stream a large log file and count lines matching a pattern",
      "Read process.argv and process.env to configure a script",
    ],
    miniProject: {
      title: "Node Runtime Toolkit",
      description:
        "Build a small toolkit with commands for file inspection, directory summaries, and stream-based log filtering.",
      checklist: [
        "Implement at least three commands",
        "Use fs/promises and streams",
        "Handle missing paths and permission errors",
        "Print usage information when arguments are invalid",
        "Document each command with an example",
      ],
    },
    durationMinutes: 240,
    difficulty: "intermediate",
    prerequisites: ["TypeScript Foundations for Backend Code"],
    useCases: [
      "Writing deployment and maintenance scripts",
      "Processing logs and data files",
      "Building the foundation of a service entry point",
    ],
    commonMistakes: [
      "Using synchronous file APIs in a request handler",
      "Building paths with string concatenation",
      "Loading huge files into memory",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s1-m5-l2",
    title: "Phase Project — Modular Node.js CLI Application",
    description:
      "Bring the phase together in a modular command-line application that uses Node.js, asynchronous operations, modules, TypeScript, validation, and tests.",
    topics: [
      "Project structure",
      "Asynchronous operations",
      "Modules",
      "TypeScript",
      "Validation",
      "Testing",
    ],
    objectives: [
      "Design a small but complete CLI application",
      "Separate input, domain logic, and output formatting",
      "Handle asynchronous work and failures explicitly",
      "Add automated tests for the core logic",
      "Write a README that explains how to run and extend the tool",
    ],
    technologies: ["nodejs", "typescript", "testing"],
    whyLearn:
      "This is the bridge from exercises to engineering: a project with structure, tests, documentation, and a clear reason to exist.",
    officialDocs: [r.nodeLearn, r.vitest],
    youtubeVideo: r.fccNode,
    exercises: [
      "Define the command-line interface and example inputs",
      "Implement the domain logic independently of the CLI",
      "Write tests for valid, invalid, and edge-case inputs",
      "Add a --help command and clear error messages",
    ],
    miniProject: {
      title: "Modular CLI Application",
      description:
        "Build a TypeScript Node.js CLI that reads a structured file, validates records, processes them asynchronously, and writes a summary report.",
      checklist: [
        "Use at least four modules with clear responsibilities",
        "Validate input and report actionable errors",
        "Use async/await and handle rejections",
        "Add tests for the core logic",
        "Write a README with usage examples",
      ],
    },
    durationMinutes: 240,
    difficulty: "intermediate",
    prerequisites: ["Node.js Runtime and Built-in Modules"],
    useCases: [
      "Internal data import tools",
      "Automation utilities for a backend team",
      "A portfolio project that demonstrates runtime fundamentals",
    ],
    commonMistakes: [
      "Putting all logic in the CLI entry file",
      "Testing only the happy path",
      "Skipping documentation because the code works locally",
    ],
    depth: "implement",
  }),
];

export const capstone1: Capstone = {
  id: "backend-capstone-template-1",
  title: "Modular Node.js CLI Toolkit",
  description:
    "Build a production-shaped command-line toolkit in TypeScript that reads and validates structured data, processes it asynchronously, reports results, and ships with tests and documentation.",
  objectives: [
    "Design a modular Node.js application with clear boundaries",
    "Use asynchronous APIs safely and handle failures",
    "Validate untrusted input at the boundary",
    "Write tests for domain logic and error paths",
    "Document installation, usage, and extension points",
  ],
  requiredSkills: [
    "JavaScript",
    "TypeScript",
    "Node.js",
    "Async programming",
    "Testing",
  ],
  difficulty: "intermediate",
  estimatedHours: 16,
  xp: 400,
  technologies: ["javascript", "typescript", "nodejs", "testing"],
  checklist: [
    "CLI reads structured data from a file or stdin",
    "Records are validated with actionable error messages",
    "Asynchronous processing is used correctly",
    "Core logic is covered by automated tests",
    "README documents setup, usage, and architecture",
    "Final review: run the tool against valid, invalid, and missing input",
  ],
};
