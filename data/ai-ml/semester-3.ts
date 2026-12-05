import { BrainCircuit } from "lucide-react";
import type { Capstone } from "@/types";
import {
  defineLesson,
  defineModule,
  defineSemester,
  resources as r,
} from "../builders";

const mlFundamentals = [
  defineLesson({
    id: "aiml-s3-m1-l1",
    title: "What Machine Learning Is and the ML Workflow",
    description:
      "Understand the machine-learning paradigm: learning from data, the types of learning, and the end-to-end workflow from problem to deployed model.",
    topics: [
      "Machine learning vs traditional programming",
      "Supervised, unsupervised, and reinforcement learning",
      "Features and labels",
      "Training and inference",
      "The ML workflow",
      "Project framing",
    ],
    objectives: [
      "Explain how ML differs from explicit programming",
      "Distinguish supervised, unsupervised, and reinforcement learning",
      "Identify features and labels for a problem",
      "Describe the end-to-end ML workflow",
      "Frame a real problem as a learning task",
    ],
    technologies: ["machine-learning", "sklearn", "python"],
    whyLearn:
      "Most ML failures are framing failures. Understanding the workflow prevents jumping to a model before the problem, data, and success metric are clear.",
    officialDocs: [r.sklearnGuide],
    youtubeVideo: r.fccSklearn,
    exercises: [
      "Classify five problems as supervised, unsupervised, or reinforcement",
      "Define features and labels for a churn problem",
      "List the workflow stages for a prediction task",
      "Write a problem statement with a success metric",
    ],
    miniProject: {
      title: "Problem Framing Document",
      description:
        "Take one real prediction problem and write a framing document with features, labels, learning type, success metric, and risks.",
      checklist: [
        "State the problem clearly",
        "Identify features and labels",
        "Choose the learning type",
        "Define a success metric",
        "List data and ethical risks",
      ],
    },
    durationMinutes: 150,
    difficulty: "beginner",
    prerequisites: ["AI/ML Semester 2"],
    useCases: [
      "Starting a new ML project",
      "Reviewing an ML proposal",
      "Avoiding premature modeling",
    ],
    commonMistakes: [
      "Choosing a model before defining success",
      "Ignoring how labels were collected",
      "Treating an unsupervised problem as supervised",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "aiml-s3-m1-l2",
    title: "Train, Validation and Test Splits",
    description:
      "Split data correctly, understand why a test set must stay untouched, and choose validation strategies that match the data.",
    topics: [
      "Train, validation, and test sets",
      "Holdout splits",
      "Stratification",
      "Cross-validation",
      "Time-series splits",
      "Data leakage in splits",
    ],
    objectives: [
      "Split data into train, validation, and test sets",
      "Use stratification for imbalanced classes",
      "Apply k-fold cross-validation",
      "Choose a time-series split for temporal data",
      "Recognize leakage caused by bad splits",
    ],
    technologies: ["sklearn", "machine-learning", "python"],
    whyLearn:
      "The split is the foundation of honest evaluation. A contaminated test set makes every later metric meaningless.",
    officialDocs: [r.sklearnGuide, r.sklearnMetrics],
    youtubeVideo: r.fccSklearn,
    exercises: [
      "Split a dataset into train and test sets",
      "Compare a stratified split with a random one",
      "Run five-fold cross-validation",
      "Design a time-series split for a forecasting problem",
    ],
    miniProject: {
      title: "Validation Strategy Report",
      description:
        "Design and justify a validation strategy for two datasets, one balanced classification and one time series.",
      checklist: [
        "Split train and test",
        "Use stratification where needed",
        "Apply cross-validation",
        "Design a temporal split",
        "Explain leakage risks",
      ],
    },
    durationMinutes: 150,
    difficulty: "intermediate",
    prerequisites: ["What Machine Learning Is and the ML Workflow"],
    useCases: [
      "Evaluating models honestly",
      "Forecasting with temporal data",
      "Handling imbalanced datasets",
    ],
    commonMistakes: [
      "Tuning on the test set",
      "Using a random split for time series",
      "Forgetting stratification for rare classes",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s3-m1-l3",
    title: "Baselines, Overfitting and the Bias-Variance Trade-off",
    description:
      "Establish a baseline before modeling, and understand underfitting, overfitting, and the bias-variance trade-off that explains them.",
    topics: [
      "Baselines",
      "Underfitting",
      "Overfitting",
      "Bias and variance",
      "Model complexity",
      "Learning curves",
    ],
    objectives: [
      "Build a simple baseline for any task",
      "Recognize underfitting and overfitting from metrics",
      "Explain the bias-variance trade-off",
      "Read a learning curve",
      "Choose a next step based on the diagnosis",
    ],
    technologies: ["sklearn", "machine-learning", "python"],
    whyLearn:
      "Without a baseline, no metric means anything. Bias-variance reasoning tells you whether to add data, add complexity, or simplify.",
    officialDocs: [r.sklearnGuide, r.sklearnMetrics],
    youtubeVideo: r.statQuest,
    exercises: [
      "Build a majority-class baseline",
      "Overfit a deep tree and observe the gap",
      "Plot learning curves for a model",
      "Diagnose underfit vs overfit from metrics",
    ],
    miniProject: {
      title: "Model Diagnosis Notebook",
      description:
        "Compare a baseline with an overfit and an underfit model, plot learning curves, and write a diagnosis for each.",
      checklist: [
        "Build a baseline",
        "Show an overfit model",
        "Show an underfit model",
        "Plot learning curves",
        "Write a diagnosis",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Train, Validation and Test Splits"],
    useCases: [
      "Deciding whether a model is good enough",
      "Debugging poor performance",
      "Communicating model quality",
    ],
    commonMistakes: [
      "Skipping the baseline",
      "Judging a model by training accuracy",
      "Adding complexity when the problem is data quality",
    ],
    depth: "understand",
  }),
];

const supervised = [
  defineLesson({
    id: "aiml-s3-m2-l1",
    title: "Linear and Logistic Regression",
    description:
      "Understand the two foundational supervised models: linear regression for continuous targets and logistic regression for classification.",
    topics: [
      "Linear regression",
      "Least squares",
      "Logistic regression",
      "Sigmoid",
      "Coefficients and interpretation",
      "Regularization",
    ],
    objectives: [
      "Fit and interpret a linear regression",
      "Explain the sigmoid and probability output",
      "Interpret coefficients cautiously",
      "Apply L1 and L2 regularization",
      "Explain when a linear model is appropriate",
    ],
    technologies: ["sklearn", "machine-learning", "statistics"],
    whyLearn:
      "Linear and logistic regression are the reference models of ML: fast, interpretable, and the baseline every complex model must beat.",
    officialDocs: [r.sklearnGuide],
    youtubeVideo: r.statQuest,
    exercises: [
      "Fit a linear regression and inspect coefficients",
      "Fit a logistic regression and predict probabilities",
      "Compare L1 and L2 regularization",
      "Explain why coefficient magnitude is not importance",
    ],
    miniProject: {
      title: "Regression and Classification Baseline",
      description:
        "Build linear and logistic regression baselines on two datasets, interpret the coefficients, and document the results.",
      checklist: [
        "Fit both models",
        "Interpret coefficients",
        "Apply regularization",
        "Report metrics",
        "Explain limitations",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Baselines, Overfitting and the Bias-Variance Trade-off"],
    useCases: [
      "Interpretable baselines",
      "Risk and pricing models",
      "Understanding regularization",
    ],
    commonMistakes: [
      "Interpreting coefficients as causal effects",
      "Forgetting to scale features for regularized models",
      "Using linear regression for a binary target",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s3-m2-l2",
    title: "Decision Trees, Random Forests and Gradient Boosting",
    description:
      "Learn tree-based models from a single decision tree through random forests and gradient boosting, the workhorses of tabular ML.",
    topics: [
      "Decision trees",
      "Splitting criteria",
      "Random forests",
      "Bagging",
      "Gradient boosting",
      "Feature importance",
    ],
    objectives: [
      "Explain how a decision tree splits data",
      "Recognize when a tree overfits",
      "Build a random forest and explain bagging",
      "Build a gradient-boosted model",
      "Interpret feature importance cautiously",
    ],
    technologies: ["sklearn", "machine-learning", "tabular-data"],
    whyLearn:
      "Tree ensembles are the strongest default for tabular data and appear constantly in industry. Understanding them is essential practical ML.",
    officialDocs: [r.sklearnGuide],
    youtubeVideo: r.statQuest,
    exercises: [
      "Train a shallow and a deep decision tree",
      "Build a random forest and compare with a single tree",
      "Train a gradient-boosting model",
      "Compare feature importance across models",
    ],
    miniProject: {
      title: "Tabular Model Comparison",
      description:
        "Compare a single tree, a random forest, and a gradient-boosted model on one tabular dataset, with metrics and interpretation.",
      checklist: [
        "Train three model families",
        "Tune depth or estimators",
        "Compare metrics",
        "Interpret feature importance",
        "Document trade-offs",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Linear and Logistic Regression"],
    useCases: [
      "Tabular prediction tasks",
      "Fraud and churn models",
      "Feature-importance analysis",
    ],
    commonMistakes: [
      "Letting trees grow until they overfit",
      "Trusting feature importance as causation",
      "Ignoring class imbalance",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s3-m2-l3",
    title: "Support Vector Machines, k-NN and Naive Bayes",
    description:
      "Understand three classic algorithms and the geometric and probabilistic ideas behind them, plus when each is a sensible choice.",
    topics: [
      "Support vector machines",
      "Margins and kernels",
      "k-nearest neighbors",
      "Distance metrics",
      "Naive Bayes",
      "Algorithm selection",
    ],
    objectives: [
      "Explain the maximum-margin idea",
      "Use a kernel for non-linear data",
      "Apply k-NN and explain the distance metric",
      "Apply Naive Bayes to text",
      "Choose an algorithm based on data and constraints",
    ],
    technologies: ["sklearn", "machine-learning", "python"],
    whyLearn:
      "These algorithms teach core ML ideas (margins, similarity, probabilistic assumptions) and remain useful baselines in specialized settings.",
    officialDocs: [r.sklearnGuide],
    youtubeVideo: r.statQuest,
    exercises: [
      "Train an SVM with a linear and an RBF kernel",
      "Apply k-NN and vary k",
      "Train a Naive Bayes text classifier",
      "Compare three algorithms on one dataset",
    ],
    miniProject: {
      title: "Algorithm Selection Study",
      description:
        "Compare SVM, k-NN, and Naive Bayes on two datasets and write a recommendation based on accuracy, speed, and interpretability.",
      checklist: [
        "Train all three algorithms",
        "Tune at least one hyperparameter",
        "Compare metrics and runtime",
        "Discuss interpretability",
        "Write a recommendation",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Decision Trees, Random Forests and Gradient Boosting"],
    useCases: [
      "Text classification baselines",
      "Small-dataset modeling",
      "Understanding similarity-based methods",
    ],
    commonMistakes: [
      "Using k-NN without scaling features",
      "Choosing a kernel without validation",
      "Applying Naive Bayes where independence is badly violated",
    ],
    depth: "understand",
  }),
];

const evaluation = [
  defineLesson({
    id: "aiml-s3-m3-l1",
    title: "Classification Metrics and Confusion Matrices",
    description:
      "Evaluate classifiers with accuracy, precision, recall, F1, ROC-AUC, and confusion matrices, and choose metrics that match the cost of errors.",
    topics: [
      "Confusion matrix",
      "Precision and recall",
      "F1 score",
      "ROC and AUC",
      "Class imbalance",
      "Cost-sensitive evaluation",
    ],
    objectives: [
      "Read a confusion matrix",
      "Compute precision, recall, and F1",
      "Explain why accuracy misleads on imbalanced data",
      "Interpret ROC-AUC and its limits",
      "Choose a metric based on error costs",
    ],
    technologies: ["sklearn", "machine-learning", "evaluation"],
    whyLearn:
      "A single number can hide a broken model. Choosing the right metric is a design decision that must reflect the real-world cost of mistakes.",
    officialDocs: [r.sklearnMetrics],
    youtubeVideo: r.statQuest,
    exercises: [
      "Build a confusion matrix for a classifier",
      "Compute precision, recall, and F1",
      "Compare accuracy and recall on an imbalanced set",
      "Plot an ROC curve",
    ],
    miniProject: {
      title: "Metric Selection Report",
      description:
        "Evaluate one classifier with five metrics, explain which metric matters for the use case, and justify the choice.",
      checklist: [
        "Build a confusion matrix",
        "Compute at least four metrics",
        "Explain imbalance effects",
        "Plot ROC",
        "Justify the chosen metric",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Support Vector Machines, k-NN and Naive Bayes"],
    useCases: [
      "Medical and fraud detection",
      "Imbalanced classification",
      "Communicating model quality",
    ],
    commonMistakes: [
      "Reporting accuracy on imbalanced data",
      "Optimizing precision when recall matters",
      "Treating AUC as universally best",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s3-m3-l2",
    title: "Regression Metrics, Cross-Validation and Hyperparameter Tuning",
    description:
      "Evaluate regression models, tune hyperparameters with cross-validation, and avoid the trap of overfitting the validation set.",
    topics: [
      "MAE, MSE, RMSE, R²",
      "Residual analysis",
      "Grid and random search",
      "Nested cross-validation",
      "Validation overfitting",
      "Model selection",
    ],
    objectives: [
      "Choose a regression metric for the problem",
      "Analyze residuals for systematic error",
      "Tune hyperparameters with cross-validation",
      "Explain why repeated tuning overfits validation",
      "Select a final model honestly",
    ],
    technologies: ["sklearn", "machine-learning", "evaluation"],
    whyLearn:
      "Tuning is where many projects accidentally leak information. Disciplined cross-validation and model selection keep results trustworthy.",
    officialDocs: [r.sklearnMetrics, r.sklearnGuide],
    youtubeVideo: r.fccSklearn,
    exercises: [
      "Compute MAE, MSE, RMSE, and R² for a regressor",
      "Plot residuals and look for patterns",
      "Run grid search with cross-validation",
      "Compare grid and random search",
    ],
    miniProject: {
      title: "Tuning and Selection Notebook",
      description:
        "Tune a model with cross-validated search, analyze residuals, and select a final model with an honest evaluation.",
      checklist: [
        "Report regression metrics",
        "Analyze residuals",
        "Run a hyperparameter search",
        "Use nested or held-out evaluation",
        "Justify the final model",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Classification Metrics and Confusion Matrices"],
    useCases: [
      "Demand and price forecasting",
      "Model selection",
      "Avoiding validation overfitting",
    ],
    commonMistakes: [
      "Tuning on the test set",
      "Ignoring residual patterns",
      "Comparing models trained on different splits",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s3-m3-l3",
    title: "Feature Selection, Interpretability and Fairness",
    description:
      "Select useful features, interpret model behavior, and audit models for bias and fairness before deployment.",
    topics: [
      "Feature selection",
      "Permutation importance",
      "Partial dependence",
      "Model interpretability",
      "Bias and fairness",
      "Responsible evaluation",
    ],
    objectives: [
      "Select features with filter and embedded methods",
      "Use permutation importance",
      "Explain a model's behavior with partial dependence",
      "Audit a model for subgroup performance gaps",
      "Document fairness considerations",
    ],
    technologies: ["sklearn", "machine-learning", "fairness"],
    whyLearn:
      "A model that performs well on average can fail specific groups. Interpretability and fairness auditing are increasingly required in real deployments.",
    officialDocs: [r.sklearnGuide],
    youtubeVideo: r.statQuest,
    exercises: [
      "Select features with two methods and compare",
      "Compute permutation importance",
      "Plot partial dependence for one feature",
      "Compare metrics across two subgroups",
    ],
    miniProject: {
      title: "Interpretability and Fairness Audit",
      description:
        "Audit a trained model for feature reliance, subgroup performance, and fairness risks, and write recommendations.",
      checklist: [
        "Select and justify features",
        "Compute permutation importance",
        "Compare subgroup metrics",
        "Identify one fairness risk",
        "Write recommendations",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Regression Metrics, Cross-Validation and Hyperparameter Tuning"],
    useCases: [
      "High-stakes decisions",
      "Regulated industries",
      "Explaining model behavior to stakeholders",
    ],
    commonMistakes: [
      "Assuming a high AUC means the model is fair",
      "Dropping sensitive features and calling it fair",
      "Confusing importance with causation",
    ],
    depth: "understand",
  }),
];

const unsupervised = [
  defineLesson({
    id: "aiml-s3-m4-l1",
    title: "Clustering with k-Means and Hierarchical Methods",
    description:
      "Find structure in unlabeled data with k-means, hierarchical clustering, and density-based methods, and evaluate clusters honestly.",
    topics: [
      "k-means",
      "Choosing k",
      "Hierarchical clustering",
      "DBSCAN awareness",
      "Cluster evaluation",
      "Scaling for clustering",
    ],
    objectives: [
      "Apply k-means and choose k with evidence",
      "Explain the role of scaling in clustering",
      "Build a hierarchical clustering dendrogram",
      "Recognize when density-based clustering is appropriate",
      "Evaluate clusters with silhouette or inertia",
    ],
    technologies: ["sklearn", "unsupervised-learning", "python"],
    whyLearn:
      "Unsupervised structure discovery supports segmentation, anomaly detection, and exploration. It also teaches the limits of labels-free learning.",
    officialDocs: [r.sklearnGuide],
    youtubeVideo: r.statQuest,
    exercises: [
      "Cluster a dataset with k-means for several k",
      "Plot inertia and silhouette scores",
      "Build a dendrogram",
      "Compare scaled and unscaled clustering",
    ],
    miniProject: {
      title: "Customer Segmentation Study",
      description:
        "Segment a dataset with clustering, choose k with evidence, and describe each segment in business terms.",
      checklist: [
        "Scale features",
        "Try multiple k values",
        "Evaluate with silhouette",
        "Describe each segment",
        "State limitations",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Classification Metrics and Confusion Matrices"],
    useCases: [
      "Customer segmentation",
      "Anomaly exploration",
      "Data discovery",
    ],
    commonMistakes: [
      "Clustering unscaled features",
      "Choosing k arbitrarily",
      "Treating clusters as ground truth",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s3-m4-l2",
    title: "Dimensionality Reduction and Anomaly Detection",
    description:
      "Reduce high-dimensional data with PCA and manifold methods, and detect anomalies with statistical and model-based approaches.",
    topics: [
      "PCA",
      "t-SNE and UMAP awareness",
      "Curse of dimensionality",
      "Anomaly detection",
      "Isolation forests",
      "Reconstruction error",
    ],
    objectives: [
      "Apply PCA for compression and visualization",
      "Explain when t-SNE is useful and when it misleads",
      "Describe the curse of dimensionality",
      "Detect anomalies with an isolation forest",
      "Use reconstruction error as an anomaly signal",
    ],
    technologies: ["sklearn", "unsupervised-learning", "dimensionality-reduction"],
    whyLearn:
      "High-dimensional data is hard to visualize, slow to model, and full of noise. Reduction and anomaly detection are core exploratory tools.",
    officialDocs: [r.sklearnGuide],
    youtubeVideo: r.statQuest,
    exercises: [
      "Reduce a dataset with PCA and report explained variance",
      "Visualize with t-SNE and note its limitations",
      "Detect anomalies with an isolation forest",
      "Compare anomaly scores across methods",
    ],
    miniProject: {
      title: "Reduction and Anomaly Report",
      description:
        "Apply dimensionality reduction and anomaly detection to a real dataset, visualize the results, and interpret them.",
      checklist: [
        "Apply PCA",
        "Visualize with a manifold method",
        "Detect anomalies",
        "Interpret results",
        "Note limitations",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Clustering with k-Means and Hierarchical Methods"],
    useCases: [
      "Visualizing embeddings",
      "Fraud and fault detection",
      "Noise reduction",
    ],
    commonMistakes: [
      "Over-interpreting t-SNE distances",
      "Reducing dimensions before scaling",
      "Treating every anomaly as an error",
    ],
    depth: "understand",
  }),
];

const integratedLab = [
  defineLesson({
    id: "aiml-s3-m5-l1",
    title: "Integrated Laboratory — End-to-End Classical ML",
    description:
      "Build a complete classical ML pipeline: framing, splitting, preprocessing, modeling, tuning, evaluation, interpretation, and documentation.",
    topics: [
      "Problem framing",
      "Pipeline construction",
      "Model selection",
      "Evaluation",
      "Interpretation",
      "Documentation",
    ],
    objectives: [
      "Frame and scope an ML problem",
      "Build a leakage-free scikit-learn pipeline",
      "Compare several models fairly",
      "Evaluate with the right metrics",
      "Interpret and document the final model",
    ],
    technologies: ["sklearn", "machine-learning", "python", "evaluation"],
    whyLearn:
      "This laboratory is the first complete ML project. It turns the semester's separate subjects into one reproducible, defensible result.",
    officialDocs: [r.sklearnGuide, r.sklearnMetrics],
    youtubeVideo: r.fccSklearn,
    exercises: [
      "Frame the problem and define success",
      "Build a preprocessing and model pipeline",
      "Compare at least three models",
      "Evaluate and interpret the best model",
    ],
    miniProject: {
      title: "End-to-End ML Pipeline",
      description:
        "Deliver a reproducible scikit-learn pipeline with model comparison, evaluation, interpretation, and a written report.",
      checklist: [
        "Define the problem and metric",
        "Build a leakage-free pipeline",
        "Compare three models",
        "Tune and evaluate",
        "Interpret and document",
      ],
    },
    durationMinutes: 240,
    difficulty: "advanced",
    prerequisites: ["Feature Selection, Interpretability and Fairness", "Dimensionality Reduction and Anomaly Detection"],
    useCases: [
      "Portfolio ML project",
      "Preparing for deep learning",
      "Practicing disciplined model development",
    ],
    commonMistakes: [
      "Comparing models on different splits",
      "Skipping interpretation",
      "Reporting a single metric without context",
    ],
    depth: "implement",
  }),
];

const capstone: Capstone = {
  id: "aiml-capstone-3",
  title: "End-to-End Classical Machine Learning System",
  description:
    "Build a complete classical ML system: framed problem, leakage-free pipeline, model comparison, rigorous evaluation, interpretation, and a reproducible report.",
  objectives: [
    "Frame an ML problem with a clear success metric",
    "Build a reproducible scikit-learn pipeline",
    "Compare and tune multiple models",
    "Evaluate with metrics that match error costs",
    "Interpret the model and audit fairness",
  ],
  requiredSkills: [
    "ML workflow",
    "scikit-learn",
    "Model evaluation",
    "Feature engineering",
    "Interpretability",
    "Python",
  ],
  difficulty: "advanced",
  estimatedHours: 30,
  xp: 700,
  technologies: ["python", "sklearn", "pandas", "machine-learning", "evaluation"],
  checklist: [
    "Problem framing and success metric documented",
    "Leakage-free preprocessing pipeline",
    "At least three models compared fairly",
    "Hyperparameters tuned with cross-validation",
    "Evaluation uses appropriate metrics",
    "Interpretability and fairness audit complete",
    "Reproducible report with limitations",
  ],
};

export const aiMlSemester3 = defineSemester({
  id: "aiml-semester-3",
  number: 3,
  title: "Classical Machine Learning",
  description:
    "A parallel semester covering the ML workflow, supervised algorithms, rigorous evaluation, and unsupervised methods. The capstone is a complete, reproducible classical ML system.",
  tagline: "Build models you can trust and explain",
  icon: BrainCircuit,
  color: "#6366F1",
  duration: "6 weeks",
  trackId: "ai-ml-engineering",
  unitLabel: "Semester",
  modules: [
    defineModule(
      "aiml-s3-m1",
      "Machine Learning Foundations",
      "The ML paradigm, workflow, data splits, baselines, overfitting, and bias-variance reasoning. This subject frames every later model.",
      ["machine-learning", "sklearn"],
      mlFundamentals
    ),
    defineModule(
      "aiml-s3-m2",
      "Supervised Learning Algorithms",
      "Linear and logistic regression, tree ensembles, SVMs, k-NN, and Naive Bayes. This subject provides the core predictive toolkit.",
      ["machine-learning", "sklearn", "algorithms"],
      supervised
    ),
    defineModule(
      "aiml-s3-m3",
      "Evaluation and Model Diagnostics",
      "Classification and regression metrics, tuning, interpretability, and fairness. This subject makes model quality measurable and defensible.",
      ["evaluation", "sklearn", "fairness"],
      evaluation
    ),
    defineModule(
      "aiml-s3-m4",
      "Unsupervised Learning",
      "Clustering, dimensionality reduction, and anomaly detection. This subject finds structure without labels.",
      ["unsupervised-learning", "sklearn"],
      unsupervised
    ),
    defineModule(
      "aiml-s3-m5",
      "Integrated Laboratory",
      "A complete end-to-end classical ML pipeline integrating framing, preprocessing, modeling, evaluation, and interpretation.",
      ["sklearn", "machine-learning", "evaluation"],
      integratedLab
    ),
  ],
  capstone,
});
