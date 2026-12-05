import type {
  Capstone,
  DepthLevel,
  Difficulty,
  Lesson,
  Module,
  ResourceLink,
  Semester,
} from "@/types";
import type { LucideIcon } from "lucide-react";

/**
 * Compact authoring format for the extended curricula.
 *
 * The Academy data model is unchanged: every helper below returns the exact
 * Lesson / Module / Semester / Capstone shapes used by the original semesters.
 * The helpers only remove repeated boilerplate so the curriculum content stays
 * readable and maintainable.
 */
export interface LessonSeed {
  id: string;
  title: string;
  description: string;
  topics: string[];
  objectives: string[];
  technologies: string[];
  whyLearn: string;
  officialDocs: ResourceLink[];
  youtubeVideo: ResourceLink;
  exercises: string[];
  miniProject: {
    title: string;
    description: string;
    checklist: string[];
  };
  durationMinutes?: number;
  difficulty?: Difficulty;
  prerequisites?: string[];
  useCases?: string[];
  commonMistakes?: string[];
  readings?: ResourceLink[];
  resources?: ResourceLink[];
  checklist?: string[];
  depth?: DepthLevel;
  knowledgeCheck?: string[];
}

function defaultChecklist(seed: LessonSeed): string[] {
  return [
    "Watch or skim the primary resource before coding",
    "Complete the practical exercises without copying the solution",
    `Build and verify: ${seed.miniProject.title}`,
    `Explain ${seed.title.toLowerCase()} in your own words`,
    "Write notes on one limitation or common mistake",
  ];
}

function defaultKnowledgeCheck(seed: LessonSeed): string[] {
  return [
    `Explain ${seed.title} without relying on the video or notes.`,
    `Name one situation where ${seed.title} is the wrong tool or needs extra care.`,
  ];
}

function defaultUseCases(seed: LessonSeed): string[] {
  const [first, second] = seed.topics;
  const cases: string[] = [];
  if (first) cases.push(`Applying ${first.toLowerCase()} in a small, testable module`);
  if (second) cases.push(`Using ${second.toLowerCase()} while debugging a realistic project`);
  return cases;
}

function defaultMistakes(): string[] {
  return [
    "Watching passively instead of implementing the concept immediately",
    "Skipping edge cases, error paths, and verification",
  ];
}

export function defineLesson(seed: LessonSeed): Lesson {
  return {
    id: seed.id,
    title: seed.title,
    description: seed.description,
    objectives: seed.objectives,
    durationMinutes: seed.durationMinutes ?? 120,
    difficulty: seed.difficulty ?? "beginner",
    prerequisites: seed.prerequisites ?? [],
    technologies: seed.technologies,
    whyLearn: seed.whyLearn,
    useCases: seed.useCases ?? defaultUseCases(seed),
    commonMistakes: seed.commonMistakes ?? defaultMistakes(),
    officialDocs: seed.officialDocs,
    youtubeVideo: seed.youtubeVideo,
    readings: seed.readings ?? [],
    resources: seed.resources ?? [],
    exercises: seed.exercises,
    miniProject: seed.miniProject,
    checklist: seed.checklist ?? defaultChecklist(seed),
    topics: seed.topics,
    depth: seed.depth ?? "implement",
    knowledgeCheck: seed.knowledgeCheck ?? defaultKnowledgeCheck(seed),
  };
}

export function defineModule(
  id: string,
  title: string,
  description: string,
  technologies: string[],
  lessons: Lesson[]
): Module {
  return { id, title, description, technologies, lessons };
}

export interface SemesterSeed {
  id: string;
  number: number;
  title: string;
  description: string;
  tagline: string;
  icon: LucideIcon;
  color: string;
  duration: string;
  xp?: number;
  trackId: string;
  unitLabel?: string;
  modules: Module[];
  capstone: Capstone;
}

