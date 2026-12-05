import type { Capstone, Lesson, Module, Semester } from "@/types";
import { semester1 } from "./semesters/semester-1";
import { semester2 } from "./semesters/semester-2";
import { semester3 } from "./semesters/semester-3";
import { semester4 } from "./semesters/semester-4";
import { semester5 } from "./semesters/semester-5";
import { semester6 } from "./semesters/semester-6";
import { backendSemester1 } from "./backend/semester-1";
import { backendSemester2 } from "./backend/semester-2";
import { backendSemester3 } from "./backend/semester-3";
import { backendSemester4 } from "./backend/semester-4";
import { backendSemester5 } from "./backend/semester-5";
import { aiMlSemester1 } from "./ai-ml/semester-1";
import { aiMlSemester2 } from "./ai-ml/semester-2";
import { aiMlSemester3 } from "./ai-ml/semester-3";
import { aiMlSemester4 } from "./ai-ml/semester-4";
import { aiMlSemester5 } from "./ai-ml/semester-5";
import { aiMlSemester6 } from "./ai-ml/semester-6";
import {
  CURRICULA,
  DEFAULT_TRACK_ID,
  getCurriculum,
  semesterTrack,
  semesterTrackId,
} from "./curricula";

export {
  CURRICULA,
  DEFAULT_TRACK_ID,
  getCurriculum,
  semesterTrack,
  semesterTrackId,
};
export type { CurriculumTrack } from "./curricula";

/** The original AI Automation curriculum (unchanged). */
export const coreSemesters: Semester[] = [
  semester1,
  semester2,
  semester3,
  semester4,
  semester5,
  semester6,
];

/** The Backend Engineering curriculum. */
export const backendSemesters: Semester[] = [
  backendSemester1,
  backendSemester2,
  backendSemester3,
  backendSemester4,
  backendSemester5,
];

/** The AI & Machine Learning Engineering curriculum. */
export const aiMlSemesters: Semester[] = [
  aiMlSemester1,
  aiMlSemester2,
  aiMlSemester3,
  aiMlSemester4,
  aiMlSemester5,
  aiMlSemester6,
];

export const semesters: Semester[] = [
  ...coreSemesters,
  ...backendSemesters,
  ...aiMlSemesters,
];

export interface LessonContext {
  semester: Semester;
  module: Module;
  lesson: Lesson;
}

const lessonIndex = new Map<string, LessonContext>();
const semesterIndex = new Map<string, Semester>();
const capstoneIndex = new Map<string, Capstone>();

for (const semester of semesters) {
  semesterIndex.set(semester.id, semester);
  capstoneIndex.set(semester.capstone.id, semester.capstone);
  for (const module of semester.modules) {
    for (const lesson of module.lessons) {
      lessonIndex.set(lesson.id, { semester, module, lesson });
    }
  }
}

export function getSemester(id: string): Semester | undefined {
  return semesterIndex.get(id);
}

export function getLesson(id: string): Lesson | undefined {
  return lessonIndex.get(id)?.lesson;
}

export function getLessonContext(id: string): LessonContext | undefined {
  return lessonIndex.get(id);
}

export function getCapstone(id: string): Capstone | undefined {
  return capstoneIndex.get(id);
}

export function getCapstoneContext(id: string): { semester: Semester; capstone: Capstone } | undefined {
  for (const semester of semesters) {
    if (semester.capstone.id === id) return { semester, capstone: semester.capstone };
  }
  return undefined;
}

export function allLessons(): Lesson[] {
  return semesters.flatMap((s) => s.modules.flatMap((m) => m.lessons));
}

export function allCapstones(): Capstone[] {
  return semesters.map((s) => s.capstone);
}

export function lessonCount(): number {
  return allLessons().length;
}

export function techToLessons(): Record<string, Lesson[]> {
  const map: Record<string, Lesson[]> = {};
  for (const lesson of allLessons()) {
    for (const tech of lesson.technologies) {
      (map[tech] ??= []).push(lesson);
    }
  }
  return map;
}

