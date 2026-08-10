# API

> **Note:** Nexus has **no HTTP backend of its own**. There are no Next.js Route Handlers, API routes, or server endpoints (`app/**/route.ts` does not exist). "API" here means the **client-side APIs**: React contexts, data access functions, URL builders, and the optional Supabase client.

## Contexts (the public API of state)

### `useAcademy()` — `context/academy-provider.tsx`

Must be used inside `<AcademyProvider>`. Provides the full learner state and every mutation. Read-only fields are derived with `useMemo` from `state`.

**State & derived data:**

| Field | Type | Description |
| --- | --- | --- |
| `state` | `AcademyState` | The raw persisted state (see [Data Model](./DATA_MODEL.md#academystate)) |
| `hydrated` | `boolean` | `true` once state is loaded from storage on mount |
| `xp` | `number` | Total XP (lessons + capstones + semester bonuses + achievement rewards) |
| `levelInfo` | `LevelInfo` | `{ level, title, current, next, into, progress }` — see [Level math](./DATA_MODEL.md#levels) |
| `stats` | object | Derived counters: `totalLessons`, `completedLessons`, `exercisesDone`, `checklistDone`, `notesCount`, `totalCapstones`, `capstonesCompleted`, `semestersCompleted`, `semestersTotal`, `overallProgress`, `weekStudyDays`, `weekLessons` |
| `streak` | `number` | Consecutive study days ending today or yesterday |
| `recentActivities` | `ActivityEntry[]` | Most recent activity feed entries |
| `semestersStatus` | `SemesterCompletion[]` | Per-semester `{ semesterId, number, title, lessons, lessonsDone, capstoneDone, complete }` |
| `unlockedAchievements` | `string[]` | Achievement ids currently unlocked |
| `todayMission` | `Lesson \| undefined` | The next incomplete lesson in sequence ("Up Next" target) |
| `toasts` | `Toast[]` | Active toast queue (`{ id, title, detail?, xp?, type }`) |

**Mutations:**

| Function | Description |
| --- | --- |
| `toggleLessonChecklist(id, item)` | Toggle a lesson checklist item |
| `toggleLessonExercise(id, index)` | Toggle an exercise completion |
| `markLessonComplete(id, completed)` | Mark/unmark a lesson complete |
| `setLessonNotes(id, notes)` | Save notes for a lesson |
| `toggleCapstoneChecklist(id, item)` | Toggle a capstone checklist item |
| `markCapstoneComplete(id, completed)` | Mark/unmark a capstone complete |
| `setCapstoneNotes(id, notes)` | Save notes for a capstone |
| `setCapstoneReview(id, review)` | Save final review for a capstone |
| `completeOnboarding()` | Flip `state.onboarded` to `true` |
| `resetProgress()` | Reset to `defaultState()` and clear storage |
| `restoreState(next)` | Replace the entire state (used by sync/import) |
| `notify(toast)` | Push a toast manually |
| `dismissToast(id)` | Dismiss a toast |

**Progress getters:** `getLessonProgress(id): LessonProgress`, `getCapstoneProgress(id): CapstoneProgress` (safe: return defaults if absent).

### `useSync()` — `context/sync-provider.tsx`

Must be used inside `<SyncProvider>`. Optional cloud sync + auth.

| Field | Type | Description |
| --- | --- | --- |
| `configured` | `boolean` | Whether Supabase env vars are present |
| `status` | `SyncStatus` | `unconfigured \| signed-out \| authenticating \| syncing \| synced \| error` |
| `email` | `string \| null` | Signed-in email |
| `lastSyncedAt` | `string \| null` | ISO timestamp of last successful sync |
| `error` | `string \| null` | Last sync/auth error message |

**Functions:** `signIn(email, password)`, `signUp(email, password)`, `signOut()`, `requestPasswordReset(email)`, `updatePassword(newPassword)`, `resendConfirmation(email)`, `syncNow()`, `exportBackup()`, `importBackup(file)`.

Sync behavior:
- Auto-push: after state changes, debounced **1.5 s** (`DEBOUNCE_MS`), `upsert` into `academy_progress`.
- Auto-pull: on sign-in, compares `updated_at`; newer side replaces older (no field-level merge).

### `useTheme()` — `context/theme-provider.tsx`

`{ theme: "dark" | "light"; setTheme(t) }`. Persisted under localStorage key `nexus:theme`.

## Data Access — `data/index.ts`

Static curriculum, indexed once at module load (O(1) lookups).

| Function | Returns |
| --- | --- |
| `getSemester(id)` | `Semester \| undefined` |
| `getLesson(id)` | `Lesson \| undefined` |
| `getLessonContext(id)` | `{ semester, module, lesson } \| undefined` |
| `getCapstone(id)` | `Capstone \| undefined` |
| `getCapstoneContext(id)` | `{ semester, capstone } \| undefined` |
| `allLessons()` | `Lesson[]` — all 96 lessons |
| `allCapstones()` | `Capstone[]` — all 6 capstones |
| `lessonCount()` | `number` |
| `techToLessons()` | `Record<tech, Lesson[]>` |
| `nextLesson(completedIds)` | First incomplete lesson globally |
| `nextLessonInSemester(semester, completedIds)` | First incomplete lesson in a semester |
| `prevLesson(id)` / `nextLessonInSequence(id)` | Neighbors in global sequence |
| `semesterLessons(semester)` / `orderedLessons()` | Lesson lists |

## URL Builders — `lib/routes.ts`

| Function | Returns |
| --- | --- |
| `lessonHref(semester, module, lesson)` | `/curriculum/{semesterId}/{moduleId}/{lessonId}` |
| `capstoneHref(semester)` | `/projects/{capstoneId}` |
| `lessonHrefFromId(lessonId, ctx?)` | Direct lesson URL, else `/curriculum?lesson={id}` fallback |
| `capstoneHrefFromId(capstoneId, capstones?)` | `/projects/{capstoneId}`, else `/projects?capstone={id}` fallback |

> The `?lesson=` / `?capstone=` fallback URLs currently land on the index pages (which do not read those params).

## Utility APIs — `lib/`

### `lib/xp.ts`
`lessonBaseXp(lesson)`, `lessonTotalXp(lesson)` (base + exercises×`EXERCISE_XP` + `MINI_PROJECT_XP`), `capstoneXp(capstone)`, `levelThreshold(level)`, `getLevel(xp)`, `nextLevelXp(level)`, `levelTitle(level)`, `LEVEL_TITLES`.

### `lib/storage.ts`
`defaultState()`, `loadState()`, `saveState(state)`, `clearState()`. Key: `ai-automation-academy:v1`. A `STORAGE_VERSION` mismatch causes `loadState` to discard and return defaults.

### `lib/achievements.ts`
`ACHIEVEMENTS` (definition array), `achievementById(id)`, `isAchievementUnlocked(id, ctx)`, `isTechAchievement(id)`.

### `lib/utils.ts`
`cn(...)`, `uid()`, `formatDuration(minutes)`, `formatDate(ts)`, `formatRelative(ts)`, `todayKey(date)`, `pluralize(n, word)`, `clamp(n, min, max)`, `percent(part, total)`.

### `lib/supabase.ts`
`isSupabaseConfigured`, `supabase` (client or `null`), `PROGRESS_TABLE = "academy_progress"`.

## Routes

| Route | Page | Notes |
| --- | --- | --- |
| `/` | `app/page.tsx` | Onboarding gate → Dashboard |
| `/curriculum` | `app/curriculum/page.tsx` | Semester list with progress |
| `/curriculum/{semesterId}` | `app/curriculum/[semesterId]/page.tsx` | Semester detail |
| `/curriculum/{semesterId}/{moduleId}/{lessonId}` | `app/curriculum/[semesterId]/[moduleId]/[lessonId]/page.tsx` | Lesson detail |
| `/projects` | `app/projects/page.tsx` | Capstone index |
| `/projects/{capstoneId}` | `app/projects/[capstoneId]/page.tsx` | Project detail |
| `/portfolio` | `app/portfolio/page.tsx` | Completed capstones showcase |
| `/achievements` | `app/achievements/page.tsx` | Achievement gallery |
| `/notes` | `app/notes/page.tsx` | Aggregated notes |
| `/search` | `app/search/page.tsx` | Client-side curriculum search |
| `/settings` | `app/settings/page.tsx` | Account, theme, shortcuts, backup, danger zone |
| `/reset-password` | `app/reset-password/page.tsx` | Password reset form |

All routes render inside `AppShell` (sidebar + topbar). Dynamic route params are read via `params` in server component props; no `useSearchParams` is used anywhere.

## Supabase Integration

Client-side only, via `@supabase/supabase-js`. The only table is `public.academy_progress`:

| Column | Type | Notes |
| --- | --- | --- |
| `user_id` | `uuid` | PK; FK → `auth.users` ON DELETE CASCADE |
| `state` | `jsonb` | Serialized `AcademyState` |
| `updated_at` | `timestamptz` | `now()` default; used for conflict resolution |

RLS: 4 policies (select/insert/update/delete) all scoped to `auth.uid() = user_id`. Full DDL in `supabase/schema.sql`.

> **TODO:** No API documentation exists for external integrations (there are none). If the app ever grows a backend, document it here.

## Related Documents

- [Architecture](./ARCHITECTURE.md)
- [Data Model](./DATA_MODEL.md)
- [Development](./DEVELOPMENT.md)
