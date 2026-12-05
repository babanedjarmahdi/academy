"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  GraduationCap,
  Layers,
  ListChecks,
  PlayCircle,
  Rocket,
  Timer,
} from "lucide-react";
import { motion } from "framer-motion";
import { AppShell } from "@/components/layout/app-shell";
import { TrackSwitch } from "@/components/curriculum/track-switch";
import {
  CURRICULA,
  getCurriculum,
  getLessonContext,
  semesterLessons,
  type CurriculumTrack,
} from "@/data";
import { useTrackData } from "@/hooks/use-track-data";
import { capstoneHref, lessonHref, semesterHref, trackHref } from "@/lib/routes";
import { formatDuration } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function TrackPage() {
  const params = useParams<{ trackId: string }>();
  const track = getCurriculum(params.trackId);
  if (!track) notFound();
  return <TrackLanding track={track} />;
}

function TrackLanding({ track }: { track: CurriculumTrack }) {
  const data = useTrackData(track.id);
  const Icon = track.icon;
  const { progress } = data;
  const nextCtx = data.nextLesson ? getLessonContext(data.nextLesson.id) : undefined;
  const nextHref = nextCtx
    ? lessonHref(nextCtx.semester, nextCtx.module, nextCtx.lesson)
    : "";
  const otherTracks = CURRICULA.filter((item) => item.id !== track.id);

  return (
    <AppShell>
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            <Link
              href="/curriculum"
              className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Curriculum
            </Link>
            <span>/</span>
            <span className="font-medium text-foreground">{track.shortLabel}</span>
          </nav>
          <TrackSwitch size="sm" />
        </div>

        <section className="panel relative overflow-hidden p-6 sm:p-8">
          <div
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              background: `radial-gradient(ellipse 55% 90% at 8% 0%, ${track.color}, transparent 70%)`,
            }}
          />
          <div className="relative">
            <div className="flex flex-wrap items-start gap-4">
              <span
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
                style={{ backgroundColor: `${track.color}1e`, color: track.color }}
              >
                <Icon className="h-7 w-7" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Learning track
                </p>
                <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                  {track.title}
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">{track.subtitle}</p>
              </div>
            </div>

            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {track.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5" />
                {progress.totalSemesters} semesters
              </span>
              <span className="inline-flex items-center gap-1.5">
                <PlayCircle className="h-3.5 w-3.5" />
                {progress.totalLessons} lessons
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5" />
                {progress.totalCapstones} capstones
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Timer className="h-3.5 w-3.5" />
                {formatDuration(data.totalMinutes)} total
              </span>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
              <div className="max-w-md">
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">
                    {progress.completedLessons}/{progress.totalLessons} lessons ·{" "}
                    {progress.completedSemesters}/{progress.totalSemesters} semesters
                  </span>
                  <span className="font-semibold" style={{ color: track.color }}>
                    {progress.percent}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${progress.percent}%`, backgroundColor: track.color }}
                  />
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  {formatDuration(data.completedMinutes)} studied ·{" "}
                  {progress.completedCapstones}/{progress.totalCapstones} capstones
                  complete
                </p>
              </div>

              {data.nextLesson && nextCtx ? (
                <div className="flex flex-col gap-2 sm:items-end">
                  <div className="text-xs text-muted-foreground sm:text-right">
                    <span className="uppercase tracking-widest">Next up · </span>
                    <span className="font-medium text-foreground">
                      {data.nextLesson.title}
                    </span>
                  </div>
                  <Link href={nextHref} className="btn-primary group">
                    {progress.completedLessons === 0 ? "Start track" : "Continue track"}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col gap-2 sm:items-end">
                  <p className="text-sm font-medium text-success">
                    Every lesson in this track is complete.
                  </p>
                  <Link href="/portfolio" className="btn-primary">
                    View portfolio
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="eyebrow text-muted-foreground">
            Semesters · {progress.completedSemesters}/{progress.totalSemesters} complete
          </p>
          <span className="text-xs text-muted-foreground">
            {formatDuration(data.totalMinutes - data.completedMinutes)} remaining
          </span>
        </div>

        <div className="space-y-4">
          {data.semesters.map((semester, index) => {
            const lessons = semesterLessons(semester);
            const done = lessons.filter((lesson) =>
              data.completedLessonIds.has(lesson.id)
            ).length;
            const capstoneDone = data.completedCapstoneIds.has(semester.capstone.id);
            const complete = done === lessons.length && capstoneDone;
            const pct =
              lessons.length === 0 ? 0 : Math.round((done / lessons.length) * 100);
            const unitLabel = semester.unitLabel ?? "Semester";
            const isNext =
              !complete && data.nextLesson
                ? lessons.some((lesson) => lesson.id === data.nextLesson?.id)
                : false;

            return (
              <motion.div
                key={semester.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
              >
                <Link
                  href={semesterHref(semester.id)}
                  className={cn(
                    "group block panel p-6 transition-colors hover:border-primary/40",
                    isNext && "ring-1 ring-primary/30"
                  )}
                >
                  <div className="flex flex-wrap items-center gap-4">
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: `${semester.color}1e`,
                        color: semester.color,
                      }}
                    >
                      <semester.icon className="h-6 w-6" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                          {unitLabel} {semester.number}
                        </span>
                        {complete ? (
                          <span className="flex items-center gap-1 text-xs font-medium text-success">
                            <CheckCircle2 className="h-3.5 w-3.5" /> Complete
                          </span>
                        ) : isNext ? (
                          <span className="rounded bg-primary/10 px-1.5 py-0.5 text-xs font-semibold text-primary">
                            You are here
                          </span>
                        ) : null}
                        <span className="text-xs text-muted-foreground">
                          {semester.duration}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-lg font-bold tracking-tight group-hover:text-primary">
                        {semester.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                        {semester.description}
                      </p>
                    </div>
                    <div className="w-full sm:w-48">
                      <div className="mb-1.5 flex items-center justify-between text-xs text-muted-foreground">
                        <span>
                          {done}/{lessons.length} lessons
                        </span>
                        <span>{pct}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{ width: `${pct}%`, backgroundColor: semester.color }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border/40 pt-4">
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                      <GraduationCap className="h-3.5 w-3.5" />
                      {semester.modules.length} modules
                    </span>
                    <span className="text-xs text-muted-foreground">
                      &middot;{" "}
                      {formatDuration(
                        lessons.reduce((n, lesson) => n + lesson.durationMinutes, 0)
                      )}{" "}
                      total
                    </span>
                    <span className="text-xs text-muted-foreground">
                      &middot; Capstone: {semester.capstone.title}
                    </span>
                    <span className="ml-auto flex items-center gap-1 text-xs font-medium text-primary">
                      {capstoneDone ? (
                        <>
                          <ListChecks className="h-3.5 w-3.5" />
                          Revisit
                        </>
                      ) : complete ? (
                        <>
                          <PlayCircle className="h-3.5 w-3.5" />
                          Start capstone
                        </>
                      ) : (
                        <>
                          <PlayCircle className="h-3.5 w-3.5" />
                          Continue
                        </>
                      )}
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <section className="panel p-6 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="eyebrow text-muted-foreground">Capstones in this track</p>
              <p className="mt-1 text-sm text-muted-foreground">
                One integrated project per semester — they build on each other.
              </p>
            </div>
            <Link
              href="/projects"
              className="text-xs font-semibold text-primary hover:text-primary-hover"
            >
              All projects
            </Link>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {data.semesters.map((semester) => {
              const capstoneDone = data.completedCapstoneIds.has(semester.capstone.id);
              return (
                <Link
                  key={semester.capstone.id}
                  href={capstoneHref(semester)}
                  className="group flex items-center gap-3 rounded-lg border border-border/40 bg-secondary/30 p-3 transition-colors hover:border-primary/40"
                >
                  <span
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                      capstoneDone
                        ? "bg-success/15 text-success"
                        : "bg-primary/10 text-primary"
                    )}
                  >
                    {capstoneDone ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <Rocket className="h-4 w-4" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
                      {semester.unitLabel ?? "Semester"} {semester.number}
                    </p>
                    <p className="truncate text-sm font-medium group-hover:text-primary">
                      {semester.capstone.title}
                    </p>
                  </div>
                  <span className="ml-auto shrink-0 text-xs text-muted-foreground">
                    {semester.capstone.estimatedHours}h
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="space-y-3">
          <p className="eyebrow text-muted-foreground">Other tracks</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {otherTracks.map((other) => {
              const OtherIcon = other.icon;
              return (
                <Link
                  key={other.id}
                  href={trackHref(other.id)}
                  className="group flex items-center gap-3 rounded-xl border border-border/40 bg-card p-4 transition-colors hover:border-primary/40"
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                    style={{ backgroundColor: `${other.color}1e`, color: other.color }}
                  >
                    <OtherIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold group-hover:text-primary">
                      {other.shortLabel}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {other.subtitle}
                    </p>
                  </div>
                  <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-muted-foreground/50 transition-transform group-hover:translate-x-0.5" />
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
