"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  PlayCircle,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";
import { useAcademy } from "@/context/academy-provider";
import { useActiveTrack } from "@/context/track-provider";
import { useTrackData } from "@/hooks/use-track-data";
import { TrackSwitch } from "@/components/curriculum/track-switch";
import { getLessonContext, nextLessonInSequence, CURRICULA, allCapstones, allLessons, trackProgress } from "@/data";
import { lessonHref, trackHref } from "@/lib/routes";
import { ACHIEVEMENTS } from "@/lib/achievements";
import { formatDuration, formatRelative, todayKey } from "@/lib/utils";
import { lessonTotalXp } from "@/lib/xp";
import { DifficultyBadge } from "@/components/shared/difficulty-badge";
import { ProgressRing } from "@/components/shared/progress-ring";
import { StatCard } from "@/components/shared/stat-card";
import { cn } from "@/lib/utils";

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.5,
      delay,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  };
}

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

export function Dashboard() {
  const {
    state,
    stats,
    streak,
    xp,
    levelInfo,
    recentActivities,
    unlockedAchievements,
    getLessonProgress,
  } = useAcademy();
  const { trackId, track } = useActiveTrack();
  const trackData = useTrackData(trackId);

  const studyDays = new Set(state.studyDays);
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d;
  });

  const mission = trackData.nextLesson;
  const missionCtx = mission ? getLessonContext(mission.id) : undefined;
  const missionHref = missionCtx
    ? lessonHref(missionCtx.semester, missionCtx.module, missionCtx.lesson)
    : "/curriculum";
  const missionProg = mission ? getLessonProgress(mission.id) : undefined;
  const missionStepsTotal = mission
    ? mission.checklist.length + mission.exercises.length
    : 0;
  const missionStepsDone = mission
    ? mission.checklist.filter((c) => missionProg?.checklist[c]).length +
      mission.exercises.filter((_, i) => missionProg?.exercises[i]).length
    : 0;
  const missionPct =
    missionStepsTotal > 0
      ? Math.round((missionStepsDone / missionStepsTotal) * 100)
      : 0;

  const upNext = mission ? nextLessonInSequence(mission.id) : undefined;
  const upNextCtx = upNext ? getLessonContext(upNext.id) : undefined;
  const upNextHref = upNextCtx
    ? lessonHref(upNextCtx.semester, upNextCtx.module, upNextCtx.lesson)
    : "/curriculum";

  const recentUnlocked = ACHIEVEMENTS.filter((a) =>
    unlockedAchievements.includes(a.id)
  )
    .slice(-2)
    .reverse();
  const lastActivity = recentActivities[0];

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="space-y-6">
      <motion.header
        {...fadeUp()}
        className="relative flex flex-wrap items-end justify-between gap-4"
      >
        <div className="pointer-events-none absolute -top-24 right-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-14 left-1/3 h-44 w-44 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative">
          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            {greeting}, {levelInfo.title}
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {trackData.progress.percent}% of {track.title} complete &middot;{" "}
            {trackData.progress.completedLessons} of{" "}
            {trackData.progress.totalLessons} lessons
          </p>
        </div>
        <Link href={missionHref} className="btn-primary group relative">
          <PlayCircle className="h-4 w-4" />
          {missionProg?.completed ? "Review lesson" : "Today's mission"}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </motion.header>

      <motion.div
        {...fadeUp(0.02)}
        className="flex flex-wrap items-center gap-3"
      >
        <TrackSwitch />
        <Link
          href={trackHref(track.id)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-colors hover:text-primary-hover"
        >
          Open track overview
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </motion.div>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="space-y-4 xl:col-span-2">
          <Hero
            mission={mission}
            missionCtx={missionCtx}
            href={missionHref}
            stepsDone={missionStepsDone}
            stepsTotal={missionStepsTotal}
            pct={mission ? (missionProg?.completed ? 100 : missionPct) : 0}
            completed={Boolean(missionProg?.completed)}
            upNext={upNext}
            upNextCtx={upNextCtx}
            upNextHref={upNextHref}
            semesterDone={
              trackData.progress.completedSemesters ===
              trackData.progress.totalSemesters
            }
            lastActivity={lastActivity}
            levelInfo={levelInfo}
          />

          <motion.section
            {...fadeUp(0.05)}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            <StatCard
              label={track.shortLabel}
              value={`${trackData.progress.percent}%`}
              sub={`${trackData.progress.completedSemesters}/${trackData.progress.totalSemesters} semesters`}
              icon={BookOpen}
              accent="bg-gradient-to-br from-primary/20 to-primary/5 text-primary"
            />
            <StatCard
              label="Lessons"
              value={`${trackData.progress.completedLessons}`}
              sub={`${stats.weekLessons} this week`}
              icon={CheckCircle2}
              accent="bg-gradient-to-br from-success/20 to-success/10 text-success"
            />
            <StatCard
              label="Streak"
              value={`${streak} ${streak === 1 ? "day" : "days"}`}
              sub="in a row · keep it going"
              icon={Flame}
              accent="bg-gradient-to-br from-accent/20 to-accent/5 text-accent"
            />
            <StatCard
              label="XP"
              value={xp.toLocaleString()}
              sub={`Level ${levelInfo.level} · ${levelInfo.title}`}
              icon={Zap}
              accent="bg-gradient-to-br from-warning/20 to-warning/5 text-warning"
            />
          </motion.section>

          <TracksPanel />
        </div>

        <div className="space-y-4">
          <motion.section {...fadeUp(0.1)} className="panel p-5 sm:p-6">
            <p className="eyebrow text-muted-foreground">This week</p>
            <div className="mt-5 flex items-start justify-between gap-4">
              <div className="flex items-center gap-1.5 sm:gap-2">
                {days.map((day, i) => {
                  const key = todayKey(day);
                  const active = studyDays.has(key);
                  const isToday = key === todayKey(new Date());
                  return (
                    <div
                      key={key}
                      className="flex flex-col items-center gap-1.5"
                      style={{ animationDelay: `${i * 40}ms` }}
                    >
                      <span
                        className={cn(
                          "flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold transition-colors",
                          active
                            ? "bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-md"
                            : "bg-secondary/60 text-muted-foreground/60",
                          !active &&
                            isToday &&
                            "ring-1 ring-primary/50 ring-offset-1 ring-offset-background"
                        )}
                      >
                        {day.getDate()}
                      </span>
                      <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        {day.toLocaleDateString(undefined, { weekday: "narrow" })}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="hidden shrink-0 text-right sm:block">
                <p className="text-xl font-bold tracking-tight">
                  {stats.weekStudyDays}
                  <span className="text-sm font-medium text-muted-foreground">/7</span>
                </p>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
                  days studied
                </p>
              </div>
            </div>
          </motion.section>

          <LevelPanel levelInfo={levelInfo} recentUnlocked={recentUnlocked} />

          <TrophiesPanel />
        </div>
      </div>
    </div>
  );
}

function TracksPanel() {
  const { getLessonProgress, getCapstoneProgress } = useAcademy();
  const { trackId: activeTrackId, setTrackId } = useActiveTrack();

  const completedLessonIds = new Set(
    allLessons()
      .filter((lesson) => getLessonProgress(lesson.id).completed)
      .map((lesson) => lesson.id)
  );
  const completedCapstoneIds = new Set(
    allCapstones()
      .filter((capstone) => getCapstoneProgress(capstone.id).completed)
      .map((capstone) => capstone.id)
  );

  return (
    <motion.section {...fadeUp(0.08)} className="panel p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <p className="eyebrow text-muted-foreground">Track progress</p>
        <Link
          href="/curriculum"
          className="text-xs font-semibold text-primary transition-colors hover:text-primary-hover"
        >
          All tracks
        </Link>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {CURRICULA.map((track) => {
          const prog = trackProgress(
            track.id,
            completedLessonIds,
            completedCapstoneIds
          );
          const Icon = track.icon;
          const active = track.id === activeTrackId;
          return (
            <div
              key={track.id}
              className={cn(
                "group rounded-lg border p-3.5 transition-colors",
                active
                  ? "border-primary/50 bg-secondary/60 ring-1 ring-primary/20"
                  : "border-border/40 bg-secondary/40 hover:border-primary/40"
              )}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                  style={{
                    backgroundColor: `${track.color}1e`,
                    color: track.color,
                  }}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">
                    {track.shortLabel}
                  </p>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
                    {prog.completedSemesters}/{prog.totalSemesters} semesters
                  </p>
                </div>
                {active ? (
                  <span className="shrink-0 rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-primary">
                    Viewing
                  </span>
                ) : null}
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${prog.percent}%`,
                    backgroundColor: track.color,
                  }}
                />
              </div>
              <p className="mt-1.5 text-[11px] text-muted-foreground">
                {prog.completedLessons}/{prog.totalLessons} lessons ·{" "}
                {prog.percent}%
              </p>
              <div className="mt-2.5 flex items-center gap-3 border-t border-border/40 pt-2.5">
                <button
                  type="button"
                  onClick={() => setTrackId(track.id)}
                  disabled={active}
                  className={cn(
                    "text-[11px] font-semibold transition-colors",
                    active
                      ? "text-muted-foreground/60"
                      : "text-primary hover:text-primary-hover"
                  )}
                >
                  {active ? "Viewing now" : "Focus dashboard"}
                </button>
                <Link
                  href={trackHref(track.id)}
                  className="ml-auto text-[11px] font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  Open →
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}

function TrophiesPanel() {
  const { unlockedAchievements, stats, streak, xp } = useAcademy();
  const unlockedIds = new Set(unlockedAchievements);
  const unlockedAll = ACHIEVEMENTS.filter((a) => unlockedIds.has(a.id));

  const progressOf = (
    def: (typeof ACHIEVEMENTS)[number]
  ): { current: number; target: number; pct: number } | null => {
    let current = 0;
    let target = 1;
    switch (def.id) {
      case "first-lesson":
        current = stats.completedLessons;
        target = 1;
        break;
      case "xp-100":
        current = xp;
        target = 100;
        break;
      case "xp-500":
        current = xp;
        target = 500;
        break;
      case "xp-1000":
        current = xp;
        target = 1000;
        break;
      case "xp-5000":
        current = xp;
        target = 5000;
        break;
      case "xp-10000":
        current = xp;
        target = 10000;
        break;
      case "first-project":
        current = stats.capstonesCompleted;
        target = 1;
        break;
      case "three-projects":
        current = stats.capstonesCompleted;
        target = 3;
        break;
      case "semester-one":
        current = stats.semestersCompleted;
        target = 1;
        break;
      case "full-stack":
        current = stats.semestersCompleted;
        target = 3;
        break;
      case "graduate":
        current = stats.semestersCompleted;
        target = 6;
        break;
      case "streak-3":
        current = streak;
        target = 3;
        break;
      case "streak-7":
        current = streak;
        target = 7;
        break;
      case "streak-30":
        current = streak;
        target = 30;
        break;
      case "streak-100":
        current = streak;
        target = 100;
        break;
      case "note-taker":
        current = stats.notesCount;
        target = 5;
        break;
      case "checklist-pro":
        current = stats.checklistDone;
        target = 20;
        break;
      case "exercise-whiz":
        current = stats.exercisesDone;
        target = 25;
        break;
      case "studious":
        current = stats.weekStudyDays;
        target = 7;
        break;
      default:
        return null;
    }
    const clamped = Math.min(current, target);
    return {
      current: clamped,
      target,
      pct: Math.min(100, (clamped / target) * 100),
    };
  };

  const nextLocked = ACHIEVEMENTS.find((a) => !unlockedIds.has(a.id));
  const nextProgress = nextLocked ? progressOf(nextLocked) : null;

  return (
    <motion.section {...fadeUp(0.14)} className="panel p-5">
      <div className="flex items-center justify-between">
        <p className="eyebrow text-muted-foreground">Trophies</p>
        <span className="text-xs font-semibold text-primary">
          {unlockedAll.length}/{ACHIEVEMENTS.length}
        </span>
      </div>

      {nextLocked ? (
        <div className="mt-4 rounded-lg border border-border/40 bg-secondary/40 p-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
              <nextLocked.icon className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
                Next trophy
              </p>
              <p className="truncate text-sm font-semibold">
                {nextLocked.title}
              </p>
            </div>
            {nextProgress ? (
              <span className="shrink-0 text-[11px] font-medium text-muted-foreground">
                {nextProgress.current.toLocaleString()}/
                {nextProgress.target.toLocaleString()}
              </span>
            ) : (
              <span className="shrink-0 text-[11px] font-medium text-accent">
                +{nextLocked.reward} XP
              </span>
            )}
          </div>
          {nextProgress ? (
            <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-secondary">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                initial={{ width: 0 }}
                animate={{ width: `${nextProgress.pct}%` }}
                transition={{ duration: 0.9, ease: EASE }}
              />
            </div>
          ) : null}
          <p className="mt-1.5 text-[11px] text-muted-foreground">
            {nextProgress ? (
              <>
                <span className="font-semibold text-foreground">
                  {nextProgress.target - nextProgress.current}
                </span>{" "}
                to go · +{nextLocked.reward} XP
              </>
            ) : (
              <>{nextLocked.description}</>
            )}
          </p>
        </div>
      ) : (
        <p className="mt-4 text-sm text-muted-foreground">
          All trophies unlocked — legendary.
        </p>
      )}

      {unlockedAll.length > 0 ? (
        <div className="mt-3 grid grid-cols-3 gap-2">
          {unlockedAll.map((a) => {
            const Icon = a.icon;
            return (
              <div
                key={a.id}
                title={`${a.title} · +${a.reward} XP`}
                className="flex flex-col items-center gap-1.5 rounded-lg border border-border/40 bg-secondary/40 p-2.5 text-center transition-colors hover:border-success/30"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-success/20 to-success/5 text-success">
                  <Icon className="h-4 w-4" />
                </span>
                <p className="line-clamp-2 text-[10px] leading-tight text-muted-foreground">
                  {a.title}
                </p>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="mt-4 text-sm text-muted-foreground">
          Complete lessons to unlock your first trophy.
        </p>
      )}
    </motion.section>
  );
}

function Hero({
  mission,
  missionCtx,
  href,
  stepsDone,
  stepsTotal,
  pct,
  completed,
  upNext,
  upNextCtx,
  upNextHref,
  semesterDone,
  lastActivity,
  levelInfo,
}: {
  mission: ReturnType<typeof useAcademy>["todayMission"];
  missionCtx: ReturnType<typeof getLessonContext>;
  href: string;
  stepsDone: number;
  stepsTotal: number;
  pct: number;
  completed: boolean;
  upNext: ReturnType<typeof useAcademy>["todayMission"];
  upNextCtx: ReturnType<typeof getLessonContext>;
  upNextHref: string;
  semesterDone: boolean;
  lastActivity:
    | ReturnType<typeof useAcademy>["recentActivities"][number]
    | undefined;
  levelInfo: ReturnType<typeof useAcademy>["levelInfo"];
}) {
  return (
    <motion.section
      {...fadeUp(0.03)}
      className="panel panel-glow relative overflow-hidden p-5 shadow-card-hover ring-1 ring-primary/20 sm:p-6"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-primary/10 to-transparent" />
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-primary/15 blur-3xl" />

      {!mission ? (
        <div className="relative">
          <p className="eyebrow text-primary">
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-primary align-middle shadow-[0_0_10px_0_hsl(var(--primary)/0.8)]" />
            Academy complete
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">
            You did it, Engineer.
          </h2>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Every lesson is finished. Carry the work forward — revisit the
            curriculum or refine your projects.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/portfolio" className="btn-primary group">
              View portfolio
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link href="/curriculum" className="btn-secondary">
              Revisit curriculum
            </Link>
          </div>
        </div>
      ) : (
        <div className="relative grid gap-6 sm:grid-cols-[1fr_auto] sm:items-center">
          <div className="min-w-0">
            <p className="eyebrow text-primary">
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-primary align-middle shadow-[0_0_10px_0_hsl(var(--primary)/0.8)]" />
              Today&apos;s mission
              {missionCtx
                ? ` · Semester ${missionCtx.semester.number} · ${missionCtx.module.title}`
                : ""}
            </p>
            <h2 className="mt-2 text-3xl font-bold leading-tight tracking-tight">
              {mission.title}
            </h2>
            <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
              {mission.description}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
              <DifficultyBadge difficulty={mission.difficulty} />
              <span>{formatDuration(mission.durationMinutes)}</span>
              <span>+{lessonTotalXp(mission)} XP</span>
            </div>
            {completed ? (
              <p className="mt-4 flex items-center gap-2 text-sm font-medium text-primary">
                <CheckCircle2 className="h-4 w-4" />
                Lesson complete — great work.
              </p>
            ) : stepsTotal > 0 ? (
              <p className="mt-4 text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">
                  {stepsDone}
                </span>{" "}
                of {stepsTotal} steps complete in this lesson
              </p>
            ) : null}
            <Link href={href} className="btn-primary group mt-5">
              {completed ? "Review lesson" : "Continue learning"}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="mx-auto sm:mx-0">
            <div className="rounded-full bg-gradient-to-br from-primary/15 to-accent/15 p-2">
              <ProgressRing value={pct} size={96} stroke={8} className="mx-auto">
                <div className="text-center">
                  <p className="text-xl font-bold tracking-tight">{pct}%</p>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
                    complete
                  </p>
                </div>
              </ProgressRing>
            </div>
          </div>
        </div>
      )}

      <div className="relative mt-5 grid gap-3 sm:grid-cols-2">
        <div className="flex items-center justify-between gap-3 rounded-lg border border-border/40 bg-secondary/40 p-3">
          {upNext && upNextCtx ? (
            <>
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
                  Up next · Semester {upNextCtx.semester.number} ·{" "}
                  {upNextCtx.module.title}
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold">
                  {upNext.title}
                </p>
              </div>
              <Link
                href={upNextHref}
                className="btn-secondary shrink-0 px-3 py-1.5 text-xs"
              >
                Start lesson
              </Link>
            </>
          ) : (
            <>
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
                  Next milestone
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold">
                  Finish your capstone
                </p>
              </div>
              <Link
                href={semesterDone ? "/portfolio" : "/projects"}
                className="btn-secondary shrink-0 px-3 py-1.5 text-xs"
              >
                Open
              </Link>
            </>
          )}
        </div>

        <div className="rounded-lg border border-border/40 bg-secondary/40 p-3">
          <div className="flex items-center justify-between gap-3">
            <p className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_8px_0_hsl(var(--accent)/0.8)]" />
              {lastActivity ? (
                <span className="truncate">
                  Last activity ·{" "}
                  <span className="font-medium text-foreground">
                    {lastActivity.title}
                  </span>{" "}
                  · {formatRelative(lastActivity.at)}
                </span>
              ) : (
                <span className="truncate">
                  Start today&apos;s mission to build momentum
                </span>
              )}
            </p>
            <span className="shrink-0 text-[10px] uppercase tracking-widest text-muted-foreground">
              {levelInfo.current.toLocaleString()}/
              {levelInfo.next.toLocaleString()} XP
            </span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100, levelInfo.progress)}%` }}
              transition={{ duration: 0.9, ease: EASE }}
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function LevelPanel({
  levelInfo,
  recentUnlocked,
}: {
  levelInfo: ReturnType<typeof useAcademy>["levelInfo"];
  recentUnlocked: Array<(typeof ACHIEVEMENTS)[number]>;
}) {
  return (
    <motion.section {...fadeUp(0.12)} className="panel p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow text-muted-foreground">
            Level {levelInfo.level}
          </p>
          <h3 className="mt-1 text-xl font-bold tracking-tight">
            {levelInfo.title}
          </h3>
        </div>
        <span className="shrink-0 text-xs text-muted-foreground">
          {levelInfo.current.toLocaleString()}/
          {levelInfo.next.toLocaleString()} XP
        </span>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-700"
          style={{ width: `${Math.min(100, levelInfo.progress)}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        Earn{" "}
        <span className="font-semibold text-foreground">
          {(levelInfo.next - levelInfo.current).toLocaleString()} XP
        </span>{" "}
        to reach Level {levelInfo.level + 1}
      </p>

      <div className="mt-5 border-t border-border/40 pt-4">
        <div className="flex items-center justify-between">
          <p className="eyebrow text-muted-foreground">Recent achievements</p>
          <Link
            href="/achievements"
            className="text-xs font-semibold text-primary transition-colors hover:text-primary-hover"
          >
            All
          </Link>
        </div>
        {recentUnlocked.length > 0 ? (
          <ul className="mt-3 space-y-2.5">
            {recentUnlocked.map((a) => {
              const Icon = a.icon;
              return (
                <li key={a.id} className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-accent/20 to-accent/5">
                    <Icon className="h-4 w-4 text-accent" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{a.title}</p>
                    <p className="text-xs text-muted-foreground">
                      +{a.reward} XP
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-muted-foreground">
            Complete lessons to unlock your first achievement.
          </p>
        )}
      </div>
    </motion.section>
  );
}
