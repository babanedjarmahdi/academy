# Decisions

This document records significant architectural decisions and their rationale. Entries are chronological.

## 1. Client-Side App with No Backend

**Status:** Adopted (initial architecture)

The product is a client-heavy Next.js app: all pages are `"use client"`, curriculum is static TypeScript data, and progress lives in React context persisted to `localStorage`.

**Why:** The curriculum is a fixed, curated set; no content management is needed. No server code means simple deployment (static hosting compatible), instant page interactions, and offline-friendly learning.

**Trade-offs:** No server-side rendering for app pages, no multi-device progress out of the box. Mitigated by optional Supabase sync.

## 2. Optional Supabase Cloud Sync (Local-First)

**Status:** Adopted (`context/sync-provider.tsx`, `lib/supabase.ts`, `supabase/schema.sql`)

Sync is strictly optional. Without env vars, the app is 100% functional and local-only.

**Why:** Privacy and simplicity by default; the learner's record belongs to them. Avoids mandatory accounts.

**Sync model:** Whole-state upsert, conflict resolved by newer `updatedAt` (last-writer-wins), debounced 1.5 s.

**Trade-off:** No field-level merge, so concurrent edits on two devices can lose data. Accepted for the target use case (one learner, mostly one device).

## 3. Static TypeScript as the Content Authoring Layer

**Status:** Adopted

Semesters/modules/lessons/capstones are hand-authored TypeScript objects in `data/`.

**Why:** Type safety at authoring time, no database, no admin UI, cheap to restructure, grep-able. This is a deliberate contrast to a CMS.

**Trade-off:** Content changes require a code change + rebuild. Accepted.

## 4. Versioned State with Hard Reset on Schema Change

**Status:** Adopted (`lib/constants.ts` `STORAGE_VERSION`, `lib/storage.ts`)

If stored state's `version` mismatches, it is discarded and replaced with defaults.

**Why:** Simple, safe migration policy for a solo-dev product; avoids brittle migration code.

**Trade-off:** Users lose progress when the schema bumps. Acceptable pre-1.0; revisit with a real migration path later.

## 5. XP/Levels/Achievements Are Derived, Not Stored

**Status:** Adopted

`xp`, `levelInfo`, `stats`, and unlocked achievements are computed from `AcademyState` via `useMemo`/pure functions, never persisted as counters (except achievement ids).

**Why:** Single source of truth; changing XP constants or difficulty meta automatically retro-adjusts totals; no drift between displayed and stored values.

**Trade-off:** Recomputes on every render (cheap for this data size).

## 6. Gamification Loop with Chainable Achievement Evaluation

**Status:** Adopted (`evaluateAchievements`)

Achievement unlocking runs iteratively (up to 10 passes) so unlocking one achievement can immediately unlock another.

**Why:** Enables milestone chains (e.g. crossing an XP threshold may unlock a streak-adjacent achievement on the same mutation).

## 7. "The curriculum is the product"

**Status:** Guiding principle

Content quality, progression design, and the learning experience are the product — the code is a shell around the curriculum. This drives decisions like project-first lessons, per-lesson mini-projects, and capstones for the portfolio.

## 8. Brand: Nexus

**Status:** Adopted (post-initial-commit rebrand)

App branded **Nexus**, tagline "AI Automation Engineering Academy". Design language: indigo primary + aqua accent, glassy panels, gradient highlights, dark mode.

## TODO — Pending Decisions

- **Deployment target** — no hosting/provider decision recorded. (Static export vs Node server matters for any future backend.)
- **Data migration path** — beyond the hard reset on `STORAGE_VERSION` bump.
- **Field-level sync merge** — if multi-device concurrency becomes a requirement.