export function defineSemester(seed: SemesterSeed): Semester {
  return {
    id: seed.id,
    number: seed.number,
    title: seed.title,
    description: seed.description,
    tagline: seed.tagline,
    icon: seed.icon,
    color: seed.color,
    duration: seed.duration,
    xp: seed.xp ?? 250,
    modules: seed.modules,
    capstone: seed.capstone,
    trackId: seed.trackId,
    unitLabel: seed.unitLabel ?? "Semester",
  };
}

/** Common resource shortcuts used across the new curricula. */
export const resources = {
  // Backend
  mdnJsGuide: {
    label: "MDN JavaScript Guide",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
  },
  mdnGrammar: {
    label: "MDN — Grammar and types",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types",
  },
  mdnFunctions: {
    label: "MDN — Functions",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions",
  },
  mdnObjects: {
    label: "MDN — Working with objects",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects",
  },
  mdnArrays: {
    label: "MDN — Indexed collections",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_collections",
  },
  mdnPromises: {
    label: "MDN — Using promises",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises",
  },
  mdnEventLoop: {
    label: "MDN — Event loop",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop",
  },
  nodeLearn: {
    label: "Node.js — Learn",
    url: "https://nodejs.org/en/learn",
  },
  nodeEventLoop: {
    label: "Node.js — The Node.js Event Loop",
    url: "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
  },
  nodeFs: { label: "Node.js — File system", url: "https://nodejs.org/api/fs.html" },
  nodePath: { label: "Node.js — Path", url: "https://nodejs.org/api/path.html" },
  nodeProcess: { label: "Node.js — Process", url: "https://nodejs.org/api/process.html" },
  npmDocs: { label: "npm documentation", url: "https://docs.npmjs.com/" },
  packageJson: {
    label: "npm — package.json reference",
    url: "https://docs.npmjs.com/cli/v10/configuring-npm/package-json",
  },
  tsHandbook: {
    label: "TypeScript Handbook",
    url: "https://www.typescriptlang.org/docs/handbook/intro.html",
  },
  tsEveryday: {
    label: "TypeScript — Everyday Types",
    url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
  },
  tsGenerics: {
    label: "TypeScript — Generics",
    url: "https://www.typescriptlang.org/docs/handbook/2/generics.html",
  },
  httpMdn: { label: "MDN — HTTP", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP" },
  httpMethods: {
    label: "MDN — HTTP request methods",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods",
  },
  httpStatus: {
    label: "MDN — HTTP response status codes",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status",
  },
  httpHeaders: {
    label: "MDN — HTTP headers",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers",
  },
  httpCookies: {
    label: "MDN — HTTP cookies",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies",
  },
  httpCaching: {
    label: "MDN — HTTP caching",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching",
  },
  mdnCors: {
    label: "MDN — Cross-Origin Resource Sharing (CORS)",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS",
  },
  restGuidelines: {
    label: "Microsoft REST API Guidelines",
    url: "https://github.com/microsoft/api-guidelines",
  },
  owaspTop10: {
    label: "OWASP Top 10",
    url: "https://owasp.org/www-project-top-ten/",
  },
  owaspCheatsheets: {
    label: "OWASP Cheat Sheet Series",
    url: "https://cheatsheetseries.owasp.org/",
  },
  jwtIntro: { label: "JWT — Introduction", url: "https://jwt.io/introduction" },
  postgresDocs: {
    label: "PostgreSQL documentation",
    url: "https://www.postgresql.org/docs/",
  },
  postgresTutorial: {
    label: "PostgreSQL tutorial",
    url: "https://www.postgresql.org/docs/current/tutorial.html",
  },
  postgresIndexes: {
    label: "PostgreSQL — Indexes",
    url: "https://www.postgresql.org/docs/current/indexes.html",
  },
  postgresTransactions: {
    label: "PostgreSQL — Transactions",
    url: "https://www.postgresql.org/docs/current/tutorial-transactions.html",
  },
  postgresMvcc: {
    label: "PostgreSQL — Concurrency control",
    url: "https://www.postgresql.org/docs/current/mvcc.html",
  },
  nodePostgres: { label: "node-postgres documentation", url: "https://node-postgres.com/" },
  prismaDocs: { label: "Prisma documentation", url: "https://www.prisma.io/docs" },
  dockerDocs: { label: "Docker documentation", url: "https://docs.docker.com/" },
  githubActions: {
    label: "GitHub Actions documentation",
    url: "https://docs.github.com/en/actions",
  },
  vitest: { label: "Vitest guide", url: "https://vitest.dev/guide/" },
  nodeTest: { label: "Node.js test runner", url: "https://nodejs.org/api/test.html" },
  linuxCommandLine: {
    label: "The Linux Command Line (free book)",
    url: "https://linuxcommand.org/tlcl.php",
  },
  // AI / ML
  pythonTutorial: {
    label: "The Python Tutorial",
    url: "https://docs.python.org/3/tutorial/",
  },
  pythonVenv: {
    label: "Python — venv",
    url: "https://docs.python.org/3/library/venv.html",
  },
  pythonStdlib: {
    label: "Python Standard Library",
    url: "https://docs.python.org/3/library/",
  },
  numpyBeginners: {
    label: "NumPy — Absolute Beginners Guide",
    url: "https://numpy.org/doc/stable/user/absolute_beginners.html",
  },
  numpyDocs: { label: "NumPy documentation", url: "https://numpy.org/doc/stable/" },
  pandasDocs: { label: "Pandas documentation", url: "https://pandas.pydata.org/docs/" },
  matplotlibDocs: {
    label: "Matplotlib documentation",
    url: "https://matplotlib.org/stable/",
  },
  sklearnGuide: {
    label: "scikit-learn User Guide",
    url: "https://scikit-learn.org/stable/user_guide.html",
  },
  sklearnMetrics: {
    label: "scikit-learn — Model evaluation",
    url: "https://scikit-learn.org/stable/modules/model_evaluation.html",
  },
  pytorchTutorials: {
    label: "PyTorch tutorials",
    url: "https://pytorch.org/tutorials/",
  },
  pytorchBasics: {
    label: "PyTorch — Learn the Basics",
    url: "https://pytorch.org/tutorials/beginner/basics/intro.html",
  },
  hfLearn: { label: "Hugging Face Learn", url: "https://huggingface.co/learn" },
  hfNlpCourse: {
    label: "Hugging Face NLP Course",
    url: "https://huggingface.co/learn/nlp-course",
  },
  hfTransformers: {
    label: "Hugging Face Transformers documentation",
    url: "https://huggingface.co/docs/transformers/index",
  },
  hfPeft: {
    label: "Hugging Face PEFT documentation",
    url: "https://huggingface.co/docs/peft/index",
  },
  attentionPaper: {
    label: "Attention Is All You Need (paper)",
    url: "https://arxiv.org/abs/1706.03762",
  },
  illustratedTransformer: {
    label: "The Illustrated Transformer",
    url: "https://jalammar.github.io/illustrated-transformer/",
  },
  annotatedTransformer: {
    label: "The Annotated Transformer",
    url: "https://nlp.seas.harvard.edu/annotated-transformer/",
  },
  loraPaper: { label: "LoRA paper", url: "https://arxiv.org/abs/2106.09685" },
  ragPaper: {
    label: "Retrieval-Augmented Generation paper",
    url: "https://arxiv.org/abs/2005.11401",
  },
  faiss: { label: "FAISS — vector search library", url: "https://github.com/facebookresearch/faiss" },
  sentenceTransformers: {
    label: "Sentence Transformers documentation",
    url: "https://www.sbert.net/",
  },
  vllm: { label: "vLLM documentation", url: "https://docs.vllm.ai/" },
  onnxRuntime: { label: "ONNX Runtime documentation", url: "https://onnxruntime.ai/docs/" },
  lmEvalHarness: {
    label: "EleutherAI LM Evaluation Harness",
    url: "https://github.com/EleutherAI/lm-evaluation-harness",
  },
  openaiEvals: { label: "OpenAI Evals", url: "https://github.com/openai/evals" },
  fastAi: { label: "fast.ai course", url: "https://course.fast.ai/" },
  khanProbability: {
    label: "Khan Academy — Statistics and probability",
    url: "https://www.khanacademy.org/math/statistics-probability",
  },
  // Videos / channels
  fccJs: {
    label: "freeCodeCamp — JavaScript Full Course for Beginners",
    url: "https://www.youtube.com/watch?v=PkZNo7MFNFg",
  },
  fccPython: {
    label: "freeCodeCamp — Python for Beginners",
    url: "https://www.youtube.com/watch?v=rfscVS0vtbw",
  },
  husseinNasser: {
    label: "Hussein Nasser — backend engineering channel",
    url: "https://www.youtube.com/@hnasr",
  },
  traversyJs: {
    label: "Traversy Media — JavaScript Crash Course",
    url: "https://www.youtube.com/watch?v=hdI2bqOjy3c",
  },
  fireshipJs: {
    label: "Fireship — JavaScript in 100 Seconds",
    url: "https://www.youtube.com/watch?v=DHjqpvDnNGE",
  },
  fccNode: {
    label: "freeCodeCamp — Node.js and Express course",
    url: "https://www.youtube.com/watch?v=Oe421EPjeBE",
  },
  fccTypescript: {
    label: "freeCodeCamp — TypeScript course",
    url: "https://www.youtube.com/watch?v=gieEQFIfgYc",
  },
  fccSql: {
    label: "freeCodeCamp — SQL course",
    url: "https://www.youtube.com/watch?v=HXV3zeQKqGY",
  },
  fccDocker: {
    label: "freeCodeCamp — Docker course",
    url: "https://www.youtube.com/watch?v=fqMOX6JJhGo",
  },
  fccTesting: {
    label: "freeCodeCamp — JavaScript testing course",
    url: "https://www.youtube.com/watch?v=r9HdJ8P6GQI",
  },
  threeBlueLinear: {
    label: "3Blue1Brown — Essence of Linear Algebra",
    url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab",
  },
  threeBlueCalculus: {
    label: "3Blue1Brown — Essence of Calculus",
    url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr",
  },
  threeBlueNeural: {
    label: "3Blue1Brown — Neural Networks",
    url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi",
  },
  statQuest: {
    label: "StatQuest — machine learning and statistics channel",
    url: "https://www.youtube.com/@statquest",
  },
  karpathy: {
    label: "Andrej Karpathy — deep learning channel",
    url: "https://www.youtube.com/@AndrejKarpathy",
  },
  karpathyGpt: {
    label: "Andrej Karpathy — Let's build GPT from scratch",
    url: "https://www.youtube.com/watch?v=kCc8FmEb1nY",
  },
  karpathyTokenizer: {
    label: "Andrej Karpathy — Let's build the GPT Tokenizer",
    url: "https://www.youtube.com/watch?v=zduSFxRajkE",
  },
  fccNumpy: {
    label: "freeCodeCamp — Python NumPy tutorial",
    url: "https://www.youtube.com/watch?v=QUT1VHiLmmI",
  },
  fccPandas: {
    label: "freeCodeCamp — Pandas tutorial",
    url: "https://www.youtube.com/watch?v=vmEHCJofslg",
  },
  fccSklearn: {
    label: "freeCodeCamp — Machine Learning with scikit-learn",
    url: "https://www.youtube.com/watch?v=pqNCD_5r0IU",
  },
  fccPytorch: {
    label: "freeCodeCamp — PyTorch for Deep Learning",
    url: "https://www.youtube.com/watch?v=V_xro1bcAuA",
  },
  fccTransformers: {
    label: "freeCodeCamp — Transformers and attention",
    url: "https://www.youtube.com/watch?v=wjZofJX0v4M",
  },
} as const;
