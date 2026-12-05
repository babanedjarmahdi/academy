"use client";

import { Compass, GraduationCap, Layers, Route } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/shared/page-header";
import { TrackCard } from "@/components/curriculum/track-card";
import { CURRICULA } from "@/data";

export default function CurriculumPage() {
  return (
    <AppShell>
      <div className="space-y-8">
        <PageHeader
          title="Curriculum"
          description="Three separate learning tracks. Each one has its own semesters, its own lessons and its own progress — open a track to see it end to end."
          icon={Layers}
        />

        <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
          {CURRICULA.map((track, index) => (
            <TrackCard key={track.id} track={track} index={index} />
          ))}
        </div>

        <section className="panel p-6 sm:p-7">
          <p className="eyebrow text-muted-foreground">How the tracks work</p>
          <div className="mt-4 grid gap-5 sm:grid-cols-3">
            <div className="flex gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Route className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold">Independent progression</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Every track has its own semesters and capstones, so you can
                  follow one path from start to finish without touching the
                  others.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Compass className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold">Separate progress</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Each track tracks its own completion percentage. Your XP,
                  level and streak stay shared across the whole academy.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-success/10 text-success">
                <GraduationCap className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold">One capstone per semester</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Each semester closes with an integrated project that combines
                  its subjects and feeds your portfolio.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
