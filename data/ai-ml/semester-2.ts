import { Sigma } from "lucide-react";
import type { Capstone } from "@/types";
import {
  defineLesson,
  defineModule,
  defineSemester,
  resources as r,
} from "../builders";

const linearAlgebra = [
  defineLesson({
    id: "aiml-s2-m1-l1",
    title: "Matrix Operations, Rank and Inverse",
    description:
      "Deepen linear algebra with matrix rank, inverses, determinants, and systems of linear equations, and see how they appear in ML.",
    topics: [
      "Matrix rank",
      "Determinants",
      "Inverses",
      "Systems of equations",
      "Orthogonality",
      "Norms",
    ],
    objectives: [
      "Compute the rank of a matrix",
      "Explain what a determinant indicates",
      "Solve a small linear system",
      "Compute vector and matrix norms",
      "Connect rank to redundant features",
    ],
    technologies: ["linear-algebra", "numpy", "mathematics"],
    whyLearn:
      "Rank and invertibility explain why some regression problems have unique solutions and others do not. Norms appear in loss functions and regularization.",
    officialDocs: [r.numpyDocs],
    youtubeVideo: r.threeBlueLinear,
    exercises: [
      "Compute the rank of three matrices with NumPy",
      "Solve a 3x3 linear system",
      "Compute L1 and L2 norms",
      "Explain what a singular matrix means for regression",
    ],
    miniProject: {
      title: "Linear Algebra Operations Library",
      description:
        "Implement a small library of matrix operations with NumPy, including rank, inverse, determinant, and norms, with tests.",
      checklist: [
        "Implement rank and determinant",
        "Implement matrix inverse with error handling",
        "Implement L1 and L2 norms",
        "Test singular and non-singular cases",
        "Explain each operation in a docstring",
      ],
    },
    durationMinutes: 150,
    difficulty: "intermediate",
    prerequisites: ["AI/ML Semester 1"],
    useCases: [
      "Understanding regression solvability",
      "Feature redundancy analysis",
      "Loss-function and regularization intuition",
    ],
    commonMistakes: [
      "Inverting a singular matrix",
      "Confusing rank with shape",
      "Using the wrong norm for the problem",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "aiml-s2-m1-l2",
    title: "Eigenvalues, Eigenvectors and SVD",
    description:
      "Understand eigenvectors, eigenvalues, and singular value decomposition, and connect them to dimensionality reduction and PCA.",
    topics: [
      "Eigenvalues and eigenvectors",
      "Diagonalization",
      "Singular value decomposition",
      "Principal components",
      "Variance direction",
      "Dimensionality reduction",
    ],
    objectives: [
      "Explain an eigenvector as a direction preserved by a transformation",
      "Compute eigenvalues with NumPy",
      "Describe SVD in plain language",
      "Connect principal components to variance",
      "Reduce a dataset to two dimensions for visualization",
    ],
    technologies: ["linear-algebra", "numpy", "mathematics"],
    whyLearn:
      "SVD and PCA are the mathematical basis of dimensionality reduction, embeddings, and recommender systems. They also make high-dimensional data visualizable.",
    officialDocs: [r.numpyDocs, r.sklearnGuide],
    youtubeVideo: r.threeBlueLinear,
    exercises: [
      "Compute eigenvalues and eigenvectors of a 2x2 matrix",
      "Run SVD on a small matrix",
      "Apply PCA to a dataset and plot two components",
      "Explain how much variance the first component captures",
    ],
    miniProject: {
      title: "PCA Visualization Lab",
      description:
        "Apply PCA to a real dataset, reduce it to two dimensions, visualize the result, and explain the explained variance.",
      checklist: [
        "Standardize the features",
        "Fit PCA",
        "Plot the two components",
        "Report explained variance",
        "Interpret the components",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Matrix Operations, Rank and Inverse"],
    useCases: [
      "Visualizing high-dimensional data",
      "Feature compression",
      "Understanding embeddings",
    ],
    commonMistakes: [
      "Applying PCA without scaling features",
      "Assuming components are original features",
      "Ignoring explained variance",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "aiml-s2-m1-l3",
    title: "Numerical Stability and Floating-Point Reality",
    description:
      "Understand why floating-point arithmetic is not exact and how numerical stability affects model training and evaluation.",
    topics: [
      "Floating-point representation",
      "Precision and rounding",
      "Numerical stability",
      "Overflow and underflow",
      "Log-sum-exp intuition",
      "Reproducibility",
    ],
    objectives: [
      "Explain why 0.1 + 0.2 is not exactly 0.3",
      "Choose appropriate tolerances for comparisons",
      "Recognize catastrophic cancellation",
      "Explain why log-probabilities are used",
      "Set random seeds for reproducibility",
    ],
    technologies: ["numpy", "mathematics", "python"],
    whyLearn:
      "Silent numerical errors cause models that train but produce wrong results. Numerical awareness is what separates a working experiment from a misleading one.",
    officialDocs: [r.numpyDocs],
    youtubeVideo: r.threeBlueCalculus,
    exercises: [
      "Demonstrate floating-point error in a sum",
      "Compare exact and tolerant equality",
      "Compute a probability product that underflows, then use logs",
      "Set seeds and verify reproducibility",
    ],
    miniProject: {
      title: "Numerical Stability Notes",
      description:
        "Create a notebook demonstrating three numerical pitfalls, the fix for each, and a reproducibility check with seeds.",
      checklist: [
        "Demonstrate floating-point error",
        "Show a cancellation example",
        "Show a log-space fix",
        "Verify seeded reproducibility",
        "Write a short summary",
      ],
    },
    durationMinutes: 150,
    difficulty: "advanced",
    prerequisites: ["Eigenvalues, Eigenvectors and SVD"],
    useCases: [
      "Debugging NaN losses",
      "Comparing model outputs reliably",
      "Reproducing experiments",
    ],
    commonMistakes: [
      "Comparing floats with equality",
      "Multiplying many small probabilities",
      "Forgetting to set seeds",
    ],
    depth: "understand",
  }),
];

const statistics = [
  defineLesson({
    id: "aiml-s2-m2-l1",
    title: "Distributions, Estimation and the Central Limit Theorem",
    description:
      "Study common distributions, estimators, confidence intervals, and the central limit theorem that justifies much of statistical practice.",
    topics: [
      "Common distributions",
      "Estimators",
      "Sampling distributions",
      "Confidence intervals",
      "Central limit theorem",
      "Bias and variance of estimators",
    ],
    objectives: [
      "Recognize normal, Bernoulli, binomial, and uniform distributions",
      "Explain an estimator and its sampling distribution",
      "Compute a confidence interval for a mean",
      "State the central limit theorem",
      "Distinguish estimator bias from variance",
    ],
    technologies: ["statistics", "numpy", "mathematics"],
    whyLearn:
      "Model evaluation is estimation under uncertainty. Confidence intervals and sampling distributions explain how much to trust a metric.",
    officialDocs: [r.khanProbability],
    youtubeVideo: r.statQuest,
    exercises: [
      "Simulate samples from three distributions",
      "Estimate a mean and build a confidence interval",
      "Demonstrate the central limit theorem with repeated sampling",
      "Compare a biased and unbiased estimator",
    ],
    miniProject: {
      title: "Sampling and Estimation Lab",
      description:
        "Simulate sampling, build confidence intervals, and demonstrate the central limit theorem with plots and written conclusions.",
      checklist: [
        "Simulate at least three distributions",
        "Build a confidence interval",
        "Demonstrate the central limit theorem",
        "Compare estimator bias",
        "Write conclusions",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Matrix Operations, Rank and Inverse"],
    useCases: [
      "Interpreting evaluation metrics",
      "Designing A/B tests",
      "Understanding uncertainty in results",
    ],
    commonMistakes: [
      "Treating a confidence interval as a probability about the parameter",
      "Ignoring sample size",
      "Assuming normality without checking",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "aiml-s2-m2-l2",
    title: "Hypothesis Testing, Correlation and Causality",
    description:
      "Learn hypothesis tests, p-values, effect size, and the limits of observational data, including why correlation is not causation.",
    topics: [
      "Hypothesis testing",
      "p-values",
      "Effect size",
      "Type I and II errors",
      "Correlation",
      "Causal inference awareness",
    ],
    objectives: [
      "Set up a null and alternative hypothesis",
      "Interpret a p-value correctly",
      "Explain statistical vs practical significance",
      "Distinguish correlation from causation",
      "Recognize confounding variables",
    ],
    technologies: ["statistics", "python"],
    whyLearn:
      "Data-driven decisions fail when tests are misread. Correct interpretation of significance and causality prevents costly conclusions.",
    officialDocs: [r.khanProbability],
    youtubeVideo: r.statQuest,
    exercises: [
      "Run a t-test on two simulated groups",
      "Interpret a p-value in plain language",
      "Compute and interpret a correlation matrix",
      "Identify a confounding variable in a scenario",
    ],
    miniProject: {
      title: "Experiment Analysis Report",
      description:
        "Analyze a simulated A/B test, report the effect size and uncertainty, and explain what can and cannot be concluded.",
      checklist: [
        "State the hypothesis",
        "Run the test",
        "Report effect size and interval",
        "Explain limitations",
        "Avoid causal overreach",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Distributions, Estimation and the Central Limit Theorem"],
    useCases: [
      "A/B testing",
      "Feature impact analysis",
      "Avoiding false conclusions",
    ],
    commonMistakes: [
      "Saying a p-value is the probability the hypothesis is true",
      "Confusing statistical and practical significance",
      "Claiming causation from observational data",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "aiml-s2-m2-l3",
    title: "Bayesian Thinking and Information Theory Intuition",
    description:
      "Build intuition for Bayes' theorem, priors and posteriors, and the information-theoretic ideas behind loss functions.",
    topics: [
      "Conditional probability",
      "Bayes' theorem",
      "Priors and posteriors",
      "Entropy",
      "Cross-entropy",
      "KL divergence",
    ],
    objectives: [
      "Apply Bayes' theorem to a practical problem",
      "Explain prior, likelihood, and posterior",
      "Compute entropy for a simple distribution",
      "Explain cross-entropy as a loss function",
      "Describe KL divergence intuitively",
    ],
    technologies: ["statistics", "information-theory", "mathematics"],
    whyLearn:
      "Cross-entropy is the default loss for classification, and Bayesian reasoning explains uncertainty and regularization. These ideas recur throughout deep learning.",
    officialDocs: [r.khanProbability],
    youtubeVideo: r.statQuest,
    exercises: [
      "Solve a medical-test Bayes problem",
      "Compute entropy for two distributions",
      "Compute cross-entropy for a prediction",
      "Explain why KL divergence is asymmetric",
    ],
    miniProject: {
      title: "Bayes and Entropy Notebook",
      description:
        "Create a notebook solving a Bayes problem, computing entropy and cross-entropy, and explaining the connection to classification loss.",
      checklist: [
        "Solve a Bayes problem",
        "Compute entropy",
        "Compute cross-entropy",
        "Explain KL divergence",
        "Connect to classification loss",
      ],
    },
    durationMinutes: 150,
    difficulty: "advanced",
    prerequisites: ["Hypothesis Testing, Correlation and Causality"],
    useCases: [
      "Understanding classification loss",
      "Reasoning under uncertainty",
      "Reading probabilistic models",
    ],
    commonMistakes: [
      "Confusing P(A|B) with P(B|A)",
      "Ignoring the base rate",
      "Treating cross-entropy as symmetric",
    ],
    depth: "understand",
  }),
];

const dataProcessing = [
  defineLesson({
    id: "aiml-s2-m3-l1",
    title: "Joins, Merging and Reshaping Data",
    description:
      "Combine multiple tables with joins and reshape data between wide and long formats, the operations behind feature assembly.",
    topics: [
      "Inner, left, right, and outer joins",
      "Merge keys",
      "Concatenation",
      "Pivot and melt",
      "Multi-index",
      "Join validation",
    ],
    objectives: [
      "Merge DataFrames with different join types",
      "Validate row counts after a join",
      "Reshape data between wide and long formats",
      "Detect duplicate keys that inflate joins",
      "Build a feature table from multiple sources",
    ],
    technologies: ["pandas", "python", "data-processing"],
    whyLearn:
      "Features rarely live in one table. Joining and reshaping data correctly is the difference between a valid dataset and a subtle leak.",
    officialDocs: [r.pandasDocs],
    youtubeVideo: r.fccPandas,
    exercises: [
      "Merge two tables with a left join and verify row counts",
      "Find duplicate keys causing row inflation",
      "Pivot a long table into a wide feature table",
      "Melt a wide table back into long format",
    ],
    miniProject: {
      title: "Feature Table Assembly",
      description:
        "Assemble a feature table from at least three source tables, validate every join, and document the resulting schema.",
      checklist: [
        "Use at least two join types",
        "Validate row counts",
        "Reshape at least once",
        "Document the schema",
        "Check for duplicate keys",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["AI/ML Semester 1"],
    useCases: [
      "Building ML feature tables",
      "Combining operational data sources",
      "Preparing analytics datasets",
    ],
    commonMistakes: [
      "Joining on non-unique keys and inflating rows",
      "Using an inner join and silently dropping data",
      "Losing the original index during reshaping",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s2-m3-l2",
    title: "Feature Engineering and Data Leakage",
    description:
      "Create informative features from raw data and recognize leakage, the most common cause of models that look great and fail in production.",
    topics: [
      "Feature types",
      "Encoding categorical variables",
      "Scaling",
      "Date and time features",
      "Leakage",
      "Train/test contamination",
    ],
    objectives: [
      "Encode categorical variables appropriately",
      "Scale numeric features without leaking test statistics",
      "Derive features from dates and text",
      "Identify target leakage",
      "Build a leakage-free preprocessing pipeline",
    ],
    technologies: ["pandas", "sklearn", "feature-engineering"],
    whyLearn:
      "Model quality is bounded by feature quality, and leakage can make a useless model look excellent. This is the most expensive mistake in applied ML.",
    officialDocs: [r.sklearnGuide, r.pandasDocs],
    youtubeVideo: r.statQuest,
    exercises: [
      "Encode a categorical column with one-hot encoding",
      "Fit a scaler on training data only",
      "Derive day-of-week and lag features from a timestamp",
      "Find a target leak in a sample dataset",
    ],
    miniProject: {
      title: "Leakage-Free Feature Pipeline",
      description:
        "Build a preprocessing pipeline that encodes and scales features using only training statistics, and document how leakage is prevented.",
      checklist: [
        "Encode categorical features",
        "Scale using training statistics",
        "Derive at least two features",
        "Document leakage risks",
        "Verify no target information is used",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Joins, Merging and Reshaping Data"],
    useCases: [
      "Preparing features for a model",
      "Diagnosing suspiciously good results",
      "Building reusable preprocessing",
    ],
    commonMistakes: [
      "Scaling before splitting the data",
      "Using future information in a feature",
      "Encoding categories from the full dataset",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s2-m3-l3",
    title: "SQL for Data Analysis and Integration with Python",
    description:
      "Use SQL to aggregate and join data, then bring results into Python for analysis. Connect the AI track to backend data engineering.",
    topics: [
      "SQL aggregation",
      "Joins",
      "Window functions awareness",
      "Connecting Python to a database",
      "Query results as DataFrames",
      "Data pipeline boundaries",
    ],
    objectives: [
      "Write aggregate and join queries for analysis",
      "Use a window function for a ranking or running total",
      "Connect Python to a SQL database",
      "Load query results into a DataFrame",
      "Decide whether to process in SQL or Python",
    ],
    technologies: ["sql", "postgresql", "pandas", "python"],
    whyLearn:
      "Most real data lives in relational databases. SQL skills connect the AI track to the Backend track and make large-scale analysis possible.",
    officialDocs: [r.postgresTutorial, r.pandasDocs],
    youtubeVideo: r.fccSql,
    exercises: [
      "Write three aggregate queries against a sample database",
      "Use a window function to rank rows",
      "Query a database from Python and load a DataFrame",
      "Compare a SQL aggregation with a Pandas one",
    ],
    miniProject: {
      title: "SQL-to-DataFrame Analysis",
      description:
        "Connect Python to a SQL database, extract an analysis dataset with SQL, and complete a small analysis in Pandas.",
      checklist: [
        "Write at least three SQL queries",
        "Use a join and an aggregation",
        "Load results into Pandas",
        "Complete an analysis",
        "Explain the SQL/Python boundary",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Joins, Merging and Reshaping Data"],
    useCases: [
      "Analyzing production data",
      "Building reproducible data extracts",
      "Collaborating with backend engineers",
    ],
    commonMistakes: [
      "Pulling entire tables into memory",
      "Duplicating rows with a careless join",
      "Ignoring indexes and query cost",
    ],
    depth: "implement",
  }),
];

const visualization = [
  defineLesson({
    id: "aiml-s2-m4-l1",
    title: "Exploratory Visualization and Chart Design",
    description:
      "Choose the right chart for a question and design visualizations that reveal structure instead of decorating it.",
    topics: [
      "Chart types",
      "Encoding channels",
      "Small multiples",
      "Distributions",
      "Relationships",
      "Design principles",
    ],
    objectives: [
      "Match a chart type to a question",
      "Use position, length, and color effectively",
      "Visualize distributions and relationships",
      "Avoid chart junk",
      "Explain a chart's message in one sentence",
    ],
    technologies: ["matplotlib", "visualization", "python"],
    whyLearn:
      "Exploration is visual. Good charts reveal patterns, outliers, and data-quality problems that summary statistics hide.",
    officialDocs: [r.matplotlibDocs],
    youtubeVideo: r.fccPandas,
    exercises: [
      "Plot a distribution with a histogram and a box plot",
      "Plot a relationship with a scatter plot and color",
      "Use small multiples for categories",
      "Redesign a cluttered chart",
    ],
    miniProject: {
      title: "Visualization Gallery",
      description:
        "Create a gallery of at least six charts answering six different questions about one dataset, each with a one-sentence takeaway.",
      checklist: [
        "Include distribution and relationship charts",
        "Use color meaningfully",
        "Include small multiples",
        "Add a takeaway per chart",
        "Remove chart junk",
      ],
    },
    durationMinutes: 150,
    difficulty: "intermediate",
    prerequisites: ["AI/ML Semester 1"],
    useCases: [
      "Exploring a new dataset",
      "Communicating findings",
      "Spotting data-quality issues",
    ],
    commonMistakes: [
      "Using the default chart without considering the question",
      "Overloading color",
      "Hiding outliers",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s2-m4-l2",
    title: "Communicating Analysis and Reproducible Reports",
    description:
      "Turn analysis into a reproducible report that a stakeholder can read and a teammate can rerun.",
    topics: [
      "Narrative structure",
      "Reproducible notebooks",
      "Parameterized analysis",
      "Reporting artifacts",
      "Version control",
      "Peer review",
    ],
    objectives: [
      "Structure an analysis as a narrative",
      "Parameterize a notebook for reruns",
      "Produce a report from a single command",
      "Version analysis code and data references",
      "Review an analysis for reproducibility",
    ],
    technologies: ["python", "documentation", "reproducibility"],
    whyLearn:
      "An analysis nobody can rerun or understand has little value. Reproducible reporting is a professional expectation in data and ML work.",
    officialDocs: [r.pythonTutorial],
    youtubeVideo: r.fccPandas,
    exercises: [
      "Convert an exploratory notebook into a parameterized report",
      "Add a summary section with three findings",
      "Document data sources and versions",
      "Review a teammate's report for reproducibility",
    ],
    miniProject: {
      title: "Reproducible Analysis Report",
      description:
        "Produce a parameterized, reproducible report with a clear narrative, findings, and limitations.",
      checklist: [
        "Parameterize inputs",
        "Run from one command",
        "Include findings and limitations",
        "Document data sources",
        "Pass a reproducibility review",
      ],
    },
    durationMinutes: 150,
    difficulty: "intermediate",
    prerequisites: ["Exploratory Visualization and Chart Design"],
    useCases: [
      "Sharing analysis with stakeholders",
      "Handing off work to a teammate",
      "Building a portfolio",
    ],
    commonMistakes: [
      "Hardcoding file paths",
      "Leaving stale outputs in the notebook",
      "Presenting conclusions without limitations",
    ],
    depth: "implement",
  }),
];

const integratedLab = [
  defineLesson({
    id: "aiml-s2-m5-l1",
    title: "Integrated Laboratory — From Data to Model-Ready Features",
    description:
      "Combine linear algebra, statistics, data processing, and visualization to turn a raw dataset into a validated, model-ready feature table.",
    topics: [
      "Data audit",
      "Statistical profiling",
      "Feature engineering",
      "Leakage prevention",
      "Visual validation",
      "Documentation",
    ],
    objectives: [
      "Audit a dataset for quality and leakage",
      "Profile it statistically",
      "Engineer and validate features",
      "Visualize key relationships",
      "Document decisions and limitations",
    ],
    technologies: ["python", "pandas", "numpy", "matplotlib", "sklearn"],
    whyLearn:
      "This laboratory is the bridge to classical ML: it produces the clean, validated feature table that the next semester's models will consume.",
    officialDocs: [r.pandasDocs, r.sklearnGuide],
    youtubeVideo: r.fccPandas,
    exercises: [
      "Profile the dataset statistically",
      "Identify and remove leakage",
      "Engineer at least five features",
      "Validate the feature table",
    ],
    miniProject: {
      title: "Model-Ready Feature Table",
      description:
        "Deliver a validated, leakage-free feature table with a statistical profile, visual checks, and a documented pipeline.",
      checklist: [
        "Audit data quality",
        "Remove leakage",
        "Engineer features",
        "Validate the table",
        "Document the pipeline",
      ],
    },
    durationMinutes: 240,
    difficulty: "advanced",
    prerequisites: ["SQL for Data Analysis and Integration with Python", "Communicating Analysis and Reproducible Reports"],
    useCases: [
      "Preparing for model training",
      "Building a reusable feature pipeline",
      "Portfolio data-engineering project",
    ],
    commonMistakes: [
      "Engineering features before understanding the data",
      "Missing leakage during validation",
      "Failing to document transformations",
    ],
    depth: "implement",
  }),
];

const capstone: Capstone = {
  id: "aiml-capstone-2",
  title: "Statistical Data Analysis and Feature Pipeline",
  description:
    "Build a reproducible statistical analysis and feature pipeline that ingests raw data, applies rigorous statistics, engineers leakage-free features, and communicates findings.",
  objectives: [
    "Apply linear algebra and statistics to real data",
    "Build a validated, leakage-free feature pipeline",
    "Visualize and communicate findings",
    "Test the pipeline and document decisions",
    "Connect SQL data sources to Python analysis",
  ],
  requiredSkills: [
    "Linear algebra",
    "Statistics",
    "Pandas",
    "SQL",
    "Feature engineering",
    "Visualization",
  ],
  difficulty: "advanced",
  estimatedHours: 24,
  xp: 550,
  technologies: ["python", "numpy", "pandas", "sql", "matplotlib", "sklearn"],
  checklist: [
    "Statistical profiling and hypothesis checks documented",
    "SQL or multi-source data integrated",
    "Features engineered without leakage",
    "Pipeline covered by tests",
    "Visualizations support each finding",
    "Reproducible report with limitations",
  ],
};

export const aiMlSemester2 = defineSemester({
  id: "aiml-semester-2",
  number: 2,
  title: "Mathematics, Statistics and Data Engineering",
  description:
    "A parallel semester where linear algebra, statistics, data processing, and visualization mature together. The integrated laboratory produces the model-ready data used in Semester 3.",
  tagline: "Turn raw data into trustworthy, model-ready evidence",
  icon: Sigma,
  color: "#7C3AED",
  duration: "6 weeks",
  trackId: "ai-ml-engineering",
  unitLabel: "Semester",
  modules: [
    defineModule(
      "aiml-s2-m1",
      "Linear Algebra for Machine Learning",
      "Matrix operations, rank, inverses, eigenvalues, SVD, PCA, and numerical stability. This subject explains the geometry of models.",
      ["linear-algebra", "numpy", "mathematics"],
      linearAlgebra
    ),
    defineModule(
      "aiml-s2-m2",
      "Probability and Statistical Inference",
      "Distributions, estimation, hypothesis testing, causality, Bayesian reasoning, and information theory. This subject explains uncertainty and loss.",
      ["statistics", "probability", "mathematics"],
      statistics
    ),
    defineModule(
      "aiml-s2-m3",
      "Data Processing and Engineering",
      "Joins, reshaping, feature engineering, leakage prevention, and SQL integration. This subject prepares data for modeling.",
      ["pandas", "sql", "feature-engineering"],
      dataProcessing
    ),
    defineModule(
      "aiml-s2-m4",
      "Visualization and Communication",
      "Chart design, exploratory visualization, reproducible reports, and peer review. This subject turns analysis into shared understanding.",
      ["matplotlib", "visualization", "documentation"],
      visualization
    ),
    defineModule(
      "aiml-s2-m5",
      "Integrated Laboratory",
      "A guided laboratory that produces a validated, leakage-free, model-ready feature table.",
      ["python", "pandas", "sklearn"],
      integratedLab
    ),
  ],
  capstone,
});
