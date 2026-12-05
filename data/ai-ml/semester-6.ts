import { Rocket } from "lucide-react";
import type { Capstone } from "@/types";
import {
  defineLesson,
  defineModule,
  defineSemester,
  resources as r,
} from "../builders";

const responsibleAi = [
  defineLesson({
    id: "aiml-s6-m1-l1",
    title: "Evaluating AI Systems: Benchmarks, LLM-as-Judge and Human Review",
    description:
      "Design evaluations that reflect real use: task benchmarks, rubric-based judging, and human review, with awareness of their limits.",
    topics: [
      "Evaluation design",
      "Benchmarks",
      "LLM-as-judge",
      "Human evaluation",
      "Rubrics",
      "Evaluation bias",
    ],
    objectives: [
      "Design an evaluation for a real AI task",
      "Choose between automated and human evaluation",
      "Write a scoring rubric",
      "Recognize judge bias and gaming",
      "Report evaluation results honestly",
    ],
    technologies: ["evaluation", "llm", "responsible-ai"],
    whyLearn:
      "AI systems fail in ways accuracy alone cannot capture. Evaluation design is what separates a demo from a trustworthy product.",
    officialDocs: [r.openaiEvals, r.lmEvalHarness],
    youtubeVideo: r.karpathy,
    exercises: [
      "Write a rubric for a generation task",
      "Compare automated and human scores",
      "Identify a judge bias",
      "Design a benchmark set",
    ],
    miniProject: {
      title: "AI Evaluation Plan",
      description:
        "Create an evaluation plan for an AI feature with a rubric, automated checks, human review, and a reporting format.",
      checklist: [
        "Define the task and success",
        "Write a rubric",
        "Include automated checks",
        "Include human review",
        "Address bias and gaming",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["AI/ML Semester 5"],
    useCases: [
      "Validating an AI feature",
      "Comparing model versions",
      "Reporting quality to stakeholders",
    ],
    commonMistakes: [
      "Relying only on benchmarks",
      "Using an LLM judge without calibration",
      "Ignoring evaluation data contamination",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "aiml-s6-m1-l2",
    title: "Safety, Bias and Responsible AI",
    description:
      "Identify safety, privacy, bias, and misuse risks in AI systems and apply mitigation and governance practices.",
    topics: [
      "Safety risks",
      "Bias and fairness",
      "Privacy",
      "Data protection",
      "Misuse and abuse",
      "Governance and documentation",
    ],
    objectives: [
      "Identify the main risk categories for an AI system",
      "Audit a model for bias",
      "Apply privacy-preserving practices",
      "Design misuse mitigations",
      "Document risks and governance",
    ],
    technologies: ["responsible-ai", "safety", "governance"],
    whyLearn:
      "AI systems can cause real harm at scale. Responsible engineering is now a core professional requirement, not an optional add-on.",
    officialDocs: [r.openaiEvals],
    youtubeVideo: r.karpathy,
    exercises: [
      "List risks for a customer-facing AI feature",
      "Audit a model for subgroup performance",
      "Design a privacy-preserving data flow",
      "Write a misuse mitigation plan",
    ],
    miniProject: {
      title: "Responsible AI Assessment",
      description:
        "Produce a responsible-AI assessment for an AI system covering bias, privacy, safety, misuse, and governance.",
      checklist: [
        "Identify risk categories",
        "Audit bias",
        "Address privacy",
        "Plan misuse mitigation",
        "Document governance",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Evaluating AI Systems: Benchmarks, LLM-as-Judge and Human Review"],
    useCases: [
      "Launching an AI feature",
      "Compliance review",
      "Building trust with users",
    ],
    commonMistakes: [
      "Treating safety as a filter only",
      "Ignoring subgroup harm",
      "Collecting more data than necessary",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "aiml-s6-m1-l3",
    title: "Experiment Tracking, Reproducibility and Model Governance",
    description:
      "Track experiments, versions, and data so results are reproducible and models can be audited and rolled back.",
    topics: [
      "Experiment tracking",
      "Model versioning",
      "Data versioning",
      "Reproducibility",
      "Model registry",
      "Governance",
    ],
    objectives: [
      "Track experiments with configs and metrics",
      "Version models and datasets",
      "Reproduce a past experiment",
      "Use a model registry",
      "Document model lineage",
    ],
    technologies: ["mlops", "experiment-tracking", "governance"],
    whyLearn:
      "Without tracking and versioning, teams cannot reproduce results, compare models, or roll back a bad deployment.",
    officialDocs: [r.pytorchTutorials],
    youtubeVideo: r.karpathy,
    exercises: [
      "Track three experiments with configs and metrics",
      "Version a model and dataset",
      "Reproduce a previous run",
      "Write a model card",
    ],
    miniProject: {
      title: "Experiment Tracking Setup",
      description:
        "Set up experiment tracking and model versioning for a project, reproduce one run, and write a model card.",
      checklist: [
        "Track configs and metrics",
        "Version model and data",
        "Reproduce a run",
        "Write a model card",
        "Document lineage",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Safety, Bias and Responsible AI"],
    useCases: [
      "Team ML development",
      "Auditing a deployed model",
      "Rolling back a regression",
    ],
    commonMistakes: [
      "Tracking metrics but not configs",
      "Losing the dataset version",
      "No way to reproduce a result",
    ],
    depth: "implement",
  }),
];

const inference = [
  defineLesson({
    id: "aiml-s6-m2-l1",
    title: "Model Inference, Serving and Latency",
    description:
      "Serve models efficiently: batching, caching, latency budgets, and the trade-offs between throughput and response time.",
    topics: [
      "Inference",
      "Batching",
      "Caching",
      "Latency budgets",
      "Throughput vs latency",
      "Serving patterns",
    ],
    objectives: [
      "Explain inference vs training",
      "Choose a batching strategy",
      "Apply caching to repeated requests",
      "Set a latency budget",
      "Balance throughput and latency",
    ],
    technologies: ["inference", "serving", "performance"],
    whyLearn:
      "A model that is accurate but too slow is unusable. Inference engineering turns a model into a product.",
    officialDocs: [r.vllm, r.onnxRuntime],
    youtubeVideo: r.karpathy,
    exercises: [
      "Measure inference latency for a model",
      "Compare batch sizes",
      "Add a response cache",
      "Define a latency budget for a feature",
    ],
    miniProject: {
      title: "Inference Benchmark",
      description:
        "Benchmark a model across batch sizes, measure latency and throughput, and recommend a serving configuration.",
      checklist: [
        "Measure single-request latency",
        "Compare batch sizes",
        "Measure throughput",
        "Test caching",
        "Write a recommendation",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["AI/ML Semester 5"],
    useCases: [
      "Serving an AI feature",
      "Meeting latency requirements",
      "Reducing inference cost",
    ],
    commonMistakes: [
      "Optimizing throughput at the cost of latency",
      "Ignoring cold-start time",
      "Caching personalized responses incorrectly",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s6-m2-l2",
    title: "Optimization, Quantization and Model Export",
    description:
      "Reduce model size and cost with quantization, distillation awareness, and standard export formats.",
    topics: [
      "Quantization",
      "Pruning awareness",
      "Distillation awareness",
      "ONNX export",
      "Hardware trade-offs",
      "Quality monitoring",
    ],
    objectives: [
      "Explain quantization and its trade-offs",
      "Apply post-training quantization",
      "Export a model to ONNX",
      "Compare size, speed, and quality",
      "Monitor quality after optimization",
    ],
    technologies: ["inference", "optimization", "onnx"],
    whyLearn:
      "Optimization makes models affordable to serve. Understanding the trade-offs prevents silent quality regressions.",
    officialDocs: [r.onnxRuntime, r.vllm],
    youtubeVideo: r.karpathy,
    exercises: [
      "Quantize a model and compare size",
      "Measure latency before and after",
      "Export to ONNX and run it",
      "Compare quality on a test set",
    ],
    miniProject: {
      title: "Optimization Trade-off Report",
      description:
        "Optimize a model with quantization and export, then report size, latency, and quality trade-offs.",
      checklist: [
        "Establish a baseline",
        "Quantize the model",
        "Export to ONNX",
        "Measure size and latency",
        "Check quality",
      ],
    },
    durationMinutes: 210,
    difficulty: "expert",
    prerequisites: ["Model Inference, Serving and Latency"],
    useCases: [
      "Edge deployment",
      "Cost reduction",
      "Faster inference",
    ],
    commonMistakes: [
      "Quantizing without checking quality",
      "Ignoring hardware support",
      "Comparing models on different inputs",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s6-m2-l3",
    title: "Vector Databases and Production Retrieval",
    description:
      "Operate retrieval at production scale with vector databases, indexing, filtering, and freshness requirements.",
    topics: [
      "Vector databases",
      "Index types",
      "Metadata filtering",
      "Freshness and updates",
      "Scaling retrieval",
      "Cost",
    ],
    objectives: [
      "Choose a vector index for a workload",
      "Apply metadata filtering",
      "Design an update and freshness strategy",
      "Scale retrieval to many documents",
      "Estimate retrieval cost",
    ],
    technologies: ["vector-search", "rag", "database"],
    whyLearn:
      "Production RAG depends on retrieval that stays fast and fresh as data grows. Vector databases are the infrastructure layer.",
    officialDocs: [r.faiss, r.ragPaper],
    youtubeVideo: r.fccTransformers,
    exercises: [
      "Compare two vector index types",
      "Add metadata filtering",
      "Design an update pipeline",
      "Measure retrieval latency at scale",
    ],
    miniProject: {
      title: "Production Retrieval Design",
      description:
        "Design and benchmark a production retrieval layer with indexing, filtering, updates, and cost estimates.",
      checklist: [
        "Choose an index type",
        "Add metadata filtering",
        "Design updates",
        "Benchmark latency",
        "Estimate cost",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Optimization, Quantization and Model Export"],
    useCases: [
      "Large knowledge bases",
      "Fresh document search",
      "Multi-tenant retrieval",
    ],
    commonMistakes: [
      "Rebuilding the whole index on every update",
      "Ignoring tenant isolation",
      "Forgetting to re-embed changed documents",
    ],
    depth: "implement",
  }),
];

const aiArchitecture = [
  defineLesson({
    id: "aiml-s6-m3-l1",
    title: "AI Application Architecture and Backend Integration",
    description:
      "Design AI applications as real systems: APIs, services, queues, storage, and the boundary between AI and backend logic.",
    topics: [
      "AI application architecture",
      "API boundaries",
      "Async processing",
      "Queues",
      "Storage",
      "Failure handling",
    ],
    objectives: [
      "Design an AI application architecture",
      "Separate AI logic from API and persistence",
      "Use queues for slow AI work",
      "Handle AI service failures gracefully",
      "Connect to the Backend track's patterns",
    ],
    technologies: ["architecture", "backend", "ai-systems"],
    whyLearn:
      "AI features live inside real applications. Backend architecture patterns are what make them reliable, scalable, and maintainable.",
    officialDocs: [r.vllm, r.hfTransformers],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Draw an AI application architecture",
      "Move a slow AI call to a queue",
      "Add a timeout and fallback",
      "Define the API boundary for an AI feature",
    ],
    miniProject: {
      title: "AI Application Blueprint",
      description:
        "Create an architecture blueprint for an AI application with API, service, queue, storage, and failure handling.",
      checklist: [
        "Define components and boundaries",
        "Include async processing",
        "Include storage",
        "Handle failures",
        "Document the design",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["AI/ML Semester 5"],
    useCases: [
      "Building AI products",
      "Integrating models into backends",
      "Scaling AI features",
    ],
    commonMistakes: [
      "Calling a slow model synchronously",
      "Mixing AI logic into controllers",
      "No fallback when a model fails",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s6-m3-l2",
    title: "MLOps: Pipelines, Deployment and Monitoring",
    description:
      "Automate training and deployment, and monitor models in production for drift, quality, and cost.",
    topics: [
      "ML pipelines",
      "CI/CD for models",
      "Deployment patterns",
      "Model monitoring",
      "Data drift",
      "Rollback",
    ],
    objectives: [
      "Build an automated training pipeline",
      "Deploy a model with CI/CD",
      "Monitor quality and drift",
      "Detect data drift",
      "Plan a model rollback",
    ],
    technologies: ["mlops", "deployment", "monitoring"],
    whyLearn:
      "Models decay as the world changes. MLOps is how teams keep AI systems correct after deployment, not just at launch.",
    officialDocs: [r.githubActions, r.vllm],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Automate a training pipeline",
      "Add model deployment to CI",
      "Define drift metrics",
      "Plan a rollback",
    ],
    miniProject: {
      title: "MLOps Pipeline",
      description:
        "Build an automated train-and-deploy pipeline with monitoring for quality, drift, and cost, plus a rollback plan.",
      checklist: [
        "Automate training",
        "Deploy with CI/CD",
        "Monitor quality",
        "Detect drift",
        "Document rollback",
      ],
    },
    durationMinutes: 210,
    difficulty: "expert",
    prerequisites: ["AI Application Architecture and Backend Integration"],
    useCases: [
      "Production ML systems",
      "Continuous model updates",
      "Detecting degradation",
    ],
    commonMistakes: [
      "Deploying a model once and never monitoring it",
      "Ignoring data drift",
      "No rollback path",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s6-m3-l3",
    title: "Cost, Latency and Reliability Trade-offs in AI Systems",
    description:
      "Reason about the cost, latency, and reliability of AI systems, and make deliberate trade-offs for production.",
    topics: [
      "Cost modeling",
      "Latency budgets",
      "Reliability",
      "Caching and fallbacks",
      "Capacity planning",
      "Trade-off documentation",
    ],
    objectives: [
      "Model the cost of an AI feature",
      "Set latency and reliability targets",
      "Use caching and fallbacks strategically",
      "Plan capacity",
      "Document trade-offs",
    ],
    technologies: ["ai-systems", "reliability", "cost"],
    whyLearn:
      "AI systems can become expensive and unreliable quickly. Explicit trade-off reasoning keeps them sustainable.",
    officialDocs: [r.vllm],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Estimate per-request cost",
      "Set a latency and reliability target",
      "Design a caching and fallback strategy",
      "Write a trade-off document",
    ],
    miniProject: {
      title: "AI System Trade-off Analysis",
      description:
        "Produce a cost, latency, and reliability analysis for an AI feature with a documented trade-off decision.",
      checklist: [
        "Estimate cost",
        "Set targets",
        "Design fallbacks",
        "Plan capacity",
        "Document trade-offs",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["MLOps: Pipelines, Deployment and Monitoring"],
    useCases: [
      "Budgeting an AI product",
      "Meeting reliability targets",
      "Scaling an AI feature",
    ],
    commonMistakes: [
      "Ignoring token and inference cost",
      "Promising latency without measurement",
      "No fallback under load",
    ],
    depth: "understand",
  }),
];

const productionAi = [
  defineLesson({
    id: "aiml-s6-m4-l1",
    title: "End-to-End AI Product Engineering",
    description:
      "Bring data, models, evaluation, safety, serving, and backend integration together into a coherent AI product.",
    topics: [
      "Product requirements",
      "Data and model lifecycle",
      "Evaluation",
      "Safety",
      "Serving",
      "Iteration",
    ],
    objectives: [
      "Translate product requirements into an AI design",
      "Plan the data and model lifecycle",
      "Define evaluation and safety gates",
      "Design serving and integration",
      "Plan an iteration loop",
    ],
    technologies: ["ai-systems", "product", "architecture"],
    whyLearn:
      "Real AI products require more than a model. This lesson integrates the whole pipeline into a coherent engineering plan.",
    officialDocs: [r.openaiEvals, r.vllm],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Write product requirements for an AI feature",
      "Plan the model lifecycle",
      "Define evaluation and safety gates",
      "Design the serving path",
    ],
    miniProject: {
      title: "AI Product Engineering Plan",
      description:
        "Produce an end-to-end engineering plan for an AI product covering data, model, evaluation, safety, serving, and iteration.",
      checklist: [
        "Define requirements",
        "Plan the lifecycle",
        "Define gates",
        "Design serving",
        "Plan iteration",
      ],
    },
    durationMinutes: 180,
    difficulty: "expert",
    prerequisites: ["Cost, Latency and Reliability Trade-offs in AI Systems"],
    useCases: [
      "Launching an AI product",
      "Technical planning",
      "Team alignment",
    ],
    commonMistakes: [
      "Planning the model but not the lifecycle",
      "No evaluation gates",
      "Ignoring post-launch iteration",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "aiml-s6-m4-l2",
    title: "AI Engineering Career, Portfolio and Continuous Learning",
    description:
      "Turn the curriculum into a career: a portfolio narrative, interview preparation, and a plan for continuous learning.",
    topics: [
      "Portfolio narrative",
      "Project selection",
      "Interview preparation",
      "Technical communication",
      "Continuous learning",
      "Specialization",
    ],
    objectives: [
      "Build a portfolio with a coherent narrative",
      "Select projects that demonstrate capability",
      "Prepare for ML and AI engineering interviews",
      "Communicate technical work clearly",
      "Plan continuous learning",
    ],
    technologies: ["career", "communication", "portfolio"],
    whyLearn:
      "Technical skill needs to be demonstrated and communicated. A deliberate portfolio and learning plan compound the curriculum into a career.",
    officialDocs: [r.hfLearn],
    youtubeVideo: r.karpathy,
    exercises: [
      "Write a portfolio narrative",
      "Select three projects and justify them",
      "Prepare answers to five ML interview questions",
      "Write a six-month learning plan",
    ],
    miniProject: {
      title: "Portfolio and Career Plan",
      description:
        "Create a portfolio with three projects and a narrative, plus a six-month continuous-learning plan.",
      checklist: [
        "Write a narrative",
        "Select three projects",
        "Document each project",
        "Prepare interview answers",
        "Write a learning plan",
      ],
    },
    durationMinutes: 150,
    difficulty: "intermediate",
    prerequisites: ["End-to-End AI Product Engineering"],
    useCases: [
      "Job applications",
      "Portfolio review",
      "Planning continued growth",
    ],
    commonMistakes: [
      "Listing projects without a narrative",
      "Only showing notebooks",
      "No plan for continued learning",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "aiml-s6-m4-l3",
    title: "Capstone Studio — Production AI System",
    description:
      "Use the final studio to integrate the whole AI/ML curriculum into a production-oriented AI system with evaluation, safety, serving, and documentation.",
    topics: [
      "Integrated architecture",
      "Evaluation",
      "Safety",
      "Serving",
      "Monitoring",
      "Final presentation",
    ],
    objectives: [
      "Integrate the curriculum into one AI system",
      "Evaluate quality rigorously",
      "Address safety and responsible use",
      "Deploy and monitor the system",
      "Present and defend the design",
    ],
    technologies: ["ai-systems", "evaluation", "mlops", "deployment"],
    whyLearn:
      "The final studio is where separate subjects become one engineering capability. The goal is a system you can explain, operate, and defend.",
    officialDocs: [r.openaiEvals, r.vllm, r.githubActions],
    youtubeVideo: r.husseinNasser,
    exercises: [
      "Complete the architecture",
      "Run the evaluation",
      "Deploy and monitor",
      "Prepare a design presentation",
    ],
    miniProject: {
      title: "Production AI System",
      description:
        "Deliver a production-oriented AI system with evaluation, safety, deployment, monitoring, and a final design defense.",
      checklist: [
        "Architecture complete",
        "Evaluation complete",
        "Safety review complete",
        "Deployment and monitoring verified",
        "Final presentation delivered",
      ],
    },
    durationMinutes: 240,
    difficulty: "expert",
    prerequisites: ["AI Engineering Career, Portfolio and Continuous Learning"],
    useCases: [
      "Portfolio-grade AI project",
      "Production readiness review",
      "AI engineering interviews",
    ],
    commonMistakes: [
      "Building a demo without evaluation",
      "Skipping safety review",
      "Being unable to explain trade-offs",
    ],
    depth: "implement",
  }),
];

const capstone: Capstone = {
  id: "aiml-capstone-6",
  title: "Production AI System",
  description:
    "Design, build, evaluate, secure, deploy, and document a production-oriented AI system that integrates the entire AI/ML curriculum and connects to backend engineering.",
  objectives: [
    "Design a coherent AI system architecture",
    "Apply rigorous evaluation and responsible-AI practice",
    "Serve and optimize the model efficiently",
    "Integrate with backend services and MLOps",
    "Document and defend the system",
  ],
  requiredSkills: [
    "AI engineering",
    "Evaluation",
    "Responsible AI",
    "Inference",
    "MLOps",
    "Backend integration",
  ],
  difficulty: "expert",
  estimatedHours: 60,
  xp: 1500,
  technologies: [
    "ai-systems",
    "evaluation",
    "mlops",
    "inference",
    "rag",
    "deployment",
  ],
  checklist: [
    "Architecture and model choices documented",
    "Evaluation plan executed with results",
    "Safety and responsible-AI review complete",
    "Serving optimized for latency and cost",
    "MLOps pipeline and monitoring in place",
    "Backend integration documented",
    "Final design presentation and self-assessment",
  ],
};

export const aiMlSemester6 = defineSemester({
  id: "aiml-semester-6",
  number: 6,
  title: "Applied AI Systems and Production Engineering",
  description:
    "The final AI/ML semester brings evaluation, responsible AI, inference, MLOps, architecture, and backend integration together in a production-focused studio.",
  tagline: "Ship AI systems that are trustworthy and operable",
  icon: Rocket,
  color: "#F59E0B",
  duration: "6 weeks",
  trackId: "ai-ml-engineering",
  unitLabel: "Semester",
  modules: [
    defineModule(
      "aiml-s6-m1",
      "Evaluation and Responsible AI",
      "Evaluation design, safety, bias, privacy, governance, and reproducibility. This subject makes AI systems trustworthy.",
      ["evaluation", "responsible-ai", "governance"],
      responsibleAi
    ),
    defineModule(
      "aiml-s6-m2",
      "Inference and Optimization",
      "Serving, latency, batching, quantization, export, and production retrieval. This subject makes AI systems efficient.",
      ["inference", "optimization", "vector-search"],
      inference
    ),
    defineModule(
      "aiml-s6-m3",
      "AI Systems Architecture and MLOps",
      "Application architecture, backend integration, pipelines, deployment, monitoring, and trade-offs. This subject makes AI systems operable.",
      ["architecture", "mlops", "backend"],
      aiArchitecture
    ),
    defineModule(
      "aiml-s6-m4",
      "Production Practice and Capstone Studio",
      "Product engineering, career development, and the integrated production AI capstone.",
      ["ai-systems", "product", "career"],
      productionAi
    ),
  ],
  capstone,
});
