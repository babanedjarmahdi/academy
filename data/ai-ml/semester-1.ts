import { Code2 } from "lucide-react";
import type { Capstone } from "@/types";
import {
  defineLesson,
  defineModule,
  defineSemester,
  resources as r,
} from "../builders";
import { aiWeekOne } from "./week-one";

const pythonEngineering = [
  defineLesson({
    id: "aiml-s1-m2-l1",
    title: "Object-Oriented Python and Data Classes",
    description:
      "Model real data with classes, attributes, methods, and dataclasses. Learn when objects clarify a problem and when plain functions are better.",
    topics: [
      "Classes and instances",
      "Attributes and methods",
      "Constructors",
      "Dataclasses",
      "Encapsulation",
      "Composition",
    ],
    objectives: [
      "Define a class with an initializer and methods",
      "Use dataclasses for structured records",
      "Explain the difference between a class and an instance",
      "Prefer composition over deep inheritance",
      "Represent a dataset row as a typed object",
    ],
    technologies: ["python", "oop"],
    whyLearn:
      "ML pipelines are full of structured records: samples, features, configurations, and results. Clear object models make that data easier to validate and pass between stages.",
    officialDocs: [r.pythonTutorial, r.pythonStdlib],
    youtubeVideo: r.fccPython,
    exercises: [
      "Create a User class with validation in the initializer",
      "Rewrite a dictionary-based record as a dataclass",
      "Add a method that returns a derived property",
      "Explain one case where inheritance would be the wrong choice",
    ],
    miniProject: {
      title: "Dataset Record Model",
      description:
        "Model a small dataset with dataclasses, validation, and helper methods, then load records from JSON into those objects.",
      checklist: [
        "Define at least two dataclasses",
        "Validate required fields",
        "Add at least one derived method",
        "Load records from JSON",
        "Handle invalid records",
      ],
    },
    durationMinutes: 150,
    difficulty: "beginner",
    prerequisites: ["Day 6 — Mathematics Introduction and Mini Project"],
    useCases: [
      "Representing samples and features",
      "Typing configuration objects",
      "Passing structured results between pipeline stages",
    ],
    commonMistakes: [
      "Using a class when a function or dictionary is enough",
      "Mutating shared class attributes",
      "Building deep inheritance hierarchies for simple data",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s1-m2-l2",
    title: "Virtual Environments, Packages and Project Structure",
    description:
      "Set up reproducible Python projects with virtual environments, requirements, package structure, and notebooks used responsibly.",
    topics: [
      "Virtual environments",
      "pip and requirements",
      "Project structure",
      "Modules and packages",
      "Notebooks vs scripts",
      "Reproducibility",
    ],
    objectives: [
      "Create and activate a virtual environment",
      "Pin dependencies in a requirements file",
      "Organize a project into modules and a scripts folder",
      "Explain when to use a notebook and when to use a script",
      "Reproduce an environment on another machine",
    ],
    technologies: ["python", "tooling"],
    whyLearn:
      "AI projects break when environments are not reproducible. A clean project layout and pinned dependencies are the difference between a demo and a working system.",
    officialDocs: [r.pythonVenv, r.pythonTutorial],
    youtubeVideo: r.fccPython,
    exercises: [
      "Create a virtual environment and install NumPy",
      "Generate a requirements.txt and recreate the environment",
      "Move notebook code into a reusable module",
      "Document the setup steps in a README",
    ],
    miniProject: {
      title: "Reproducible Python Project Template",
      description:
        "Create a reusable project template with a virtual environment, pinned requirements, module layout, and setup documentation.",
      checklist: [
        "Create a virtual environment",
        "Pin dependencies",
        "Define a src layout",
        "Move logic out of notebooks",
        "Document setup and run steps",
      ],
    },
    durationMinutes: 150,
    difficulty: "beginner",
    prerequisites: ["Object-Oriented Python and Data Classes"],
    useCases: [
      "Sharing a project with a teammate",
      "Running experiments reproducibly",
      "Preparing code for a training pipeline",
    ],
    commonMistakes: [
      "Installing packages globally",
      "Committing the virtual environment folder",
      "Leaving all logic inside a notebook",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s1-m2-l3",
    title: "Testing and Debugging Python Data Code",
    description:
      "Write tests for data transformations and debug failing pipelines with a repeatable process. Learn to test numerical code without brittle assertions.",
    topics: [
      "pytest basics",
      "Assertions",
      "Testing data transformations",
      "Debugging tracebacks",
      "Floating-point comparisons",
      "Regression tests",
    ],
    objectives: [
      "Write and run pytest tests for functions",
      "Test data transformations with small fixtures",
      "Compare floats with tolerance instead of equality",
      "Read a traceback and locate the failing frame",
      "Turn a data bug into a regression test",
    ],
    technologies: ["python", "testing", "debugging"],
    whyLearn:
      "Data code fails silently: a wrong join or a dropped row can change every downstream result. Tests are how you trust a pipeline.",
    officialDocs: [r.pythonTutorial, r.pythonStdlib],
    youtubeVideo: r.fccPython,
    exercises: [
      "Write five pytest tests for a cleaning function",
      "Test a function with missing and malformed records",
      "Use math.isclose for a floating-point result",
      "Reproduce and fix a data bug, then add a regression test",
    ],
    miniProject: {
      title: "Tested Data Pipeline",
      description:
        "Add a pytest suite to the semester project covering cleaning, validation, and aggregation, and fix every bug the tests reveal.",
      checklist: [
        "Write tests for the happy path",
        "Test invalid and missing data",
        "Use tolerant float comparisons",
        "Add one regression test",
        "Run the suite from one command",
      ],
    },
    durationMinutes: 150,
    difficulty: "beginner",
    prerequisites: ["Virtual Environments, Packages and Project Structure"],
    useCases: [
      "Protecting data transformations from regressions",
      "Debugging a broken import or aggregation",
      "Preparing a pipeline for automation",
    ],
    commonMistakes: [
      "Comparing floats with == and getting false failures",
      "Testing only the happy path",
      "Debugging by editing code before reproducing the issue",
    ],
    depth: "implement",
  }),
];

const mathFoundations = [
  defineLesson({
    id: "aiml-s1-m3-l1",
    title: "Vectors, Matrices and Linear Transformations",
    description:
      "Build geometric intuition for vectors and matrices: addition, scaling, dot products, matrix multiplication, and what a linear transformation does.",
    topics: [
      "Vectors",
      "Vector addition and scaling",
      "Dot product",
      "Matrices",
      "Matrix multiplication",
      "Linear transformations",
    ],
    objectives: [
      "Represent vectors and matrices in NumPy",
      "Compute dot products and matrix products",
      "Explain what matrix multiplication means geometrically",
      "Check shape compatibility before multiplying",
      "Connect a matrix to a linear transformation",
    ],
    technologies: ["mathematics", "numpy", "linear-algebra"],
    whyLearn:
      "Neural networks are stacks of matrix multiplications. Geometric intuition makes layer shapes, weights, and transformations understandable rather than magical.",
    officialDocs: [r.numpyBeginners, r.numpyDocs],
    youtubeVideo: r.threeBlueLinear,
    exercises: [
      "Compute the dot product of two vectors by hand and with NumPy",
      "Multiply two compatible matrices and verify shapes",
      "Apply a matrix to a vector and describe the transformation",
      "Identify an incompatible multiplication and fix it",
    ],
    miniProject: {
      title: "Linear Transformation Notebook",
      description:
        "Create a notebook that implements vector and matrix operations from scratch and with NumPy, then visualizes one 2D transformation.",
      checklist: [
        "Implement vector addition and dot product",
        "Implement matrix multiplication",
        "Verify results against NumPy",
        "Visualize one 2D transformation",
        "Explain shape rules",
      ],
    },
    durationMinutes: 150,
    difficulty: "beginner",
    prerequisites: ["Day 6 — Mathematics Introduction and Mini Project"],
    useCases: [
      "Understanding neural network layers",
      "Implementing feature transformations",
      "Reading ML papers and diagrams",
    ],
    commonMistakes: [
      "Multiplying matrices with incompatible shapes",
      "Confusing element-wise and matrix multiplication",
      "Ignoring the order of matrix multiplication",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "aiml-s1-m3-l2",
    title: "Functions, Derivatives and Optimization Intuition",
    description:
      "Understand functions, slopes, derivatives, and gradients intuitively, and see why optimization is the engine behind model training.",
    topics: [
      "Functions and graphs",
      "Slope and rate of change",
      "Derivative intuition",
      "Partial derivatives",
      "Gradients",
      "Gradient descent intuition",
    ],
    objectives: [
      "Explain a derivative as a rate of change",
      "Estimate a derivative numerically",
      "Explain a partial derivative and a gradient",
      "Describe gradient descent in plain language",
      "Connect a loss function to an optimization step",
    ],
    technologies: ["mathematics", "calculus", "optimization"],
    whyLearn:
      "Training a model means reducing a loss by following gradients. Without this intuition, optimizers and learning rates are just knobs to memorize.",
    officialDocs: [r.numpyDocs],
    youtubeVideo: r.threeBlueCalculus,
    exercises: [
      "Numerically estimate the derivative of a simple function",
      "Compute partial derivatives of a two-variable function",
      "Implement one gradient-descent step for a quadratic",
      "Explain how learning rate affects convergence",
    ],
    miniProject: {
      title: "Gradient Descent from Scratch",
      description:
        "Implement gradient descent for a simple one-variable function, plot the loss over iterations, and experiment with learning rates.",
      checklist: [
        "Implement the function and its derivative",
        "Run at least twenty iterations",
        "Plot loss over time",
        "Test three learning rates",
        "Explain one failure mode",
      ],
    },
    durationMinutes: 150,
    difficulty: "intermediate",
    prerequisites: ["Vectors, Matrices and Linear Transformations"],
    useCases: [
      "Understanding model training",
      "Tuning learning rates",
      "Debugging a loss that does not decrease",
    ],
    commonMistakes: [
      "Confusing a derivative with a value of the function",
      "Using a learning rate that is too large and diverging",
      "Forgetting that a gradient points uphill",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "aiml-s1-m3-l3",
    title: "Probability and Statistics Foundations",
    description:
      "Learn the probability and statistics vocabulary that machine learning depends on: distributions, expectation, variance, sampling, and correlation.",
    topics: [
      "Probability basics",
      "Random variables",
      "Distributions",
      "Expectation and variance",
      "Sampling",
      "Correlation vs causation",
    ],
    objectives: [
      "Compute basic probabilities from a sample space",
      "Explain a distribution and its shape",
      "Compute expectation and variance",
      "Describe sampling and sampling bias",
      "Distinguish correlation from causation",
    ],
    technologies: ["mathematics", "statistics", "numpy"],
    whyLearn:
      "Machine learning is statistical inference at scale. Probability and statistics explain uncertainty, evaluation, and why a model can be confidently wrong.",
    officialDocs: [r.khanProbability, r.numpyDocs],
    youtubeVideo: r.statQuest,
    exercises: [
      "Simulate coin flips and compare with theoretical probability",
      "Compute mean and variance for a sample",
      "Draw samples from a distribution and inspect the histogram",
      "Explain a spurious correlation with an example",
    ],
    miniProject: {
      title: "Probability Simulation Lab",
      description:
        "Simulate several random processes in NumPy, compute summary statistics, and write a short interpretation of sampling and variance.",
      checklist: [
        "Simulate at least three random processes",
        "Compute expectation and variance",
        "Plot at least one histogram",
        "Explain sampling bias",
        "Distinguish correlation from causation",
      ],
    },
    durationMinutes: 150,
    difficulty: "beginner",
    prerequisites: ["Functions, Derivatives and Optimization Intuition"],
    useCases: [
      "Understanding model uncertainty",
      "Interpreting evaluation metrics",
      "Designing experiments and splits",
    ],
    commonMistakes: [
      "Treating correlation as causation",
      "Ignoring sampling bias",
      "Confusing variance with standard deviation",
    ],
    depth: "understand",
  }),
];

const dataHandling = [
  defineLesson({
    id: "aiml-s1-m4-l1",
    title: "NumPy Arrays, Indexing and Vectorized Computation",
    description:
      "Go beyond the basics: reshape, slice, broadcast, and aggregate arrays, and replace slow Python loops with vectorized operations.",
    topics: [
      "Reshaping",
      "Slicing and indexing",
      "Broadcasting",
      "Aggregations and axes",
      "Boolean masks",
      "Vectorization",
    ],
    objectives: [
      "Reshape arrays and explain the resulting dimensions",
      "Use boolean masks to filter values",
      "Apply broadcasting correctly",
      "Aggregate along a chosen axis",
      "Replace a loop with a vectorized expression",
    ],
    technologies: ["numpy", "python"],
    whyLearn:
      "Feature matrices, batches, and image tensors are all arrays. Fluent NumPy is the practical prerequisite for Pandas, scikit-learn, and PyTorch.",
    officialDocs: [r.numpyBeginners, r.numpyDocs],
    youtubeVideo: r.fccNumpy,
    exercises: [
      "Reshape a 1D array into a 2D matrix and back",
      "Filter values with a boolean mask",
      "Compute row and column means with axis",
      "Replace a nested loop with broadcasting",
    ],
    miniProject: {
      title: "Vectorized Data Processing",
      description:
        "Process a small numerical dataset with NumPy only, using masks, broadcasting, and aggregations, and compare the runtime with a loop-based version.",
      checklist: [
        "Use at least three array operations",
        "Use a boolean mask",
        "Use broadcasting",
        "Aggregate along two axes",
        "Compare runtime with a loop",
      ],
    },
    durationMinutes: 150,
    difficulty: "intermediate",
    prerequisites: ["Probability and Statistics Foundations"],
    useCases: [
      "Preparing feature matrices",
      "Normalizing batches of data",
      "Speeding up numerical pipelines",
    ],
    commonMistakes: [
      "Confusing axis 0 and axis 1",
      "Assuming broadcasting works for any shapes",
      "Mutating a view when a copy was intended",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s1-m4-l2",
    title: "Pandas DataFrames: Loading, Inspecting and Cleaning",
    description:
      "Load tabular data into Pandas, inspect its shape and types, and clean missing, duplicated, and malformed values.",
    topics: [
      "Series and DataFrame",
      "Reading CSV and JSON",
      "Inspecting data",
      "Missing values",
      "Duplicates",
      "Type conversion",
    ],
    objectives: [
      "Load CSV and JSON data into a DataFrame",
      "Inspect shape, columns, types, and summary statistics",
      "Detect and handle missing values deliberately",
      "Remove or investigate duplicates",
      "Convert columns to appropriate types",
    ],
    technologies: ["pandas", "python"],
    whyLearn:
      "Real datasets are messy. Most of an ML project's effort is loading, inspecting, and cleaning tabular data before any model is trained.",
    officialDocs: [r.pandasDocs],
    youtubeVideo: r.fccPandas,
    exercises: [
      "Load a CSV and print shape, dtypes, and summary statistics",
      "Count and handle missing values per column",
      "Find and remove duplicate rows",
      "Convert a string date column to datetime",
    ],
    miniProject: {
      title: "Data Cleaning Report",
      description:
        "Clean a messy dataset and produce a report documenting missing values, duplicates, type fixes, and the decisions made.",
      checklist: [
        "Load the dataset",
        "Inspect shape and types",
        "Handle missing values with a stated policy",
        "Resolve duplicates",
        "Write a cleaning report",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["NumPy Arrays, Indexing and Vectorized Computation"],
    useCases: [
      "Preparing a dataset for analysis",
      "Auditing data quality",
      "Building a reusable cleaning pipeline",
    ],
    commonMistakes: [
      "Dropping missing values without understanding why they are missing",
      "Ignoring dtype problems",
      "Cleaning in place and losing the original data",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s1-m4-l3",
    title: "Grouping, Aggregation and Data Visualization",
    description:
      "Summarize data with group-by operations and communicate findings with clear, honest visualizations.",
    topics: [
      "Group-by",
      "Aggregation",
      "Pivot tables",
      "Matplotlib basics",
      "Chart choice",
      "Misleading charts",
    ],
    objectives: [
      "Group data and compute multiple aggregations",
      "Build a pivot table for a two-dimensional summary",
      "Create line, bar, and scatter plots",
      "Choose a chart that matches the question",
      "Recognize a misleading visualization",
    ],
    technologies: ["pandas", "matplotlib", "python"],
    whyLearn:
      "Analysis only creates value when it is communicated. Grouping and visualization turn raw rows into decisions.",
    officialDocs: [r.pandasDocs, r.matplotlibDocs],
    youtubeVideo: r.fccPandas,
    exercises: [
      "Group sales by month and compute totals and counts",
      "Build a pivot table of category by region",
      "Plot a time series and a distribution",
      "Critique one misleading chart",
    ],
    miniProject: {
      title: "Exploratory Data Analysis Report",
      description:
        "Produce an EDA report for a real dataset with grouped summaries, at least three charts, and written findings.",
      checklist: [
        "Compute grouped summaries",
        "Build one pivot table",
        "Create at least three charts",
        "Write findings in plain language",
        "Note one limitation of the data",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Pandas DataFrames: Loading, Inspecting and Cleaning"],
    useCases: [
      "Understanding a new dataset",
      "Reporting business metrics",
      "Finding patterns before modeling",
    ],
    commonMistakes: [
      "Using a pie chart for many categories",
      "Truncating a y-axis to exaggerate change",
      "Aggregating without checking group sizes",
    ],
    depth: "implement",
  }),
];

const integratedLab = [
  defineLesson({
    id: "aiml-s1-m5-l1",
    title: "Integrated Laboratory — Data to Insight",
    description:
      "Combine Python, mathematics, NumPy, and Pandas in one guided laboratory that takes a raw dataset to a documented insight.",
    topics: [
      "Project workflow",
      "Data loading",
      "Cleaning",
      "Statistical summary",
      "Visualization",
      "Written analysis",
    ],
    objectives: [
      "Structure an analysis project end to end",
      "Apply cleaning and validation before analysis",
      "Use statistics to describe the data",
      "Communicate findings with charts",
      "State limitations honestly",
    ],
    technologies: ["python", "numpy", "pandas", "matplotlib"],
    whyLearn:
      "This laboratory is the first time the semester's subjects combine. It proves you can take a real dataset and produce a trustworthy, explained result.",
    officialDocs: [r.pandasDocs, r.matplotlibDocs],
    youtubeVideo: r.fccPandas,
    exercises: [
      "Choose a public dataset and document its source",
      "Clean and validate the data",
      "Compute descriptive statistics",
      "Create a small set of charts",
    ],
    miniProject: {
      title: "Data-to-Insight Report",
      description:
        "Deliver a reproducible notebook and a one-page written report that turns a raw dataset into three defensible insights.",
      checklist: [
        "Document the data source",
        "Clean and validate the data",
        "Compute descriptive statistics",
        "Include at least three charts",
        "State three insights and their limitations",
      ],
    },
    durationMinutes: 240,
    difficulty: "intermediate",
    prerequisites: ["Grouping, Aggregation and Data Visualization"],
    useCases: [
      "Portfolio data-analysis project",
      "Preparing for the ML workflow semester",
      "Practicing reproducible analysis",
    ],
    commonMistakes: [
      "Skipping data validation",
      "Presenting insights without uncertainty",
      "Leaving the notebook unreproducible",
    ],
    depth: "implement",
  }),
];

const capstone: Capstone = {
  id: "aiml-capstone-1",
  title: "Python Data Analysis Toolkit",
  description:
    "Build a reproducible Python toolkit that loads, cleans, validates, analyzes, and visualizes a real dataset, with tests and a written report.",
  objectives: [
    "Set up a reproducible Python project",
    "Model and validate records with Python objects",
    "Apply NumPy and Pandas to clean and transform data",
    "Use statistical summaries and charts to communicate findings",
    "Test the pipeline and document the results",
  ],
  requiredSkills: [
    "Python",
    "NumPy",
    "Pandas",
    "Data cleaning",
    "Statistics",
    "Visualization",
    "Testing",
  ],
  difficulty: "intermediate",
  estimatedHours: 20,
  xp: 450,
  technologies: ["python", "numpy", "pandas", "matplotlib", "testing"],
  checklist: [
    "Project uses a virtual environment and pinned dependencies",
    "Data is loaded, cleaned, and validated with documented decisions",
    "At least three statistical summaries and three charts",
    "Pipeline is covered by pytest tests",
    "Notebook or report is reproducible from a single command",
    "Written report states insights and limitations",
  ],
};

export const aiMlSemester1 = defineSemester({
  id: "aiml-semester-1",
  number: 1,
  title: "Python, Mathematics and Data Foundations",
  description:
    "A parallel foundation semester: Python programming, object-oriented design, mathematical intuition, probability, and scientific data handling are studied together. Week 1 is a fully daily guided plan.",
  tagline: "Learn to program, reason mathematically, and handle real data",
  icon: Code2,
  color: "#8B5CF6",
  duration: "6 weeks",
  trackId: "ai-ml-engineering",
  unitLabel: "Semester",
  modules: [
    defineModule(
      "aiml-s1-m1",
      "Python Programming Foundations",
      "Daily Python foundations: setup, control flow, data structures, files, NumPy, and a first mathematics mini project. This subject supplies the language used by every later subject.",
      ["python", "numpy"],
      aiWeekOne
    ),
    defineModule(
      "aiml-s1-m2",
      "Python Engineering Practice",
      "Object-oriented design, reproducible environments, testing, and debugging. This subject turns scripts into maintainable projects.",
      ["python", "oop", "testing", "tooling"],
      pythonEngineering
    ),
    defineModule(
      "aiml-s1-m3",
      "Mathematical Foundations",
      "Vectors, matrices, derivatives, gradients, probability, and statistics. This subject provides the intuition behind every ML algorithm.",
      ["mathematics", "linear-algebra", "calculus", "statistics"],
      mathFoundations
    ),
    defineModule(
      "aiml-s1-m4",
      "Scientific Data Handling",
      "NumPy arrays, vectorization, Pandas DataFrames, cleaning, grouping, and visualization. This subject turns raw data into analysis.",
      ["numpy", "pandas", "matplotlib"],
      dataHandling
    ),
    defineModule(
      "aiml-s1-m5",
      "Integrated Laboratory",
      "A guided laboratory that combines Python, mathematics, NumPy, and Pandas into one reproducible data-to-insight project.",
      ["python", "numpy", "pandas", "matplotlib"],
      integratedLab
    ),
  ],
  capstone,
});
