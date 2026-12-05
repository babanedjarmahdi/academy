"use client";

import { useMemo } from "react";
import { useAcademy } from "@/context/academy-provider";
import {
  capstonesByTrack,
  lessonsByTrack,
  nextLessonInTrack,
  semestersByTrack,
  trackProgress,
  type TrackProgress,
} from "@/data";
import type { Capstone, Lesson, Semester } from "@/types";

export interface TrackData {
  semesters: Semester[];
  lessons: Lesson[];
  capstones: Capstone[];
  progress: TrackProgress;
  completedLessonIds: Set<string>;
  completedCapstoneIds: Set<string>;
  nextLesson: Lesson | undefined;
  totalMinutes: number;
  completedMinutes: number;
}

/** Progress, contents and next lesson for a single curriculum track. */
export function useTrackData(trackId: string): TrackData {
  const { state } = useAcademy();

  return useMemo(() => {
    const completedLessonIds = new Set(
      Object.entries(state.lessonProgress)
        .filter(([, progress]) => progress.completed)
        .map(([id]) => id)
    );
    const completedCapstoneIds = new Set(
      Object.entries(state.capstoneProgress)
        .filter(([, progress]) => progress.completed)
        .map(([id]) => id)
    );

    const lessons = lessonsByTrack(trackId);

    return {
      semesters: semestersByTrack(trackId),
      lessons,
      capstones: capstonesByTrack(trackId),
      progress: trackProgress(trackId, completedLessonIds, completedCapstoneIds),
      completedLessonIds,
      completedCapstoneIds,
      nextLesson: nextLessonInTrack(trackId, completedLessonIds),
      totalMinutes: lessons.reduce((n, lesson) => n + lesson.durationMinutes, 0),
      completedMinutes: lessons
        .filter((lesson) => completedLessonIds.has(lesson.id))
        .reduce((n, lesson) => n + lesson.durationMinutes, 0),
    };
  }, [trackId, state]);
}
