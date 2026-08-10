# Changelog

All notable changes to Nexus ("AI Automation Engineering Academy").

The format follows [Keep a Changelog](https://keepachangelog.com/). Versioning is semantic (this project has not yet tagged a `1.0.0` release).

## [Unreleased]

### Added
- Initial full documentation suite under `docs/` (project overview, architecture, folder structure, development, API, data model, decisions, roadmap, contributing, glossary, changelog).
- Password reset page at `/reset-password` (`app/reset-password/page.tsx`).
- Theme system (`context/theme-provider.tsx`, `components/theme/theme-toggle.tsx`) with light/dark mode persisted under `nexus:theme`.
- Sync profile menu (`components/sync/profile-menu.tsx`).

### Changed
- **Rebrand to Nexus** — new logo mark, tab icon (`app/icon.svg`), and site name in the browser chrome.
- **Design language pass** — glassy `.panel`/`.panel-glow` surfaces, indigo→aqua brand gradients, gradient progress/stat treatment, updated sidebar/topbar styling. Applied across the app (dashboard, curriculum, projects, portfolio, achievements, notes, search, settings, onboarding, reset-password).

## [0.x — initial build]

### Added
- Full 6-semester curriculum: **96 lessons** (16 per semester) + **6 capstones**.
- Lesson experience: objectives, prerequisites, why-learn, use cases, common mistakes, official docs, video, readings, resources, exercises, mini-project, checklist.
- Learner dashboard: today's mission / up-next, weekly study strip, level + XP bar, semester progress grid, stats, achievements and recent-activity rails.
- XP and leveling engine (`lib/xp.ts`), difficulty-based scoring, semester completion bonuses.
- 33 achievements including technology-mastery unlocks (`lib/achievements.ts`).
- Study streaks and weekly study-day tracking.
- Per-lesson and per-project notes; aggregated notes page.
- Portfolio page showing completed capstones.
- Curriculum search (`/search`) with text + difficulty + tech filters.
- Progress persistence via `localStorage` with versioned state (`lib/storage.ts`).
- Optional Supabase cloud sync + email/password auth + backup/export/import (`context/sync-provider.tsx`, `supabase/schema.sql`).
- Onboarding flow, settings page (account, theme, shortcuts, backup, danger zone).
- Keyboard shortcuts (`g` + first letter for nav, `?` for search).
- Radix UI component library (`components/ui/`) and design token system.

## TODO — Historical Detail

- **No tagged releases or granular commit history exists** for the initial build beyond the two repository commits (`25204cd` initial commit, `a9e80a5` rebrand). Exact dates and per-feature versions for the `0.x` entries above are unavailable; treat them as an aggregate description of the first build.

## Unreleased / Known Gaps (see [Roadmap](./ROADMAP.md))

- `/curriculum?lesson=` and `/projects?capstone=` fallback URLs do not read their params.
- `/reset-password` does not consume recovery query params.
- No test suite, CI, or deployment pipeline yet.
