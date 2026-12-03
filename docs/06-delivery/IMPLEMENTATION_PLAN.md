# Implementation Plan — OpenCode Milestones

## M0 — Repository reconnaissance and decisions
**Goal:** inspect repository and settle ADRs.  
**Work:** inspect OS, existing files, Python/Node versions, package managers; produce ADRs.  
**Acceptance:** report, no destructive changes, approval before M1.

## M1 — Project skeleton and local runtime
**Goal:** React/Vite + FastAPI + SQLite boot locally.  
**Acceptance:** health endpoint, UI shell, localhost binding, no CDN, reproducible setup.

## M2 — Data model and migrations
**Goal:** SQLAlchemy models, Alembic, repositories/services.  
**Acceptance:** migrations on empty DB, FK enforcement, integration tests.

## M3 — Content ingestion and catalog
**Goal:** schema validation, content manifest, level/module/lesson catalog.  
**Acceptance:** load original curriculum index; invalid lesson rejected; planned lessons not shown as published.

## M4 — Lesson and exercise engines
**Goal:** render typed lesson blocks and exercise types.  
**Acceptance:** sample lesson loads; feedback and answer reveal work; schema errors handled.

## M5 — Learning events and assessment
**Goal:** sessions, attempts, scoring, progression policy.  
**Acceptance:** immutable attempts; progress derived from evidence; pass policy versioned.

## M6 — Vocabulary, error notebook and review
**Goal:** CRUD and spaced repetition.  
**Acceptance:** deterministic scheduling tests, export/import, error-derived transfer tasks.

## M7 — Writing and speaking studios
**Goal:** writing versions and local audio capture.  
**Acceptance:** version history, audio permission/error states, deletion and backup.

## M8 — TEF simulation
**Goal:** blueprints, timed modes, original task bank, score tables.  
**Acceptance:** no official claims; listening constraints configurable; NCLC tables distinct by purpose.

## M9 — Planner, dashboard and analytics
**Goal:** recommendations and evidence-based dashboard.  
**Acceptance:** metrics trace to events; no mastery from screen views.

## M10 — Backup, offline hardening and accessibility
**Goal:** robust data portability and offline verification.  
**Acceptance:** restore tests, no network dependency, keyboard/contrast checks.

## M11 — Content production and pilot
**Goal:** produce complete lessons in batches with review.  
**Acceptance:** each published lesson passes structural, linguistic, pedagogical and licensing review.

## M12 — Packaging and release
**Goal:** installation, update, rollback and user documentation.  
**Acceptance:** release checklist complete on clean machine.

## Coordination rules
One integrator owns shared configuration and merges. Agents have explicit file ownership. Parallel work only on non-overlapping modules after contracts are agreed. Every milestone ends with evidence, tests and a report; no agent may silently skip a failing test.
