# Data Model

## Overview

Nexus has two data domains:

1. **Static curriculum** — authored as TypeScript (`data/`, `types/index.ts`), bundled into the client, never changes at runtime.
2. **Learner state** — JSON (`AcademyState`) stored in `localStorage` and optionally mirrored to Supabase.

## Entities

```mermaid
erDiagram
    SEMESTER ||--|| CAPSTONE : "has one"
    SEMESTER ||--|{ MODULE : "has 4"
    MODULE ||--|{ LESSON : "has 16"
    LESSON ||--|{ EXERCISE : "has"
    LESSON ||--|{ CHECKLIST_ITEM : "has"
    LESSON ||--|| MINI_PROJECT : "has one"
    ACADEMY_STATE ||--|{ LESSON_PROGRESS : "per lesson"
    ACADEMY_STATE ||--|{ CAPSTONE_PROGRESS : "per capstone"
    ACADEMY_STATE ||--|{ ACTIVITY_ENTRY : "feed"
```

### Semester

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `string` | `s1` … `s6` |
| `number` | `number` | 1–6 |
| `title` | `string` | e.g. "Software Foundations" |
| `description` | `string` | Long description |
| `tagline` | `string` | Short marketing line |
| `icon` | `LucideIcon` | Lucide icon component |
| `color` | `string` | Hex accent color |
| `duration` | `string` | e.g. "12 weeks" |
| `xp` | `number` | `250` for all semesters (semester-completion bonus) |
| `modules` | `Module[]` | 4 modules |
| `capstone` | `Capstone` | Final project |

### Module

`id` (`s{n}-m{n}`), `title`, `description`, `technologies: string[]`, `lessons: Lesson[]`.

### Lesson

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `string` | `s{n}-m{n}-l{n}` |
| `title`, `description` | `string` | |
| `objectives` | `string[]` | Learning goals |
| `durationMinutes` | `number` | |
| `difficulty` | `Difficulty` | beginner / intermediate / advanced / expert |
| `prerequisites` | `string[]` | Lesson ids |
| `technologies` | `string[]` | Tech tags (badges, achievements, search) |
| `whyLearn` | `string` | Motivation blurb |
| `useCases` | `string[]` | Real-world use cases |
| `commonMistakes` | `string[]` | Pitfalls |
| `officialDocs` | `ResourceLink[]` | `{ label, url }` |
| `youtubeVideo` | `ResourceLink` | One featured video |
| `readings`, `resources` | `ResourceLink[]` | |
| `exercises` | `string[]` | Interactive exercises |
| `miniProject` | `MiniProject` | `{ title, description, checklist[] }` |
| `checklist` | `string[]` | Completion checklist |

### Capstone

`id`, `title`, `description`, `objectives: string[]`, `requiredSkills: string[]`, `difficulty`, `estimatedHours`, `xp` (declared bonus; total is `300 + base`), `checklist: string[]`, `technologies: string[]`.

## AcademyState (persisted)

```mermaid
flowchart LR
    A[AcademyState] --> V[version]
    A --> U[updatedAt]
    A --> LP[lessonProgress]
    A --> CP[capstoneProgress]
    A --> AC[activity]
    A --> SD[studyDays]
    A --> AW[achievements]
    A --> ON[onboarded]
```

| Field | Type | Description |
| --- | --- | --- |
| `version` | `number` | Schema version; must equal `STORAGE_VERSION` |
| `updatedAt` | `string` | ISO timestamp of last change (sync source of truth) |
| `lessonProgress` | `Record<lessonId, LessonProgress>` | Keyed by lesson id |
| `capstoneProgress` | `Record<capstoneId, CapstoneProgress>` | Keyed by capstone id |
| `activity` | `ActivityEntry[]` | Most-recent-first activity feed |
| `studyDays` | `string[]` | `YYYY-MM-DD` days studied (streak source) |
| `achievements` | `string[]` | Unlocked achievement ids |
| `onboarded` | `boolean` | First-run onboarding completed |

### LessonProgress

`{ completed: boolean, completedAt?: string, checklist: Record<item, boolean>, exercises: Record<index, boolean>, notes: string }`

### CapstoneProgress

`{ completed: boolean, completedAt?: string, checklist: Record<item, boolean>, notes: string, finalReview: string }`

### ActivityEntry

`{ id, type: "lesson" | "exercise" | "project" | "semester" | "achievement" | "streak", title, detail?, xp?, at: ISO }`

## State Versioning

- `STORAGE_VERSION = 1` (`lib/constants.ts`).
- `loadState()` discards any parsed state whose `version` differs, returning `defaultState()`.
- **When schema changes,** bump `STORAGE_VERSION` to migrate (existing users' progress is reset; keep this in mind).

## Persistence

- **Local:** `localStorage` under `ai-automation-academy:v1` (`lib/storage.ts`). Writes are debounced via effect in `AcademyProvider`; failures fail silently.
- **Cloud (optional):** Supabase `public.academy_progress` — one row per user: `user_id` (uuid PK), `state` (jsonb = serialized `AcademyState`), `updated_at` (timestamptz). Conflict resolution is **timestamp-based, whole-row**: the newer `updatedAt` wins.

## XP & Level Math

### Difficulty base XP

| Difficulty | Color | Base XP |
| --- | --- | --- |
| beginner | `#16A34A` | 40 |
| intermediate | `#3B82F6` | 60 |
| advanced | `#F59E0B` | 80 |
| expert | `#EF4444` | 100 |

(`DIFFICULTY_META` in `lib/constants.ts`.)

### Lesson XP

```
lessonTotalXp = lessonBaseXp(difficulty)
              + exercises.length × EXERCISE_XP(10)
              + MINI_PROJECT_XP(40)
```

### Capstone XP

```
capstoneXp = CAPSTONE_BASE_XP(300) + base(difficulty)
```

### Semester bonus

`SEMESTER_BONUS_XP(250)` awarded when **all lessons complete AND capstone complete** for a semester.

### Achievement XP

Reward as declared per achievement (25–1000, see [achievements](./GLOSSARY.md#achievement)).

### Total XP

Sum of lesson XP + capstone XP + semester bonuses + achievement rewards. Computed fresh in `computeXp` (derived, never stored).

### Levels

```
levelThreshold(level) = 250 × level × (level - 1)
```

`getLevel(xp)` finds the highest `level` whose threshold is `<= xp`. Levels progress quadratically: level 2 needs 500, level 3 needs 1500, level 4 needs 3000, … Level titles:

- 1–13: `Initiate → Grandmaster` (`LEVEL_TITLES`)
- 14–20: `Senior Expert`
- 21+: `Legend`

## Achievements

33 achievements defined in `lib/achievements.ts`:

- **Milestones:** First Step, XP thresholds (100/500/1000/5000/10000)
- **Tech mastery:** one per technology family (JavaScript, TypeScript, Git, Linux, HTTP, Python, FastAPI, Docker, React/Next.js, AI APIs, RAG, MCP, Agents, n8n)
- **Projects/semesters:** first-project, three-projects, Foundations Done, Full Stack, Graduate
- **Streaks:** 3/7/30/100 days
- **Habits:** note-taker, checklist-pro, exercise-whiz, studious

Unlock evaluation runs in a loop (up to 10 passes) so cascading unlocks can chain. Each unlock records an activity entry and adds its reward to total XP.

## Related Documents

- [API](./API.md)
- [Architecture](./ARCHITECTURE.md)
- [Glossary](./GLOSSARY.md)
