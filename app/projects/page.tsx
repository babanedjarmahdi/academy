"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, FolderGit2, PlayCircle, Rocket } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/shared/page-header";
import { CURRICULA, semestersByTrack } from "@/data";
import { useAcademy } from "@/context/academy-provider";
import { capstoneHref } from "@/lib/routes";
import { DifficultyBadge } from "@/components/shared/difficulty-badge";
import { TechBadge } from "@/components/shared/tech-badge";
import { cn } from "@/lib/utils";

export default function ProjectsPage() {
  const { getCapstoneProgress, semestersStatus } = useAcademy();

  return (
    <AppShell>
      <div className="space-y-10">
        <PageHeader
          icon={FolderGit2}
          title="Projects"
          description="Capstone projects across every learning track. Each one integrates the semester's subjects and builds your engineering portfolio."
        />

        {CURRICULA.map((track) => {
          const trackSemesters = semestersByTrack(track.id);
          if (trackSemesters.length === 0) return null;
          const TrackIcon = track.icon;

          return (
            <section key={track.id} className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${track.color}1e`, color: track.color }}
                >
                  <TrackIcon className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-base font-bold tracking-tight">{track.title}</h2>
                  <p className="text-xs text-muted-foreground">
                    {trackSemesters.length} capstone
                    {trackSemesters.length === 1 ? "" : "s"} · {track.subtitle}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {trackSemesters.map((semester, index) => {
                  const capstone = semester.capstone;
                  const prog = getCapstoneProgress(capstone.id);
                  const status = semestersStatus.find(
                    (s) => s.semesterId === semester.id
                  );
                  const lessonsDone =
                    status != null && status.lessonsDone >= status.lessons;
                  const checklistDone = capstone.checklist.filter(
                    (c) => prog.checklist[c]
                  ).length;
                  const unitLabel = semester.unitLabel ?? "Semester";

                  return (
                    <motion.div
                      key={capstone.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        href={capstoneHref(semester)}
                        className="group flex h-full flex-col panel p-5 transition-colors hover:border-primary/40"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                            style={{
                              backgroundColor: `${semester.color}1e`,
                              color: semester.color,
                            }}
                          >
                            <Rocket className="h-5 w-5" />
                          </div>
                          {prog.completed ? (
                            <span className="flex items-center gap-1 rounded-md border border-success/25 bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
                              <CheckCircle2 className="h-3.5 w-3.5" /> Completed
                            </span>
                          ) : (
                            <span className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                              {unitLabel} {semester.number}
                            </span>
                          )}
                        </div>

                        <h3 className="mt-4 text-base font-bold leading-snug group-hover:text-primary">
                          {capstone.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 flex-1 text-sm text-muted-foreground">
                          {capstone.description}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-1.5">
                          <DifficultyBadge difficulty={capstone.difficulty} />
                          {capstone.technologies.slice(0, 3).map((tech) => (
                            <TechBadge key={tech} tech={tech} />
                          ))}
                        </div>

                        <div className="mt-4 flex items-center gap-3 border-t border-border/40 pt-3.5 text-xs text-muted-foreground">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            ~{capstone.estimatedHours}h
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <PlayCircle className="h-3.5 w-3.5" />
                            {capstone.xp} XP
                          </span>
                          <span
                            className={cn(
                              "ml-auto inline-flex items-center gap-1 text-xs font-medium",
                              prog.completed ? "text-success" : "text-primary"
                            )}
                          >
                            {checklistDone > 0
                              ? `Checklist ${checklistDone}/${capstone.checklist.length}`
                              : lessonsDone
                                ? "Ready — start it"
                                : "In progress"}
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
