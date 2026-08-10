# Architecture

## Overview

Nexus is a **single-page-style Next.js application**. There is no backend of its own: the curriculum is static TypeScript data bundled into the client, and all learner progress is managed in React context and persisted to `localStorage`. An optional Supabase integration adds authentication and cloud sync, but the app is fully functional without it.

All pages except the root layout are client components (`"use client"`). This means the entire experience is interactive and rendered client-side after hydration.

```mermaid
flowchart TB
    subgraph Browser
        UI[Pages / Components]
        CTX[Context Providers]
        UI --> CTX
    end

    subgraph Runtime
        LS[(localStorage)]
        SS[(Supabase: optional)]
    end

    CTX -- AcademyProvider state --> LS
    CTX -- SyncProvider --> SS
    SS -- auth + state --> CTX
```

## Layered Architecture

```mermaid
flowchart TB
    L0[app/ pages & layout] --> L1[components/]
    L1 --> L2[context/]
    L1 --> L3[data/ static curriculum]
    L2 --> L4[lib/ utilities]
    L3 --> L4
    L4 --> L5[types/]
```

### Layer responsibilities

| Layer | Location | Responsibility |
| --- | --- | --- |
| Pages | `app/` | Routes; compose shell + feature components |
| Components | `components/` | UI: dashboard, layout shell, shared widgets, sync, theme, UI primitives |
| Context | `context/` | Global client state (academy progress, sync, theme) |
| Data | `data/` | Static curriculum (semesters, modules, lessons, capstones) |
| Library | `lib/` | Pure functions: storage, XP math, achievements, routing, utils |
| Types | `types/` | Shared TypeScript domain types |

## Runtime

```mermaid
sequenceDiagram
    participant U as User
    participant P as Page (app/)
    participant A as AcademyProvider
    participant L as localStorage
    participant S as SyncProvider (optional)

    U->>P: interact (checklist, exercise, mark complete, notes)
    P->>A: mutation callback (e.g. toggleLessonChecklist)
    A->>A: mutate state (record study day, prepend activity)
    A->>L: persist (debounced via effect)
    A->>A: evaluate achievements + XP + level (derived)
    A-->>P: re-render with updated stats
    A-->>S: state.updatedAt change
    S->>S: debounce 1.5s
    S->>L: (unchanged)
    S->>S: push to Supabase if signed in
```

## Provider Stack

Providers wrap the app in this order (innermost to outermost):

```
ThemeProvider
  └─ AcademyProvider
       └─ SyncProvider
            └─ Pages
```

| Provider | File | Purpose |
| --- | --- | --- |
| `ThemeProvider` | `context/theme-provider.tsx` | Dark/light mode, persisted under `nexus:theme` |
| `AcademyProvider` | `context/academy-provider.tsx` | Owns the entire progress state + derived stats |
| `SyncProvider` | `context/sync-provider.tsx` | Supabase auth + cloud sync + backup/restore |

## State Flow

- **Single source of truth:** `AcademyState` lives in `AcademyProvider` as React state.
- **Derived data:** XP, level, stats, streak, semester status, unlocked achievements, and "today's mission" are computed with `useMemo` from state (`context/academy-provider.tsx`).
- **Persistence:** an effect calls `saveState` whenever state changes; `loadState` runs once on mount. A version guard discards state whose `version` does not match `STORAGE_VERSION`.
- **Achievements:** evaluated in a loop after state changes (up to 10 passes) to support chains of unlocks; each unlock appends an activity entry and fires a toast.

## Data Access

Static content is indexed once at module load in `data/index.ts` into in-memory `Map`s:

- `lessonIndex` — lesson id → `{ semester, module, lesson }`
- `semesterIndex` — semester id → `Semester`
- `capstoneIndex` — capstone id → `Capstone`

Lookups (e.g. `getLessonContext`, `getSemester`, `getCapstone`) are O(1).

## Cloud Sync

See [DEVELOPMENT.md](./DEVELOPMENT.md#cloud-sync-setup) for setup.

- Sync is **opt-in**: without `NEXT_PUBLIC_SUPABASE_URL`/`NEXT_PUBLIC_SUPABASE_ANON_KEY`, `supabase` is `null` and the app is local-only.
- **Push:** debounced 1.5s after `state.updatedAt` changes; `upsert` into `academy_progress` (`user_id`, `state` JSONB, `updated_at`).
- **Pull/merge:** on sign-in, compares `updated_at` timestamps; newer side wins (no field-level merge).
- RLS policies restrict each row to its owner (see `supabase/schema.sql`).

## Theme System

- Design tokens are CSS custom properties in `app/globals.css` (light + `.dark`).
- Colors use HSL triplets mapped to Tailwind via `tailwind.config.ts`.
- Brand identity: **indigo** primary + **aqua** accent, with glassy `panel` surfaces and gradient accents.

## Routing Table

See [API.md](./API.md#routes) for the full route table.

## Related Documents

- [Folder Structure](./FOLDER_STRUCTURE.md)
- [Data Model](./DATA_MODEL.md)
- [Decisions](./DECISIONS.md)
