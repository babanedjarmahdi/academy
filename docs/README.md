# Nexus — AI Automation Engineering Academy

**Nexus** is a self-contained, interactive learning platform that takes a student from zero to expert in AI automation engineering. It combines a 6-semester curriculum (96 lessons, 6 capstone projects), gamification (XP, levels, achievements, streaks), personal notes, and optional cloud sync.

This `docs/` directory is the canonical reference for the project. It is written for both humans and AI coding assistants.

## Documentation Index

| Document | Purpose |
| --- | --- |
| [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md) | Purpose, goals, and vision of the product |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | High-level architecture, runtime, data flow |
| [FOLDER_STRUCTURE.md](./FOLDER_STRUCTURE.md) | Repository organization, file-by-file |
| [DEVELOPMENT.md](./DEVELOPMENT.md) | Setup, workflow, commands, tooling |
| [API.md](./API.md) | Internal APIs: contexts, data access, utilities |
| [DATA_MODEL.md](./DATA_MODEL.md) | Domain types, persistence schema, XP/level math |
| [DECISIONS.md](./DECISIONS.md) | Architectural decisions and rationale |
| [ROADMAP.md](./ROADMAP.md) | Planned features and known gaps |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | How to contribute |
| [GLOSSARY.md](./GLOSSARY.md) | Domain terminology |
| [CHANGELOG.md](./CHANGELOG.md) | Release history |

## Quick Facts

- **Stack:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 3.4, Radix UI, Framer Motion, Supabase (optional sync)
- **Content:** 6 semesters × 4 modules × 16 lessons = **96 lessons**, plus **6 capstones**
- **State:** Client-side React state persisted to `localStorage`; optional Supabase cloud sync
- **Routing:** All pages are `"use client"` (client components) under the App Router
- **Path alias:** `@/*` maps to the repository root

## Reading Guide

1. Start with [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md) to understand what the app does.
2. Read [ARCHITECTURE.md](./ARCHITECTURE.md) for how the pieces fit together.
3. Use [FOLDER_STRUCTURE.md](./FOLDER_STRUCTURE.md) to navigate the code.
4. Consult [DATA_MODEL.md](./DATA_MODEL.md) before touching state or content data.
5. Follow [DEVELOPMENT.md](./DEVELOPMENT.md) to run and build the project.

## Status

> This documentation was generated from a full analysis of the codebase. Sections marked **TODO** indicate areas where information could not be inferred from source and requires maintainer input.
