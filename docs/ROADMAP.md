# Roadmap

> **Note:** This roadmap is **inferred from the codebase** (features present, TODOs, and obvious gaps). No external product plan or issue tracker is available in the repo. Items marked **TODO** need maintainer confirmation.

## Where the Product Stands

Nexus is a **functional v1.0**: the full 6-semester curriculum, lesson/project pages, dashboard, notes, search, achievements, streaks, XP/levels, themes, and optional cloud sync all exist and run.

## Known Gaps & TODOs Found in Code

### Functionality

- **Query-param deep links are inert.** `lessonHrefFromId` / `capstoneHrefFromId` fall back to `/curriculum?lesson={id}` and `/projects?capstone={id}`, but those pages do not read the params — the fallback just opens the index.
- **`reset-password` does not consume its query params.** The page wraps in `<Suspense>` but reads no `?type=recovery` / `code` / `access_token` params; Supabase email recovery links may not work end-to-end.
- **No backfill migration for remote state.** `restoreState`/sync replace the whole state; there is no path to migrate legacy remote rows if the schema evolves.

### Content

- **TODO:** Confirm all 96 lessons and 6 capstones are complete and reviewed. (Counts verified: 6 semesters × 4 modules × 16 lessons.)
- **TODO:** Verify `TECH_COLORS` / `TECH_NAMES` cover every technology string used by lessons. (Extract all unique `technologies` tags and diff against `lib/constants.ts`.)

### Product

- **Deployment:** No hosting decision, CI pipeline, or preview environment documented.
- **Auth UX:** Email/password + magic-link recovery is implemented client-side; no dedicated "forgot password" landing beyond `/reset-password`.
- **Search:** Client-side filtering only (no full-text index, no URL state). Good enough at 96 lessons.
- **Accessibility:** Uses Radix primitives + semantic HTML; no dedicated a11y audit recorded.
- **Tests:** No unit or e2e test suite exists.

## Proposed Milestones

> All of the following are suggestions and **TODO** — validate before scheduling.

### Milestone 1 — Hardening (pre-1.0 release)

- Wire up query-param handling on `/curriculum` and `/projects` (or remove the fallbacks).
- Make `/reset-password` honor Supabase recovery params.
- Add a `README.md` at repo root linking to `docs/`.
- Add unit tests for `lib/xp.ts`, `lib/achievements.ts`, `lib/storage.ts` (pure, fast, high-value).

### Milestone 2 — Reliability

- CI: `npm ci && npm run typecheck && npm run lint && npm run build` on PRs.
- Deploy previews (Vercel or similar).
- E2E smoke tests for the core loop: onboarding → lesson → dashboard update → persistence.

### Milestone 3 — Growth

- Multi-device merge strategy (field-level merge instead of last-writer-wins).
- Export/import already exists (backup panel); consider a "print/PDF portfolio" from `/portfolio`.
- Community/authoring pipeline if content will be crowdsourced.
- Optional: progress analytics (study heatmaps, time-on-task).

## Known Decisions Already Made

- Local-first, sync optional (see [Decisions](./DECISIONS.md)).
- One shared curriculum; no per-user content.

## Related Documents

- [Project Overview](./PROJECT_OVERVIEW.md)
- [Decisions](./DECISIONS.md)
- [Changelog](./CHANGELOG.md)
