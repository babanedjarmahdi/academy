import { Network } from "lucide-react";
import type { Capstone } from "@/types";
import {
  defineLesson,
  defineModule,
  defineSemester,
  resources as r,
} from "../builders";

const neuralFoundations = [
  defineLesson({
    id: "aiml-s4-m1-l1",
    title: "From Linear Models to Neural Networks",
    description:
      "See why stacking linear transformations with non-linear activations creates a model that can learn complex functions.",
    topics: [
      "Perceptron",
      "Layers",
      "Weights and biases",
      "Activation functions",
      "Forward pass",
      "Universal approximation intuition",
    ],
    objectives: [
      "Explain a neuron as a weighted sum plus activation",
      "Describe the role of a hidden layer",
      "Compare common activation functions",
      "Trace a forward pass through a small network",
      "Explain why non-linearity is essential",
    ],
    technologies: ["deep-learning", "neural-networks", "mathematics"],
    whyLearn:
      "Every deep model is built from layers of simple neurons. Understanding the forward pass removes the mystery from transformers and large models later.",
    officialDocs: [r.pytorchBasics],
    youtubeVideo: r.threeBlueNeural,
    exercises: [
      "Implement a single neuron forward pass in NumPy",
      "Add a hidden layer and compare outputs",
      "Plot three activation functions",
      "Show that a network without activation is linear",
    ],
    miniProject: {
      title: "Neural Network from Scratch",
      description:
        "Implement a small feedforward network in NumPy with configurable layers and activations, and verify the forward pass on sample inputs.",
      checklist: [
        "Implement a dense layer",
        "Support at least two activations",
        "Run a forward pass",
        "Verify shapes",
        "Explain each step",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["AI/ML Semester 3"],
    useCases: [
      "Understanding deep learning models",
      "Debugging shape errors",
      "Preparing for PyTorch",
    ],
    commonMistakes: [
      "Forgetting the bias term",
      "Using no activation and expecting non-linearity",
      "Mixing up input and output dimensions",
    ],
    depth: "understand",
  }),
  defineLesson({
    id: "aiml-s4-m1-l2",
    title: "Loss Functions and Backpropagation",
    description:
      "Understand how networks learn: loss functions, gradients, the chain rule, and backpropagation through layers.",
    topics: [
      "Loss functions",
      "Mean squared error",
      "Cross-entropy",
      "Chain rule",
      "Backpropagation",
      "Gradient checking",
    ],
    objectives: [
      "Choose a loss function for regression or classification",
      "Explain backpropagation as the chain rule",
      "Compute gradients for a small network",
      "Use gradient checking to verify correctness",
      "Recognize vanishing and exploding gradients",
    ],
    technologies: ["deep-learning", "neural-networks", "calculus"],
    whyLearn:
      "Backpropagation is the algorithm that makes deep learning possible. Implementing it once removes the black box forever.",
    officialDocs: [r.pytorchBasics],
    youtubeVideo: r.karpathy,
    exercises: [
      "Derive the gradient of mean squared error",
      "Implement backprop for a two-layer network",
      "Gradient-check your implementation numerically",
      "Demonstrate a vanishing gradient",
    ],
    miniProject: {
      title: "Backprop from Scratch",
      description:
        "Implement forward and backward passes for a small network in NumPy, train it on a toy dataset, and verify gradients numerically.",
      checklist: [
        "Implement forward and backward passes",
        "Train on a toy dataset",
        "Gradient-check the implementation",
        "Plot the loss curve",
        "Explain each gradient",
      ],
    },
    durationMinutes: 210,
    difficulty: "advanced",
    prerequisites: ["From Linear Models to Neural Networks"],
    useCases: [
      "Understanding training internals",
      "Debugging non-learning models",
      "Preparing for PyTorch autograd",
    ],
    commonMistakes: [
      "Forgetting to zero gradients between steps",
      "Using the wrong loss for the output activation",
      "Ignoring gradient magnitude",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s4-m1-l3",
    title: "Training Loops, Batches and the Full Learning Cycle",
    description:
      "Assemble a complete training loop: batching, forward pass, loss, backward pass, optimizer step, and validation.",
    topics: [
      "Epochs and batches",
      "Mini-batch gradient descent",
      "Optimizer step",
      "Validation loop",
      "Early stopping",
      "Checkpointing",
    ],
    objectives: [
      "Write a complete training loop",
      "Explain epoch vs batch vs step",
      "Evaluate on a validation set each epoch",
      "Implement early stopping",
      "Save and restore model checkpoints",
    ],
    technologies: ["deep-learning", "pytorch", "training"],
    whyLearn:
      "Training loops are where every deep-learning project lives. A correct, observable loop prevents days of silent misconfiguration.",
    officialDocs: [r.pytorchBasics],
    youtubeVideo: r.fccPytorch,
    exercises: [
      "Write a training loop for a toy dataset",
      "Add validation and early stopping",
      "Log loss per epoch",
      "Save and reload a checkpoint",
    ],
    miniProject: {
      title: "Reusable Training Loop",
      description:
        "Build a reusable training loop with batching, validation, early stopping, logging, and checkpointing.",
      checklist: [
        "Support mini-batches",
        "Evaluate on validation",
        "Implement early stopping",
        "Log metrics",
        "Save and reload checkpoints",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["Loss Functions and Backpropagation"],
    useCases: [
      "Training any neural network",
      "Reproducible experiments",
      "Debugging learning failures",
    ],
    commonMistakes: [
      "Forgetting model.train() and model.eval() modes",
      "Not shuffling batches",
      "Evaluating with gradients enabled",
    ],
    depth: "implement",
  }),
];

const trainingDynamics = [
  defineLesson({
    id: "aiml-s4-m2-l1",
    title: "Optimizers, Learning Rates and Schedules",
    description:
      "Understand SGD, momentum, Adam, and learning-rate schedules, and learn to diagnose optimization problems.",
    topics: [
      "SGD",
      "Momentum",
      "Adam and AdamW",
      "Learning-rate schedules",
      "Warmup",
      "Optimization diagnostics",
    ],
    objectives: [
      "Explain SGD with momentum",
      "Compare Adam and SGD trade-offs",
      "Apply a learning-rate schedule",
      "Use warmup for unstable training",
      "Diagnose a loss that diverges or plateaus",
    ],
    technologies: ["deep-learning", "pytorch", "optimization"],
    whyLearn:
      "The optimizer and learning rate are the most common causes of training failure. Understanding them turns tuning from guesswork into diagnosis.",
    officialDocs: [r.pytorchTutorials],
    youtubeVideo: r.karpathy,
    exercises: [
      "Train the same model with SGD and Adam",
      "Add a cosine learning-rate schedule",
      "Compare warmup on a deep model",
      "Reproduce a divergence and fix the learning rate",
    ],
    miniProject: {
      title: "Optimizer Comparison Study",
      description:
        "Compare SGD, momentum, and Adam on one task, with learning-rate schedules and a written analysis of convergence.",
      checklist: [
        "Train with three optimizers",
        "Use a schedule",
        "Record convergence curves",
        "Analyze stability",
        "Recommend an optimizer",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Training Loops, Batches and the Full Learning Cycle"],
    useCases: [
      "Improving training stability",
      "Tuning deep models",
      "Reproducing published results",
    ],
    commonMistakes: [
      "Using a learning rate that is too large",
      "Switching optimizers without re-tuning",
      "Ignoring warmup for transformers",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s4-m2-l2",
    title: "Regularization, Dropout and Normalization",
    description:
      "Control overfitting with weight decay, dropout, batch normalization, and data augmentation, and understand what each actually does.",
    topics: [
      "Weight decay",
      "Dropout",
      "Batch normalization",
      "Layer normalization",
      "Data augmentation",
      "Early stopping",
    ],
    objectives: [
      "Apply weight decay and explain its effect",
      "Use dropout correctly in train and eval modes",
      "Explain batch and layer normalization",
      "Apply data augmentation",
      "Choose regularization based on the diagnosis",
    ],
    technologies: ["deep-learning", "pytorch", "regularization"],
    whyLearn:
      "Deep networks overfit easily. Regularization and normalization are the standard tools that make them generalize.",
    officialDocs: [r.pytorchTutorials],
    youtubeVideo: r.fccPytorch,
    exercises: [
      "Overfit a small dataset, then add dropout",
      "Compare batch norm with layer norm",
      "Apply data augmentation to images",
      "Measure the effect of weight decay",
    ],
    miniProject: {
      title: "Regularization Ablation",
      description:
        "Run an ablation study adding dropout, weight decay, and normalization one at a time, and report each effect.",
      checklist: [
        "Establish an overfit baseline",
        "Add each technique separately",
        "Measure validation performance",
        "Report the ablation table",
        "Explain each effect",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Optimizers, Learning Rates and Schedules"],
    useCases: [
      "Reducing overfitting",
      "Stabilizing training",
      "Improving generalization",
    ],
    commonMistakes: [
      "Leaving dropout on during evaluation",
      "Using batch norm with tiny batches",
      "Adding regularization before checking for leakage",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s4-m2-l3",
    title: "Debugging Deep Learning Experiments",
    description:
      "Develop a systematic process for debugging models that do not learn, using sanity checks, tiny datasets, and controlled experiments.",
    topics: [
      "Sanity checks",
      "Overfit-a-batch test",
      "Shape and dtype errors",
      "NaN losses",
      "Controlled experiments",
      "Experiment tracking",
    ],
    objectives: [
      "Run an overfit-a-batch sanity check",
      "Diagnose a NaN loss",
      "Isolate a bug with controlled experiments",
      "Track experiments and configurations",
      "Distinguish bugs from optimization difficulty",
    ],
    technologies: ["deep-learning", "pytorch", "debugging"],
    whyLearn:
      "Most deep-learning time is spent debugging, not designing. A systematic process saves days of random changes.",
    officialDocs: [r.pytorchTutorials],
    youtubeVideo: r.karpathy,
    exercises: [
      "Overfit a single batch to verify the model can learn",
      "Introduce and fix a NaN loss",
      "Run a controlled learning-rate experiment",
      "Set up experiment tracking for three runs",
    ],
    miniProject: {
      title: "Debugging Playbook",
      description:
        "Create a debugging playbook with sanity checks and reproduce three common failures, documenting the diagnosis and fix.",
      checklist: [
        "Run an overfit-a-batch check",
        "Diagnose a NaN loss",
        "Fix a shape error",
        "Track three experiments",
        "Document the process",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Regularization, Dropout and Normalization"],
    useCases: [
      "Fixing models that do not learn",
      "Reproducing experiments",
      "Collaborating on research",
    ],
    commonMistakes: [
      "Changing many things at once",
      "Ignoring the overfit-a-batch test",
      "Not recording configurations",
    ],
    depth: "implement",
  }),
];

const pytorchPractice = [
  defineLesson({
    id: "aiml-s4-m3-l1",
    title: "PyTorch Tensors and Autograd",
    description:
      "Work with tensors, devices, and automatic differentiation, the foundation of every PyTorch program.",
    topics: [
      "Tensors",
      "Shapes and broadcasting",
      "Devices",
      "Autograd",
      "Gradients",
      "Computation graphs",
    ],
    objectives: [
      "Create and manipulate tensors",
      "Move tensors between CPU and GPU",
      "Use autograd to compute gradients",
      "Explain the computation graph",
      "Detach tensors when needed",
    ],
    technologies: ["pytorch", "deep-learning", "python"],
    whyLearn:
      "PyTorch is the dominant research and industry framework. Tensors and autograd are its two core abstractions.",
    officialDocs: [r.pytorchBasics, r.pytorchTutorials],
    youtubeVideo: r.fccPytorch,
    exercises: [
      "Create tensors with different shapes and dtypes",
      "Compute gradients with autograd",
      "Detach a tensor and explain the difference",
      "Move a tensor to GPU if available",
    ],
    miniProject: {
      title: "Autograd Exploration",
      description:
        "Create a notebook demonstrating tensor operations, autograd gradients, and computation graphs with explanations.",
      checklist: [
        "Demonstrate tensor operations",
        "Compute gradients",
        "Visualize a computation graph",
        "Explain detach",
        "Handle device placement",
      ],
    },
    durationMinutes: 150,
    difficulty: "intermediate",
    prerequisites: ["Training Loops, Batches and the Full Learning Cycle"],
    useCases: [
      "Building any PyTorch model",
      "Debugging gradients",
      "Moving models to GPU",
    ],
    commonMistakes: [
      "Mixing tensors on different devices",
      "Forgetting to zero gradients",
      "Calling detach and losing gradient flow",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s4-m3-l2",
    title: "Modules, Datasets and DataLoaders",
    description:
      "Build models with nn.Module, load data with Dataset and DataLoader, and structure a PyTorch project cleanly.",
    topics: [
      "nn.Module",
      "Layers",
      "Dataset",
      "DataLoader",
      "Transforms",
      "Project structure",
    ],
    objectives: [
      "Define a model as an nn.Module",
      "Implement a custom Dataset",
      "Use a DataLoader with batching and shuffling",
      "Apply transforms to data",
      "Structure a PyTorch project for reuse",
    ],
    technologies: ["pytorch", "deep-learning", "python"],
    whyLearn:
      "Modular models and efficient data loading are what make PyTorch code maintainable and fast enough to train.",
    officialDocs: [r.pytorchBasics, r.pytorchTutorials],
    youtubeVideo: r.fccPytorch,
    exercises: [
      "Build a two-layer nn.Module",
      "Implement a custom Dataset",
      "Create a DataLoader with shuffling",
      "Apply a transform to input data",
    ],
    miniProject: {
      title: "PyTorch Project Skeleton",
      description:
        "Build a reusable PyTorch project with a model module, dataset, dataloader, and training entry point.",
      checklist: [
        "Define a model module",
        "Implement a dataset",
        "Configure a dataloader",
        "Add transforms",
        "Separate training entry point",
      ],
    },
    durationMinutes: 180,
    difficulty: "intermediate",
    prerequisites: ["PyTorch Tensors and Autograd"],
    useCases: [
      "Building image or text models",
      "Efficient data pipelines",
      "Reusable training code",
    ],
    commonMistakes: [
      "Forgetting to call super().__init__()",
      "Loading the whole dataset into memory",
      "Mismatching transform output and model input",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s4-m3-l3",
    title: "Building and Training a Complete Model in PyTorch",
    description:
      "Combine tensors, modules, data loading, loss, optimizer, and evaluation into a complete PyTorch training project.",
    topics: [
      "Model definition",
      "Loss and optimizer",
      "Training loop",
      "Evaluation",
      "Checkpointing",
      "Reproducibility",
    ],
    objectives: [
      "Build a complete PyTorch model",
      "Train it with a proper loop",
      "Evaluate on a held-out set",
      "Save the best checkpoint",
      "Make the run reproducible",
    ],
    technologies: ["pytorch", "deep-learning", "training"],
    whyLearn:
      "This is the practical milestone: a model you built, trained, evaluated, and can reproduce from a single command.",
    officialDocs: [r.pytorchTutorials, r.pytorchBasics],
    youtubeVideo: r.fccPytorch,
    exercises: [
      "Build a classifier in PyTorch",
      "Train for several epochs",
      "Evaluate accuracy on a test set",
      "Save and reload the best model",
    ],
    miniProject: {
      title: "Complete PyTorch Classifier",
      description:
        "Build, train, evaluate, and checkpoint a PyTorch classifier on a real dataset, with reproducible configuration.",
      checklist: [
        "Define the model",
        "Train with validation",
        "Evaluate on test data",
        "Checkpoint the best model",
        "Set seeds for reproducibility",
      ],
    },
    durationMinutes: 210,
    difficulty: "advanced",
    prerequisites: ["Modules, Datasets and DataLoaders"],
    useCases: [
      "Portfolio deep-learning project",
      "Preparing for transformers",
      "Practicing end-to-end training",
    ],
    commonMistakes: [
      "Evaluating with dropout active",
      "Not saving the optimizer state",
      "Reporting the best epoch instead of the final model",
    ],
    depth: "implement",
  }),
];

const generalization = [
  defineLesson({
    id: "aiml-s4-m4-l1",
    title: "Transfer Learning and Fine-Tuning",
    description:
      "Reuse pretrained models, freeze and unfreeze layers, and fine-tune efficiently on a small dataset.",
    topics: [
      "Pretrained models",
      "Feature extraction",
      "Fine-tuning",
      "Freezing layers",
      "Learning-rate choices",
      "Catastrophic forgetting",
    ],
    objectives: [
      "Load a pretrained model",
      "Use it as a feature extractor",
      "Fine-tune selected layers",
      "Choose learning rates for fine-tuning",
      "Avoid catastrophic forgetting",
    ],
    technologies: ["pytorch", "transfer-learning", "deep-learning"],
    whyLearn:
      "Most real projects start from a pretrained model. Transfer learning makes strong results possible with limited data and compute.",
    officialDocs: [r.pytorchTutorials, r.hfTransformers],
    youtubeVideo: r.fccPytorch,
    exercises: [
      "Load a pretrained vision model",
      "Freeze the backbone and train a classifier head",
      "Unfreeze and fine-tune with a small learning rate",
      "Compare feature extraction with fine-tuning",
    ],
    miniProject: {
      title: "Transfer Learning Study",
      description:
        "Fine-tune a pretrained model on a small dataset and compare it with training from scratch.",
      checklist: [
        "Load a pretrained model",
        "Train a classifier head",
        "Fine-tune the backbone",
        "Compare with from-scratch training",
        "Document the results",
      ],
    },
    durationMinutes: 210,
    difficulty: "advanced",
    prerequisites: ["Building and Training a Complete Model in PyTorch"],
    useCases: [
      "Small-dataset projects",
      "Rapid prototyping",
      "Domain adaptation",
    ],
    commonMistakes: [
      "Using a large learning rate and destroying pretrained weights",
      "Forgetting to freeze the backbone",
      "Mismatching preprocessing with pretraining",
    ],
    depth: "implement",
  }),
  defineLesson({
    id: "aiml-s4-m4-l2",
    title: "Generalization, Data Efficiency and Evaluation",
    description:
      "Understand what makes a deep model generalize, how much data is needed, and how to evaluate under distribution shift.",
    topics: [
      "Generalization",
      "Data efficiency",
      "Distribution shift",
      "Robustness",
      "Calibration awareness",
      "Evaluation protocols",
    ],
    objectives: [
      "Explain generalization in deep networks",
      "Estimate data requirements",
      "Recognize distribution shift",
      "Evaluate robustness with held-out groups",
      "Interpret confidence and calibration",
    ],
    technologies: ["deep-learning", "evaluation", "robustness"],
    whyLearn:
      "A model that works on the test set can fail in the real world. Generalization and robustness analysis are how you find out before users do.",
    officialDocs: [r.pytorchTutorials],
    youtubeVideo: r.karpathy,
    exercises: [
      "Compare train and test performance across model sizes",
      "Evaluate on a shifted data slice",
      "Plot a calibration curve",
      "Estimate the effect of training-set size",
    ],
    miniProject: {
      title: "Generalization Audit",
      description:
        "Audit a trained model for generalization gaps, distribution shift, and calibration, and write recommendations.",
      checklist: [
        "Measure generalization gap",
        "Evaluate on a shifted slice",
        "Check calibration",
        "Analyze data efficiency",
        "Write recommendations",
      ],
    },
    durationMinutes: 180,
    difficulty: "advanced",
    prerequisites: ["Transfer Learning and Fine-Tuning"],
    useCases: [
      "Production readiness",
      "Robustness testing",
      "Deciding whether more data is needed",
    ],
    commonMistakes: [
      "Assuming test performance equals production performance",
      "Ignoring subgroup failures",
      "Treating confidence as accuracy",
    ],
    depth: "understand",
  }),
];

const integratedLab = [
  defineLesson({
    id: "aiml-s4-m5-l1",
    title: "Integrated Laboratory — Deep Learning Project",
    description:
      "Build a complete deep-learning project that integrates neural-network theory, training dynamics, PyTorch practice, and generalization analysis.",
    topics: [
      "Model design",
      "Training",
      "Regularization",
      "Evaluation",
      "Generalization analysis",
      "Documentation",
    ],
    objectives: [
      "Design and implement a neural network",
      "Train it with a disciplined loop",
      "Apply regularization and tuning",
      "Evaluate and audit generalization",
      "Document the experiment",
    ],
    technologies: ["pytorch", "deep-learning", "training", "evaluation"],
    whyLearn:
      "This laboratory turns neural-network theory into a working deep-learning project and prepares you for transformers in Semester 5.",
    officialDocs: [r.pytorchTutorials, r.pytorchBasics],
    youtubeVideo: r.fccPytorch,
    exercises: [
      "Design the model and training configuration",
      "Train and tune the model",
      "Audit generalization",
      "Document the experiment",
    ],
    miniProject: {
      title: "Deep Learning Project",
      description:
        "Deliver a complete PyTorch project with a trained model, evaluation, generalization audit, and reproducible report.",
      checklist: [
        "Implement the model",
        "Train with validation",
        "Apply regularization",
        "Audit generalization",
        "Document the experiment",
      ],
    },
    durationMinutes: 240,
    difficulty: "expert",
    prerequisites: ["Generalization, Data Efficiency and Evaluation"],
    useCases: [
      "Portfolio deep-learning project",
      "Preparing for NLP and transformers",
      "Practicing research discipline",
    ],
    commonMistakes: [
      "Skipping the generalization audit",
      "Leaving experiments unreproducible",
      "Overfitting to the test set during tuning",
    ],
    depth: "implement",
  }),
];

const capstone: Capstone = {
  id: "aiml-capstone-4",
  title: "Deep Learning System",
  description:
    "Build and document a complete deep-learning system: a neural network implemented and trained in PyTorch, regularized, evaluated, and audited for generalization.",
  objectives: [
    "Implement a neural network from first principles",
    "Train with a correct and observable loop",
    "Apply optimization and regularization deliberately",
    "Evaluate and audit generalization",
    "Document a reproducible experiment",
  ],
  requiredSkills: [
    "Neural networks",
    "Backpropagation",
    "PyTorch",
    "Training",
    "Regularization",
    "Evaluation",
  ],
  difficulty: "expert",
  estimatedHours: 36,
  xp: 850,
  technologies: ["pytorch", "deep-learning", "neural-networks", "evaluation"],
  checklist: [
    "Network architecture and rationale documented",
    "Training loop with validation and checkpointing",
    "Optimization and regularization choices justified",
    "Evaluation on held-out data",
    "Generalization and robustness audit",
    "Reproducible experiment with seeds and configs",
    "Written report with limitations",
  ],
};

export const aiMlSemester4 = defineSemester({
  id: "aiml-semester-4",
  number: 4,
  title: "Deep Learning Foundations",
  description:
    "A parallel semester covering neural-network theory, training dynamics, PyTorch practice, and generalization. The capstone is a complete deep-learning system.",
  tagline: "Build and train neural networks you can explain",
  icon: Network,
  color: "#0EA5E9",
  duration: "6 weeks",
  trackId: "ai-ml-engineering",
  unitLabel: "Semester",
  modules: [
    defineModule(
      "aiml-s4-m1",
      "Neural Network Foundations",
      "Neurons, layers, activations, loss functions, backpropagation, and training loops. This subject explains how networks learn.",
      ["neural-networks", "deep-learning", "calculus"],
      neuralFoundations
    ),
    defineModule(
      "aiml-s4-m2",
      "Training Dynamics",
      "Optimizers, learning rates, regularization, normalization, and debugging. This subject makes training reliable.",
      ["deep-learning", "optimization", "regularization"],
      trainingDynamics
    ),
    defineModule(
      "aiml-s4-m3",
      "PyTorch in Practice",
      "Tensors, autograd, modules, datasets, dataloaders, and complete training projects. This subject provides the practical framework.",
      ["pytorch", "deep-learning"],
      pytorchPractice
    ),
    defineModule(
      "aiml-s4-m4",
      "Generalization and Transfer",
      "Transfer learning, fine-tuning, generalization, and robustness. This subject connects training to real-world performance.",
      ["transfer-learning", "evaluation", "deep-learning"],
      generalization
    ),
    defineModule(
      "aiml-s4-m5",
      "Integrated Laboratory",
      "A complete deep-learning project integrating theory, training, PyTorch, and generalization analysis.",
      ["pytorch", "deep-learning", "evaluation"],
      integratedLab
    ),
  ],
  capstone,
});
