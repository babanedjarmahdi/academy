"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, GraduationCap, Layers, PlayCircle, Timer } from "lucide-react";
import { motion } from "framer-motion";
import { useTrackData } from "@/hooks/use-track-data";
import { semesterLessons, type CurriculumTrack } from "@/data";
import { semesterHref, trackHref } from "@/lib/routes";
import { formatDuration } from "@/lib/utils";
import { cn } from "@/lib/utils";

/** A single track card on the curriculum hub: its own content and progress. */
export function TrackCard({
  track,
  index = 0,
}: {
  track: CurriculumTrack;
  index?: number;
}) {
  const data = useTrackData(track.id);
  const Icon = track.icon;
  const { progress } = data;

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className="panel group relative flex flex-col overflow-hidden p-6"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-28 opacity-20"
        style={{
          background: `radial-gradient(ellipse 70% 100% at 25% 0%, ${track.color}, transparent 70%)`,
        }}
      />

      <div className="relative flex items-start gap-3">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
          style={{ backgroundColor: `${track.color}1e`, color: track.color }}
        >
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <h2 className="text-lg font-bold leading-tight tracking-tight">
            {track.title}
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">{track.subtitle}</p>
        </div>
      </div>

      <p className="relative mt-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
        {track.description}
      </p>

      <div className="relative mt-4 flex flex-wrap gap-1.5">
        {data.semesters.map((semester) => {
          const lessons = semesterLessons(semester);
          const done = lessons.filter((lesson) =>
            data.completedLessonIds.has(lesson.id)
          ).length;
          const complete =
            done === lessons.length &&
            data.completedCapstoneIds.has(semester.capstone.id);
          const started = done > 0;
          return (
            <Link
              key={semester.id}
              href={semesterHref(semester.id)}
              title={`${semester.title} — ${done}/${lessons.length} lessons${
                complete ? " · complete" : ""
              }`}
              className={cn(
                "flex h-7 min-w-7 items-center justify-center rounded-md border px-1.5 text-[11px] font-semibold transition-colors",
                complete
                  ? "border-success/40 bg-success/15 text-success"
                  : started
                    ? "border-border/60 bg-secondary/60 text-foreground hover:border-primary/40"
                    : "border-border/40 bg-secondary/40 text-muted-foreground hover:text-foreground"
              )}
            >
              {complete ? <CheckCircle2 className="h-3.5 w-3.5" /> : `S${semester.number}`}
            </Link>
          );
        })}
      </div>

      <div className="relative mt-5">
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="text-muted-foreground">
            {progress.completedLessons}/{progress.totalLessons} lessons ·{" "}
            {progress.completedSemesters}/{progress.totalSemesters} semesters
          </span>
          <span className="font-semibold" style={{ color: track.color }}>
            {progress.percent}%
          </span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{ width: `${progress.percent}%`, backgroundColor: track.color }}
          />
        </div>
      </div>

      <div className="relative mt-4 grid grid-cols-2 gap-2 text-xs">
        <span className="inline-flex items-center gap-1.5 text-muted-foreground">
          <Layers className="h-3.5 w-3.5" style={{ color: track.color }} />
          {progress.totalSemesters} semesters
        </span>
        <span className="inline-flex items-center gap-1.5 text-muted-foreground">
          <GraduationCap className="h-3.5 w-3.5" style={{ color: track.color }} />
          {progress.totalCapstones} capstones
        </span>
        <span className="inline-flex items-center gap-1.5 text-muted-foreground">
          <PlayCircle className="h-3.5 w-3.5" style={{ color: track.color }} />
          {progress.totalLessons} lessons
        </span>
        <span className="inline-flex items-center gap-1.5 text-muted-foreground">
          <Timer className="h-3.5 w-3.5" style={{ color: track.color }} />
          {formatDuration(data.totalMinutes)}
        </span>
      </div>

      <div className="relative mt-5 flex flex-wrap items-center gap-3 border-t border-border/40 pt-4">
        <Link
          href={trackHref(track.id)}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: track.color }}
        >
          Open track
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        {data.nextLesson ? (
          <p className="min-w-0 flex-1 text-xs text-muted-foreground">
            <span className="uppercase tracking-widest">Next · </span>
            <span className="truncate font-medium text-foreground">
              {data.nextLesson.title}
            </span>
          </p>
        ) : (
          <p className="min-w-0 flex-1 text-xs font-medium text-success">
            Track complete 🎓
          </p>
        )}
      </div>
    </motion.article>
  );
}
