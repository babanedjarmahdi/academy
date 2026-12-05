"use client";

import Link from "next/link";
import { CheckCircle2, GraduationCap, Lock, PlayCircle } from "lucide-react";
import { motion } from "framer-motion";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/shared/page-header";
import { CURRICULA, semesterLessons, semestersByTrack } from "@/data";
import { useAcademy } from "@/context/academy-provider";
import { formatDuration } from "@/lib/utils";

export default function CurriculumPage() {
  const { semestersStatus, getLessonProgress } = useAcademy();

  return (
    <AppShell>
      <div className="space-y-10">
        <PageHeader
          title="Curriculum"
          description="Three parallel learning tracks. Each semester blends complementary subjects and ends with an integrated capstone project for your portfolio."
        />

        {CURRICULA.map((track) => {
          const trackSemesters = semestersByTrack(track.id);
          if (trackSemesters.length === 0) return null;

          const trackLessons = trackSemesters.flatMap(semesterLessons);
          const trackDone = trackLessons.filter(
            (lesson) => getLessonProgress(lesson.id).completed
          ).length;
          const trackPct =
            trackLessons.length === 0
              ? 0
              : Math.round((trackDone / trackLessons.length) * 100);
          const TrackIcon = track.icon;

          return (
            <section key={track.id} id={track.id} className="scroll-mt-24 space-y-5">
              <div className="panel flex flex-wrap items-center gap-4 p-5">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${track.color}1e`, color: track.color }}
                >
                  <TrackIcon className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-bold tracking-tight">{track.title}</h2>
                  <p className="text-sm text-muted-foreground">{track.subtitle}</p>
                </div>
                <div className="w-full sm:w-56">
                  <div className="mb-1.5 flex items-center justify-between text-xs text-muted-foreground">
                    <span>
                      {trackDone}/{trackLessons.length} lessons
                    </span>
                    <span>{trackPct}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${trackPct}%`, backgroundColor: track.color }}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {trackSemesters.map((semester, index) => {
                  const status = semestersStatus.find(
                    (s) => s.semesterId === semester.id
                  );
                  const lessons = semesterLessons(semester);
                  const done = status?.lessonsDone ?? 0;
                  const pct =
                    lessons.length === 0
                      ? 0
                      : Math.round((done / lessons.length) * 100);
                  const firstIncomplete = lessons.find(
                    (l) => !getLessonProgress(l.id).completed
                  );
                  const unitLabel = semester.unitLabel ?? "Semester";

                  return (
                    <motion.div
                      key={semester.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        href={`/curriculum/${semester.id}`}
                        className="group block panel p-6 transition-colors hover:border-primary/40"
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
                              {status?.complete ? (
                                <span className="flex items-center gap-1 text-xs font-medium text-success">
                                  <CheckCircle2 className="h-3.5 w-3.5" /> Complete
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
                                style={{
                                  width: `${pct}%`,
                                  backgroundColor: semester.color,
                                }}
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
                              lessons.reduce((n, l) => n + l.durationMinutes, 0)
                            )}{" "}
                            total
                          </span>
                          <span className="text-xs text-muted-foreground">
                            &middot; Capstone: {semester.capstone.title}
                          </span>
                          <span className="ml-auto flex items-center gap-1 text-xs font-medium text-primary">
                            {status?.capstoneDone ? (
                              <>
                                <Lock className="h-3.5 w-3.5" />
                                Revisit
                              </>
                            ) : pct === 100 ? (
                              <>
                                <PlayCircle className="h-3.5 w-3.5" />
                                Start capstone
                              </>
                            ) : firstIncomplete ? (
                              <>
                                <PlayCircle className="h-3.5 w-3.5" />
                                Continue
                              </>
                            ) : (
                              <>
                                <Lock className="h-3.5 w-3.5" />
                                Open
                              </>
                            )}
                          </span>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </AppShell>
  );
}
