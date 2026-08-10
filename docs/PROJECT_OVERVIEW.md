# Project Overview

## Purpose

Nexus is a complete, self-paced **AI Automation Engineering Academy** — a hands-on curriculum that takes a learner from fundamentals through to operating enterprise AI systems. It is built as a real product (not just content): every lesson ends with exercises and a mini-project, every semester ends with a capstone portfolio project, and the entire experience is gamified with XP, levels, streaks, and achievements.

## Goals

- **Structured path from zero to expert** — a fixed 6-semester sequence so learners always know what to do next.
- **Learn by building** — exercises, mini-projects, and capstones outnumber pure reading; every semester culminates in a portfolio-ready project.
- **Visible momentum** — progress rings, weekly study days, XP, levels, and streaks keep motivation high without distracting from learning.
- **Personal learning record** — per-lesson notes, checklists, and project reviews persist across sessions.
- **Portable and private by default** — all progress lives in the browser (`localStorage`); cloud sync is an opt-in feature.

## Vision

> An academy where the curriculum is the product: curated, practical, project-driven content wrapped in a learning experience that makes daily study rewarding and impossible to get lost in.

## Non-Goals

- **Not a CMS** — curriculum content is authored as TypeScript data files, not a database.
- **Not multi-tenant content** — there is one shared curriculum; "users" only affect their own progress.
- **Not a server-rendered marketing site** — all authenticated/app pages are client components.

## Curriculum at a Glance

| Semester | Title | Focus | Duration |
| --- | --- | --- | --- |
| 1 | Software Foundations | JavaScript, TypeScript, Git, Linux | 12 weeks |
| 2 | Backend Engineering | HTTP/REST, Python, FastAPI, PostgreSQL, Redis | 12 weeks |
| 3 | AI Engineering | LLMs, prompting, model APIs, embeddings, RAG | 14 weeks |
| 4 | Automation Engineering | Automation, Docker, CI/CD, n8n | 14 weeks |
| 5 | Agent Engineering | Agents, LangGraph, tool use, multi-agent systems | 16 weeks |
| 6 | Enterprise AI Systems | Architecture, deployment, observability, ops | 16 weeks |

Each semester has **4 modules × 16 lessons** and ends with a **capstone project**:

1. *The Developer's Command Center*
2. *Production API for an AI Notes App*
3. *Knowledge Copilot*
4. *Automation Command Center*
5. *Autonomous Research Assistant*
6. *Enterprise AI Platform*

## Core User Journey

```mermaid
flowchart LR
    A[First run: Onboarding] --> B[Dashboard]
    B --> C[Today's mission / Up next]
    C --> D[Lesson page]
    D --> E{Tasks}
    E --> F[Checklists]
    E --> G[Exercises]
    E --> H[Notes]
    D --> I[Capstone project]
    I --> J[Portfolio]
    B --> K[Achievements]
    B --> L[Search]
```

## Target Users

- A single motivated learner following the full 6-semester path (primary).
- Anyone browsing the curriculum or projects to pick specific topics (secondary).
- The developer maintaining the content and learning experience.

## Product Name

The product is branded **Nexus** (`APP_NAME` in `lib/constants.ts`), tagline *"AI Automation Engineering Academy"*.

## Related Documents

- [Architecture](./ARCHITECTURE.md)
- [Data Model](./DATA_MODEL.md)
- [Roadmap](./ROADMAP.md)
