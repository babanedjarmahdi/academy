# Development

## Prerequisites

- **Node.js** 18+ (Next.js 15 requirement; developed against a recent LTS)
- **npm** (package manager; lockfile is `package-lock.json`)
- Optional: a **Supabase** project for cloud sync

## Install

```bash
npm install
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server (`next dev`), default `http://localhost:3000` |
| `npm run build` | Production build (`next build`) |
| `npm run start` | Serve the production build (`next start`) |
| `npm run lint` | ESLint (`next lint`) |
| `npm run typecheck` | TypeScript type check (`tsc --noEmit`) |

## Environment Variables

Copy the example file and fill in values only if you want cloud sync:

```bash
# .env.local.example
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Both are read in `lib/supabase.ts`. If either is missing/empty, `isSupabaseConfigured` is `false`, `supabase` is `null`, and the app runs **fully local** (no sync UI errors — sync features show setup instructions instead).

### Cloud Sync Setup

1. Create a free project at https://supabase.com
2. Copy the Project URL and anon/public key from **Project Settings → API**
3. Run `supabase/schema.sql` in the Supabase SQL editor (or `supabase db push`)
4. Paste both values into `.env.local`, then restart `npm run dev`

> The schema script **drops and recreates** `public.academy_progress`. Only run it while setting up sync for the first time. For existing data, use the commented `ALTER TABLE` block at the bottom of the file instead.

## Development Workflow

1. Run `npm run typecheck` and `npm run lint` before pushing changes.
2. The app is entirely client-side; most changes are in `components/`, `app/`, `context/`, `lib/`, or `data/`.
3. Content changes (lessons, semesters, achievements, XP constants) are data edits in `data/` and `lib/`.

### First-run state

Progress is stored under the localStorage key `ai-automation-academy:v1`. To reset to a fresh state:

- Use **Settings → Danger zone → Reset all progress**, or
- Clear the site's localStorage manually (DevTools → Application → Local Storage).

## Adding Content

### New lesson

A lesson lives in a module inside a semester file (`data/semesters/semester-N.ts`). The shape is defined by the `Lesson` type (see [Data Model](./DATA_MODEL.md#lesson)). Add it to a module's `lessons` array and give it a unique id (`s{n}-m{n}-l{n}`).

### New module

Add a `Module` to the semester's `modules` array with a unique id (`s{n}-m{n}`).

### New semester

Create `data/semesters/semester-N.ts` with a `Semester`, add it to the `semesters` array in `data/index.ts`, and ensure a capstone exists.

### New achievement

Add an entry to `ACHIEVEMENTS` in `lib/achievements.ts` and implement its unlock condition in `isAchievementUnlocked`.

### New tech

Add entries to `TECH_NAMES` and `TECH_COLORS` in `lib/constants.ts` (used by badges), and map it to an achievement in `TECH_ACHIEVEMENT_MAP` if desired.

## Design System Notes

- Design tokens are CSS variables in `app/globals.css` (HSL triplets) wired into Tailwind via `tailwind.config.ts`.
- Brand palette: **indigo** primary, **aqua** accent. Difficulty uses semantic colors (green/blue/amber/red).
- Reusable surfaces: `.panel` (glassy card), `.panel-glow` (indigo→aqua wash), `.eyebrow`, `.micro-label`, `.text-gradient` — defined in `app/globals.css`.
- Fonts: Inter (sans), Manrope (headings), JetBrains Mono (mono) — loaded in `app/layout.tsx`.

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `G` then `D` | Dashboard |
| `G` then `C` | Curriculum |
| `G` then `P` | Projects |
| `G` then `F` | Portfolio |
| `G` then `A` | Achievements |
| `G` then `N` | Notes |
| `?` | Open search |

## Troubleshooting

- **Type errors:** run `npm run typecheck`.
- **Lint issues:** run `npm run lint`.
- **Sync issues:** confirm the schema was applied and env vars are set; check the settings page sync status.
- **Stale progress after code changes:** if `STORAGE_VERSION` bumps, old localStorage state is discarded automatically (see [Data Model](./DATA_MODEL.md#state-versioning)).

## Related Documents

- [Folder Structure](./FOLDER_STRUCTURE.md)
- [API](./API.md)
- [Contributing](./CONTRIBUTING.md)
