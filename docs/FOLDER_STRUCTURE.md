# Folder Structure

Repository root: the project lives in `G:\New folder (3)\acadimy`.

```
acadimy/
├── app/                     # Next.js App Router pages + root layout
│   ├── page.tsx             # "/" — onboarding gate or dashboard
│   ├── layout.tsx           # Root layout: fonts, providers, theme script
│   ├── globals.css          # Design tokens, base styles, component classes
│   ├── icon.svg             # Favicon / brand mark
│   ├── achievements/        # "/achievements" — achievement gallery
│   ├── curriculum/
│   │   ├── page.tsx         # "/curriculum" — semester list
│   │   └── [semesterId]/
│   │       ├── page.tsx     # "/curriculum/[semesterId]" — semester detail
│   │       └── [moduleId]/
│   │           └── [lessonId]/
│   │               └── page.tsx  # "/curriculum/.../.../..." — lesson detail
│   ├── notes/               # "/notes" — aggregated lesson + project notes
│   ├── portfolio/           # "/portfolio" — completed capstones showcase
│   ├── projects/
│   │   ├── page.tsx         # "/projects" — capstone index
│   │   └── [capstoneId]/
│   │       └── page.tsx     # "/projects/[capstoneId]" — project detail
│   ├── reset-password/      # "/reset-password" — password reset flow
│   ├── search/              # "/search" — curriculum search
│   └── settings/            # "/settings" — account, theme, backup, danger zone
│
├── components/              # UI components
│   ├── brand/
│   │   └── logo.tsx         # LogoMark (SVG mark) + Logo (wordmark)
│   ├── dashboard/
│   │   └── dashboard.tsx    # Main dashboard view (greeting, mission, stats, etc.)
│   ├── layout/
│   │   ├── app-shell.tsx    # Sidebar + topbar + main content shell
│   │   ├── sidebar.tsx      # Desktop/mobile navigation + "Keep going" card
│   │   └── topbar.tsx       # Sticky header: search, streak, bell, profile
│   ├── onboarding.tsx       # First-run welcome flow (two steps)
│   ├── shared/              # Reusable presentational components
│   │   ├── difficulty-badge.tsx
│   │   ├── empty-state.tsx
│   │   ├── page-header.tsx
│   │   ├── progress-ring.tsx
│   │   ├── stat-card.tsx
│   │   ├── tech-badge.tsx
│   │   ├── toast-viewport.tsx
│   │   └── xp-bar.tsx
│   ├── sync/                # Cloud sync + account UI
│   │   ├── account-panel.tsx
│   │   ├── backup-panel.tsx
│   │   ├── profile-menu.tsx
│   │   └── sync-status-badge.tsx
│   ├── theme/
│   │   └── theme-toggle.tsx # Light/dark toggle
│   └── ui/                  # shadcn-style Radix primitives (badge, button, card,
│                           #  checkbox, collapsible, dialog, dropdown-menu,
│                           #  input, label, progress, scroll-area, separator,
│                           #  skeleton, tabs, textarea, tooltip, avatar)
│
├── context/                 # Global client state
│   ├── academy-provider.tsx # Progress state, derived stats, mutations
│   ├── sync-provider.tsx    # Supabase auth + sync + backup/restore
│   └── theme-provider.tsx   # Dark/light theme
│
├── data/                    # Static curriculum content
│   ├── index.ts             # Indexes + lookup/query helpers
│   └── semesters/
│       ├── semester-1.ts    # Software Foundations (16 lessons)
│       ├── semester-2.ts    # Backend Engineering
│       ├── semester-3.ts    # AI Engineering
│       ├── semester-4.ts    # Automation Engineering
│       ├── semester-5.ts    # Agent Engineering
│       └── semester-6.ts    # Enterprise AI Systems
│
├── lib/                     # Pure utilities & domain logic
│   ├── achievements.ts      # Achievement definitions + unlock logic
│   ├── constants.ts         # App name, XP constants, tech meta, nav items
│   ├── routes.ts            # URL builders
│   ├── storage.ts           # localStorage load/save/clear + default state
│   ├── supabase.ts          # Supabase client (lazy, nullable)
│   ├── utils.ts             # cn, date/format helpers, uid, todayKey
│   └── xp.ts                # XP + level math
│
├── supabase/
│   └── schema.sql           # Cloud sync table + RLS policies
│
├── types/
│   └── index.ts             # Shared TypeScript domain types
│
├── package.json             # Scripts & dependencies
├── tsconfig.json            # TS config; path alias "@/*" -> root
├── tailwind.config.ts       # Design tokens, fonts, animations
├── next.config.mjs          # Next.js config (reactStrictMode)
├── eslint.config.mjs        # ESLint flat config
├── postcss.config.mjs       # Tailwind/autoprefixer PostCSS
├── .env.local               # Local secrets (gitignored)
├── .env.local.example       # Env template
├── .gitignore
└── docs/                    # This documentation
```

## Conventions

- **Path alias:** use `@/` imports (e.g. `@/lib/utils`, `@/context/academy-provider`) instead of relative paths.
- **Client components:** files that use hooks/context are marked `"use client"` at the top.
- **Data vs logic:** curriculum content lives in `data/`; pure computation lives in `lib/`; state lives in `context/`.
- **UI primitives:** reusable Radix wrappers in `components/ui/`; feature components in their own directories.

## Related Documents

- [Architecture](./ARCHITECTURE.md)
- [Development](./DEVELOPMENT.md)
