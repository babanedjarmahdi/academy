import { MessageSquareCode } from "lucide-react";
import type { Capstone } from "@/types";
import {
  defineLesson,
  defineModule,
  defineSemester,
  resources as r,
} from "../builders";

const nlpFoundations = [
  defineLesson({
    id: "aiml-s5-m1-l1",
    title: "Text Processing, Tokenization and Embeddings",
    description:
      "Turn text into numbers: cleaning, tokenization, vocabulary, and the embedding spaces that let models reason about meaning.",
    topics: [
      "Text normalization",
      "Tokenization",
      "Vocabulary",
      "Word embeddings",
      "Vector similarity",
      "Embedding spaces",
    ],
    objectives: [
      "Clean and tokenize text for modeling",
      "Explain the difference between characters, words, and subwords",
      "Describe how embeddings encode meaning",
      "Compute cosine similarity between embeddings",
      "Use a pretrained sentence-embedding model",
    ],
    technologies: ["nlp", "embeddings", "python"],
    whyLearn:
      "Embeddings are the interface between language and mathematics, and the foundation of search, RAG, and modern language models.",
    officialDocs: [r.hfNlpCourse, r.sentenceTransformers],
    youtubeVideo: r.fccTransformers,
    exercises: [
      "Tokenize a paragraph with a subword tokenizer",
      "Compute cosine similarity between sentences",
      "Visualize embeddings of related words",
      "Explain why subword tokenization helps with rare words",
    ],
    miniProject: {
      title: "Semantic Similarity Explorer",
      description:
        "Build a small tool that embeds sentences, computes similarity, and finds the most similar sentence to a query.",
      checklist: [
        "Load an embedding model",
        "Embed a set of sentences",
        "Compute cosine similarity",
        "Rank by similarity",
        "Explain the results",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["AI/ML Semester 4"],
    useCases: [
      "Semantic search",
      "Document clustering",
      "Preparing for RAG",
    ],
    commonMistakes: [
      "Assuming embeddings capture exact meaning",
      "Mixing embedding models between index and query",
      "Ignoring tokenization differences",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "aiml-s5-m1-l2",
    title: "Sequence Models and the Path to Attention",
    description:
      "Understand recurrent networks, their limitations, and why attention replaced them for long sequences.",
    topics: [
      "Sequences",
      "Recurrent networks",
      "Vanishing gradients in sequences",
      "Encoder-decoder",
      "Attention intuition",
      "Why attention won",
    ],
    objectives: [
      "Explain how an RNN processes a sequence",
      "Describe the long-range dependency problem",
      "Explain the encoder-decoder pattern",
      "Describe attention as weighted lookup",
      "Explain why transformers scale better than RNNs",
    ],
    technologies: ["nlp", "deep-learning", "sequence-models"],
    whyLearn:
      "Attention did not appear from nowhere. Understanding the sequence-model problems it solved makes the transformer architecture far easier to grasp.",
    officialDocs: [r.hfNlpCourse],
    youtubeVideo: r.illustratedTransformer,
    readings: [r.illustratedTransformer],
    exercises: [
      "Describe an RNN forward pass in words",
      "Explain the vanishing-gradient problem for long sequences",
      "Draw an encoder-decoder with attention",
      "Compare RNN and attention complexity",
    ],
    miniProject: {
      title: "Sequence Model Comparison Notes",
      description:
        "Write a comparison of RNNs, encoder-decoder models, and attention, with diagrams and the trade-offs of each.",
      checklist: [
        "Describe RNN processing",
        "Explain long-range limitations",
        "Diagram encoder-decoder attention",
        "Compare with transformers",
        "State the trade-offs",
      ],
    },
    durationMinutes: 150,
    difficulty: "intermediate",
    prerequisites: ["Text Processing, Tokenization and Embeddings"],
    useCases: [
      "Understanding transformer motivation",
      "Reading NLP literature",
      "Choosing sequence architectures",
    ],
    commonMistakes: [
      "Assuming RNNs are obsolete everywhere",
      "Confusing attention with recurrence",
      "Ignoring sequence-length effects",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "aiml-s5-m1-l3",
    title: "Classical NLP Tasks and Evaluation",
    description:
      "Apply NLP to classification, tagging, and generation, and evaluate text models with appropriate metrics.",
    topics: [
      "Text classification",
      "Named entity recognition awareness",
      "Summarization awareness",
      "BLEU and ROUGE awareness",
      "Human evaluation",
      "Task design",
    ],
    objectives: [
      "Build a text classifier with a pretrained model",
      "Describe common NLP tasks",
      "Explain why generation needs human evaluation",
      "Choose metrics for a text task",
      "Design a small NLP evaluation",
    ],
    technologies: ["nlp", "transformers", "evaluation"],
    whyLearn:
      "Knowing the task landscape and its evaluation methods prevents choosing the wrong model or the wrong metric for a language problem.",
    officialDocs: [r.hfNlpCourse, r.hfTransformers],
    youtubeVideo: r.fccTransformers,
    exercises: [
      "Fine-tune a text classifier on a small dataset",
      "Evaluate with precision and recall",
      "Compare generated summaries qualitatively",
      "Design an evaluation rubric for a generation task",
    ],
    miniProject: {
      title: "NLP Task Evaluation",
      description:
        "Build a small text classifier, evaluate it, and write an evaluation plan for one generation task.",
      checklist: [
        "Train or fine-tune a classifier",
        "Report classification metrics",
        "Design a generation rubric",
        "Discuss human evaluation",
        "Document limitations",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Sequence Models and the Path to Attention"],
    useCases: [
      "Sentiment and intent classification",
      "Content moderation",
      "Evaluating generated text",
    ],
    commonMistakes: [
      "Using accuracy for imbalanced text classes",
      "Trusting BLEU as a complete quality measure",
      "Skipping human evaluation for generation",
    ],
    depth: "implement",
  }),
];

const transformer = [
  defineLesson({
    id: "aiml-s5-m2-l1",
    title: "Self-Attention and Multi-Head Attention",
    description:
      "Understand queries, keys, values, scaled dot-product attention, and multi-head attention from the inside.",
    topics: [
      "Queries, keys, values",
      "Scaled dot-product attention",
      "Softmax weighting",
      "Multi-head attention",
      "Attention masks",
      "Complexity",
    ],
    objectives: [
      "Explain attention as a weighted lookup",
      "Compute scaled dot-product attention",
      "Describe why multiple heads help",
      "Apply causal masking",
      "Explain attention's quadratic cost",
    ],
    technologies: ["transformers", "deep-learning", "attention"],
    whyLearn:
      "Self-attention is the single most important mechanism in modern AI. Understanding it is required to reason about LLMs.",
    officialDocs: [r.attentionPaper, r.annotatedTransformer],
    youtubeVideo: r.karpathyGpt,
    readings: [r.attentionPaper, r.illustratedTransformer, r.annotatedTransformer],
    exercises: [
      "Implement scaled dot-product attention in NumPy",
      "Add causal masking",
      "Implement multi-head attention",
      "Explain the effect of temperature on softmax",
    ],
    miniProject: {
      title: "Attention from Scratch",
      description:
        "Implement scaled dot-product and multi-head attention from scratch, test shapes and masking, and visualize attention weights.",
      checklist: [
        "Implement Q, K, V projections",
        "Implement scaled dot-product attention",
        "Implement multi-head attention",
        "Apply a causal mask",
        "Visualize attention weights",
      ],
    },
    durationMinutes: 240,
    difficulty: "expert",
    prerequisites: ["Classical NLP Tasks and Evaluation"],
    useCases: [
      "Understanding transformers",
      "Debugging attention masks",
      "Reading model internals",
    ],
    commonMistakes: [
      "Forgetting to scale by sqrt(d_k)",
      "Applying the mask in the wrong direction",
      "Confusing head dimension with model dimension",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s5-m2-l2",
    title: "The Transformer Architecture",
    description:
      "Assemble a transformer from attention, feed-forward layers, residual connections, normalization, and positional encoding.",
    topics: [
      "Transformer blocks",
      "Feed-forward layers",
      "Residual connections",
      "Layer normalization",
      "Positional encoding",
      "Encoder and decoder stacks",
    ],
    objectives: [
      "Describe a transformer block",
      "Explain residual connections and normalization",
      "Explain why positional information is needed",
      "Compare encoder-only, decoder-only, and encoder-decoder models",
      "Trace data through a transformer block",
    ],
    technologies: ["transformers", "deep-learning", "architecture"],
    whyLearn:
      "The transformer block is the repeating unit of GPT, BERT, and modern vision models. Understanding it explains the entire model family.",
    officialDocs: [r.attentionPaper, r.annotatedTransformer],
    youtubeVideo: r.karpathyGpt,
    readings: [r.illustratedTransformer, r.annotatedTransformer],
    exercises: [
      "Implement a transformer block",
      "Add sinusoidal positional encoding",
      "Compare pre-norm and post-norm",
      "Explain the difference between encoder and decoder stacks",
    ],
    miniProject: {
      title: "Transformer Block Implementation",
      description:
        "Implement a transformer block with attention, feed-forward, residuals, normalization, and positional encoding, and test it end to end.",
      checklist: [
        "Implement the block",
        "Add positional encoding",
        "Use residual and norm layers",
        "Test forward pass shapes",
        "Explain each component",
      ],
    },
    durationMinutes: 240,
    difficulty: "expert",
    prerequisites: ["Self-Attention and Multi-Head Attention"],
    useCases: [
      "Understanding LLM architectures",
      "Implementing small transformers",
      "Reading architecture papers",
    ],
    commonMistakes: [
      "Omitting positional encoding",
      "Placing normalization incorrectly",
      "Forgetting residual connections",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s5-m2-l3",
    title: "Tokenization, Context Windows and Scaling Laws",
    description:
      "Understand how modern LLMs tokenize text, why context windows matter, and the empirical scaling laws behind model size and data.",
    topics: [
      "BPE tokenization",
      "Vocabulary size",
      "Context windows",
      "Scaling laws",
      "Compute budgets",
      "Emergent behavior awareness",
    ],
    objectives: [
      "Explain byte-pair encoding",
      "Describe how context length affects cost",
      "Explain the idea behind scaling laws",
      "Relate model size, data, and compute",
      "Understand token-based pricing and limits",
    ],
    technologies: ["transformers", "llm", "tokenization"],
    whyLearn:
      "Tokens and context windows are the practical units of working with LLMs. Scaling laws explain why model families are designed the way they are.",
    officialDocs: [r.hfTransformers, r.hfNlpCourse],
    youtubeVideo: r.karpathyTokenizer,
    exercises: [
      "Tokenize text and count tokens",
      "Compare token counts across languages",
      "Explain why context length is expensive",
      "Summarize scaling-law intuition",
    ],
    miniProject: {
      title: "Tokenization and Context Report",
      description:
        "Analyze tokenization and context costs for a realistic application, and explain the scaling trade-offs in plain language.",
      checklist: [
        "Tokenize sample text",
        "Count tokens for several inputs",
        "Estimate context cost",
        "Explain scaling laws",
        "Write a practical summary",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["The Transformer Architecture"],
    useCases: [
      "Estimating LLM cost",
      "Designing prompts within context limits",
      "Understanding model families",
    ],
    commonMistakes: [
      "Assuming tokens equal words",
      "Ignoring context limits",
      "Believing bigger is always better",
    ],
    depth: "understand",
  }),
];

const languageModels = [
  defineLesson({
    id: "aiml-s5-m3-l1",
    title: "Pretraining, Instruction Tuning and Alignment",
    description:
      "Understand the training stages of a modern language model: pretraining, supervised fine-tuning, and preference alignment.",
    topics: [
      "Pretraining",
      "Next-token prediction",
      "Supervised fine-tuning",
      "Preference alignment",
      "RLHF awareness",
      "Base vs instruct models",
    ],
    objectives: [
      "Explain next-token prediction",
      "Describe the stages of LLM training",
      "Distinguish base and instruct models",
      "Explain the goal of alignment",
      "Recognize the cost of each stage",
    ],
    technologies: ["llm", "transformers", "training"],
    whyLearn:
      "Knowing how a model was trained explains its behavior, its limitations, and why an instruct model differs from a base model.",
    officialDocs: [r.hfNlpCourse, r.hfTransformers],
    youtubeVideo: r.karpathyGpt,
    exercises: [
      "Explain next-token prediction with an example",
      "Compare base and instruct model behavior",
      "Describe supervised fine-tuning data",
      "Explain one alignment risk",
    ],
    miniProject: {
      title: "LLM Training Stages Brief",
      description:
        "Write a brief explaining pretraining, fine-tuning, and alignment, with the data, cost, and behavior of each stage.",
      checklist: [
        "Explain next-token prediction",
        "Describe all three stages",
        "Compare base and instruct models",
        "Discuss alignment risks",
        "State cost implications",
      ],
    },
    durationMinutes: 150,
    difficulty: "intermediate",
    prerequisites: ["Tokenization, Context Windows and Scaling Laws"],
    useCases: [
      "Choosing the right model",
      "Understanding model behavior",
      "Planning fine-tuning",
    ],
    commonMistakes: [
      "Treating a base model as an assistant",
      "Assuming fine-tuning adds knowledge reliably",
      "Ignoring alignment side effects",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "aiml-s5-m3-l2",
    title: "Prompting, In-Context Learning and Structured Output",
    description:
      "Use prompting techniques effectively: instructions, examples, chain-of-thought, and structured output for reliable applications.",
    topics: [
      "Prompt design",
      "Zero-shot and few-shot",
      "Chain-of-thought",
      "Structured output",
      "Prompt injection awareness",
      "Evaluation",
    ],
    objectives: [
      "Write clear, specific prompts",
      "Use few-shot examples effectively",
      "Request structured JSON output",
      "Recognize prompt injection risk",
      "Evaluate prompt changes systematically",
    ],
    technologies: ["llm", "prompting", "nlp"],
    whyLearn:
      "Prompting is the fastest way to shape model behavior, and structured output is how LLMs become reliable software components.",
    officialDocs: [r.hfTransformers, r.openaiEvals],
    youtubeVideo: r.karpathy,
    exercises: [
      "Rewrite a vague prompt into a precise one",
      "Compare zero-shot and few-shot results",
      "Request and validate JSON output",
      "Design an injection-resistant prompt",
    ],
    miniProject: {
      title: "Prompt Evaluation Harness",
      description:
        "Build a small harness that runs several prompt variants on a set of inputs and compares output quality and structure.",
      checklist: [
        "Define a test set",
        "Write prompt variants",
        "Request structured output",
        "Compare results",
        "Document findings",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Pretraining, Instruction Tuning and Alignment"],
    useCases: [
      "Building LLM applications",
      "Extracting structured data",
      "Improving reliability",
    ],
    commonMistakes: [
      "Writing ambiguous instructions",
      "Trusting unstructured output in code",
      "Ignoring prompt injection",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s5-m3-l3",
    title: "Working with Pretrained Models and the Hugging Face Ecosystem",
    description:
      "Load, run, and inspect pretrained models with the Hugging Face libraries, and understand the model hub workflow.",
    topics: [
      "Hugging Face Hub",
      "transformers pipelines",
      "Tokenizers",
      "Model cards",
      "Licensing",
      "Local inference",
    ],
    objectives: [
      "Load a pretrained model and tokenizer",
      "Run inference with a pipeline",
      "Read a model card and license",
      "Choose a model for a task",
      "Run a model locally",
    ],
    technologies: ["transformers", "huggingface", "python"],
    whyLearn:
      "The Hugging Face ecosystem is the standard way to obtain and run pretrained models, and model cards carry critical usage and license information.",
    officialDocs: [r.hfTransformers, r.hfLearn],
    youtubeVideo: r.fccTransformers,
    exercises: [
      "Run a text-classification pipeline",
      "Load a tokenizer and inspect tokens",
      "Read a model card and summarize limits",
      "Compare two models on one input",
    ],
    miniProject: {
      title: "Model Hub Exploration",
      description:
        "Select two pretrained models for a task, run them locally, and compare quality, speed, size, and license.",
      checklist: [
        "Load two models",
        "Run inference",
        "Compare outputs",
        "Check licenses",
        "Write a recommendation",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Prompting, In-Context Learning and Structured Output"],
    useCases: [
      "Prototyping NLP features",
      "Local model inference",
      "Selecting models responsibly",
    ],
    commonMistakes: [
      "Ignoring model licenses",
      "Using a model outside its intended task",
      "Forgetting tokenizer-model matching",
    ],
    depth: "implement",
  }),
];

const adaptation = [
  defineLesson({
    id: "aiml-s5-m4-l1",
    title: "Parameter-Efficient Fine-Tuning and LoRA",
    description:
      "Adapt large models efficiently with parameter-efficient methods, focusing on LoRA and its practical trade-offs.",
    topics: [
      "Full fine-tuning cost",
      "Parameter-efficient fine-tuning",
      "LoRA",
      "Adapters awareness",
      "Rank and alpha",
      "Merging adapters",
    ],
    objectives: [
      "Explain why full fine-tuning is expensive",
      "Describe how LoRA works",
      "Choose rank and alpha",
      "Fine-tune a model with LoRA",
      "Merge or serve adapters",
    ],
    technologies: ["llm", "peft", "fine-tuning"],
    whyLearn:
      "LoRA makes customizing large models feasible on modest hardware, which is how most applied teams adapt models today.",
    officialDocs: [r.hfPeft, r.loraPaper],
    youtubeVideo: r.fccTransformers,
    readings: [r.loraPaper],
    exercises: [
      "Explain LoRA's low-rank update",
      "Configure a LoRA fine-tune",
      "Compare ranks on a small task",
      "Merge an adapter into the base model",
    ],
    miniProject: {
      title: "LoRA Fine-Tuning Experiment",
      description:
        "Fine-tune a small model with LoRA on a task dataset, evaluate it, and compare two rank settings.",
      checklist: [
        "Prepare a task dataset",
        "Configure LoRA",
        "Train and evaluate",
        "Compare two ranks",
        "Document results",
      ],
    },
    durationMinutes: 240,
    difficulty: "expert",
    prerequisites: ["Working with Pretrained Models and the Hugging Face Ecosystem"],
    useCases: [
      "Customizing LLMs cheaply",
      "Domain adaptation",
      "Serving many adapters",
    ],
    commonMistakes: [
      "Fine-tuning on too little data",
      "Using a rank that is too high or too low",
      "Evaluating only on training examples",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s5-m4-l2",
    title: "Embeddings, Vector Search and Retrieval",
    description:
      "Build semantic retrieval with embeddings, vector indexes, and similarity search, the foundation of RAG systems.",
    topics: [
      "Embedding models",
      "Vector indexes",
      "Similarity search",
      "Chunking",
      "Retrieval evaluation",
      "Hybrid search awareness",
    ],
    objectives: [
      "Embed documents and queries",
      "Build a vector index",
      "Retrieve relevant chunks for a query",
      "Evaluate retrieval quality",
      "Explain chunking trade-offs",
    ],
    technologies: ["embeddings", "vector-search", "rag"],
    whyLearn:
      "Retrieval grounds language models in real data. Vector search is the core infrastructure of retrieval-augmented systems.",
    officialDocs: [r.faiss, r.sentenceTransformers, r.ragPaper],
    youtubeVideo: r.fccTransformers,
    readings: [r.ragPaper],
    exercises: [
      "Chunk a document set",
      "Embed and index the chunks",
      "Retrieve top-k results for queries",
      "Evaluate retrieval with a small labeled set",
    ],
    miniProject: {
      title: "Semantic Search Engine",
      description:
        "Build a semantic search engine over a document collection with chunking, embeddings, an index, and retrieval evaluation.",
      checklist: [
        "Chunk documents",
        "Build an embedding index",
        "Retrieve top-k results",
        "Evaluate relevance",
        "Document chunking choices",
      ],
    },
    durationMinutes: 210,
    difficulty: "advanced",
    prerequisites: ["Parameter-Efficient Fine-Tuning and LoRA"],
    useCases: [
      "Document search",
      "Retrieval-augmented generation",
      "Knowledge assistants",
    ],
    commonMistakes: [
      "Using different models for index and query",
      "Chunking without overlap or structure",
      "Evaluating retrieval by eye only",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s5-m4-l3",
    title: "Retrieval-Augmented Generation",
    description:
      "Combine retrieval and generation into a RAG system, and evaluate grounded answers for faithfulness and relevance.",
    topics: [
      "RAG architecture",
      "Context assembly",
      "Grounded generation",
      "Faithfulness",
      "Citation",
      "Evaluation",
    ],
    objectives: [
      "Design a RAG pipeline",
      "Assemble retrieved context for a prompt",
      "Generate grounded answers",
      "Evaluate faithfulness and relevance",
      "Recognize hallucination risks",
    ],
    technologies: ["rag", "llm", "vector-search"],
    whyLearn:
      "RAG is the most common way to make LLMs useful over private data. Doing it well requires both retrieval and generation discipline.",
    officialDocs: [r.ragPaper, r.hfTransformers],
    youtubeVideo: r.fccTransformers,
    readings: [r.ragPaper],
    exercises: [
      "Build a retrieval-to-prompt pipeline",
      "Generate answers with citations",
      "Evaluate faithfulness on sample questions",
      "Identify a hallucination and its cause",
    ],
    miniProject: {
      title: "RAG Question Answering System",
      description:
        "Build a RAG system over a document collection, generate cited answers, and evaluate faithfulness and relevance.",
      checklist: [
        "Retrieve relevant context",
        "Assemble a grounded prompt",
        "Generate cited answers",
        "Evaluate faithfulness",
        "Document failure modes",
      ],
    },
    durationMinutes: 240,
    difficulty: "expert",
    prerequisites: ["Embeddings, Vector Search and Retrieval"],
    useCases: [
      "Knowledge-base assistants",
      "Internal documentation search",
      "Customer support automation",
    ],
    commonMistakes: [
      "Stuffing too much context",
      "Generating without citations",
      "Evaluating answers without checking retrieval",
    ],
    depth: "implement",
  }),
];

const integratedLab = [
  defineLesson({
    id: "aiml-s5-m5-l1",
    title: "Integrated Laboratory — Transformer and RAG Project",
    description:
      "Combine attention, transformer architecture, language models, fine-tuning, and retrieval in one integrated project.",
    topics: [
      "Architecture understanding",
      "Model adaptation",
      "Retrieval",
      "Evaluation",
      "Documentation",
      "Responsible use",
    ],
    objectives: [
      "Explain and use a transformer model",
      "Adapt or retrieve with a pretrained model",
      "Evaluate the system rigorously",
      "Document architecture and limitations",
      "Address responsible-use concerns",
    ],
    technologies: ["transformers", "rag", "llm", "evaluation"],
    whyLearn:
      "This laboratory integrates the entire modern NLP stack and prepares you for production AI systems in Semester 6.",
    officialDocs: [r.hfTransformers, r.ragPaper, r.hfPeft],
    youtubeVideo: r.fccTransformers,
    exercises: [
      "Design the system architecture",
      "Implement retrieval or adaptation",
      "Evaluate quality",
      "Document limitations",
    ],
    miniProject: {
      title: "Transformer and RAG System",
      description:
        "Deliver an integrated transformer-based system with retrieval or adaptation, rigorous evaluation, and documentation.",
      checklist: [
        "Explain the architecture",
        "Implement retrieval or fine-tuning",
        "Evaluate quality",
        "Document limitations",
        "Address responsible use",
      ],
    },
    durationMinutes: 240,
    difficulty: "expert",
    prerequisites: ["Retrieval-Augmented Generation"],
    useCases: [
      "Portfolio NLP project",
      "Preparing for production AI",
      "Practicing responsible AI",
    ],
    commonMistakes: [
      "Skipping evaluation",
      "Ignoring retrieval quality",
      "Overstating system capability",
    ],
    depth: "implement",
  }),
];

const capstone: Capstone = {
  id: "aiml-capstone-5",
  title: "Transformer-Based Language System",
  description:
    "Build a transformer-based language system with retrieval or parameter-efficient adaptation, rigorous evaluation, and responsible-use documentation.",
  objectives: [
    "Explain the transformer architecture in depth",
    "Use or adapt a pretrained language model",
    "Build semantic retrieval or fine-tuning",
    "Evaluate quality with appropriate methods",
    "Document architecture, limitations, and risks",
  ],
  requiredSkills: [
    "NLP",
    "Transformers",
    "Embeddings",
    "Fine-tuning",
    "Retrieval",
    "Evaluation",
  ],
  difficulty: "expert",
  estimatedHours: 40,
  xp: 1000,
  technologies: ["transformers", "llm", "rag", "peft", "evaluation"],
  checklist: [
    "Architecture and model choice documented",
    "Transformer internals explained",
    "Retrieval or LoRA adaptation implemented",
    "Quality evaluated with retrieval and generation metrics",
    "Hallucination and failure modes analyzed",
    "Responsible-use and licensing documented",
    "Reproducible project with report",
  ],
};

export const aiMlSemester5 = defineSemester({
  id: "aiml-semester-5",
  number: 5,
  title: "NLP, Transformers and Language Models",
  description:
    "A parallel semester covering NLP foundations, attention, transformer architecture, language models, adaptation, and retrieval. The capstone is a transformer-based language system.",
  tagline: "Understand and build with modern language models",
  icon: MessageSquareCode,
  color: "#EC4899",
  duration: "6 weeks",
  trackId: "ai-ml-engineering",
  unitLabel: "Semester",
  modules: [
    defineModule(
      "aiml-s5-m1",
      "NLP Foundations",
      "Text processing, tokenization, embeddings, sequence models, and NLP evaluation. This subject connects language to vectors.",
      ["nlp", "embeddings", "evaluation"],
      nlpFoundations
    ),
    defineModule(
      "aiml-s5-m2",
      "Attention and Transformers",
      "Self-attention, multi-head attention, transformer blocks, positional encoding, tokenization, and scaling laws. This subject explains modern architectures.",
      ["transformers", "attention", "deep-learning"],
      transformer
    ),
    defineModule(
      "aiml-s5-m3",
      "Language Models",
      "Pretraining, alignment, prompting, structured output, and the Hugging Face ecosystem. This subject covers how LLMs are built and used.",
      ["llm", "prompting", "huggingface"],
      languageModels
    ),
    defineModule(
      "aiml-s5-m4",
      "Adaptation and Retrieval",
      "LoRA, parameter-efficient fine-tuning, embeddings, vector search, and retrieval-augmented generation. This subject makes models useful over real data.",
      ["peft", "rag", "vector-search"],
      adaptation
    ),
    defineModule(
      "aiml-s5-m5",
      "Integrated Laboratory",
      "An integrated transformer and RAG project combining architecture, adaptation, retrieval, and evaluation.",
      ["transformers", "rag", "evaluation"],
      integratedLab
    ),
  ],
  capstone,
});