export function nextLesson(completedIds: Set<string>): Lesson | undefined {
  for (const semester of semesters) {
    for (const module of semester.modules) {
      for (const lesson of module.lessons) {
        if (!completedIds.has(lesson.id)) return lesson;
      }
    }
  }
  return undefined;
}

export function semesterLessons(semester: Semester): Lesson[] {
  return semester.modules.flatMap((m) => m.lessons);
}

export function nextLessonInSemester(semester: Semester, completedIds: Set<string>): Lesson | undefined {
  for (const module of semester.modules) {
    for (const lesson of module.lessons) {
      if (!completedIds.has(lesson.id)) return lesson;
    }
  }
  return undefined;
}

export function prevLesson(id: string): Lesson | undefined {
  const ctx = lessonIndex.get(id);
  if (!ctx) return undefined;
  const lessons = lessonsByTrack(semesterTrackId(ctx.semester));
  const idx = lessons.findIndex((l) => l.id === id);
  return idx > 0 ? lessons[idx - 1] : undefined;
}

export function nextLessonInSequence(id: string): Lesson | undefined {
  const ctx = lessonIndex.get(id);
  if (!ctx) return undefined;
  const lessons = lessonsByTrack(semesterTrackId(ctx.semester));
  const idx = lessons.findIndex((l) => l.id === id);
  return idx >= 0 && idx < lessons.length - 1 ? lessons[idx + 1] : undefined;
}

export function orderedLessons(): Lesson[] {
  return allLessons();
}

/* ------------------------------------------------------------------ */
/* Track-aware helpers                                                 */
/* ------------------------------------------------------------------ */

/** All semesters belonging to a curriculum track. */
export function semestersByTrack(trackId: string): Semester[] {
  return semesters.filter((semester) => semesterTrackId(semester) === trackId);
}

/** All lessons belonging to a curriculum track. */
export function lessonsByTrack(trackId: string): Lesson[] {
  return semestersByTrack(trackId).flatMap(semesterLessons);
}

/** All capstones belonging to a curriculum track. */
export function capstonesByTrack(trackId: string): Capstone[] {
  return semestersByTrack(trackId).map((semester) => semester.capstone);
}

/** The next incomplete lesson inside a specific track. */
export function nextLessonInTrack(
  trackId: string,
  completedIds: Set<string>
): Lesson | undefined {
  for (const semester of semestersByTrack(trackId)) {
    for (const module of semester.modules) {
      for (const lesson of module.lessons) {
        if (!completedIds.has(lesson.id)) return lesson;
      }
    }
  }
  return undefined;
}

export interface TrackProgress {
  trackId: string;
  totalSemesters: number;
  completedSemesters: number;
  totalLessons: number;
  completedLessons: number;
  totalCapstones: number;
  completedCapstones: number;
  percent: number;
}

/**
 * Compute progress for a track using lesson completion and capstone
 * completion. A semester counts as complete when every lesson and its
 * capstone are complete.
 */
export function trackProgress(
  trackId: string,
  completedLessonIds: Set<string>,
  completedCapstoneIds: Set<string>
): TrackProgress {
  const trackSemesters = semestersByTrack(trackId);
  const trackLessons = trackSemesters.flatMap(semesterLessons);
  const completedLessons = trackLessons.filter((lesson) =>
    completedLessonIds.has(lesson.id)
  ).length;

  const completedCapstones = trackSemesters.filter((semester) =>
    completedCapstoneIds.has(semester.capstone.id)
  ).length;

  const completedSemesters = trackSemesters.filter((semester) => {
    const lessonsDone = semesterLessons(semester).every((lesson) =>
      completedLessonIds.has(lesson.id)
    );
    return lessonsDone && completedCapstoneIds.has(semester.capstone.id);
  }).length;

  const total = trackLessons.length + trackSemesters.length;
  const done = completedLessons + completedCapstones;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  return {
    trackId,
    totalSemesters: trackSemesters.length,
    completedSemesters,
    totalLessons: trackLessons.length,
    completedLessons,
    totalCapstones: trackSemesters.length,
    completedCapstones,
    percent,
  };
}

export { CURRICULA as curricula };
