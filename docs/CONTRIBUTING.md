# Contributing

## Repository State

- Git repo on branch `main`, tracking `origin/main`.
- History: two commits — `25204cd` initial commit, `a9e80a5` "Rebrand to Nexus: new logo, tab icon, and site name".
- **Note:** There are uncommitted changes in the working tree (the design/UI pass and docs). Commit intentionally, and consider squashing or organizing into a few focused commits.

## Getting Started

1. Read [DEVELOPMENT.md](./DEVELOPMENT.md) for setup and commands.
2. Read [ARCHITECTURE.md](./ARCHITECTURE.md) and [DATA_MODEL.md](./DATA_MODEL.md) before changing state or content.
3. Run `npm run typecheck` and `npm run lint` — both must pass.

## Branch Workflow (suggested)

```
main
  └─ feature/<short-name>
```

- Create a branch per change (`git checkout -b feature/x`).
- Keep commits small and focused; use imperative messages matching the existing style (e.g. `Rebrand to Nexus: new logo, tab icon, and site name`).
- Open a PR to `main` when ready.

## What to Touch Where

| Change | Location |
| --- | --- |
| Curriculum content (lessons, modules, semesters, capstones) | `data/` |
| XP/level constants, difficulty meta, tech colors | `lib/constants.ts`, `lib/xp.ts` |
| Achievements | `lib/achievements.ts` |
| Learner state shape / persistence | `types/index.ts`, `lib/storage.ts`, `context/academy-provider.tsx` |
| Cloud sync / auth | `context/sync-provider.tsx`, `lib/supabase.ts`, `supabase/schema.sql` |
| Pages / routing | `app/` |
| UI components | `components/` |
| Design tokens / global styles | `app/globals.css`, `tailwind.config.ts` |
| Documentation | `docs/` |

## Guidelines

- **No fabrication** — when you don't know something, mark it `TODO` rather than guessing (this applies to docs and code comments alike).
- **Type safety** — the codebase is strict TypeScript; never cast your way around errors without reason.
- **Content data** — keep lesson ids unique and sequential (`s{n}-m{n}-l{n}`); keep capstone ids unique (`capstone-{n}`).
- **State changes** — if you alter `AcademyState`, bump `STORAGE_VERSION` and document the migration in [CHANGELOG.md](./CHANGELOG.md) and [DATA_MODEL.md](./DATA_MODEL.md#state-versioning).
- **Docs** — update the relevant page(s) in `docs/` with every user-visible or structural change.

## Definition of Done

- [ ] `npm run typecheck` passes
- [ ] `npm run lint` passes
- [ ] `npm run build` succeeds
- [ ] Manual check of affected route(s) in `npm run dev`
- [ ] Docs updated if behavior/structure changed
- [ ] No secrets committed (never commit `.env.local`)

## Commit Hygiene

- Never commit `.env.local` (gitignored).
- Review `git status`/`git diff` before committing; stage only intended files.
- **TODO:** CI hooks/lint-staged are not configured yet — add if desired.

## Related Documents

- [Development](./DEVELOPMENT.md)
- [Project Overview](./PROJECT_OVERVIEW.md)
