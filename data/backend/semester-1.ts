import { Code2 } from "lucide-react";
import {
  defineLesson,
  defineModule,
  defineSemester,
  resources as r,
} from "../builders";
import {
  capstone1,
  nodeProject,
  runtimeAndTypes,
  weekOne,
} from "./phase-1";

const computationalThinking = [
  defineLesson({
    id: "backend-s1-m2-l1",
    title: "Problem Solving and Decomposition",
    description:
      "Learn to turn a vague feature request into small, testable steps. This subject gives you the thinking discipline that supports every programming, API, and architecture lesson.",
    topics: [
      "Problem framing",
      "Decomposition",
      "Inputs, outputs, and constraints",
      "Edge cases",
      "Pseudocode",
      "Incremental delivery",
    ],
    objectives: [
      "Restate a vague request as concrete inputs, outputs, and constraints",
      "Break a problem into independently testable parts",
      "Identify edge cases before writing code",
      "Write pseudocode that another person can follow",
      "Choose a smallest useful first increment",
    ],
    technologies: ["javascript", "problem-solving"],
    whyLearn:
      "Most beginner code fails because the problem was never defined clearly. Decomposition is the skill that turns an overwhelming task into a sequence of small wins.",
    officialDocs: [r.mdnJsGuide],
    youtubeVideo: r.fccJs,
    exercises: [
      "Decompose a 'user import' feature into at least six steps",
      "List inputs, outputs, constraints, and five edge cases for a login form",
      "Write pseudocode for a paginated list endpoint",
      "Choose the smallest first increment for a data-reporting tool",
    ],
    miniProject: {
      title: "Feature Decomposition Document",
      description:
        "Take one realistic backend feature and produce a decomposition document with inputs, outputs, constraints, edge cases, pseudocode, and a first increment.",
      checklist: [
        "State the problem in one sentence",
        "List inputs, outputs, and constraints",
        "Identify at least five edge cases",
        "Write pseudocode",
        "Define the smallest useful first increment",
      ],
    },
    durationMinutes: 120,
    difficulty: "beginner",
    prerequisites: ["Day 2 — Control Flow and Functions"],
    useCases: [
      "Planning a feature before coding",
      "Estimating work and finding hidden complexity",
      "Reviewing a design with a teammate",
    ],
    commonMistakes: [
      "Starting with code before defining the problem",
      "Ignoring invalid and empty inputs",
      "Trying to build the entire feature in one step",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "backend-s1-m2-l2",
    title: "Algorithms, Pseudocode and Flow",
    description:
      "Build algorithmic thinking with sequences, branches, loops, searching, and sorting. Learn to express a solution before committing to syntax.",
    topics: [
      "Algorithmic thinking",
      "Sequences and branches",
      "Iteration",
      "Searching",
      "Sorting intuition",
      "Flow diagrams",
    ],
    objectives: [
      "Express an algorithm in pseudocode and a flow diagram",
      "Implement linear search and binary search",
      "Explain why sorted data enables faster search",
      "Trace an algorithm step by step",
      "Compare two solutions for clarity and efficiency",
    ],
    technologies: ["javascript", "algorithms"],
    whyLearn:
      "Algorithms are not only interview material. They are how you reason about searching, sorting, deduplication, and data processing in real backend code.",
    officialDocs: [r.mdnJsGuide],
    youtubeVideo: r.fccJs,
    exercises: [
      "Write linear search and binary search in JavaScript",
      "Trace binary search on an array of ten numbers",
      "Sort records by two fields with a stable comparator",
      "Draw a flow diagram for a validation pipeline",
    ],
    miniProject: {
      title: "Search and Sort Lab",
      description:
        "Build a small lab comparing linear search, binary search, and two sorting strategies on generated datasets, with a short explanation of the results.",
      checklist: [
        "Implement both search algorithms",
        "Implement at least two sorting strategies",
        "Test with empty, small, and large arrays",
        "Record the number of comparisons",
        "Explain when each approach is appropriate",
      ],
    },
    durationMinutes: 150,
    difficulty: "beginner",
    prerequisites: ["Problem Solving and Decomposition"],
    useCases: [
      "Searching and sorting records",
      "Deduplicating imported data",
      "Understanding database index intuition",
    ],
    commonMistakes: [
      "Using binary search on unsorted data",
      "Forgetting the comparator in sort",
      "Optimizing before measuring",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s1-m2-l3",
    title: "Complexity Intuition and Data Structure Choices",
    description:
      "Develop practical intuition for time and space complexity, then use it to choose arrays, objects, sets, and maps deliberately.",
    topics: [
      "Time complexity intuition",
      "Space complexity intuition",
      "Big-O awareness",
      "Arrays vs objects",
      "Sets and maps",
      "Choosing a data structure",
    ],
    objectives: [
      "Estimate how work grows with input size",
      "Recognize O(1), O(log n), O(n), and O(n²) patterns",
      "Choose a Set for membership and a Map for keyed lookup",
      "Explain the memory trade-off of an index",
      "Avoid accidental quadratic loops in data processing",
    ],
    technologies: ["javascript", "algorithms", "performance"],
    whyLearn:
      "Complexity intuition tells you why one implementation slows to a crawl while another stays fast. It is the bridge from beginner code to engineering judgment.",
    officialDocs: [r.mdnJsGuide],
    youtubeVideo: r.fccJs,
    exercises: [
      "Classify ten code snippets by complexity",
      "Replace a nested loop with a Map-based lookup",
      "Measure the runtime of a quadratic and a linear deduplication",
      "Explain the space cost of a Set compared with an array",
    ],
    miniProject: {
      title: "Complexity Comparison Notebook",
      description:
        "Create a notebook that implements the same task with a naive and an optimized approach, measures both, and explains the difference.",
      checklist: [
        "Implement a naive and optimized solution",
        "Measure with at least three input sizes",
        "Record results in a table",
        "Explain the complexity of each approach",
        "State when the naive version is acceptable",
      ],
    },
    durationMinutes: 150,
    difficulty: "intermediate",
    prerequisites: ["Algorithms, Pseudocode and Flow"],
    useCases: [
      "Preventing slow imports and reports",
      "Choosing between arrays, sets, and maps",
      "Understanding why database indexes help",
    ],
    commonMistakes: [
      "Assuming Big-O describes actual runtime on every input",
      "Using includes inside a loop and creating O(n²) work",
      "Ignoring memory usage when adding indexes",
    ],
    depth: "understand",
  }),
];

const softwareEngineering = [
  defineLesson({
    id: "backend-s1-m4-l1",
    title: "Code Organization, Naming and Readability",
    description:
      "Write code that another engineer can read, test, and change. Learn file boundaries, naming, small functions, and the difference between clever and clear.",
    topics: [
      "File and folder organization",
      "Naming",
      "Small functions",
      "Comments and documentation",
      "Readability",
      "Refactoring basics",
    ],
    objectives: [
      "Organize a small project into clear files and folders",
      "Name variables, functions, and files by intent",
      "Keep functions focused on one responsibility",
      "Write comments that explain why, not what",
      "Refactor a confusing function into readable steps",
    ],
    technologies: ["javascript", "software-engineering"],
    whyLearn:
      "Readable code is cheaper to debug, test, and extend. This subject is the beginning of the software-engineering discipline that will support every later backend project.",
    officialDocs: [r.mdnJsGuide],
    youtubeVideo: r.fccJs,
    readings: [
      {
        label: "Clean Code TypeScript (open source)",
        url: "https://github.com/labs42io/clean-code-typescript",
      },
    ],
    exercises: [
      "Rename five vague identifiers in a sample file",
      "Split a 60-line function into focused functions",
      "Create a folder structure for a small CLI project",
      "Replace a misleading comment with a useful one",
    ],
    miniProject: {
      title: "Readability Refactor",
      description:
        "Take a deliberately messy script and refactor it into readable modules without changing behavior, then document the changes.",
      checklist: [
        "Preserve behavior",
        "Split the code into focused modules",
        "Rename unclear identifiers",
        "Add a short README",
        "Explain three improvements",
      ],
    },
    durationMinutes: 120,
    difficulty: "beginner",
    prerequisites: ["Complexity Intuition and Data Structure Choices"],
    useCases: [
      "Making a project maintainable",
      "Preparing code for review",
      "Reducing onboarding time",
    ],
    commonMistakes: [
      "Naming variables after their type instead of their purpose",
      "Writing comments that repeat the code",
      "Creating one giant utils file",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "backend-s1-m4-l2",
    title: "Debugging and Testing Fundamentals",
    description:
      "Learn a repeatable debugging process and write your first automated tests. This subject connects programming, runtime knowledge, and software engineering.",
    topics: [
      "Debugging process",
      "Breakpoints and inspection",
      "Reading stack traces",
      "Unit testing",
      "Assertions",
      "Test-first thinking",
    ],
    objectives: [
      "Reproduce a bug reliably before fixing it",
      "Use breakpoints and console inspection to find the cause",
      "Read a stack trace and locate the failing line",
      "Write unit tests for pure functions",
      "Turn a bug report into a regression test",
    ],
    technologies: ["javascript", "testing", "debugging"],
    whyLearn:
      "Debugging and testing are how you turn code that happens to work into code you can trust. They are core engineering skills, not optional extras.",
    officialDocs: [r.nodeTest, r.vitest],
    youtubeVideo: r.fccTesting,
    exercises: [
      "Reproduce and fix three deliberately broken functions",
      "Set a breakpoint and inspect a variable at runtime",
      "Write five unit tests for a validation function",
      "Convert a bug report into a failing test",
    ],
    miniProject: {
      title: "Debugging and Test Harness",
      description:
        "Build a small test suite for the readability refactor project and fix at least three bugs uncovered by the tests.",
      checklist: [
        "Write tests for the happy path",
        "Write tests for invalid input",
        "Fix every failing test",
        "Add one regression test",
        "Document the debugging process",
      ],
    },
    durationMinutes: 150,
    difficulty: "beginner",
    prerequisites: ["Code Organization, Naming and Readability"],
    useCases: [
      "Finding production bugs faster",
      "Preventing regressions",
      "Refactoring with confidence",
    ],
    commonMistakes: [
      "Changing code before reproducing the bug",
      "Testing only the happy path",
      "Writing tests that depend on execution order",
    ],
    depth: "implement",
  }),
];

const capstone = {
  ...capstone1,
  id: "backend-capstone-1",
  title: "Modular Node.js CLI Toolkit",
  description:
    "Integrate programming fundamentals, computational thinking, runtime knowledge, software engineering, and Node.js in one modular command-line toolkit with tests and documentation.",
  objectives: [
    "Decompose a feature into testable steps",
    "Choose appropriate data structures for the job",
    "Build a modular Node.js application with clear boundaries",
    "Debug and test the core logic",
    "Document installation, usage, and extension points",
  ],
  requiredSkills: [
    "JavaScript",
    "TypeScript",
    "Node.js",
    "Problem solving",
    "Debugging",
    "Testing",
  ],
  checklist: [
    "Feature decomposition documented",
    "Data structures chosen deliberately",
    "CLI reads structured data from a file or stdin",
    "Records are validated with actionable error messages",
    "Core logic is covered by automated tests",
    "README documents setup, usage, and architecture",
  ],
};

export const backendSemester1 = defineSemester({
  id: "backend-semester-1",
  number: 1,
  title: "Programming, Runtime and Software Engineering",
  description:
    "A parallel foundation semester: JavaScript programming, computational thinking, the Node.js runtime, and software-engineering discipline are studied together so each subject reinforces the others. Week 1 is a fully daily guided plan.",
  tagline: "Learn to think, build, and verify at the same time",
  icon: Code2,
  color: "#3B82F6",
  duration: "6 weeks",
  trackId: "backend-engineering",
  unitLabel: "Semester",
  modules: [
    defineModule(
      "backend-s1-m1",
      "Programming Fundamentals",
      "Daily JavaScript foundations: values, control flow, functions, objects, arrays, async, and a first Node.js project. This subject supplies the syntax and mental models used by every other subject.",
      ["javascript", "nodejs"],
      weekOne
    ),
    defineModule(
      "backend-s1-m2",
      "Computational Thinking",
      "Problem decomposition, algorithmic reasoning, complexity intuition, and deliberate data-structure choices. This subject supports programming, APIs, databases, and architecture.",
      ["algorithms", "problem-solving", "performance"],
      computationalThinking
    ),
    defineModule(
      "backend-s1-m3",
      "Runtime and Development Environment",
      "Execution context, the event loop, modules, npm, environment configuration, and the tools used to run and inspect a backend process.",
      ["javascript", "nodejs"],
      runtimeAndTypes.slice(0, 3)
    ),
    defineModule(
      "backend-s1-m4",
      "Software Engineering and TypeScript",
      "Readable code, debugging, testing, and the TypeScript foundations needed to make larger programs safer. This subject connects programming practice to engineering discipline.",
      ["javascript", "typescript", "testing", "software-engineering"],
      [softwareEngineering[0], softwareEngineering[1], runtimeAndTypes[3]]
    ),
    defineModule(
      "backend-s1-m5",
      "Node.js Runtime and Integrated Laboratory",
      "The Node.js standard library and a complete modular CLI project that integrates programming, computational thinking, runtime knowledge, and software engineering.",
      ["nodejs", "typescript", "testing"],
      nodeProject
    ),
  ],
  capstone,
});
