# Glossary

Terms used across the Nexus codebase and docs.

## Curriculum Terms

| Term | Definition |
| --- | --- |
| **Semester** | The top-level curriculum unit. 6 total (`s1`–`s6`), each with a focus area, 4 modules, 16 lessons, and one capstone. Completing all lessons + the capstone awards a semester bonus. |
| **Module** | A thematic group of 4 lessons within a semester (`s{n}-m{n}`). |
| **Lesson** | The smallest learning unit (`s{n}-m{n}-l{n}`). Contains objectives, prerequisites, content links, exercises, a mini-project, and a checklist. |
| **Capstone** | A semester-final portfolio project (`capstone-{n}`). Larger than a lesson; has its own checklist, review, and XP reward. |
| **Difficulty** | `beginner` \| `intermediate` \| `advanced` \| `expert`; drives base XP and badge color. |
| **Technologies** | Tag strings on lessons/capstones (e.g. `python`, `rag`, `n8n`). Drive badges, search, and tech-mastery achievements. |
| **Mini-project** | A small hands-on build attached to every lesson. |
| **Exercise** | A short hands-on task inside a lesson (each awards 10 XP when done). |

## Gamification Terms

| Term | Definition |
| --- | --- |
| **XP** | Experience points. Earned from lessons (base + exercises + mini-project), capstones, semester bonuses, and achievement rewards. Never stored; always derived. |
| **Level** | A rank derived from XP via `levelThreshold(level) = 250 · level · (level − 1)`. Titles go Initiate → Grandmaster (1–13), Senior Expert (14–20), Legend (21+). |
| **Streak** | Consecutive distinct study days ending today (or yesterday if today is not yet studied). |
| **Study day** | Any day with recorded learning activity; stored as `YYYY-MM-DD` in `state.studyDays`. |
| **Achievement** | A permanent unlock with an XP reward (25–1000), shown in `/achievements`. |
| **Tech mastery** | An achievement earned by completing *every* lesson tagged with a technology family. |
| **Mission** | "Today's mission" — the next incomplete lesson in the global sequence, surfaced on the dashboard. |
| **Toast** | A transient in-app notification (XP gains, achievement unlocks). |

## Architecture Terms

| Term | Definition |
| --- | --- |
| **AcademyState** | The full persisted learner record (progress, activity, study days, achievements, onboarding flag). |
| **AcademyProvider** | React context that owns `AcademyState`, all mutations, and derived stats. |
| **SyncProvider** | React context for optional Supabase auth + cloud sync + backup/restore. |
| **ThemeProvider** | React context for dark/light mode. |
| **Local-first** | All state works fully offline in the browser; cloud is optional. |
| **Sync** | Debounced whole-state push/pull to Supabase; conflict resolved by newer `updatedAt`. |
| **`panel` / `panel-glow` / `glass`** | CSS surface classes defining the Nexus visual language (see `app/globals.css`). |
| **AppShell** | Layout wrapper (sidebar + topbar + content) used by every page. |

## Data & Storage Terms

| Term | Definition |
| --- | --- |
| **STORAGE_KEY** | `ai-automation-academy:v1` — the localStorage key. |
| **STORAGE_VERSION** | `1` — bump on schema change; mismatched stored state is discarded. |
| **`academy_progress`** | The single Supabase table: `user_id` (uuid PK) → `state` (jsonb) + `updated_at`. |
| **RLS** | Row-Level Security: each row is readable/writable only by its owner. |
| **`lessonProgress` / `capstoneProgress`** | Maps (by id) of per-item progress records. |
| **Activity feed** | `state.activity`, newest first, feeds the dashboard "recent activity". |

## Related Documents

- [Data Model](./DATA_MODEL.md)
- [Architecture](./ARCHITECTURE.md)
