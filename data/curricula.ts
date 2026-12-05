import type { LucideIcon } from "lucide-react";
import { Brain, Cpu, Server } from "lucide-react";
import type { Semester } from "@/types";

export interface CurriculumTrack {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  shortLabel: string;
  icon: LucideIcon;
  color: string;
}

export const DEFAULT_TRACK_ID = "ai-automation";

export const CURRICULA: CurriculumTrack[] = [
  {
    id: DEFAULT_TRACK_ID,
    title: "AI Automation Engineering",
    subtitle: "The original six-semester path from zero to enterprise AI systems",
    description:
      "Build the software, automation, AI, and platform-engineering foundation for production AI systems. This is the original Academy curriculum and remains fully available.",
    shortLabel: "AI Automation",
    icon: Cpu,
    color: "#3B82F6",
  },
  {
    id: "backend-engineering",
    title: "Backend Engineering",
    subtitle: "From JavaScript Fundamentals to Production-Ready Backend Systems",
    description:
      "A practical backend track covering the JavaScript and TypeScript runtime, HTTP and REST APIs, PostgreSQL, architecture, testing, security, reliability, observability, and deployment.",
    shortLabel: "Backend",
    icon: Server,
    color: "#10B981",
  },
  {
    id: "ai-ml-engineering",
    title: "AI & Machine Learning Engineering",
    subtitle: "From Python Fundamentals to Intelligent Systems and Deep Learning",
    description:
      "A complete AI engineering track from Python and mathematical intuition through classical ML, PyTorch, transformers, applied AI systems, and optional advanced research foundations.",
    shortLabel: "AI / ML",
    icon: Brain,
    color: "#A855F7",
  },
];

export function getCurriculum(id: string): CurriculumTrack | undefined {
  return CURRICULA.find((curriculum) => curriculum.id === id);
}

export function semesterTrackId(semester: Semester): string {
  return semester.trackId ?? DEFAULT_TRACK_ID;
}

export function semesterTrack(semester: Semester): CurriculumTrack {
  return getCurriculum(semesterTrackId(semester)) ?? CURRICULA[0];
}
